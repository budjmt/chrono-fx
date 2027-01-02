/**
 * Hand-curated corrections and enrichments layered over CLDR.
 * Keep entries small and sourced where possible.
 */
import { IMMIGRATION_1911 } from './sources/coal-scrip.js';
import {
	CAPSULE_DIARY,
	CAPSULE_MONEY,
	MORGANTOWN,
	PJP_2022,
	STAFFORD_2024,
	STAMPS_2024,
	WSJ_2008
} from './sources/prison-money.js';
import type {
	CurrencyKind,
	EconomyId,
	Notation,
	Region,
	SubunitSystem,
	Year
} from '../../src/lib/domain/types.js';
import {
	B_YEN_END,
	DONG_TEN,
	B_YEN_SOLE,
	biPapua,
	CGU_TWENTY,
	cigManchuria,
	cyb1939,
	gelora,
	IRIAN_1970,
	nguyenHuy,
	RYUKYU_MISSION,
	slatin,
	tuva,
	unienville
} from './sources/collector-currencies.js';
import { SUBUNITS } from '../../src/lib/format/subunits.js';
import {
	book,
	doc,
	factbook,
	read,
	wiki,
	type Citation,
	novaScotia1864,
	butlin1953
} from './cite.js';
import type { Crop } from './icons.js';
import { OLDER_ARTICLES, OLDER_LSD } from './older-currencies.js';

export interface Override {
	name?: string;
	symbol?: string;
	aliases?: string[];
	kind?: CurrencyKind;
	region?: Region;
	economy?: EconomyId;
	/** The economy is a stand-in for a multi-country union. */
	economyProxy?: boolean;
	/** Currency.goldStandard. */
	goldStandard?: { from: number; to: number; note: string };
	/** Territories that used the currency but that CLDR doesn't list for it (R-136). */
	moreIssuers?: string[];
}

const SOVIET_REPUBLICS = [
	'AM',
	'AZ',
	'BY',
	'EE',
	'GE',
	'KG',
	'KZ',
	'LT',
	'LV',
	'MD',
	'RU',
	'TJ',
	'TM',
	'UA',
	'UZ'
];

/** The part of Bosnia that Serb forces held, whose own notes were at par with Yugoslavia's dinar (NOTES has the account). */
const SERB_HELD_BOSNIA = (quote: string) => ({
	territories: ['BA'],
	inPart: true as const,
	cite: doc('liganda-ba', quote)
});

/**
 * Territories where a currency was used that CLDR doesn't list for it, each with the source for its
 * use there (R-163). Added to the issuers, for the country filter.
 */
export const USED_IN: Record<
	string,
	{ territories: string[]; cite: Citation; /** Only part of the country. */ inPart?: true }[]
> = {
	// One monetary system over all fifteen republics; the constitution of each period names them.
	'X-SUB': [
		{
			territories: SOVIET_REPUBLICS,
			cite: read(
				'USSR, Constitution of 1936 with the amendments to 1941, in English, arts. 13 and 14 (n) (Marxists Internet Archive)',
				'https://www.marxists.org/reference/archive/stalin/works/1936/12/05.htm',
				[
					'The Russian Soviet Federative Socialist Republic The Ukrainian Soviet Socialist Republic The Byelorussian Soviet Socialist Republic The Azerbaijan Soviet Socialist Republic The Georgian Soviet Socialist Republic The Armenian Soviet Socialist Republic The Turkmen Soviet Socialist Republic The Uzbek Soviet Socialist Republic The Tajik Soviet Socialist Republic The Kazakh Soviet Socialist Republic The Kirghiz Soviet Socialist Republic The Karelo-Finnish Soviet Socialist Republic The Moldavian Soviet Socialist Republic The Lithuanian Soviet Socialist Republic The Latvian Soviet Socialist Republic The Esthonian Soviet Socialist Republic',
					'Direction of the monetary and credit system'
				]
			)
		}
	],
	'X-SUL': [
		{
			territories: SOVIET_REPUBLICS,
			cite: read(
				'Конституция СССР 1936 г., as amended, arts. 13 and 14 (о), pp. 287–289 (Moscow State University, Faculty of History)',
				'https://www.hist.msu.ru/ER/Etext/cnst1936.htm',
				[
					'Российской Советской Федеративной Социалистической Республики, Украинской Советской Социалистической Республики, Белорусской Советской Социалистической Республики, Узбекской Советской Социалистической Республики, Казахской Советской Социалистической Республики, Грузинской Советской Социалистической Республики, Азербайджанской Советской Социалистической Республики, Литовской Советской Социалистической Республики, Молдавской Советской Социалистической Республики, Латвийской Советской Социалистической Республики, Киргизской Советской Социалистической Республики, Таджикской Советской Социалистической Республики, Армянской Советской Социалистической Республики, Туркменской Советской Социалистической Республики, Эстонской Советской Социалистической Республики',
					'руководство денежной и кредитной системой'
				]
			)
		}
	],
	SUR: [
		{
			territories: SOVIET_REPUBLICS,
			cite: read(
				'Конституция СССР 1977 г., arts. 71 and 73 (6), pp. 336–338 (Moscow State University, Faculty of History)',
				'https://www.hist.msu.ru/ER/Etext/cnst1977.htm',
				[
					'В Союзе Советских Социалистических Республик объединяются: Российская Советская Федеративная Социалистическая Республика, Украинская Советская Социалистическая Республика, Белорусская Советская Социалистическая Республика, Узбекская Советская Социалистическая Республика, Казахская Советская Социалистическая Республика',
					'Молдавская Советская Социалистическая Республика',
					'Таджикская Советская Социалистическая Республика',
					'руководство единой денежной и кредитной системой'
				]
			)
		},
		{
			territories: SOVIET_REPUBLICS,
			cite: wiki(
				'Russian ruble',
				'Soviet ruble banknotes had their value printed in the languages of all 15 republics of the Soviet Union.'
			)
		}
	],
	RUR: [
		{
			territories: ['KZ'],
			cite: book(
				'imf-areaer-1993',
				273,
				'The currency of the Republic of Kazakhstan is the Russian Ruble.'
			)
		},
		{
			territories: ['MD'],
			cite: book(
				'imf-areaer-1993',
				338,
				'The currency of the Republic of Moldova is the Russian Ruble.'
			)
		},
		{
			territories: ['UZ'],
			cite: book(
				'imf-areaer-1993',
				549,
				'The currency of the Republic of Uzbekistan is the Russian Ruble.'
			)
		}
	],
	YUR: [
		{
			territories: ['YU', 'ME', 'RS'],
			cite: wiki(
				'Yugoslav dinar in Serbia and Montenegro',
				'In the Federal Republic of Yugoslavia, which consisted of the former Yugoslav republics of Serbia and Montenegro, a revaluation took place on 1 July 1992, at a ratio of 10 to 1.'
			)
		},
		SERB_HELD_BOSNIA('introduced the Yugoslav Dinar (1992) in July 1992')
	],
	'X-YUO': [
		SERB_HELD_BOSNIA(
			'The Yugoslav currency reform of October 1993 was implemented, the paper money for the Yugoslav Dinar (1993) was again issued locally'
		)
	],
	// To 1998 (EXTRA_PERIODS). The dinar of early January 1994 (X-YUG) “did not make it” there.
	// Croat-held Bosnia, 1992–98 (EXTRA_PERIODS, NOTES).
	HRD: [
		{
			territories: ['BA'],
			inPart: true,
			cite: doc('cia-factbook-1995', 'Croatian dinar used in Croat-held area')
		}
	],
	HRK: [
		{
			territories: ['BA'],
			inPart: true,
			cite: book(
				'imf-areaer-1996',
				63,
				'these two areas use the Croatian kuna and the Yugoslav dinar, respectively'
			)
		}
	],
	YUM: [SERB_HELD_BOSNIA('the Yugoslav Dinar (1994-2) got introduced end January 1994')]
};

/** Names CLDR gives that aren't used as search aliases. Cyprus's pound was the whole republic's. */
export const NOT_ALIASES: Record<string, string[]> = { CYP: ['Güney Kıbrıs Lirası'] };

/** Monetary unions and shared currencies. */
export const UNION_CODES = new Set(['EUR', 'XOF', 'XAF', 'XCD', 'XPF', 'XCG', 'ANG', 'XEU']);

/** Non-tender CLDR codes we still want in the catalog. */
export const INCLUDE_NON_TENDER = new Set(['XEU']);

/**
 * Price-index economy for shared currencies (docs/spec.md §4.2). The euro uses the euro-area index;
 * other unions use their largest member economy as a proxy, which is flagged in results.
 */
export const UNION_ECONOMIES: Record<string, Override> = {
	EUR: { economy: 'EA' },
	XEU: { economy: 'EA' },
	// Guinea used it from 1945 to 1 March 1960, when “Le Franc Guinéen remplace … le Franc CFA, dans le rapport
	// de 1= 1” (its central bank's review of 2022, PDF p. 5); CLDR lists no CFA years for it.
	XOF: { economy: 'CI', economyProxy: true, moreIssuers: ['GN'] },
	XAF: { economy: 'CM', economyProxy: true },
	XCD: { economy: 'LC', economyProxy: true },
	XPF: { economy: 'NC', economyProxy: true },
	XCG: { economy: 'CW', economyProxy: true },
	ANG: { economy: 'CW', economyProxy: true }
};

export const OVERRIDES: Record<string, Override> = {
	// R-136: places whose own names for these currencies were only local issues or plans at par.
	NZD: { aliases: ['Cook Islands dollar', 'Niue dollar', 'Pitcairn Islands dollar'] },
	AUD: { aliases: ['Kiribati dollar', 'Tuvaluan dollar'] },
	DKK: { aliases: ['Greenlandic krone', 'grønlandsk krone'] },
	CAD: { aliases: ['New Brunswick dollar', 'British Columbia', 'Prince Edward Island dollar'] },
	// Named after a country code that no longer exists; prices are in the successor's data.
	BUK: { economy: 'MM' },
	TPE: { economy: 'TL' },
	ZRZ: { economy: 'CD' },
	ZRN: { economy: 'CD' },
	CSD: { economy: 'RS' },
	YUM: { economy: 'RS' },
	// CLDR lists it for Bosnia only; it was Serbia and Montenegro's too (USED_IN).
	YUR: {
		economy: 'YU',
		aliases: [
			'jugoslovenski reformirani dinar',
			'jugoslavenski reformirani dinar',
			'Republika Srpska dinar',
			'dinar Republike Srpske',
			'Krajina dinar'
		]
	},
	// CLDR's Turkish name is “Güney Kıbrıs Lirası”, “Southern Cyprus lira” (NOT_ALIASES).
	CYP: { aliases: ['Kıbrıs lirası'] },
	// Argentina's name for the islands, as ISO 4217 and the UN's M49 also give it (R-163).
	FKP: { aliases: ['Malvinas', 'Islas Malvinas'] },
	// CLDR names the years the code was valid, not the unit (lineage.ts, VALIDITY_FIXES).
	ZWD: { name: 'Zimbabwean Dollar (1980–2006)' },
	// CLDR's 1861 is not when the coin began: the app's peso starts with independent Mexico's own
	// pieces of eight, which English speakers called Mexican dollars (notes.ts).
	MXP: { name: 'Mexican Silver Peso (1822–1992)', aliases: ['Mexican dollar', 'Mexico dollar'] },
	ZWR: { name: 'Zimbabwean Dollar (2008–2009)' },
	ZWL: { name: 'Zimbabwean Dollar (2019–2024)' },
	// Not “Bs.S”, the bolívar of 2018: “the Central Bank has used the abbreviation "Bs."” (Wikipedia,
	// Venezuelan bolívar).
	VES: { symbol: 'Bs.', aliases: ['bolívar digital', 'VED'] },
	DEM: { name: 'Deutsche Mark', symbol: 'DM', aliases: ['German Mark', 'D-Mark', '₰', 'pfennig'] },
	DDM: { symbol: 'M', aliases: ['Mark der DDR', 'Ostmark', 'East German mark'] },
	FRF: { symbol: 'F', aliases: ['franc', 'nouveau franc'] },
	ITL: { symbol: '₤', aliases: ['lira'] },
	ESP: { symbol: '₧', aliases: ['peseta'] },
	GRD: { symbol: '₯', aliases: ['drachma'] },
	NLG: { symbol: 'ƒ', aliases: ['gulden', 'florin'] },
	BEF: { symbol: 'fr.', aliases: ['franc belge'] },
	ATS: { symbol: 'S', aliases: ['Schilling'] },
	PTE: { aliases: ['escudo', 'Esc'] },
	FIM: { symbol: 'mk', aliases: ['markka'] },
	IEP: { symbol: 'IR£', aliases: ['punt'] },
	SUR: {
		symbol: 'руб',
		aliases: ['Soviet ruble', 'USSR', 'Soviet Union'],
		region: 'europe',
		// The USSR has no price series of its own; Russia stands in.
		economy: 'RU',
		economyProxy: true
	},
	// The central bank's list of old notes writes “m$n” (CITED_SYMBOLS has the sign of its years).
	ARM: { aliases: ['m$n'] },
	XEU: {
		symbol: '₠',
		aliases: ['ECU', 'European Currency Unit', 'basket'],
		kind: 'account'
	},
	EUR: { aliases: ['Eurozone', 'European Union'] },
	// CLDR calls it "Brazilian Cruzeiro (1993–1994)", but it was a renamed currency: "A unidade do
	// sistema monetário brasileiro passa a denominar-se 'cruzeiro real'" (Lei 8.697/1993, art. 1).
	BRR: { name: 'Brazilian Cruzeiro Real' },
	GBP: {
		aliases: ['sterling', 'quid', 'pound'],
		// R-136: the Leeward and Windward Islands, which made sterling their money of account in
		// 1840–64 (Chalmers 1893, pp. 78 and 91).
		moreIssuers: ['AG', 'DM', 'KN', 'LC', 'MS', 'VC'],
		// "By weight of metal" follows history, not the data's metal: the pound's figures before
		// 1789 are in silver (Allen–Unger), but Newton's guinea of 1717 overvalued gold and put
		// Britain on gold in practice; it left gold in 1931. Decided 2026-12-07.
		goldStandard: {
			from: 1717,
			to: 1931,
			note: 'From 1717 to 1931 the pound is valued by gold. Its figures before 1789 are in silver, but Newton’s guinea of 1717 overvalued gold, and Britain was on gold in practice from then (by law from 1816) until it left gold in 1931. From 1797 to 1820 the pound was paper, and its gold is what gold cost in paper pounds. Before 1717 it is valued by silver.'
		}
	},
	USD: { aliases: ['greenback', 'buck'] }
};

/**
 * Former and alternative English names of issuers (ISO 3166 codes), added as search aliases of
 * every currency they issued, so "Ceylon", "Turkey" or "Persia" finds them. CLDR has only the
 * current names. Each is quoted from the country's Wikipedia article (checked by
 * `pnpm data:citations`).
 */
export const FORMER_NAMES: Record<string, { names: string[]; cite: Citation }[]> = {
	AE: [
		{
			names: ['UAE'],
			cite: wiki(
				'United Arab Emirates',
				'The United Arab Emirates (UAE), also known simply as the Emirates, is a country in West Asia'
			)
		},
		{
			names: ['Trucial States'],
			cite: wiki(
				'United Arab Emirates',
				'Local sheikhdoms formed a pact with the United Kingdom to create the Trucial States, a British protectorate'
			)
		}
	],
	BF: [
		{
			names: ['Upper Volta'],
			cite: wiki(
				'Burkina Faso',
				'Burkina Faso, formerly known as Upper Volta, is a landlocked country in West Africa.'
			)
		}
	],
	BI: [
		{
			names: ['Ruanda-Urundi'],
			cite: wiki(
				'Burundi',
				'the League of Nations mandated the territories of Burundi and Rwanda to Belgium in a combined territory called Ruanda-Urundi.'
			)
		}
	],
	BJ: [
		{
			names: ['Dahomey'],
			cite: wiki(
				'Benin',
				'Benin, officially the Republic of Benin, formerly known as Dahomey, is a country in West Africa.'
			)
		}
	],
	BW: [
		{
			names: ['Bechuanaland'],
			cite: wiki(
				'Botswana',
				'In 1885, the British colonised the area and declared a protectorate named Bechuanaland.'
			)
		}
	],
	BY: [
		{
			names: ['Byelorussia'],
			cite: wiki(
				'Belarus',
				'During the period of the Byelorussian SSR, the term Byelorussia was embraced as part of a national consciousness.'
			)
		},
		{
			names: ['Belorussia'],
			cite: wiki('Belarus', 'The term Belorussia (Russian: Белоруссия')
		}
	],
	BZ: [
		{
			names: ['British Honduras'],
			cite: wiki('Belize', 'From then until 1973 it was known as British Honduras.')
		}
	],
	CD: [
		{
			names: ['Zaire', 'DR Congo', 'DRC', 'Congo-Kinshasa'],
			cite: wiki(
				'Democratic Republic of the Congo',
				'The Democratic Republic of the Congo (DRC), also known as the DR Congo, Congo-Kinshasa, or simply the Congo, and formerly named Zaire, is a country in Central Africa.'
			)
		},
		{
			names: ['Belgian Congo', 'Congo Free State'],
			cite: wiki(
				'Democratic Republic of the Congo',
				'The Democratic Republic of the Congo has been known in the past as, in chronological order, the Congo Free State, Belgian Congo'
			)
		}
	],
	CG: [
		{
			names: ['Congo-Brazzaville'],
			cite: wiki(
				'Republic of the Congo',
				'The Republic of the Congo, also commonly known as the Congo Republic, Congo-Brazzaville, or simply Congo'
			)
		}
	],
	CI: [
		{
			names: ['Ivory Coast'],
			cite: wiki(
				'Ivory Coast',
				"Ivory Coast, also known as Côte d'Ivoire and officially as the Republic of Côte d'Ivoire, is a country on the southern coast of West Africa."
			)
		}
	],
	CV: [
		{
			names: ['Cape Verde'],
			cite: wiki(
				'Cape Verde',
				'Cape Verde, also referred to in English by its Portuguese name Cabo Verde'
			)
		}
	],
	CZ: [
		{
			names: ['Czech Republic'],
			cite: wiki(
				'Czech Republic',
				'The Czech Republic, also known as Czechia and historically known as Bohemia, is a landlocked country in Central Europe.'
			)
		}
	],
	DJ: [
		{
			names: ['French Somaliland', 'Afars and Issas'],
			cite: wiki(
				'Djibouti',
				'From 1897 to 1967 the area was known as French Somaliland (French: Côte française des Somalis), and from 1967 to 1977 as the French Territory of the Afars and the Issas'
			)
		}
	],
	GB: [
		{
			names: ['Britain', 'Great Britain', 'UK'],
			cite: wiki(
				'United Kingdom',
				'The United Kingdom of Great Britain and Northern Ireland, commonly known as the United Kingdom (UK) or Britain, is a country in Northwestern Europe'
			)
		},
		{
			names: ['England', 'Scotland', 'Wales'],
			cite: wiki('United Kingdom', 'It comprises England, Scotland, Wales and Northern Ireland')
		}
	],
	GH: [
		{
			names: ['Gold Coast'],
			cite: wiki(
				'Ghana',
				'encompassing four separate British colonial territories: Gold Coast, Ashanti, the Northern Territories, and British Togoland.'
			)
		}
	],
	GY: [
		{
			names: ['British Guiana'],
			cite: wiki(
				'Guyana',
				'It was governed as British Guiana with a mostly plantation-style economy until the 1950s'
			)
		}
	],
	IR: [
		{
			names: ['Persia'],
			cite: wiki(
				'Iran',
				'Iran, officially the Islamic Republic of Iran, and historically known as Persia, is a country in West Asia.'
			)
		}
	],
	KH: [
		{
			names: ['Khmer Republic'],
			cite: wiki('Cambodia', 'led to the collapse of the Khmer Republic.')
		},
		{
			names: ['Kampuchea'],
			cite: wiki(
				'Cambodia',
				"The People's Republic of Kampuchea (PRK) was established as a pro-Soviet state"
			)
		}
	],
	LK: [
		{
			names: ['Ceylon'],
			cite: wiki(
				'Sri Lanka',
				'Sri Lanka, officially the Democratic Socialist Republic of Sri Lanka, formerly known as Ceylon, is an island country in South Asia.'
			)
		}
	],
	LS: [
		{
			names: ['Basutoland'],
			cite: wiki(
				'Lesotho',
				'Queen Victoria who agreed to make Basutoland a British protectorate in 1868.'
			)
		}
	],
	MD: [
		{
			names: ['Moldavia'],
			cite: wiki(
				'Moldova',
				'Most of Moldovan territory was a part of the Principality of Moldavia from the 14th century until 1812'
			)
		}
	],
	MG: [
		{
			names: ['Malagasy Republic'],
			cite: wiki('Madagascar', 'The Malagasy Republic was proclaimed on 14 October 1958')
		}
	],
	MK: [
		{
			names: ['Republic of Macedonia'],
			cite: wiki(
				'North Macedonia',
				'the federal entity declared independence and proclaimed as its official name the "Republic of Macedonia" in 1991.'
			)
		}
	],
	MM: [
		{
			names: ['Burma'],
			cite: wiki(
				'Myanmar',
				'Myanmar, officially the Republic of the Union of Myanmar and also referred to as Burma (the official English name until 1989)'
			)
		}
	],
	MW: [
		{
			names: ['Nyasaland'],
			cite: wiki(
				'Malawi',
				'In 1964, Nyasaland became independent under Prime Minister Hastings Banda and was renamed Malawi.'
			)
		}
	],
	NA: [
		{
			names: ['South West Africa'],
			cite: wiki(
				'Namibia',
				'its territory was known first as German South-West Africa (Deutsch-Südwestafrika), and then as South West Africa'
			)
		}
	],
	NL: [
		{
			names: ['Holland'],
			cite: wiki(
				'Netherlands',
				'The Netherlands, also informally known as Holland, is a country in Northwestern Europe'
			)
		}
	],
	RW: [
		{
			names: ['Ruanda-Urundi'],
			cite: wiki(
				'Rwanda',
				'Belgium continued to rule Ruanda-Urundi (of which Rwanda formed the northern part) as a UN trust territory'
			)
		}
	],
	SR: [
		{
			names: ['Dutch Guiana'],
			cite: wiki(
				'Suriname',
				'When the territory was taken over by the Dutch, it became part of a group of colonies known as Dutch Guiana.'
			)
		},
		{
			names: ['Surinam'],
			cite: wiki(
				'Suriname',
				'The official spelling was changed from "Surinam" to "Suriname" in January 1978'
			)
		}
	],
	SZ: [
		{
			names: ['Swaziland'],
			cite: wiki(
				'Eswatini',
				'also known by its former official names Swaziland and the Kingdom of Swaziland, is a landlocked country in Southern Africa.'
			)
		}
	],
	TH: [
		{
			names: ['Siam'],
			cite: wiki(
				'Thailand',
				'Thailand, officially the Kingdom of Thailand, and formerly known as Siam, is a country located in Mainland Southeast Asia.'
			)
		}
	],
	TL: [
		{
			names: ['East Timor'],
			cite: wiki(
				'Timor-Leste',
				'Timor-Leste, also known as East Timor, officially the Democratic Republic of Timor-Leste, is a country in Southeast Asia.'
			)
		},
		{
			names: ['Portuguese Timor'],
			cite: wiki(
				'Portuguese Timor',
				'Portuguese Timor (Portuguese: Timor Português) was a Portuguese colony on the territory of present-day Timor-Leste from 1702 until 1975.'
			)
		}
	],
	TR: [
		{
			names: ['Turkey'],
			cite: wiki(
				'Turkey',
				'Turkey, officially the Republic of Türkiye, is a country mainly located in Anatolia'
			)
		}
	],
	TW: [
		{
			names: ['Formosa'],
			cite: wiki('Taiwan', 'The main island of Taiwan, formerly known as Formosa')
		}
	],
	TZ: [
		{
			names: ['Tanganyika'],
			cite: wiki(
				'Tanzania',
				'This was followed by British rule after World War I when it was governed as Tanganyika'
			)
		},
		{
			names: ['Zanzibar'],
			cite: wiki(
				'Tanzania',
				'with Tanzania remaining a Commonwealth member following unification with Zanzibar.'
			)
		}
	],
	US: [
		{
			names: ['America', 'USA', 'United States of America'],
			cite: wiki(
				'United States',
				'The United States of America (USA), also known as the United States (U.S.) or America, is a country primarily located in North America.'
			)
		}
	],
	VA: [
		{
			names: ['Holy See'],
			cite: wiki('Vatican City', 'Vatican City is governed by the Holy See')
		}
	],
	VN: [
		{
			names: ['Viet Nam'],
			cite: wiki(
				'Vietnam',
				'Vietnam, officially the Socialist Republic of Viet Nam (SRV), is a country at the eastern edge of Mainland Southeast Asia.'
			)
		}
	],
	ZM: [
		{
			names: ['Northern Rhodesia'],
			cite: wiki(
				'Zambia',
				'The territory of Zambia was known as "Northern Rhodesia" from 1911 to 1964.'
			)
		}
	],
	ZW: [
		{
			names: ['Southern Rhodesia', 'Rhodesia'],
			cite: wiki(
				'Zimbabwe',
				'Zimbabwe was formerly known as Southern Rhodesia (1898), Rhodesia (1965), and Zimbabwe Rhodesia (1979).'
			)
		}
	]
};

/**
 * Names for ISO 3166 codes since withdrawn that still identify currency issuers in CLDR. ICU
 * names them after their replacements (DD → "Germany", SU → "Russia"), which would put East
 * German marks in Germany, so the catalog names them itself. The build checks each against
 * CLDR's territory aliases (`successor`), so a code can't be given to the wrong country.
 */
export const WITHDRAWN_TERRITORIES: Record<
	string,
	{
		name: string;
		successor: string;
		/** Wikidata item whose dated flags are this territory's (I1); absent: no era flag. */
		item?: string;
		cite: Citation;
	}
> = {
	BU: {
		name: 'Burma',
		successor: 'MM',
		cite: FORMER_NAMES.MM![0]!.cite
	},
	CS: {
		name: 'Serbia and Montenegro',
		successor: 'RS',
		cite: wiki(
			'Serbia and Montenegro',
			'The State Union of Serbia and Montenegro (often shortened to Serbia and Montenegro)'
		)
	},
	DD: {
		item: 'Q16957',
		name: 'East Germany',
		successor: 'DE',
		cite: wiki(
			'East Germany',
			'East Germany, officially the German Democratic Republic (GDR), was a country in Central Europe from its formation on 7 October 1949 until its reunification with West Germany'
		)
	},
	SU: {
		item: 'Q15180',
		name: 'Soviet Union',
		successor: 'RU',
		cite: wiki(
			'Soviet Union',
			'The Soviet Union, officially the Union of Soviet Socialist Republics (USSR), was a transcontinental country'
		)
	},
	TP: {
		name: 'East Timor',
		successor: 'TL',
		cite: FORMER_NAMES.TL![0]!.cite
	},
	YD: {
		name: 'South Yemen',
		successor: 'YE',
		cite: wiki(
			'South Yemen',
			"South Yemen, officially the People's Democratic Republic of Yemen (PDRY), abbreviated to Democratic Yemen, was a country in South Arabia"
		)
	},
	YU: {
		item: 'Q36704',
		name: 'Yugoslavia',
		successor: 'RS',
		cite: wiki('Socialist Federal Republic of Yugoslavia', [
			"The Socialist Federal Republic of Yugoslavia, known from 1945 to 1963 as the Federal People's Republic of Yugoslavia, and commonly referred to as Yugoslavia",
			'lasted until 1992'
		])
	},
	ZR: {
		name: 'Zaire',
		successor: 'CD',
		cite: wiki(
			'Zaire',
			'Zaire (spelt Zaïre in French, and sometimes in English), officially the Democratic Republic of the Congo from 1965 to 1971 and the Republic of Zaire from 1971 to 1997'
		)
	}
};

/**
 * Issuers that no modern country stands for, as the country filter lists them. A state that lies
 * within one of today's countries is filed under it instead (Athens under Greece, Venice under
 * Italy). The codes are the app's own: ISO 3166 has none for them.
 */
export const HISTORICAL_POLITIES: Record<string, { name: string; cite: Citation }> = {
	// The user's decision (R-119, 2026-12-19), though Tibet lies within one of today's countries.
	'X-TIB': {
		name: 'Tibet',
		cite: wiki('Tibetan tangka', 'was a currency of Tibet until 1941')
	},
	// The place its rouble is used in, by the name English writing gives it (R-162). Not under Moldova,
	// which the app would then name as the issuer. It says nothing about status, and no flag is chosen.
	'X-PMR': {
		name: 'Transnistria',
		cite: book('wb-transnistria-1998', 17, 'the Transnistrian ruble depreciated sharply')
	},
	// The same for Somaliland (R-165): the place, not its status, and not under Somalia.
	'X-SLD': {
		name: 'Somaliland',
		cite: book('sl-figures-2015', 86, 'Exchange Rate of $1 into Somaliland Shillings')
	},
	'X-BAB': {
		name: 'Babylonia',
		cite: wiki(
			'Babylonia',
			'was an ancient Akkadian-speaking state and cultural area based on the city of Babylon in central-southern Mesopotamia'
		)
	},
	'X-ROM': {
		name: 'Ancient Rome',
		cite: wiki('Ancient Rome', [
			'In modern historiography, ancient Rome is the Roman civilisation from the founding of the Italian city of Rome',
			'the Roman Republic'
		])
	},
	'X-BYZ': {
		name: 'Byzantine Empire',
		cite: wiki(
			'Byzantine Empire',
			'The Byzantine Empire, also known as the Eastern Roman Empire, was the continuation of the Eastern part of the Roman Empire centred on Constantinople'
		)
	}
};

/**
 * Earlier states' currencies filed under the countries they lie within, for the country filter
 * and subregions: Athens under Greece, Venice and Florence under Italy. The issuer was the earlier
 * state, so the country's flag and its way of writing amounts (CLDR) don't apply to them.
 */
export const FILED_UNDER: Record<string, string[]> = {
	'X-XAR': ['GR'], // Athens
	'X-XEP': ['GB'], // England
	'X-XFD': ['FR', 'DE'], // Francia, at its heart
	'X-XMS': ['FR', 'DE'], // Merovingian Francia
	'X-XUD': ['SY', 'IQ', 'EG', 'IR', 'SA', 'ES', 'TN', 'MA'], // the Umayyad caliphate, Damascus at its head
	'X-XDH': ['SY', 'IQ', 'EG', 'IR', 'SA', 'ES', 'TN', 'MA'],
	'X-RUM': ['RU'],
	'X-RUG': ['RU', 'UA', 'BY'], // Kievan Rus' and Novgorod
	'X-RUK': ['RU', 'UA', 'BY'],
	'X-ESM': ['ES'],
	'X-INT': ['IN', 'PK', 'BD'], // the Delhi Sultanate
	'X-ING': ['IN'], // the Gupta empire
	'X-EGD': ['EG', 'CY', 'LY'], // the Ptolemaic kingdom
	'X-INK': ['AF', 'PK', 'IN', 'TJ', 'UZ'], // the Kushan empire
	'X-ETA': ['ET', 'ER', 'SD', 'YE'], // the kingdom of Aksum
	// R-097: colonies and kingdoms before today's country and flag.
	'X-HIP': ['US'], // the Kingdom of Hawaii
	'X-SKD': ['MY'], // the Raj of Sarawak
	'X-VID': ['VI'], // the Danish West Indies
	'X-ERT': ['ER'], // Italian Eritrea
	'X-SOR': ['SO'], // Italian Somaliland
	'X-GYB': ['GY'], // British Guiana
	'X-PRP': ['PR'], // Spanish Puerto Rico
	'X-MLC': ['ML', 'NE'], // the Mali and Songhay empires, the Niger Bend
	'X-NGC': ['NG', 'BJ', 'TG', 'GH'], // the Guinea coast (R-024, Hogendorn and Johnson)
	'X-CNB': ['CN'], // Yunnan's cowries (R-024, Peng)
	'X-ISV': ['IS'], // R-144
	'X-MBV': ['CA', 'US'], // the Hudson's Bay Company's lands and the Columbia (R-144)
	'X-LBN': ['GB'], // R-147
	'X-GBV': ['GB'], // R-191
	'X-USR': ['US'], // R-191
	'X-USP': ['US'], // R-191
	'X-UST': ['US'], // R-191
	'X-ETS': ['ET'], // R-146
	'X-NGM': ['NG'], // R-146
	'X-UGC': ['UG'], // R-166
	'X-SNG': ['SN', 'MR', 'ML'], // R-166
	'X-VAT': ['US'], // R-142
	'X-MDT': ['US'], // R-142
	'X-NFC': ['CA'], // R-175
	'X-JPS': ['JP'], // R-143
	// R-140
	'X-MAM': ['MA'],
	'X-MAF': ['MA'],
	'X-LRL': ['LR'],
	'X-ZAT': ['ZA'],
	'X-AOZ': ['AO', 'CD', 'CG'], // the Kingdom of Kongo
	'X-CHZ': ['CH'],
	'X-XGH': ['RU', 'UA', 'KZ'], // the lower Volga, the Crimea and the steppe
	// R-166
	'X-XIS': ['PK', 'IN', 'AF'],
	'X-XWS': ['IN', 'PK'],
	'X-XTT': ['UZ', 'IR', 'AF', 'TM', 'TJ'],
	'X-XSH': ['UZ', 'TJ', 'TM', 'AF'],
	'X-NVD': ['RU'],
	'X-XGZ': ['MM'],
	'X-XKH': ['LK'],
	'X-CNO': ['CN'],
	'X-AFB': ['AF', 'TJ', 'UZ'],
	'X-PKJ': ['PK'],
	'X-XEE': ['GB'],
	'X-XSC': ['GB', 'NL', 'DK'],
	'X-KRC': ['KP', 'KR'],
	'X-MMP': ['MM'],
	'X-YEH': ['YE'],
	'X-YES': ['YE'],
	'X-YER': ['YE'],
	'X-MMA': ['MM'],
	'X-CNS': ['CN'],
	'X-THC': ['TH'],
	'X-JPK': ['JP'],
	'X-XAL': ['GR', 'TR', 'SY', 'IQ', 'IR', 'EG'], // Alexander's empire
	'X-TDT': ['TD'],
	'X-NGK': ['NG', 'TD'],
	'X-XIG': ['AF', 'IN', 'PK'],
	'X-INZ': ['IN'],
	'X-INU': ['IN'],
	'X-UAC': ['UA'],
	'X-XYU': ['AF', 'TJ', 'UZ'],
	'X-XMD': ['UZ', 'KG', 'KZ'],
	'X-XEK': ['CN', 'KG', 'KZ'], // R-175
	'X-XBD': ['MN', 'CN'],
	'X-XSB': ['RU'],
	'X-XKS': ['KZ'],
	'X-KGK': ['KG'],
	'X-XYP': ['CN'],
	'X-XZD': ['CN', 'KZ', 'KG'],
	'X-XDF': ['SD'],
	'X-XBR': ['ET', 'ER'],
	'X-XCO': ['ES', 'PT'],
	'X-XNB': ['JO', 'SY', 'SA'],
	'X-XMK': ['GR', 'MK'],
	'X-XKB': ['UZ', 'TJ', 'KG', 'KZ'],
	'X-XBA': ['MN', 'CN', 'KZ', 'UZ'],
	'X-XHF': ['TN', 'DZ', 'MA', 'LY'],
	'X-NOP': ['NO'],
	'X-HUA': ['HU', 'SK', 'HR', 'RO'],
	'X-DEO': ['DE'],
	'X-XMA': ['ID', 'MY'],
	'X-XIK': ['IR', 'IQ', 'AZ', 'AM', 'GE', 'TR', 'AF', 'TM'],
	'X-CNQ': ['CN'],
	'X-RSM': ['RS'],
	// R-155, R-024
	'X-LYM': ['LY'],
	// R-171
	'X-YEM': ['YE'],
	'X-DZB': ['DZ'],
	'X-SDM': ['SD'],
	'X-CNC': ['CN'],
	'X-CNE': ['CN'],
	'X-JPB': ['JP'],
	'X-MUL': ['MU', 'RE'],
	'X-XTU': ['RU'],
	'X-IDK': ['ID'],
	'X-IDB': ['ID'],
	'X-AZR': ['AZ'],
	'X-AMR': ['AM'],
	'X-AMS': ['AM'],
	'X-VNT': ['VN'],
	'X-CDK': ['CD'],
	'X-INB': ['IN'],
	'X-INL': ['IN'],
	'X-INS': ['IN'],
	'X-INJ': ['IN'],
	'X-YUL': ['YU'],
	'X-XRP': ['HR'],
	'X-ITA': ['IT'],
	'X-ITC': ['IT'],
	'X-YUK': ['YU'],
	'X-ITJ': ['HR', 'IT'], // Fiume, today’s Rijeka
	'X-TRR': ['SU'], // Comecon's bank was in Moscow (R-145)
	'X-INW': ['IN', 'BD'], // Bengal and Orissa's cowries (R-089)
	'X-IEB': ['IE', 'GB'], // early Irish cattle money, Ireland and Northern Ireland (R-089)
	'X-XOX': ['GR'], // Homer to Solon (R-089)
	'X-XRB': ['IT'], // early Rome's cattle fines (R-181)
	'X-GBB': ['GB'], // Welsh law's cow (R-181)
	'X-GBK': ['GB'], // the laws of the Brets and Scots (R-181)
	'X-ISG': ['IS'], // Iceland's cow-value (R-181)
	'X-INX': ['IN', 'PK'], // the Vedas' and the law books' cow (R-181)
	'X-IRO': ['IR'], // the Vendidad's ox, under the Sasanians (R-181)
	'X-DEY': ['DE'], // the Saxons' year-old ox (R-181)
	'X-HUD': ['HU', 'SK', 'RO', 'HR'], // the kingdom of Hungary
	'X-IRT': ['IR'], // Safavid, Afsharid, Zand and Qajar Iran
	'X-EGB': ['EG'], // pharaonic Egypt
	'X-EGG': ['EG'], // pharaonic Egypt
	'X-EGA': ['EG', 'SY', 'LB', 'PS', 'IL', 'JO', 'SA'], // the Mamluk sultanate
	'X-XAD': ['IQ', 'IR', 'SY', 'EG', 'SA', 'JO', 'LB', 'PS', 'IL', 'KW', 'YE'], // the Abbasid caliphate
	'X-XAH': ['IQ', 'IR', 'SY', 'EG', 'SA', 'JO', 'LB', 'PS', 'IL', 'KW', 'YE'], // the Abbasid caliphate
	'X-EGM': ['EG', 'SY', 'LB', 'PS', 'IL', 'JO', 'SA', 'YE'], // the Ayyubids and the Mamluks
	'X-EGF': ['EG', 'TN', 'LY', 'DZ', 'SY', 'LB', 'PS', 'IL', 'JO', 'SA'], // the Fatimid caliphate
	'X-TNC': ['TN', 'LY', 'DZ', 'ES', 'IT'], // Carthage, with its Spanish, Sicilian and Sardinian mints
	'X-MXC': ['MX', 'GT', 'BZ', 'SV', 'HN', 'NI'], // Mesoamerica
	'X-CRM': ['CR'], // R-136: the Spanish province
	'X-MXQ': ['MX'], // R-136: goods that were money
	'X-MXH': ['MX'],
	'X-BOC': ['BO'],
	'X-PYH': ['PY', 'AR'],
	'X-CLT': ['CL'],
	'X-COT': ['CO'],
	'X-BBS': ['BB'],
	'X-AGS': ['AG', 'KN', 'MS'],
	'X-USB': ['US'],
	'X-ECQ': ['EC'],
	'X-COQ': ['CO'],
	'X-MAI': ['US'],
	'X-USK': ['US'],
	'X-USL': ['US'],
	'X-USY': ['US'],
	'X-VER': ['VE'],
	'X-BRA': ['BR'],
	'X-BRP': ['BR'],
	'X-USH': ['US'],
	'X-USS': ['US'],
	'X-USM': ['US'],
	'X-USF': ['US'],
	'X-BRK': ['BR'],
	'X-USW': ['US'], // New England, New Netherland and New York
	'X-XCD': ['US'], // R-092: the Confederate States
	'X-XCA': ['GT', 'SV', 'HN', 'NI', 'CR'], // R-136: the Federal Republic of Central America
	'X-USC': ['US'], // R-093: the Continental Congress
	'X-USN': ['US'], // R-093: the states, under Congress's guarantee
	'X-FRA': ['FR'], // R-094: revolutionary France
	'X-FRM': ['FR'], // R-094: the Directory
	'X-NYC': ['US'], // the Province of New York
	'X-INV': ['IN'], // R-024: early medieval North India (Deyell)
	'X-AFS': ['AF', 'PK'],
	'X-INC': ['IN'],
	'X-IND': ['IN'],
	'X-BBC': ['BB'], // R-076: the British West Indies, McCusker's tables
	'X-JMC': ['JM'],
	'X-AGC': ['AG'],
	'X-KNC': ['KN'],
	'X-KNN': ['KN'],
	'X-GDC': ['GD'],
	'X-BMC': ['BM'],
	'X-MSC': ['MS'], // R-076: Chalmers only
	'X-DMC': ['DM'],
	'X-VGC': ['VG'],
	'X-VCC': ['VC'],
	'X-LCC': ['LC'],
	'X-TTC': ['TT'],
	'X-BSC': ['BS'],
	'X-PAC': ['US'], // the Province of Pennsylvania
	'X-VAC': ['US'], // the Colony of Virginia
	'X-ATP': ['AT'], // Vienna and the Habsburg lands
	'X-DKM': ['DK', 'NO'], // Denmark–Norway
	'X-DEA': ['DE'], // R-024: Cologne
	'X-DEF': ['DE'], // R-024: Frankfurt
	'X-RUA': ['RU'], // R-024: Russian assignats
	'X-ESN': ['ES'], // R-024: Navarre
	'X-ITP': ['IT'], // R-024: Pisa
	'X-ROW': ['RO'], // Wallachia
	'X-BEB': ['BE', 'NL'], // the Duchy of Brabant
	'X-SED': ['SE', 'FI'], // Sweden–Finland
	'X-DES': ['DE'], // Frankfurt, Bavaria, Baden, Württemberg, Hohenzollern
	'X-ITN': ['IT'], // the Kingdom of the Two Sicilies
	'X-ITO': ['IT'], // the Kingdom of Sicily (R-122)
	// R-138
	'X-PLK': ['PL'],
	'X-ITD': ['IT'],
	'X-EGR': ['EG'],
	// R-137
	'X-XGA': ['GR'],
	'X-XGK': ['GR'],
	'X-XTY': ['LB', 'IL', 'PS'], // Tyre, and Jerusalem, where it paid the Temple tax
	'X-XAK': ['MA', 'ES', 'DZ', 'TN'],
	'X-XCB': ['IL', 'LB', 'PS'],
	'X-XVT': ['ES', 'PT'],
	// R-130
	'X-DEI': ['DE', 'AT', 'CZ'], // the Holy Roman Empire
	'X-DEL': ['DE'],
	'X-NLL': ['NL'],
	'X-CZG': ['CZ'],
	'X-PLT': ['PL'], // the Teutonic Order's state: Marienburg, Danzig, Thorn
	'X-XAM': ['MA', 'ES', 'DZ', 'MR'],
	'X-INY': ['IN'],
	// R-120: the Papal States, the Kingdom of Sardinia, Lombardy–Venetia, the Knights' Malta, Danzig
	'X-ITR': ['IT'],
	'X-ITH': ['IT'],
	'X-ITS': ['IT'],
	'X-ITK': ['IT'],
	'X-ITE': ['IT'],
	'X-ITT': ['IT'],
	'X-ITV': ['IT'],
	'X-MTS': ['MT'],
	'X-PLD': ['PL'],
	'X-PLF': ['PL'],
	'X-BEG': ['BE', 'NL', 'FR'], // Flanders: Belgium, Zeeland Flanders, French Flanders
	'X-ESB': ['ES'], // Catalonia
	'X-ESV': ['ES'], // the Kingdom of Valencia
	'X-ESY': ['ES'], // Majorca
	'X-ITG': ['IT'], // the Republic of Genoa
	'X-ITM': ['IT'], // the Duchy of Milan
	'X-MAC': ['US'],
	'X-CTC': ['US'],
	'X-RIC': ['US'],
	'X-NHC': ['US'],
	'X-NJC': ['US'],
	'X-DEC': ['US'],
	'X-MDC': ['US'],
	'X-NCC': ['US'],
	'X-SCC': ['US'],
	'X-GAC': ['US'],
	'X-XPD': ['IR', 'TR', 'IQ', 'EG'], // the Achaemenid empire, Persia at its heart
	'X-XSN': ['IR', 'IQ'], // the Sasanian empire
	'X-XLY': ['TR'], // Lydia, in western Anatolia
	'X-XLS': ['TR'], // its silver (R-182)
	'X-XTP': ['LB'], // Tyre (R-184)
	'X-XSI': ['LB'], // Sidon (R-184)
	'X-XBY': ['LB'], // Byblos (R-184)
	'X-XAW': ['SY'], // Arwad (R-184)
	'X-XCI': ['TR'], // the Persian governors' silver at Tarsus, in southern Turkey (R-182)
	'X-XLC': ['TR'], // Lycia, in south-western Turkey (R-182)
	'X-XKN': ['TR'], // Caunus, in south-western Turkey (R-182)
	'X-XHE': ['TR'], // Caria (R-182)
	'X-XPS': ['IR', 'TR', 'IQ', 'EG'], // the Achaemenid empire, as the daric
	'X-XSE': ['SY', 'IQ', 'IR', 'TR', 'LB'], // the Seleucid empire
	'X-XPA': ['IR', 'IQ', 'TM'], // the Parthian empire
	'X-INA': ['IN', 'PK', 'BD', 'NP'], // the Ganges valley and the north-west
	'X-XFF': ['IT'], // Florence
	'X-XFL': ['IT'],
	'X-XLT': ['FR'], // the kingdom of France
	'X-XRG': ['DE'], // the Rhineland electors
	'X-XSD': ['ES', 'MX', 'PE', 'BO', 'GT', 'SV', 'HN', 'NI', 'CR'], // Spain, and its mints at Mexico City, Lima, Potosí and Guatemala
	'X-XTF': ['IT'], // Tuscany
	'X-XVD': ['IT'], // Venice
	'X-XVL': ['IT'],
	'X-MMS': ['MM'], // R-139
	// R-139
	'X-DEB': ['DE'],
	'X-CHG': ['CH'],
	'X-CHR': ['CH'], // Geneva
	'X-IDV': ['ID'], // Java
	'X-IDG': ['ID'],
	'X-SEM': ['SE', 'FI'], // R-139: Sweden, with Finland
	'X-PTL': ['PT'], // R-139 (FILED_UNDER)
	'X-AMT': ['TR', 'AM'], // Cilicia lies in Turkey; the kingdom was Armenian (R-139)
	'X-XTA': ['TR'], // the Empire of Trebizond, on Turkey's Black Sea coast (R-139)
	'X-BDT': ['BD', 'IN'] // the Bengal Sultanate: Bangladesh and West Bengal (R-139)
};

/**
 * The place a currency belonged to, when narrower than (or other than) the country it is filed
 * under: the city, region, colony or realm, as sources name it. The documentation grade
 * (doc-score.ts) counts it as naming where the currency was used. From the notes on FILED_UNDER
 * above and the catalog's aliases.
 */
export const PLACES: Record<string, string[]> = {
	'X-NSC': ['Nova Scotia', 'Halifax'], // R-129
	'X-NSD': ['Nova Scotia', 'Halifax'],
	'X-PEC': ['Prince Edward Island'],
	'X-AUC': ['New South Wales', 'Sydney', 'Port Jackson'],
	'X-XCA': ['Central America', 'Centro de América', 'New Guatemala'], // R-136
	'X-CRM': ['Cartago'],
	'X-MAF': ['Fez', 'Marrakesh'],
	'X-MXQ': ['Aztec Empire'],
	'X-MXH': ['Oaxaca', 'Guerrero'],
	'X-BOC': ['Potosí'],
	'X-CLT': ['Chiloé', 'Calbuco'],
	'X-COT': ['Tunja', 'Santafé'],
	'X-AGS': ['Leeward Islands'],
	'X-USB': ['California'],
	'X-ECQ': ['Quijos', 'Baeza', 'Napo'],
	'X-COQ': ['Pasto', 'Nariño'],
	'X-MAI': ['Massachusetts Bay'],
	'X-USK': ['Ohio country'],
	'X-USL': ['Upper Louisiana', 'Illinois Country', 'St. Louis'],
	'X-USY': ['Klamath River'],
	'X-VER': ['Caracas', 'Margarita'],
	'X-BRA': ['Rio de Janeiro', 'Bahia'],
	'X-BRP': ['Maranhão', 'Piauí'],
	'X-USH': ['Creek (Muscogee) country'],
	'X-USS': ['South Carolina', 'Cherokee country'],
	'X-USM': ['Chumash country', 'Santa Barbara Channel'],
	'X-USF': ['State of Franklin', 'Washington District'],
	'X-BRK': ['Pará', 'Belém'],
	'X-CWP': ['Curaçao', 'Curaçou'],
	'X-CAL': ['New France', 'Nouvelle-France', 'Quebec', 'Québec', 'Montreal', 'Lower Canada'],
	'X-ARC': ['Buenos Aires', 'Buenos Ayres'],
	'X-SRC': ['Surinam', 'Paramaribo', 'Dutch Guiana'],
	'X-TXD': ['Texas'],
	'X-VNQ': ['Annam', 'Tonkin', 'Cochinchina'], // R-124
	'X-UZB': ['Bukhara', 'Бухар'],
	'X-UZV': ['Khiva', 'Хив'],
	'X-UZQ': ['Kokand', 'Khokand'],
	'X-INO': ['Hyderabad'], // R-119
	'X-LYM': ['Tripolitania'], // R-155
	// R-171
	'X-DZB': ['Algiers', 'Alger'],
	'X-SDM': ['Omdurman', 'Khartoum'],
	'X-CNE': ['Manchuria', 'Changchun', 'Mukden', 'Shenyang'],
	'X-JPB': ['Okinawa', 'Ryukyu'],
	'X-MUL': ['Isle de France', 'Île de France', 'Bourbon'],
	'X-XTU': ['Tuva', 'Кызыл', 'Тува'],
	'X-IDK': ['Riau'],
	'X-IDB': ['West Irian', 'West New Guinea', 'Papua'],
	'X-CDK': ['Katanga'], // R-024
	'X-MDK': ['Transnistria', 'Pridnestrovie'], // R-162
	'X-MDR': ['Transnistria', 'Pridnestrovie'],
	'X-SOH': ['Somaliland'], // R-165
	'X-INB': ['Kutch', 'Cutch'],
	'X-INL': ['Travancore'],
	'X-INS': ['Baroda'],
	'X-INJ': ['Kashmir', 'Jammu'],
	'X-YUL': ['Trieste', 'Istria'],
	'X-XRP': ['Ragusa', 'Dubrovnik'],
	'X-ITA': ['Parma'],
	'X-ITC': ['Modena'],
	'X-ITJ': ['Fiume'],
	'X-TZS': ['Zanzibar'],
	'X-TZZ': ['Zanzibar'],
	'X-XTB': ['Tibet'],
	'X-XTS': ['Tibet'],
	'X-XAR': ['Athens', 'Attica'],
	'X-RUS': ['Сибирь'], // R-079: Pogrebetsky writes in Russian
	'X-XEP': ['England'],
	'X-XFD': ['Francia'],
	'X-XMS': ['Francia'],
	'X-XUD': ['Damascus'],
	'X-RUG': ["Kievan Rus'", 'Novgorod'],
	'X-RUK': ["Kievan Rus'", 'Novgorod'],
	'X-INT': ['Delhi'],
	'X-IND': ['Delhi'],
	'X-INC': ['Gujarat'],
	'X-ETA': ['Aksum'],
	'X-HIP': ['Hawaii'],
	'X-SKD': ['Sarawak'],
	'X-VID': ['Danish West Indies'],
	'X-SOR': ['Somaliland'],
	'X-GYB': ['British Guiana'],
	'X-MLC': ['Niger Bend', 'Songhay'],
	'X-NGC': ['Guinea coast'],
	'X-UGC': ['Buganda'],
	'X-SNG': ['Senegal valley', 'Trarza', 'Brakna'],
	'X-XSK': ['China', 'Japan'],
	'X-CNB': ['Yunnan'],
	'X-INW': ['Bengal', 'Orissa'],
	'X-XOX': ['Athens', 'Attica'],
	'X-XRB': ['Rome', 'Latium'],
	'X-GBB': ['Wales', 'Gwynedd'],
	'X-GBK': ['Scotland', 'Alba'],
	'X-IRO': ['Persia', 'Sasanian Empire'],
	'X-DEY': ['Saxony', 'Westphalia', 'Eastphalia', 'Angria'],
	'X-TNC': ['Carthage'],
	'X-MXC': ['Mesoamerica'],
	'X-USW': ['New England', 'New Netherland', 'New York'],
	'X-XCD': ['Confederate States', 'Confederacy'],
	'X-NYC': ['New York'],
	'X-PAC': ['Pennsylvania'],
	'X-VAC': ['Virginia'],
	'X-ATP': ['Vienna'],
	'X-DEA': ['Cologne'],
	'X-DEF': ['Frankfurt'],
	'X-DES': ['Frankfurt', 'Bavaria', 'Baden', 'Württemberg'],
	'X-ESN': ['Navarre'],
	'X-ITP': ['Pisa'],
	'X-PLK': ['Kraków'], // R-138
	'X-ITD': ['Piedmont', 'Savoy'],
	'X-EGR': ['Roman Egypt', 'Alexandria'],
	'X-XGA': ['Aegina'], // R-137
	'X-XGK': ['Corinth'],
	'X-XTY': ['Tyre'],
	'X-XCB': ['Jerusalem', 'Crusader'],
	'X-XVT': ['Visigothic Kingdom', 'Hispania'],
	'X-DEI': ['Holy Roman Empire'],
	'X-DEL': ['Lübeck'],
	'X-NLL': ['Dutch Republic'],
	'X-CZG': ['Bohemia'],
	'X-PLT': ['Teutonic Order', 'Prussia'],
	'X-INY': ['Vijayanagar'],
	'X-ROW': ['Wallachia'],
	'X-BEB': ['Brabant'],
	'X-ITN': ['Two Sicilies', 'Naples'],
	'X-ITO': ['Sicily'],
	'X-ITR': ['Papal States', 'Rome'],
	'X-ITH': ['Papal States', 'Rome'],
	'X-ITS': ['Sardinia', 'Piedmont'],
	'X-ITK': ['Lombardy', 'Venetia', 'Kingdom of Italy'],
	'X-ITE': ['Venice', 'Venetia', 'Lombardy'],
	'X-ITT': ['Tuscany'],
	'X-ITV': ['Lombardy', 'Venetia'],
	'X-MTS': ['Malta'],
	'X-PLD': ['Danzig'],
	'X-PLF': ['Danzig'],
	'X-ITB': ['Lucca'],
	'X-ITF': ['Lucca'],
	'X-MYN': ['North Borneo'],
	'X-DEN': ['Holy Roman Empire'],
	'X-BEG': ['Flanders'],
	'X-ESB': ['Catalonia'],
	'X-ESV': ['Valencia'],
	'X-ESY': ['Majorca', 'Mallorca'],
	'X-ITG': ['Genoa'],
	'X-ITM': ['Milan'],
	'X-XPD': ['Persia'],
	'X-XPS': ['Persia'],
	'X-XLY': ['Lydia'],
	'X-XLS': ['Lydia'],
	'X-XCI': ['Tarsus', 'Cilicia'],
	'X-XLC': ['Lycia'],
	'X-XKN': ['Caunus', 'Caria'],
	'X-XHE': ['Caria', 'Halicarnassus'],
	'X-XTP': ['Tyre'],
	'X-XSI': ['Sidon'],
	'X-XBY': ['Byblos'],
	'X-XAW': ['Arwad'],
	'X-XPA': ['Parthia'],
	'X-INA': ['Ganges'],
	'X-XFF': ['Florence'],
	'X-XRG': ['Rhineland'],
	'X-XTF': ['Tuscany'],
	'X-XVD': ['Venice'],
	'X-AGC': ['Antigua'],
	'X-KNN': ['Nevis'],
	'X-KNC': ['St Christopher', 'St Kitts', 'Saint Kitts'],
	'X-VGC': ['Virgin Islands', 'Tortola'],
	'X-MMS': ['Burma', 'Ava', 'Mandalay'], // R-139
	'X-DEB': ['Bremen'], // R-139
	'X-CHG': ['Geneva'],
	'X-CHR': ['Geneva'],
	'X-IDV': ['Java', 'Batavia'],
	'X-IDG': ['Batavia', 'Dutch East Indies'],
	'X-SEM': ['Sweden', 'Finland'], // R-139
	'X-PTL': ['Portugal'], // R-139 (PLACES)
	'X-AMT': ['Cilicia', 'Sis'], // R-139
	'X-XTA': ['Trebizond'], // R-139
	'X-BDT': ['Bengal', 'Gaur', 'Sonargaon'] // R-139
};

/** Every former name of `territory`. */
export const formerNames = (territory: string): string[] =>
	(FORMER_NAMES[territory] ?? []).flatMap((e) => e.names);

/**
 * Currencies once divided into other than hundredths: the units (format/subunits.ts), the
 * subdivision as the source states it, and the first and last years (undefined: from the
 * currency's first year, or to its last). A currency whose units changed has a period for each.
 * A period may cite several sources; the first is the one the converter shows.
 * Currencies whose article doesn't state their own subdivision are left out.
 */
export interface PreDecimalPeriod {
	from?: Year;
	until?: Year;
	system: SubunitSystem;
	subdivision: string;
	/** The source shown first, then any others that support it. */
	cite: Citation | Citation[];
}
const TWELVE = '£1 = 20 shillings = 240 pence';
const THALER_SIGNS = ['rthlr.', 'rthlr', 'rtl.', 'rtl', 'thlr.', 'thlr', 'tlr.', 'tlr'];
const ANNAS = '1 rupee = 16 annas = 192 pies';
export const PRE_DECIMAL: Record<string, PreDecimalPeriod | PreDecimalPeriod[]> = {
	...Object.fromEntries(
		Object.entries(OLDER_LSD).map(([id, cite]) => [
			id,
			{ system: SUBUNITS.lsd, subdivision: TWELVE, cite }
		])
	),
	// The Tokugawa gold units, throughout the ryō's life (R-038).
	'X-JPR': {
		system: SUBUNITS.ryo,
		subdivision: '1 ryō = 4 bu = 16 shu',
		cite: wiki(
			'Tokugawa coinage',
			'One Ryō was worth 4 Bu, 16 Shu, or 4,000 Mon (a cheap copper coin).'
		)
	},
	// ── Older systems (R-074). The signs (s, d, sgr, pf, sk) are the usual abbreviations, for
	// display and typing; how each was written in its own time is R-059's question. ──
	'X-XLT': {
		system: SUBUNITS.sous,
		subdivision: '1 livre = 20 sous = 240 deniers',
		cite: wiki(
			'Livre tournois',
			'The livre tournois was, in common with the original livre of Charlemagne, divided into 20 sols (sous after 1715), each of which was divided into 12 deniers.'
		)
	},
	// To 1805: "supplanted … by the Italian lira of the Napoleonic Kingdom of Italy in 1806".
	'X-XVL': {
		until: 1805,
		system: SUBUNITS.soldi,
		subdivision: '1 lira = 20 soldi = 240 denari',
		cite: wiki('Venetian lira', [
			'with the lira subdivided into 20 soldi, each of 12 denari.',
			'The Venetian lira piccola was supplanted in the 19th century by the Italian lira of the Napoleonic Kingdom of Italy in 1806'
		])
	},
	'X-XFL': {
		system: SUBUNITS.soldi,
		subdivision: '1 lira = 20 soldi = 240 denari',
		cite: wiki(
			'Tuscan lira',
			'It was subdivided into 20 soldi, each of 3 quattrini or 12 denari (singular: soldo, quattrino, denaro).'
		)
	},
	'X-CRM': {
		system: {
			main: 'pesos',
			units: [{ name: 'real', plural: 'reales', sign: 'r', also: ['rs', 'rl', 'rls'], per: 8 }],
			prefixes: ['ps.', 'ps', 'p.']
		},
		subdivision: '1 peso = 8 reales de cacao',
		cite: read(
			'Chacón Hidalgo, M. (2008). “El cacao como moneda en Costa Rica en el siglo XVIII”. Diálogos, special number, p. 738',
			'https://revistas.ucr.ac.cr/index.php/dialogos/article/view/31194',
			'el real como unidad mínima y el peso como máxima, compuesto por 8 reales de cacao'
		)
	},
	// The real de plata. Spain itself also counted in reales of other kinds from 1642.
	'X-XSD': {
		system: {
			main: 'dollars',
			units: [{ name: 'real', plural: 'reales', sign: 'r', also: ['rs', 'rl', 'rls'], per: 8 }],
			prefixes: ['ps.', 'ps', 'p.']
		},
		subdivision:
			'1 dollar = 8 reales (in Spain from 1642 also 10 reales provinciales, later 20 reales de vellón)',
		cite: wiki('Spanish dollar', [
			'The dollar or peso was divided into eight reales in Spanish Latin America until the 19th century',
			'Until 1642: $1 = 8 reales, subsequently called reales nacionales',
			'From 1642: $1 = 10 reales provinciales',
			'From 1737: $1 = 20 reales de vellón'
		])
	},
	'X-DET': [
		{
			until: 1820,
			system: {
				main: 'thalers',
				units: [
					{ name: 'groschen', plural: 'groschen', sign: 'gr', also: ['ggr'], per: 24 },
					{ name: 'pfennig', plural: 'pfennige', sign: 'pf', also: ['pfennigs'], per: 12 }
				],
				prefixes: THALER_SIGNS
			},
			subdivision: '1 thaler = 24 groschen = 288 pfennige, in Brandenburg',
			cite: wiki(
				'Prussian thaler',
				'Until 1821, the thaler was subdivided in Brandenburg into 24 Groschen, each of 12 Pfennige.'
			)
		},
		{
			from: 1821,
			system: {
				main: 'thalers',
				units: [
					{
						name: 'silbergroschen',
						plural: 'silbergroschen',
						sign: 'sgr',
						also: ['gr', 'groschen'],
						per: 30
					},
					{ name: 'pfennig', plural: 'pfennige', sign: 'pf', also: ['pfennigs'], per: 12 }
				],
				prefixes: THALER_SIGNS
			},
			subdivision: '1 thaler = 30 silver groschen = 360 pfennige',
			cite: wiki(
				'Prussian thaler',
				"Prussia's currency was unified in 1821, with the Thaler subdivided into 30 Silbergroschen, each of 12 Pfennige."
			)
		}
	],
	// R-130
	'X-DEL': {
		system: {
			main: 'marks',
			units: [
				{ name: 'schilling', plural: 'schilling', sign: 'ß', also: ['schillings', 's'], per: 16 },
				{ name: 'pfennig', plural: 'pfennig', sign: 'pf', also: ['pfennige', 'pfennigs'], per: 12 }
			],
			prefixes: ['mk. lüb.', 'mk lüb.', 'mk.', 'mk']
		},
		subdivision: '1 mark = 16 schilling = 192 pfennig',
		cite: doc('dewiki-luebische-mark', '1 Mark lübisch = 16 Schilling = 48 Witten = 192 Pfennige')
	},
	'X-PLT': {
		system: {
			main: 'marks',
			units: [
				{ name: 'schilling', plural: 'schilling', sign: 'sch', also: ['schillings', 's'], per: 60 },
				{ name: 'pfennig', plural: 'pfennig', sign: 'pf', also: ['pfennige', 'pfennigs'], per: 12 }
			],
			prefixes: ['mk']
		},
		subdivision: '1 mark = 60 schilling = 720 pfennig',
		cite: doc('foltz-1912', 'galt die Mark gleich 60 Schilling zu 12 Pfennig')
	},
	'X-THS': {
		until: 1896,
		system: {
			main: 'baht',
			units: [
				{ name: 'fueang', plural: 'fueang', sign: 'fueang', also: ['เฟื้อง'], per: 8 },
				{ name: 'at', plural: 'at', sign: 'at', also: ['อัฐ', 'att'], per: 8 }
			],
			prefixes: ['฿']
		},
		subdivision: '1 baht = 8 fueang = 64 at',
		cite: wiki(
			'Thai baht',
			'The baht was then decimalised in 1897, before which the baht was divided into 8 fueang'
		)
	},
	'X-DEH': {
		system: {
			main: 'marks',
			units: [
				{ name: 'schilling', plural: 'schilling', sign: 'ß', also: ['schillings', 's'], per: 16 },
				{ name: 'pfennig', plural: 'pfennig', sign: 'pf', also: ['pfennige', 'pfennigs'], per: 12 }
			],
			prefixes: ['mrk. b.', 'mrk.', 'm. bco.', 'mk bco', 'm.b.', 'mk']
		},
		subdivision: '1 mark banco = 16 schilling = 192 pfennig',
		cite: wiki('Hamburg mark', 'Each mark was divided into 16 schilling, each of 12 pfennig.')
	},
	'X-DKR': {
		system: {
			main: 'rigsdaler',
			units: [{ name: 'skilling', plural: 'skilling', sign: 'sk', also: ['skillings'], per: 96 }],
			prefixes: ['rd.', 'rd', 'rbd.', 'rbd', 'rdl.', 'rdl']
		},
		subdivision: '1 rigsdaler = 96 skilling',
		cite: wiki('Danish rigsdaler', [
			'96 skilling made one rigsbankdaler',
			'Thus, there were 96 skilling rigsmønt to the rigsdaler.'
		])
	},
	'X-SER': {
		until: 1854,
		system: {
			main: 'riksdaler',
			units: [
				{
					name: 'skilling',
					plural: 'skilling',
					sign: 'sk',
					also: ['skillings', 'schilling'],
					per: 48
				},
				{ name: 'rundstycke', plural: 'rundstycken', sign: 'rst', per: 12 }
			],
			prefixes: ['rdr.', 'rdr', 'rd.', 'rd']
		},
		subdivision: '1 riksdaler = 48 skilling = 576 rundstycken, for each kind of riksdaler',
		cite: [
			wiki('Swedish riksdaler', [
				'The new currency was based on the riksdaler subdivided into 48 skilling',
				'with each skilling further subdivided into 12 rundstycken.',
				'One riksdaler specie was equal to 4 riksdaler riksmynt, each of which was divided into 100 öre.'
			]),
			// The ordinance of 1776 divided every riksdaler, so the Debt Office's riksgälds one too.
			doc('svwiki-skilling', [
				'där det stadgades att varje riksdaler skulle fördelas i 48 skillingar och varje skilling i 12 rundstycken.',
				'Först 1799 slogs riksgäldspolletter med den åsatta valören skilling.'
			])
		]
	},
	'X-NOR': {
		system: {
			main: 'speciedaler',
			units: [{ name: 'skilling', plural: 'skilling', sign: 'sk', also: ['skillings'], per: 120 }],
			prefixes: ['spd.', 'spd', 'sp.']
		},
		subdivision: '1 speciedaler = 120 skilling',
		cite: wiki(
			'Norwegian rigsdaler',
			'However Norway retained the system even after its union with Sweden, renaming the specie coin as the Speciedaler but still divided into 120 skillings.'
		)
	},
	'X-OTK': {
		system: {
			main: 'kuruş',
			units: [{ name: 'para', plural: 'para', sign: 'pa', also: ['paras'], per: 40 }]
		},
		subdivision: '1 kuruş = 40 para (or 120 akçe)',
		cite: wiki(
			'Kuruş',
			'the kuruş was the standard unit of currency within the Ottoman Empire, and was subdivided into 40 para or 120 akçe.'
		)
	},
	'X-OTL': {
		system: {
			main: 'lira',
			units: [
				{
					name: 'kuruş',
					plural: 'kuruş',
					sign: 'kr',
					also: ['kurus', 'piastre', 'piastres', 'pt'],
					per: 100
				},
				{ name: 'para', plural: 'para', sign: 'pa', also: ['paras'], per: 40 }
			],
			prefixes: ['l.t.', 'lt']
		},
		subdivision: '1 lira = 100 kuruş (piastres) = 4,000 para',
		cite: wiki('Ottoman lira', [
			'with the piastre continuing to circulate as a subdivision of the lira, with 100 piastres = 1 lira.',
			'The para also continued to be used, with 40 para = 1 piastre.'
		])
	},
	// To 1857: decimalised by the Vienna coinage treaty of 1857, the new gulden of 100 kreuzer
	// "introduced in 1858" (German Wikipedia), its coins dated from 1858 (R-074).
	'X-AHG': {
		until: 1857,
		system: {
			main: 'gulden',
			units: [
				{ name: 'kreuzer', plural: 'kreuzer', sign: 'kr', also: ['xr', 'kreuzers'], per: 60 },
				{ name: 'pfennig', plural: 'pfennig', sign: 'pf', also: ['pfennige'], per: 4 }
			],
			prefixes: ['fl.', 'fl', 'f.']
		},
		subdivision: '1 gulden = 60 kreuzer = 240 pfennig',
		cite: [
			wiki('Austro-Hungarian gulden', [
				'The gulden was subdivided in 60 kreuzer, each of 4 pfennig or 8 heller.',
				'The currency was decimalized in 1857, using the same names for the unit and subunit.'
			]),
			doc(
				'dewiki-gulden',
				'Er wurde 1858 aufgrund des Wiener Münzvertrages statt des Talers eingeführt'
			)
		]
	},
	NLG: {
		until: 1816,
		system: {
			main: 'guilders',
			units: [{ name: 'stuiver', plural: 'stuivers', sign: 'st', also: ['stuiver'], per: 20 }],
			prefixes: ['ƒ', 'fl.', 'fl', 'f']
		},
		subdivision: '1 guilder = 20 stuivers',
		cite: wiki('Dutch guilder', [
			'The gulden, equal to 20 stuiver or 32.6 g fine silver',
			'the stuiver had not been an official subunit of the guilder since decimalisation in 1817'
		])
	},
	// Athens's obol; the chalkoi it was divided into were 8 or 12, by city and source, so are left out.
	'X-XAR': {
		system: {
			main: 'drachmae',
			units: [
				{ name: 'obol', plural: 'obols', sign: 'ob', also: ['oboloi', 'obolus', 'oboli'], per: 6 },
				{
					name: 'chalkous',
					plural: 'chalkoi',
					sign: 'ch',
					also: ['chalkoi', 'chalcus', 'chalci', 'coppers'],
					per: 8
				}
			],
			prefixes: ['𐅂', '𐅻']
		},
		// Athens's eight chalkoi; other cities had twelve.
		subdivision: '1 drachma = 6 obols = 48 chalkoi, at Athens',
		cite: [
			wiki('Ancient drachma', [
				'the name obol was used to describe a coin that was one-sixth of a drachma.',
				'6 oboloi = 1 drachma'
			]),
			wiki('Obol (coin)', [
				'In Classical Athens, obols were traded as silver coins. Six obols made up the drachma.',
				'Each obol was divisible into eight coppers ("chalcus", χαλκός, chalkós).',
				'In some other cities the obol was instead divided into twelve chalci.'
			])
		]
	},
	// Ten asses, then sixteen from about 141 BCE (astronomical -140), in sestertii of four asses
	// until the last sestertii, struck by Aurelian (270–275).
	'X-XRD': [
		{
			until: -141,
			system: {
				main: 'denarii',
				units: [{ name: 'as', plural: 'asses', sign: 'as', also: ['asses'], per: 10 }],
				prefixes: ['𐆖']
			},
			subdivision: '1 denarius = 10 asses',
			cite: wiki('Denarius', [
				'was at first tariffed at ten asses, hence its name',
				'In about 141 BC, it was re-tariffed at 16 asses'
			])
		},
		{
			from: -140,
			until: 275,
			system: {
				main: 'denarii',
				units: [
					{ name: 'sestertius', plural: 'sestertii', sign: 'HS', also: ['hs'], per: 4 },
					{ name: 'as', plural: 'asses', sign: 'as', also: ['asses'], per: 4 }
				],
				prefixes: ['𐆖']
			},
			subdivision: '1 denarius = 4 sestertii = 16 asses',
			cite: wiki('Sestertius', [
				'When the denarius was retariffed to sixteen asses (due to the gradual reduction in the size of bronze denominations), the sestertius was accordingly revalued to four asses, still equal to one quarter of a denarius.',
				'Some of the last sestertii were struck by Aurelian (270–275 AD).'
			])
		}
	],
	// The first decimal coins came on 1 April 1957 and in January 1961.
	INR: {
		until: 1956,
		system: SUBUNITS.annas,
		subdivision: ANNAS,
		cite: wiki('Anna (coin)', [
			'It was subdivided into four pices or twelve pies (thus there were 192 pies in a rupee).',
			'The anna was demonetised as a currency unit when India decimalised its currency in 1957, followed by Pakistan in 1961.'
		])
	},
	PKR: {
		until: 1960,
		system: SUBUNITS.annas,
		subdivision: ANNAS,
		cite: wiki('Pakistani rupee', [
			'Like the Indian rupee, it was originally divided into 16 annas, each of 4 pice or 12 pie.',
			'In January 1961, the currency was decimalised, with the rupee subdivided into 100 pice'
		])
	},
	GBP: {
		until: 1970,
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki('Decimal Day', [
			'Decimal Day (Irish: Lá Deachúil) was Monday 15 February 1971, when the United Kingdom and Ireland decimalised their £sd currencies of pounds, shillings, and pence.',
			'Until then, the British pound sterling (£) and the Irish pound (£) were divided into 20 shillings, each of 12 (old) pence, for a total of 240 pence.'
		])
	},
	IEP: {
		until: 1970,
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki('Decimal Day', [
			'Decimal Day (Irish: Lá Deachúil) was Monday 15 February 1971, when the United Kingdom and Ireland decimalised their £sd currencies of pounds, shillings, and pence.',
			'Until then, the British pound sterling (£) and the Irish pound (£) were divided into 20 shillings, each of 12 (old) pence, for a total of 240 pence.'
		])
	},
	FKP: {
		until: 1970,
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki('Falkland Islands pound', [
			'Initially, sterling coins circulated, in units of a pound subdivided into 20 shillings, each of 12 pence.',
			'In 1971, the pound was decimalised and subdivided into 100 (new) pence.'
		])
	},
	GIP: {
		until: 1970,
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki(
			'Gibraltar pound',
			'Gibraltar decimalised in 1971 at the same time as the UK, replacing the system of 1 pound = 20 shillings = 240 pence with one of 1 pound = 100 (new) pence.'
		)
	},
	// Jamaica's pound was sterling's coins until its dollar of 1969, worth ten of its shillings.
	'X-GBS': {
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki(
			'Pound Scots',
			'on the Carolingian monetary system of a pound divided into 20 shillings, each of 12 pence.'
		)
	},
	'X-IEO': {
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki(
			'Irish pound',
			'with an £sd system of one pound divided into twenty shillings, each of twelve silver pence.'
		)
	},
	'X-JMP': {
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki('Jamaican pound', [
			'shilling (1/–), florin (2/–), half-crown (2/6), and crown (5/–).',
			'introducing a new dollar worth 10/–, and divided into 100 cents'
		])
	},
	'X-ZAP': {
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki('South African pound', [
			'At that time sterling followed the Carolingian monetary system of a pound divided into 20 shillings, each of 12 pence.',
			'replaced by the rand in 1961 when South Africa decimalised.'
		])
	},
	// St Helena used sterling, which decimalised on 15 February 1971 (GBP).
	SHP: {
		until: 1970,
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki('Saint Helena pound', [
			'Initially, sterling coins circulated on Saint Helena, in units of a pound divided into 20 shillings, each of 12 pence.',
			'Until 1976, St. Helena used sterling currency'
		])
	},
	CYP: {
		until: 1954,
		system: SUBUNITS.piastres,
		subdivision: '£1 = 20 shillings = 180 piastres',
		cite: wiki('Cypriot pound', [
			'The Cypriot pound was initially divided into 20 shillings',
			'the Cypriot shilling was divided into 9 piastres',
			'The Cypriot pound was decimalised in 1955 at 1,000 mils'
		])
	},
	MTP: {
		until: 1971,
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki(
			'Maltese pound',
			'Until 1972, the pound was divided into 20 shillings, each of 12 pence with 4 farthings to the penny; from May 1972 it was decimalised into 100 cents, and each cent into 10 mils.'
		)
	},
	MTL: {
		until: 1971,
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki(
			'Maltese pound',
			'Until 1972, the pound was divided into 20 shillings, each of 12 pence with 4 farthings to the penny; from May 1972 it was decimalised into 100 cents, and each cent into 10 mils.'
		)
	},
	'X-AUP': {
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki(
			'Australian pound',
			'Like other £sd currencies, it was subdivided into 20 shillings (denoted by s), each of which was subdivided into 12 pence (denoted by d).'
		)
	},
	'X-NZP': {
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki(
			'New Zealand pound',
			'Like the pound sterling, it was subdivided into 20 shillings (abbreviation s or /) each of 12 pence (symbol d).'
		)
	},
	'X-NGP': {
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki('Nigerian pound', 'The pound was subdivided into 20 shillings, each of 12 pence')
	},
	'X-XWP': {
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki(
			'British West African pound',
			'It was equal to one pound sterling and was similarly subdivided into 20 shillings, each of 12 pence.'
		)
	},
	'X-GHN': {
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki('Ghanaian pound', 'It was subdivided into 20 shillings, each of 12 pence.')
	},
	'X-GMP': {
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki(
			'Gambian pound',
			'1 pound was made up of 20 shillings (symbol: "s" or "/–"), each shilling consisting of 12 pence'
		)
	},
	'X-MWP': {
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki('Malawian pound', 'The pound was subdivided into 20 shillings, each of 12 pence.')
	},
	'X-RHP': {
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki('Rhodesian pound', 'It was subdivided into 20 shillings, each of 12 pence.')
	},
	'X-RNP': {
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki(
			'Rhodesia and Nyasaland pound',
			'It was subdivided into 20 shillings, each of 12 pence.'
		)
	},
	'X-SRP': {
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki(
			'Southern Rhodesian pound',
			'The pound was subdivided into 20 shillings, each of 12 pence.'
		)
	},
	'X-ZMP': {
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki('Zambian pound', 'It was subdivided into 20 shillings, each of 12 pence.')
	},
	'X-BSP': {
		system: SUBUNITS.lsd,
		subdivision: TWELVE,
		cite: wiki(
			'Bahamian pound',
			'It was equivalent to the pound sterling and was divided into 20 shillings, each of 12 pence.'
		)
	}
};

/**
 * Wikipedia articles for currencies Wikidata doesn't link to one by ISO 4217 code (P498): old
 * codes and this app's pre-ISO currencies. Each quote shows the article covers the currency; an
 * article can cover several (Bulgarian lev for the 1881–1952 and 1952–1962 levs).
 */
const lev = wiki('Bulgarian lev', [
	'=== First lev (1881–1952) ===',
	'=== Second lev (1952–1962) ==='
]);
const algerianFranc = wiki(
	'Algerian franc',
	'The franc was the currency of Algeria between 1848 and 1964.'
);
const zimDollar = wiki(
	'Zimbabwean dollar (1980–2009)',
	'was the name of four official currencies of Zimbabwe from 1980 to 12 April 2009'
);
export const ARTICLES: Record<string, Citation> = {
	...OLDER_ARTICLES,
	ADP: wiki(
		'Andorran peseta',
		'The Andorran peseta (ADP) (pesseta in Catalan) was pegged at 1:1 to the Spanish peseta.'
	),
	ALK: wiki(
		'Albanian lek',
		'This coinage was again minted in 1957 and used until the currency reform of 1965.'
	),
	AOK: wiki('Angolan kwanza', '== First kwanza, AOK, 1977–1990 =='),
	AON: wiki(
		'Angolan kwanza',
		'In 1990, the novo kwanza was introduced, with the ISO 4217 code AON.'
	),
	AOR: wiki('Angolan kwanza', '== Kwanza reajustado, AOR, 1995–1999 =='),
	AZM: wiki(
		'Azerbaijani manat',
		'The current manat in circulation has existed since the redenomination in 2006, when old manats (AZM) were substituted'
	),
	BGL: wiki(
		'Bulgarian lev',
		'the lev was initially pegged to the Deutsche Mark (1,000 BGL = 1 DEM)'
	),
	BRB: wiki(
		'Brazilian cruzeiro (1967–1986)',
		"initially denominated cruzeiro novo (lit. 'new cruzeiro'), was the currency of Brazil between 1967 and 1986"
	),
	BUK: wiki('Myanmar kyat', 'The present kyat was introduced on 1 July 1952.'),
	BYB: wiki('Belarusian ruble', '=== First ruble (BYB), 1992–2000 ==='),
	BYR: wiki('Belarusian ruble', 'In 2000, a new ruble was introduced (ISO 4217 code BYR)'),
	CSD: wiki('Serbian dinar', 'Between 2003 and 2006, the Serbian dinar'),
	GHC: wiki('Ghanaian cedi', '=== Second cedi (GHC), 1967–2007 ==='),
	ISJ: wiki('Icelandic króna', 'with 100 old krona (ISJ) being worth 1 new krona (ISK)'),
	MRO: wiki('Mauritanian ouguiya', '== First Ouguiya (MRO) =='),
	MTP: wiki(
		'Maltese pound',
		'code MTP) was the currency of Malta from 1972 until 31 December 2007.'
	),
	MXP: wiki('Mexican peso', 'Prior to the 1993 revaluation, the code MXP was used.'),
	MZM: wiki('Mozambican metical', 'The metical (MZM) replaced the escudo'),
	ROL: wiki('Romanian leu', '=== Third leu (ROL): 1952–2005 ==='),
	SDP: wiki('Sudanese pound', '=== First pound (SDP) ==='),
	TMM: wiki('Turkmenistan manat', '=== First manat (TMM, 1993—2009) ==='),
	TRL: wiki('Turkish lira', 'TL 1,000,000 in old lira (ISO 4217 code "TRL")'),
	UGS: wiki(
		'Ugandan shilling',
		'The first Ugandan shilling (UGS) replaced the East African shilling in 1966 at par.'
	),
	UYP: wiki(
		'Uruguayan peso',
		'The peso moneda nacional was replaced on 1 July 1975 by the nuevo peso (new peso; ISO 4217 code UYP)'
	),
	VEF: wiki(
		'Venezuelan bolívar',
		'the hard bolívar (bolívar fuerte in Spanish, sign: Bs.F, code: VEF) replaced the original bolívar'
	),
	ZMK: wiki('Zambian kwacha', 'In 2013, a new, redenominated kwacha was introduced.'),
	ZRN: wiki('Zaire (currency)', 'nouveau zaïre (1993–1998, ZRN)'),
	AFA: wiki('Afghan afghani', 'The original afghani (ISO 4217 code: AFA) was introduced in 1923'),
	ARL: wiki('Argentine peso ley', 'The peso ley 18.188 (ARY; unofficially ARL'),
	ARM: wiki(
		'Argentine peso moneda nacional',
		'was the first unified national currency of Argentina. It was used from 5 November 1881 to 1 January 1970'
	),
	BAN: wiki(
		'Bosnia and Herzegovina dinar',
		'was the independent currency of Republic of Bosnia and Herzegovina between 1992 and 1998'
	),
	BGM: lev,
	BGO: lev,
	BOL: wiki(
		'Boliviano (1864–1963)',
		'The first boliviano was the currency of Bolivia from 1864 to 1963.'
	),
	BRZ: wiki(
		'Brazilian cruzeiro (1942–1967)',
		'was the official currency of Brazil from 1942 to 1967'
	),
	CLE: wiki('Chilean escudo', 'The escudo was the currency of Chile between 1960 and 1975'),
	KRH: wiki(
		'South Korean hwan',
		'was the currency of South Korea between February 15, 1953, and June 9, 1962'
	),
	KRO: wiki(
		'South Korean won (1945–1953)',
		'was the first South Korean currency and was in use from August 15, 1945, to February 15, 1953'
	),
	MAF: wiki('Moroccan franc', 'was the currency of French Morocco from 1921'),
	MCF: wiki(
		'Monégasque franc',
		'The franc (unofficially MCF) was the official currency of the Principality of Monaco'
	),
	MDC: wiki(
		'Moldovan cupon',
		'The cupon was the temporary currency of Moldova between 1992 and 1993.'
	),
	MKN: wiki(
		'Macedonian denar',
		'The first denar was a temporary currency introduced on 26 April 1992'
	),
	MVP: wiki(
		'Maldivian rufiyaa',
		'This was supplemented in 1947 by issues of banknotes denominated in rufiyaa, equal in value to the rupee.'
	),
	NIC: wiki(
		'Nicaraguan córdoba',
		'was replaced by the "new córdoba" (córdoba nuevo) at an exchange rate of 1,000 to 1'
	),
	RUR: wiki(
		'Russian ruble',
		'the Soviet ruble was replaced in Russia with the Russian ruble (code: RUR, 810)'
	),
	SLL: wiki(
		'Sierra Leonean leone',
		'the ISO 4217 code is SLE due to a redenomination of the old leone (SLL)'
	),
	STD: wiki('São Tomé and Príncipe dobra', 'The first dobra (STD) was introduced in 1977'),
	VNN: wiki(
		'Vietnamese đồng',
		'After Vietnam was reunified, the dong was also unified on 3 May 1978.'
	),
	'X-AUP': wiki(
		'Australian pound',
		'was the currency of Australia from 1910 until 14 February 1966'
	),
	'X-BCF': wiki(
		'Congolese franc',
		"After the Free State's annexation by Belgium, the currency continued in the Belgian Congo."
	),
	'X-BSP': wiki('Bahamian pound', 'The pound was the currency of the Bahamas until 1966'),
	'X-XWP': wiki('British West African pound', 'The pound was the currency of British West Africa'),
	'X-DEG': wiki(
		'German mark (1871)',
		'The Coinage Act of 9 July 1873 made the mark the unit of account of the Reich gold currency'
	),
	'X-DEP': wiki('Papiermark', 'stopped issuing gold coins backed in marks in August 1914'),
	'X-TWL': wiki('Old Taiwan dollar', 'The Old Taiwan dollar was in use from 1946 to 1949'),
	'X-CNR': wiki(
		'Renminbi',
		"The renminbi was introduced by the People's Bank of China in December 1948"
	),
	'X-IDP': wiki(
		'Indonesian rupiah',
		'The republican government introduced Oeang Republik Indonesia (ORI) in October 1946'
	),
	'X-XMB': wiki(
		'Malaya and British Borneo dollar',
		'was the currency of Malaya, Singapore, Sarawak, North Borneo, Brunei and the Riau Archipelago from 1953 to 1967'
	),
	'X-XWD': wiki(
		'British West Indies dollar',
		'was the currency of British Guiana and the Eastern Caribbean territories of the British West Indies from 1949 to 1965'
	),
	'X-DZF': algerianFranc,
	'X-DZR': algerianFranc,
	'X-EAS': wiki(
		'East African shilling',
		'was the sterling unit of account in British-controlled areas of East Africa from 1921 until 1969'
	),
	'X-EUA': wiki(
		'European Unit of Account',
		'was a unit of account most notably used in the European Communities from 1975 to 1979'
	),
	'X-FIR': wiki('Finnish markka', 'was the currency of Finland from 1860 until 28 February 2002'),
	'X-FRR': wiki('French franc', 'It was reintroduced (in decimal form) in 1795.'),
	'X-GHD': wiki('Ghanaian cedi', 'The African name Cedi (1965–1967) was introduced'),
	'X-GHN': wiki('Ghanaian pound', 'The pound was the currency of Ghana between 1958 and 1965.'),
	'X-GMP': wiki('Gambian pound', 'was the currency of The Gambia between 1965 and 1971'),
	'X-GRC': wiki(
		'Modern drachma',
		'was the official currency of modern Greece from 1832 until its adoption of the euro in 2002'
	),
	'X-JMP': wiki(
		'Jamaican pound',
		'The pound was the official currency of Jamaica between 1840 and 1969.'
	),
	'X-MWP': wiki('Malawian pound', 'The pound was the currency of Malawi until 1971.'),
	'X-NGP': wiki('Nigerian pound', 'The pound was the currency of Nigeria between 1907 and 1973.'),
	'X-NZP': wiki('New Zealand pound', 'was the currency of New Zealand from 1933 until 1967'),
	'X-RHP': wiki(
		'Rhodesian pound',
		'The pound was the currency of Southern Rhodesia from 1964 to 1965 and Rhodesia from 1965 until 1970.'
	),
	'X-HUP': wiki(
		'Hungarian pengő',
		'was the currency of Hungary between 1 January 1927, when it replaced the korona, and 31 July 1946, when it was replaced by the forint'
	),
	'X-DER': wiki('Reichsmark', 'was the currency of Germany from 1924'),
	'X-PTR': wiki(
		'Portuguese real',
		'was the unit of currency of Portugal and the Portuguese Empire from around 1430 until 1911'
	),
	'X-AHG': wiki(
		'Austro-Hungarian gulden',
		'was the currency of the lands of the House of Habsburg between 1754 and 1892'
	),
	'X-AHK': wiki(
		'Austro-Hungarian krone',
		'was the official currency of Austria-Hungary from 1892 (when it replaced the gulden as part of the adoption of the gold standard) until the dissolution of the empire in 1918'
	),
	'X-ATK': wiki(
		'Austrian krone',
		'after the dissolution of the Austro-Hungarian Empire (1919) until the introduction of the Austrian schilling (1925)'
	),
	'X-ATC': wiki(
		'Austrian schilling',
		'was a currency of Austria from 1925 to 1938 and from 1945 to 2002'
	),
	'X-HUK': wiki(
		'Hungarian korona',
		'It suffered a serious inflation and was replaced by the pengő on 1 January 1927.'
	),
	'X-RUE': wiki('Russian ruble', '=== Imperial ruble (1704–1922) ==='),
	'X-RNP': wiki(
		'Rhodesia and Nyasaland pound',
		'The pound was the currency of the Federation of Rhodesia and Nyasaland.'
	),
	'X-SRP': wiki('Southern Rhodesian pound', 'The pound was the currency of Southern Rhodesia.'),
	'X-ZAP': wiki(
		'South African pound',
		'was the currency of the Union of South Africa from the formation of the country as a British dominion in 1910'
	),
	'X-ZMP': wiki(
		'Zambian pound',
		'The pound was the currency of Zambia from independence in 1964 until decimalization on January 16, 1968.'
	),
	YUR: wiki(
		'Yugoslav dinar in Serbia and Montenegro',
		'a revaluation took place on 1 July 1992, at a ratio of 10 to 1'
	),
	YUM: wiki('Yugoslav dinar in Serbia and Montenegro', 'On 24 January 1994, the novi dinar'),
	'X-YUF': wiki(
		'Yugoslav dinar',
		'In 1945, as Yugoslavia began to be reconstituted, the Yugoslav dinar replaced the Serbian dinar'
	),
	'X-YUO': wiki(
		'Yugoslav dinar in Serbia and Montenegro',
		'Yugoslavia re-denominated the dinar for the fourth time on 1 October 1993, at a ratio of 1 million to 1.'
	),
	'X-YUG': wiki(
		'Yugoslav dinar in Serbia and Montenegro',
		'Yugoslavia re-denominated the dinar for the fifth time on 1 January 1994'
	),
	'X-VEL': wiki(
		'Venezuelan bolívar',
		'On 20 August 2018, the Maduro government launched the new sovereign bolívar currency, with Bs.S 1 worth Bs.F 100,000.'
	),
	'X-KPL': wiki(
		'North Korean won',
		'In February 1959, the second North Korean won was introduced, equal to 100 old won.'
	),
	'X-SYL': wiki(
		'Syrian pound',
		'In August 2025, it was announced that the Syrian government would revalue the currency by removing two zeros and issuing new banknotes by December.'
	),
	'X-ZWN': zimDollar,
	'X-ZWF': zimDollar,
	// Not the Zimbabwean dollar's article, which is about the money the US dollar replaced.
	'X-USD-ZW': wiki(
		'Zimbabwean bond notes',
		'the notes were stated to not be a currency in itself but rather legal tender near money pegged equally against the U.S. dollar'
	),
	ZWD: zimDollar,
	ZWR: zimDollar,
	ZWL: wiki(
		'Zimbabwean dollar (2019–2024)',
		'was the currency of Zimbabwe from February 2019 to April 2024'
	)
};

/**
 * A picture chosen for a currency. A coin is masked to a circle unless `round` is false (an oval
 * koban).
 */
export interface CuratedPicture {
	file: string;
	shape: 'coin' | 'note' | 'object';
	crop?: Crop;
	round?: boolean;
	/** false: keep the crop as given; the build otherwise keeps only the first object it finds in it. */
	trim?: boolean;
	/** false: never the icon, only in the gallery (a page of text, unreadable that small). */
	icon?: false;
	/** A drawing in flat colour (a logo): its icon keeps its colours, not sharpened as a photograph's is. */
	drawing?: true;
	alt: string;
}

/**
 * A picture from outside Wikimedia Commons (I4): a museum's or photographer's photo, under a license
 * that allows non-commercial use (D13), for a currency that Commons has nothing usable for. A `CURRENCY_IMAGES` or `GALLERY_IMAGES` entry
 * names it by its key here as `file`. The build downloads `image`, checks `license` as it checks a
 * Commons file's, renders the icon from it (whole, for a no-derivatives license) and writes a copy
 * for the gallery to static/pictures. Each is listed, its licence too, in
 * scripts/pictures/README.md.
 */
export interface OutsideFile {
	/**
	 * The image, as the collection serves it; or the PDF that holds it, with `pdfImage`; or a file in
	 * scripts/pictures/originals, for a page that only a person can open.
	 */
	image: string;
	/**
	 * Set when `image` is a PDF: the size of the JPEG in it to show, which the build takes out
	 * whole (`jpegInPdf`).
	 */
	pdfImage?: { width: number; height: number };
	/** For a black drawing on nothing, unseen on a dark page: the colour behind it, with a margin. */
	ground?: string;
	/** The object's page in the collection. */
	page: string;
	license: string;
	licenseUrl?: string;
	/** Who made the photo, as the collection credits it (for a picture used under `use`, its issuer). */
	author: string;
	/** The collection, shown as "via …". */
	via: string;
	/** Set for a picture used without a free license (D15). */
	use?: RestrictedUse;
}

/**
 * A picture of a note or coin used without a free license (D15): within the issuer's published
 * conditions for reproductions where it has them (the credit links to them), otherwise as fair use.
 * The build keeps such a picture out of the icons, stores it at most 500 pixels on the longer side,
 * and overprints "SPECIMEN" where asked.
 */
export interface RestrictedUse {
	basis: 'terms' | 'fair-use';
	/** What the picture shows that no free picture does. */
	rationale: string;
	/**
	 * Overprint "SPECIMEN" (bold grey, at 45 degrees through the centre, a third of the length): for
	 * a note shown flat and whole that doesn't already carry it, as the Bank of England asks.
	 */
	specimen?: boolean;
}

/**
 * Who to credit for a Commons file under its "Attribution" license, as the file's page asks (the
 * template's parameter). Without an entry the build doesn't show such a file (D13).
 */
export const COMMONS_AUTHORS: Record<string, string> = {
	'Guinee-25Sylis.jpg': 'עוזי ו.',
	'2 Xu - North-Vietnam (1958) Art-Hanoi 01.jpg': 'Sema (Art-Hanoi.com)'
};

export const OUTSIDE_FILES: Record<string, OutsideFile> = {
	// R-128, 2026-12-31: six more currencies that had no picture.
	'Drachm of Alexander, Babylon, front (ANS 1944.100.80994)': {
		image: 'https://numismatics.org/collectionimages/19001949/1944/1944.100.80994.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1944.100.80994',
		license: 'Public domain',
		author: 'ANS 1944.100.80994. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Drachm of Alexander, Babylon, back (ANS 1944.100.80994)': {
		image: 'https://numismatics.org/collectionimages/19001949/1944/1944.100.80994.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1944.100.80994',
		license: 'Public domain',
		author: 'ANS 1944.100.80994. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Arakan tanka of 1742–43, front (ANS 1925.11.7)': {
		image: 'https://numismatics.org/collectionimages/19001949/1925/1925.11.7.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1925.11.7',
		license: 'Public domain',
		author: 'ANS 1925.11.7. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Arakan tanka of 1742–43, back (ANS 1925.11.7)': {
		image: 'https://numismatics.org/collectionimages/19001949/1925/1925.11.7.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1925.11.7',
		license: 'Public domain',
		author: 'ANS 1925.11.7. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Arakan tanka of 1612–13, front (ANS 1920.146.27)': {
		image: 'https://numismatics.org/collectionimages/19001949/1920/1920.146.27.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1920.146.27',
		license: 'Public domain',
		author: 'ANS 1920.146.27. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Arakan tanka of 1612–13, back (ANS 1920.146.27)': {
		image: 'https://numismatics.org/collectionimages/19001949/1920/1920.146.27.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1920.146.27',
		license: 'Public domain',
		author: 'ANS 1920.146.27. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Wadō Kaichin copper coin, front (ANS 2004.7.2)': {
		image: 'https://numismatics.org/collectionimages/20002049/2004/2004.7.2.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/2004.7.2',
		license: 'Public domain',
		author: 'ANS 2004.7.2. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Jingū Kaihō copper coin, front (ANS 2004.7.4)': {
		image: 'https://numismatics.org/collectionimages/20002049/2004/2004.7.4.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/2004.7.4',
		license: 'Public domain',
		author: 'ANS 2004.7.4. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Kengen Taihō coin of 958, front (ANS 2004.7.13)': {
		image: 'https://numismatics.org/collectionimages/20002049/2004/2004.7.13.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/2004.7.13',
		license: 'Public domain',
		author: 'ANS 2004.7.13. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Kengen Taihō coin of 958, back (ANS 2004.7.13)': {
		image: 'https://numismatics.org/collectionimages/20002049/2004/2004.7.13.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/2004.7.13',
		license: 'Public domain',
		author: 'ANS 2004.7.13. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	// 2026-12-31: a currency's only picture is from its own region (the user).
	'White-tailed deer, Horry County, South Carolina (iNaturalist 64387866)': {
		image: 'https://inaturalist-open-data.s3.amazonaws.com/photos/103505353/original.jpeg',
		page: 'https://www.inaturalist.org/observations/64387866',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'whatiseebydawne',
		via: 'iNaturalist'
	},
	'White-tailed deer, St Louis County, Missouri (iNaturalist 171871490)': {
		image: 'https://inaturalist-open-data.s3.amazonaws.com/photos/298285329/original.jpeg',
		page: 'https://www.inaturalist.org/observations/171871490',
		license: 'CC0',
		licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
		author: 'Luka S.',
		via: 'iNaturalist'
	},
	'Sable near Khanty-Mansiysk, Siberia (iNaturalist 37848592)': {
		image: 'https://inaturalist-open-data.s3.amazonaws.com/photos/60081405/original.jpg',
		page: 'https://www.inaturalist.org/observations/37848592',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Nina Filippova',
		via: 'iNaturalist'
	},
	'Atlantic pearl oyster, Margarita, Venezuela (iNaturalist 49806116)': {
		image: 'https://inaturalist-open-data.s3.amazonaws.com/photos/79075406/original.jpg',
		page: 'https://www.inaturalist.org/observations/49806116',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'Pedro D. Vernet P.',
		via: 'iNaturalist'
	},
	'Home of Sabun, Wadai (El-Tounsy, 1851, plate III)': {
		image: 'scripts/pictures/originals/wadai-home-of-sabun-el-tounsy-1851-pl-3.jpg',
		page: 'https://archive.org/details/rcin.org.pl.WA51_86975_PAN35790-r1851_Voyage_an_Ouaday_67433/page/n854',
		license: 'Public domain',
		author: 'Machereau, in M. El-Tounsy, Voyage au Ouadây (1851)',
		via: 'the Internet Archive'
	},
	'Sugar cane, Barbados (iNaturalist 37630515)': {
		image: 'https://inaturalist-open-data.s3.amazonaws.com/photos/59690308/original.jpg',
		page: 'https://www.inaturalist.org/observations/37630515',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'wintehr17',
		via: 'iNaturalist'
	},
	'Yerba mate, Itapúa, Paraguay (iNaturalist 187723254)': {
		image: 'https://inaturalist-open-data.s3.amazonaws.com/photos/328359431/original.jpeg',
		page: 'https://www.inaturalist.org/observations/187723254',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'E. Goossen',
		via: 'iNaturalist'
	},
	'Gathering coca in Bolivia, about 1867 (Wellcome Collection V0043210)': {
		image: 'https://iiif.wellcomecollection.org/image/V0043210/full/1600,/0/default.jpg',
		page: 'https://wellcomecollection.org/works/t59rv6pq',
		license: 'Public domain',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'Unknown engraver',
		via: 'Wellcome Collection'
	},
	'Cotton strips sewn together, Bornu Province, about 1926 (British Museum Af1926,0705.6)': {
		image:
			'scripts/pictures/originals/cotton-strips-bornu-province-british-museum-af1926-0705-6.jpg',
		page: 'https://www.britishmuseum.org/collection/object/E_Af1926-0705-6',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'The Trustees of the British Museum',
		via: 'the British Museum'
	},
	'Designs of Sichuan’s notes, 1167–1179 (Quan Shu yiwen zhi, 1889, ch. 57)': {
		image: 'scripts/pictures/originals/sichuan-note-designs-quan-shu-yiwen-zhi-1889-ch-57.jpg',
		page: 'https://archive.org/details/nlc-892-312002086817-386283/page/n33',
		license: 'Public domain',
		author: 'Fei Zhu (Yuan dynasty), printed in 1889',
		via: 'the National Library of China’s copy on the Internet Archive'
	},
	'Map copied from a painted deerskin, South Carolina, about 1721 (Library of Congress)': {
		image: 'scripts/pictures/originals/deerskin-map-south-carolina-1721-loc-2005625337.jpg',
		page: 'https://www.loc.gov/item/2005625337/',
		license: 'Public domain',
		author: 'An Indigenous leader whose name was not recorded; copied for Francis Nicholson',
		via: 'the Library of Congress'
	},
	'Cut yerba mate leaves, Paraguay, 2003 (cut from a Commons photograph)': {
		image: 'scripts/pictures/originals/yerba-mate-cut-leaves-paraguay-2003.jpg',
		page: 'https://commons.wikimedia.org/wiki/File:Harvesting_rainforest_grown_yerba_mate_in_Paraguay.jpg',
		license: 'CC BY-SA 2.5',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5/',
		author: 'ShapeShifter; cut down to the leaves',
		via: 'Wikimedia Commons'
	},
	'Cotton shirt from Bornu (Berlin III C 15330)': {
		image:
			'https://search.smb.museum/media/images/originals/201/004/4201975.III%20C%2015330%20-A.jpg',
		page: 'https://search.smb.museum/object/obj-221921',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'Staatliche Museen zu Berlin, Ethnologisches Museum / Martin Franken',
		via: 'the Staatliche Museen zu Berlin’s online collection'
	},
	'Sugar house in Brazil, 1648 (Piso, p. 51)': {
		image: 'scripts/pictures/originals/brazil-sugar-house-piso-1648-p-51.jpg',
		page: 'https://archive.org/details/historianaturali00piso/page/n66',
		license: 'Public domain',
		author: 'Willem Piso, De medicina Brasiliensi, in Historia naturalis Brasiliae (1648)',
		via: 'the Internet Archive'
	},
	'Plan of a sugar works, Barbados, 1657 (Ligon)': {
		image: 'scripts/pictures/originals/barbados-sugar-works-plan-ligon-1657.jpg',
		page: 'https://archive.org/details/trueexacthistory00ligo/page/n123',
		license: 'Public domain',
		author: 'Richard Ligon, A True & Exact History of the Island of Barbados',
		via: 'the Internet Archive'
	},
	'Iron coin of Sichuan, 1234–1237, front (ANS 1937.179.8979)': {
		image: 'https://numismatics.org/collectionimages/19001949/1937/1937.179.8979.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1937.179.8979',
		license: 'Public domain',
		author: 'ANS 1937.179.8979. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Iron coin of Sichuan, 1234–1237, back (ANS 1937.179.8979)': {
		image: 'https://numismatics.org/collectionimages/19001949/1937/1937.179.8979.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1937.179.8979',
		license: 'Public domain',
		author: 'ANS 1937.179.8979. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Money cowrie from Thailand, underside (iNaturalist 379658619)': {
		image: 'https://inaturalist-open-data.s3.amazonaws.com/photos/694497892/original.jpg',
		page: 'https://www.inaturalist.org/observations/379658619',
		license: 'CC0',
		licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
		author: 'Al Kordesch',
		via: 'iNaturalist'
	},
	'Money cowrie from Thailand, back (iNaturalist 379658619)': {
		image: 'https://inaturalist-open-data.s3.amazonaws.com/photos/694497923/original.jpg',
		page: 'https://www.inaturalist.org/observations/379658619',
		license: 'CC0',
		licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
		author: 'Al Kordesch',
		via: 'iNaturalist'
	},
	// R-128, 2026-12-31: pictures for currencies that had none.
	'South Arabian silver unit, imitation of Athens, front (ANS 1944.100.69451)': {
		image: 'https://numismatics.org/collectionimages/19001949/1944/1944.100.69451.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1944.100.69451',
		license: 'Public domain',
		author: 'ANS 1944.100.69451. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'South Arabian silver unit, imitation of Athens, back (ANS 1944.100.69451)': {
		image: 'https://numismatics.org/collectionimages/19001949/1944/1944.100.69451.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1944.100.69451',
		license: 'Public domain',
		author: 'ANS 1944.100.69451. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Elk-horn money box and string of dentalium shells (Goddard 1903, plate 18)': {
		image: 'scripts/pictures/originals/hupa-money-box-and-dentalium-1903.jpg',
		page: 'https://archive.org/details/cu31924104079433/page/n179',
		license: 'Public domain',
		author: 'P. E. Goddard, Life and Culture of the Hupa (1903), plate 18',
		via: 'the Internet Archive'
	},
	'Clam-shell money of California (Stearns 1889, plate IX)': {
		image: 'scripts/pictures/originals/california-clam-shell-money-1889.jpg',
		page: 'https://archive.org/details/reportofunitedst1887unit/page/n376',
		license: 'Public domain',
		author:
			'R. E. C. Stearns, Ethno-Conchology: a Study of Primitive Money, in the Report of the United States National Museum for 1887, plate IX',
		via: 'the Internet Archive'
	},
	'Olivella shells cut for beads (Stearns 1889, fig. 17)': {
		image: 'scripts/pictures/originals/olivella-shells-cut-for-beads-1889.jpg',
		page: 'https://archive.org/details/reportofunitedst1887unit/page/n348',
		license: 'Public domain',
		author:
			'R. E. C. Stearns, Ethno-Conchology: a Study of Primitive Money, in the Report of the United States National Museum for 1887, p. 325',
		via: 'the Internet Archive'
	},
	'Purple olive shell, San Diego (iNaturalist 217779191)': {
		image: 'https://inaturalist-open-data.s3.amazonaws.com/photos/385303579/original.jpg',
		page: 'https://www.inaturalist.org/observations/217779191',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Roberto Daniel Avila',
		via: 'iNaturalist'
	},
	'Cacao beans drying, Medicilândia, Pará (iNaturalist 35833214)': {
		image: 'https://inaturalist-open-data.s3.amazonaws.com/photos/56555663/original.jpg',
		page: 'https://www.inaturalist.org/observations/35833214',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'Eric Fischer Rempe',
		via: 'iNaturalist'
	},
	'Ear of maize, Plympton, Massachusetts (iNaturalist 315633082)': {
		image: 'https://inaturalist-open-data.s3.amazonaws.com/photos/570200395/original.jpg',
		page: 'https://www.inaturalist.org/observations/315633082',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'Melissa Greenstein',
		via: 'iNaturalist'
	},
	'White-tailed buck, Ohio (iNaturalist 416213179)': {
		image: 'https://inaturalist-open-data.s3.amazonaws.com/photos/766485332/original.jpg',
		page: 'https://www.inaturalist.org/observations/416213179',
		license: 'CC BY-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
		author: 'ewransky',
		via: 'iNaturalist'
	},
	'White-tailed buck, St Catherines Island, Georgia (iNaturalist 403723583)': {
		image: 'https://inaturalist-open-data.s3.amazonaws.com/photos/741304098/original.jpg',
		page: 'https://www.inaturalist.org/observations/403723583',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Dan Vickers',
		via: 'iNaturalist'
	},
	'Cotton bolls, São Vicente Ferrer, Maranhão (iNaturalist 297962674)': {
		image: 'https://inaturalist-open-data.s3.amazonaws.com/photos/536662219/original.jpg',
		page: 'https://www.inaturalist.org/observations/297962674',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'Ana Luiza Santos Castro',
		via: 'iNaturalist'
	},
	'Cotton bolls, Villanueva, Santander (iNaturalist 254984546)': {
		image: 'https://inaturalist-open-data.s3.amazonaws.com/photos/456852307/original.jpeg',
		page: 'https://www.inaturalist.org/observations/254984546',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'DanielRomero',
		via: 'iNaturalist'
	},
	'Atlantic pearl oyster shell, inside (iNaturalist 139791010)': {
		image: 'https://inaturalist-open-data.s3.amazonaws.com/photos/239169929/original.jpg',
		page: 'https://www.inaturalist.org/observations/139791010',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Thomas Irvine',
		via: 'iNaturalist'
	},
	// R-086, 2026-12-28: money of the last currencies without a picture, and nearer pictures for four of the goods.
	'Dirham of the Chagatai Khanate, 1278–79, front (ANS 1959.165.193)': {
		image: 'https://numismatics.org/collectionimages/19501999/1959/1959.165.193.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1959.165.193',
		license: 'Public domain',
		author: 'ANS 1959.165.193. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Dirham of the Chagatai Khanate, 1278–79, back (ANS 1959.165.193)': {
		image: 'https://numismatics.org/collectionimages/19501999/1959/1959.165.193.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1959.165.193',
		license: 'Public domain',
		author: 'ANS 1959.165.193. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Dirham of the Chagatai Khanate, 1272–91, front (ANS 1917.216.1326)': {
		image: 'https://numismatics.org/collectionimages/19001949/1917/1917.216.1326.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1917.216.1326',
		license: 'Public domain',
		author: 'ANS 1917.216.1326. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Dirham of the Chagatai Khanate, 1272–91, back (ANS 1917.216.1326)': {
		image: 'https://numismatics.org/collectionimages/19001949/1917/1917.216.1326.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1917.216.1326',
		license: 'Public domain',
		author: 'ANS 1917.216.1326. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	// The server signs its addresses, so the images are kept here, cropped to the note. The faint red seal is the Memory Bank's.
	'Northeast China 100 yuan, 1945, front (National Museum of History, Taipei, 33671)': {
		image: 'scripts/pictures/originals/northeast-china-100-yuan-1945-nmh-33671-front.jpg',
		page: 'https://tcmb.culture.tw/zh-tw/detail?indexCode=MOCCOLLECTIONS&id=14000131962',
		license: 'CC BY 3.0 TW',
		licenseUrl: 'https://creativecommons.org/licenses/by/3.0/tw/',
		author: 'National Museum of History, Taipei (國立歷史博物館); cropped',
		via: 'the Taiwan Cultural Memory Bank'
	},
	'Northeast China 100 yuan, 1945, back (National Museum of History, Taipei, 33671)': {
		image: 'scripts/pictures/originals/northeast-china-100-yuan-1945-nmh-33671-back.jpg',
		page: 'https://tcmb.culture.tw/zh-tw/detail?indexCode=MOCCOLLECTIONS&id=14000131962',
		license: 'CC BY 3.0 TW',
		licenseUrl: 'https://creativecommons.org/licenses/by/3.0/tw/',
		author: 'National Museum of History, Taipei (國立歷史博物館); cropped',
		via: 'the Taiwan Cultural Memory Bank'
	},
	'Lead money of Upper Burma, chipped off a lump (Temple, Indian Antiquary 57, 1928, plate I, fig. 14)':
		{
			image: 'scripts/pictures/originals/burma-lump-lead-money-temple-plate-i-fig-14.jpg',
			page: 'https://archive.org/details/in.gov.ignca.16359/page/n21/mode/1up',
			license: 'Public domain',
			author: 'R. C. Temple, Notes on Currency and Coinage among the Burmese, plate I',
			via: 'the Indira Gandhi National Centre for the Arts and the Internet Archive'
		},
	'Isles of France and Bonaparte 10 livres, 1810 (Zay, 1892, p. 261)': {
		image: 'scripts/pictures/originals/ile-de-france-10-livres-1810-zay-1892-p-261.jpg',
		page: 'https://archive.org/details/histoiremontai00zayeuoft/page/n270/mode/1up',
		license: 'Public domain',
		author: 'E. Zay, Histoire monétaire des colonies françaises (Paris, 1892)',
		via: 'the Internet Archive'
	},
	// A museum's photograph without a free license: an exception to D15, as the user decided 2026-12-28. Its permission is to be
	// asked (OUTREACH 35). Shown whole, with the museum's credit on it.
	'Cotton farda of Wadai, early 1900s (Musée du quai Branly, 71.1930.42.101)': {
		image: 'scripts/pictures/originals/wadai-farda-cotton-cloth-quai-branly-71-1930-42-101.jpg',
		page: 'https://collections.quaibranly.fr/',
		license: 'Fair use',
		author: '© Musée du quai Branly - Jacques Chirac, 71.1930.42.101',
		via: 'its online collections',
		use: {
			basis: 'fair-use',
			rationale: 'Shows cotton cloth of Darfur’s weaving, which no freely licensed picture does.'
		}
	},
	'Cotton strip of Wadai, early 1900s (Musée du quai Branly, 71.1930.42.98.2)': {
		image: 'scripts/pictures/originals/wadai-gabag-cotton-strip-quai-branly-71-1930-42-98-2.jpg',
		page: 'https://collections.quaibranly.fr/',
		license: 'Fair use',
		author: '© Musée du quai Branly - Jacques Chirac, 71.1930.42.98.2',
		via: 'its online collections',
		use: {
			basis: 'fair-use',
			rationale: 'Shows Wadai’s strip cloth, which no freely licensed picture does.'
		}
	},
	// For the gallery only: the user, 2027-01-01, as it isn't shown to be the Pastos' money.
	'String of shell beads attributed to highland Nariño (Museo del Oro, Bogotá, K01110)': {
		image:
			'https://colecciones.banrepcultural.org/media/cache/big/sw-media/63485ff5149b5e25778f073e.jpg',
		page: 'https://colecciones.banrepcultural.org/es/documento/collar-de-cuentas-cilindricas-con-colgante/63a069045d96b8790f2878e2',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Clark Manuel Rodríguez, Banco de la República',
		via: 'the Banco de la República’s collections'
	},
	// An exception to D15, as the two above, decided by the user 2027-01-01. Its permission is to be asked (OUTREACH 37).
	// The museum's printed credit was left off the picture, so the credit here must stay.
	'String of bone beads from Loreto and Ávila, Ecuador (Musée du quai Branly, 71.1930.39.43)': {
		image:
			'scripts/pictures/originals/quijos-bone-beads-loreto-avila-quai-branly-71-1930-39-43.jpg',
		page: 'https://collections.quaibranly.fr/',
		license: 'Fair use',
		author: '© Musée du quai Branly - Jacques Chirac, 71.1930.39.43',
		via: 'its online collections',
		use: {
			basis: 'fair-use',
			rationale: 'Shows bone beads from the Quijos’ country, which no freely licensed picture does.'
		}
	},
	'Plain cotton cloth from Xinjiang, by 1907 (Etnografiska museet, 1907.57.0091)': {
		image: 'scripts/pictures/originals/xinjiang-plain-cotton-cloth-etnografiska-1907-57-0091.jpg',
		page: 'https://collections.smvk.se/carlotta-em/web/object/1175592',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Björn Malmberg, Etnografiska museet, Statens museer för världskultur',
		via: 'its online collections'
	},
	'Printed cotton cloth from Xinjiang, by 1907 (Etnografiska museet, 1907.57.0113)': {
		image: 'scripts/pictures/originals/xinjiang-printed-cotton-cloth-etnografiska-1907-57-0113.jpg',
		page: 'https://collections.smvk.se/carlotta-em/web/object/1249031',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Kerstin Petersson, Etnografiska museet, Statens museer för världskultur',
		via: 'its online collections'
	},
	// Used under the Centre's own terms (D13, D15): free use of its photographs, with this credit.
	'Dammur cloth of Sennar, 1920s (Textile Research Centre, Leiden, TRC 2016.0034)': {
		image: 'scripts/pictures/originals/sudan-dammur-cloth-1920s-trc-leiden-2016-0034.jpg',
		page: 'https://www.europeana.eu/item/2048233/europeana_fashion_TRC_2016_0034',
		license: "Textile Research Centre's terms: free use, with credit",
		licenseUrl: 'https://trc-leiden.nl/trc/index.php/en/collection/trc-collections',
		author: 'Courtesy Textile Research Centre, Leiden, TRC 2016.0034',
		via: 'Europeana',
		use: {
			basis: 'terms',
			rationale:
				'Shows Sudanese cotton cloth of the kind used as money, which no freely licensed picture does.'
		}
	},
	// From a collector's site: an exception to D15, as the user decided 2026-12-28. To be replaced when a museum photographs one.
	'Rwanda and Burundi 100 francs, 15 September 1960 (Commons, from Ron Wise’s World Paper Money)': {
		image: 'scripts/pictures/originals/rwanda-burundi-100-francs-1960-commons.jpg',
		page: 'https://commons.wikimedia.org/wiki/File:RwandaBurundiP5-100Francs-600915-donatedth_f.jpg',
		license: 'Fair use',
		author: 'Banque d’Émission du Rwanda et du Burundi',
		via: 'Wikimedia Commons, from Ron Wise’s World Paper Money',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes, now withdrawn; no freely licensed picture of its own money was found.",
			specimen: true
		}
	},
	'Tin coin of Tenasserim (British Museum CH.319, front)': {
		image: 'scripts/pictures/originals/tenasserim-tin-coin-british-museum-ch319-front.jpg',
		page: 'https://www.britishmuseum.org/collection/object/C_CH-319',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'The Trustees of the British Museum',
		via: 'the British Museum'
	},
	'Tin coin of Tenasserim (British Museum CH.319, back)': {
		image: 'scripts/pictures/originals/tenasserim-tin-coin-british-museum-ch319-back.jpg',
		page: 'https://www.britishmuseum.org/collection/object/C_CH-319',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'The Trustees of the British Museum',
		via: 'the British Museum'
	},
	'Tin coin of Tenasserim (British Museum CH.320)': {
		image: 'scripts/pictures/originals/tenasserim-tin-coin-british-museum-ch320.jpg',
		page: 'https://www.britishmuseum.org/collection/object/C_CH-320',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'The Trustees of the British Museum',
		via: 'the British Museum'
	},
	'Periplus of the Erythraean Sea, brass at Adulis (Cod. Pal. graec. 398, f. 41v)': {
		image: 'scripts/pictures/originals/periplus-brass-cod-pal-graec-398-f41v.jpg',
		page: 'https://digi.ub.uni-heidelberg.de/diglit/cpgraec398/0086',
		license: 'Public Domain Mark 1.0',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'Heidelberg University Library, Cod. Pal. graec. 398, f. 41v; cropped',
		via: 'Heidelberg University Library'
	},
	'Cowries, ivory discs and beads of Buganda (Roscoe 1911, fig. 81)': {
		image: 'scripts/pictures/originals/cowries-buganda-roscoe-1911-fig-81.jpg',
		page: 'https://archive.org/details/bagandaaccountof00roscuoft/page/n480/mode/1up',
		license: 'Public domain',
		author: 'John Roscoe, The Baganda, 1911',
		via: 'the University of Toronto and the Internet Archive'
	},
	'Carrying cowries for the king’s tax, Buganda (Roscoe 1911, fig. 38)': {
		image: 'scripts/pictures/originals/cowries-kings-tax-buganda-roscoe-1911-fig-38.jpg',
		page: 'https://archive.org/details/bagandaaccountof00roscuoft/page/n270/mode/1up',
		license: 'Public domain',
		author: 'John Roscoe, The Baganda, 1911',
		via: 'the University of Toronto and the Internet Archive'
	},
	'Fat-tailed sheep, Golodnaya Steppe, 1905–15 (Library of Congress, ppem.02152)': {
		image: 'https://tile.loc.gov/storage-services/service/pnp/ppem/02100/02152v.jpg',
		page: 'https://www.loc.gov/item/2018680309/',
		license: 'Public domain',
		author: 'Sergei Prokudin-Gorskii',
		via: 'the Library of Congress, Prokudin-Gorskii Collection'
	},
	// Both are on Commons as "No restrictions". Taken by 1914; Robert French, the Lawrence firm's photographer, died in 1917.
	'Fair day at Cahirciveen, County Kerry (National Library of Ireland, L_CAB_03872)': {
		image: 'https://live.staticflickr.com/5128/5263125171_820c6f712b_b.jpg',
		page: 'https://www.flickr.com/photos/nlireland/5263125171/',
		license: 'Public domain (no known copyright restrictions)',
		licenseUrl: 'https://www.flickr.com/commons/usage/',
		author: 'Lawrence Collection, National Library of Ireland',
		via: 'The Commons on Flickr'
	},
	'Fair day at Glenties, County Donegal (National Library of Ireland, L_ROY_09763)': {
		image: 'https://live.staticflickr.com/1481/24773002612_21873697e1_b.jpg',
		page: 'https://www.flickr.com/photos/nlireland/24773002612/',
		license: 'Public domain (no known copyright restrictions)',
		licenseUrl: 'https://www.flickr.com/commons/usage/',
		author: 'Robert French, Lawrence Collection, National Library of Ireland',
		via: 'The Commons on Flickr'
	},
	// On Commons as "No restrictions".
	'Father and son, Highland cattle, 1890–1900 (Library of Congress, ppmsc.09099)': {
		image: 'https://live.staticflickr.com/8746/16615444570_0156d97f64_b.jpg',
		page: 'https://www.flickr.com/photos/library_of_congress/16615444570/',
		license: 'Public domain (no known copyright restrictions)',
		licenseUrl: 'https://www.flickr.com/commons/usage/',
		author: 'Detroit Publishing Company',
		via: 'the Library of Congress, Photochrom Print Collection'
	},
	'Rosa Bonheur, The Horse Fair (Met 87.25)': {
		image: 'https://images.metmuseum.org/CRDImages/ep/original/DP-23550-001.jpg',
		page: 'https://www.metmuseum.org/art/collection/search/435702',
		license: 'CC0',
		licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
		author: 'Rosa Bonheur',
		via: 'The Metropolitan Museum of Art'
	},
	'Burmese bronze weight with a snake, 1500–1600 (ANS 1957.187.923)': {
		image: 'https://numismatics.org/collectionimages/19501999/1957/1957.187.923.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1957.187.923',
		license: 'Public domain',
		author: 'ANS 1957.187.923. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	// From the Internet Archive's PDF: its page images leave out the plate's photographs.
	'Tin and lead pieces of Tenasserim, plate IV of Phayre’s Coins of Arakan, of Pegu, and of Burma, 1882':
		{
			image: 'scripts/pictures/originals/tenasserim-tin-and-lead-pieces-phayre-1882-plate-iv.jpg',
			page: 'https://archive.org/details/internationalnu01marsgoog',
			license: 'Public domain',
			author:
				'Arthur P. Phayre, The International Numismata Orientalia III, part 1 (Trübner, 1882)',
			via: 'the Internet Archive'
		},
	// The digital assets' logos (R-148), from their projects' own software, under its licence. 2026-12-28.
	'Litecoin logo (Litecoin Core)': {
		image:
			'https://raw.githubusercontent.com/litecoin-project/litecoin/fbe9bddebe05073875f70026504bd6c4d9e49d7d/src/qt/res/icons/bitcoin.png',
		page: 'https://github.com/litecoin-project/litecoin/blob/fbe9bddebe05073875f70026504bd6c4d9e49d7d/src/qt/res/icons/bitcoin.png',
		license: 'MIT',
		licenseUrl:
			'https://github.com/litecoin-project/litecoin/blob/fbe9bddebe05073875f70026504bd6c4d9e49d7d/COPYING',
		author: 'Litecoin Core developers',
		via: 'GitHub'
	},
	'Dogecoin logo (Dogecoin Core)': {
		image:
			'https://raw.githubusercontent.com/dogecoin/dogecoin/c42dba492ba9c12a79a3dcf8526e17b4215c452e/share/pixmaps/dogecoin256.png',
		page: 'https://github.com/dogecoin/dogecoin/blob/c42dba492ba9c12a79a3dcf8526e17b4215c452e/share/pixmaps/dogecoin256.png',
		license: 'MIT',
		licenseUrl:
			'https://github.com/dogecoin/dogecoin/blob/c42dba492ba9c12a79a3dcf8526e17b4215c452e/COPYING',
		author: 'Dogecoin Core developers',
		via: 'GitHub'
	},
	'XRP symbol (XRP Ledger Dev Portal)': {
		image:
			'https://raw.githubusercontent.com/XRPLF/xrpl-dev-portal/ba3032f58ccfef92d96883fddddca64efc0a6997/static/img/navbar/xrp-symbol-black.svg',
		ground: '#ffffff',
		page: 'https://github.com/XRPLF/xrpl-dev-portal/blob/ba3032f58ccfef92d96883fddddca64efc0a6997/static/img/navbar/xrp-symbol-black.svg',
		license: 'MIT',
		licenseUrl:
			'https://github.com/XRPLF/xrpl-dev-portal/blob/ba3032f58ccfef92d96883fddddca64efc0a6997/LICENSE',
		author: 'XRP Ledger Foundation and contributors',
		via: 'GitHub'
	},
	'Litecoin mining computers, 2013 (Flickr, Aleksandr Zykov)': {
		image: 'https://live.staticflickr.com/3909/14186328028_9f533036ae_b.jpg',
		page: 'https://www.flickr.com/photos/84292292@N00/14186328028',
		license: 'CC BY-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
		author: 'Aleksandr Zykov',
		via: 'Flickr'
	},
	'SEC v. Ripple Labs, order of 13 July 2023, page 1': {
		image: 'scripts/pictures/originals/sec-v-ripple-order-2023-07-13-page-1.png',
		page: 'https://www.nysd.uscourts.gov/sites/default/files/2023-07/SEC%20vs%20Ripple%207-13-23.pdf',
		license: 'Public domain',
		author: 'US District Court, Southern District of New York',
		via: 'its website'
	},
	'XRP Ledger, ledger 32570, in the XRPL Explorer': {
		image: 'scripts/pictures/originals/xrp-ledger-32570-xrpl-explorer-2026-12-28.png',
		page: 'https://livenet.xrpl.org/ledgers/32570',
		license: 'MIT',
		licenseUrl:
			'https://github.com/ripple/explorer/blob/09e4bfe716db8bdefc31c79b3547871e79c9e057/LICENSE',
		author: 'Ripple',
		via: 'the XRPL Explorer'
	},
	'Federal Register, 19 March 2025, notice on a Solana fund': {
		image: 'scripts/pictures/originals/federal-register-solana-fund-notice-2025-03-19.png',
		page: 'https://www.govinfo.gov/content/pkg/FR-2025-03-19/pdf/2025-04505.pdf',
		license: 'Public domain',
		author: 'US Securities and Exchange Commission',
		via: 'the Federal Register'
	},
	'OCC letter on Circle’s trust bank, 12 December 2025, page 2': {
		image: 'scripts/pictures/originals/occ-letter-circle-trust-bank-2025-12-12-page-2.png',
		page: 'https://www.occ.treas.gov/news-issuances/news-releases/2025/nr-occ-2025-125a.pdf',
		license: 'Public domain',
		author: 'US Office of the Comptroller of the Currency',
		via: 'its website'
	},
	'Solana’s first block in Solana Explorer': {
		image: 'scripts/pictures/originals/solana-first-block-solana-explorer-2026-12-28.png',
		page: 'https://explorer.solana.com/block/0',
		license: 'MIT',
		licenseUrl:
			'https://github.com/solana-foundation/explorer/blob/d9243d1aed718287c7992fd5293f864a2537f82a/LICENSE',
		author: 'Solana Labs',
		via: 'Solana Explorer'
	},
	'Solana logo (Solana Explorer)': {
		image:
			'https://raw.githubusercontent.com/solana-foundation/explorer/d9243d1aed718287c7992fd5293f864a2537f82a/app/img/logos-solana/dark-solana-logo.svg',
		page: 'https://github.com/solana-foundation/explorer/blob/d9243d1aed718287c7992fd5293f864a2537f82a/app/img/logos-solana/dark-solana-logo.svg',
		license: 'MIT',
		licenseUrl:
			'https://github.com/solana-foundation/explorer/blob/d9243d1aed718287c7992fd5293f864a2537f82a/LICENSE',
		author: 'Solana Labs',
		via: 'GitHub'
	},
	// R-086, 2026-12-25: units of account with no coins or notes, shown by their own law or official table.
	'Decreto 1229 of 1972, creating the UPAC (Revista del Banco de la República)': {
		image: 'scripts/pictures/originals/colombia-upac-decree-1229-1972.jpg',
		page: 'https://publicaciones.banrepcultural.org/index.php/banrep/article/view/17287',
		license: 'Public domain (official text, Ley 23 of 1982, art. 41)',
		licenseUrl: 'https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=3431',
		author: 'Government of Colombia',
		via: 'the Biblioteca Luis Ángel Arango'
	},
	'Resolución Externa 13 of 2000, on the UVR (Revista del Banco de la República)': {
		image: 'scripts/pictures/originals/colombia-uvr-resolution-13-2000.jpg',
		page: 'https://publicaciones.banrepcultural.org/index.php/banrep/article/view/10695',
		license: 'Public domain (official text, Ley 23 of 1982, art. 41)',
		licenseUrl: 'https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=3431',
		author: 'Banco de la República',
		via: 'the Biblioteca Luis Ángel Arango'
	},
	'URV table, Medida Provisória 434 of 1994 (Diário Oficial da União)': {
		image: 'scripts/pictures/originals/brazil-urv-table-1994.jpg',
		page: 'https://pesquisa.in.gov.br/imprensa/jsp/visualiza/index.jsp?data=28/02/1994&jornal=1&pagina=5',
		license: 'Public domain (official text, Lei 9.610 of 1998, art. 8)',
		licenseUrl:
			'https://www2.camara.leg.br/legin/fed/lei/1998/lei-9610-19-fevereiro-1998-365399-publicacaooriginal-1-pl.html',
		author: 'Government of Brazil',
		via: 'the Imprensa Nacional'
	},
	'Value of the UDI, 11 to 25 April 1995 (Diario Oficial de la Federación)': {
		image: 'scripts/pictures/originals/mexico-udi-values-1995.jpg',
		page: 'https://dof.gob.mx/nota_to_imagen_fs.php?codnota=4872313&fecha=10/04/1995&cod_diario=209069',
		license: 'Public domain (official text, Ley Federal del Derecho de Autor, art. 14)',
		licenseUrl: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LFDA.pdf',
		author: 'Banco de México',
		via: 'the Diario Oficial de la Federación'
	},
	'Ley 17.761 of 2004, creating the UI (Diario Oficial)': {
		image: 'scripts/pictures/originals/uruguay-ui-law-17761-2004.jpg',
		page: 'https://www.impo.com.uy/diariooficial/2004/05/19/9',
		license: 'Public domain (official text, Ley 9.739, art. 45)',
		licenseUrl: 'https://www.impo.com.uy/bases/leyes/9739-1937',
		author: 'Government of Uruguay',
		via: 'IMPO'
	},
	'Ley 19.608 of 2018, creating the UP (Diario Oficial)': {
		image: 'scripts/pictures/originals/uruguay-up-law-19608-2018.jpg',
		page: 'https://www.impo.com.uy/diariooficial/2018/04/19/66',
		license: 'Public domain (official text, Ley 9.739, art. 45)',
		licenseUrl: 'https://www.impo.com.uy/bases/leyes/9739-1937',
		author: 'Government of Uruguay',
		via: 'IMPO'
	},
	'Values of the UF, 10 September to 9 October 2026 (Diario Oficial de la República de Chile)': {
		image: 'scripts/pictures/originals/chile-uf-values-2026.jpg',
		page: 'https://www.diariooficial.interior.gob.cl/publicaciones/2026/09/09/44546/01/2869115.pdf',
		license: 'Public domain (published State document, History of Ley 17.336, p. 211)',
		licenseUrl:
			'https://www.leychile.cl/Navegar/scripts/obtienearchivo?id=recursoslegales%2F10221.3%2F37422%2F1%2FHL17336.pdf',
		author: 'Banco Central de Chile',
		via: 'the Diario Oficial'
	},
	'Ley 2000-4 of Ecuador, articles 12 and 13, fixing the UVC in dollars (Ministry of Finance copy)':
		{
			image: 'scripts/pictures/originals/ecuador-uvc-law-2000-4.jpg',
			page: 'https://www.economicoproductivo.gob.ec/wp-content/uploads/downloads/2012/08/trole.pdf',
			license: 'Public domain (official text, Código Ingenios, art. 107)',
			licenseUrl:
				'https://casadelacultura.gob.ec/lotaip/19/2019/Julio/codigo_organico_economi_social_conocimientos.pdf',
			author: 'Congress of Ecuador',
			via: 'the Ministry of Finance of Ecuador'
		},
	'Special Drawing Rights Act, 1968 (Statutes at Large)': {
		image: 'scripts/pictures/originals/sdr-act-1968.jpg',
		page: 'https://www.govinfo.gov/app/details/STATUTE-82/STATUTE-82-Pg188',
		license: 'Public domain (US government work)',
		licenseUrl: 'https://www.govinfo.gov/about/policies',
		author: 'United States Congress',
		via: 'the US Government Publishing Office'
	},
	'Agreement on settlements in transferable roubles (Dziennik Ustaw 1966, no. 44)': {
		image: 'scripts/pictures/originals/transferable-rouble-agreement-1966.jpg',
		page: 'https://api.sejm.gov.pl/eli/acts/DU/1966/259/text.pdf',
		license: 'Public domain (official text, Polish copyright act of 1994, art. 4)',
		licenseUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1994/83/text.pdf',
		author: 'Polish People’s Republic',
		via: 'the Sejm'
	},
	// R-086, 2026-12-25: Museums Victoria, whose pages were read in a browser.
	'Baroda 1 rupee, 1892, bust side (Museums Victoria 73547)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/12/646362-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/73547',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Justine Philip, Museums Victoria',
		via: 'Museums Victoria'
	},
	'Baroda 1 rupee, 1892, value side (Museums Victoria 73547)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/10/646360-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/73547',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Justine Philip, Museums Victoria',
		via: 'Museums Victoria'
	},
	// A collector's photograph of his own note, used under his site's terms (D15), as the user decided 2026-12-25.
	// "Copyright: Scott Balson" is part of the picture: it is not to be cropped or painted out.
	'South African Republic £1, 1872 (Scott Balson, tokencoins.com)': {
		image: 'http://www.tokencoins.com/zar1/1872zarnote.jpg',
		page: 'http://www.tokencoins.com/zar01.htm',
		license: "Scott Balson's terms: non-profit use",
		licenseUrl: 'http://www.tokencoins.com/',
		author: 'Scott Balson',
		via: 'tokencoins.com',
		use: {
			basis: 'terms',
			rationale:
				'Shows a note of this currency; no freely licensed picture of one was found, and the British Museum’s is not for download.'
		}
	},
	// R-086, 2026-12-28: ANS images under the Public Domain Mark unless said otherwise; a dealer's own photographs, which it licenses on Flickr.
	'Nabataean drachm of Aretas IV, front (ANS 2017.38.172)': {
		image: 'https://numismatics.org/collectionimages/20002049/2017/2017.38.172.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/2017.38.172',
		license: 'Public domain',
		author: 'ANS 2017.38.172. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Nabataean drachm of Aretas IV, back (ANS 2017.38.172)': {
		image: 'https://numismatics.org/collectionimages/20002049/2017/2017.38.172.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/2017.38.172',
		license: 'Public domain',
		author: 'ANS 2017.38.172. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Shaybanid tanga, Bukhara, 1585, front (ANS 2000.7.266)': {
		image: 'https://numismatics.org/collectionimages/20002049/2000/2000.7.266.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/2000.7.266',
		license: 'Public domain',
		author: 'ANS 2000.7.266. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Shaybanid tanga, Bukhara, 1585, back (ANS 2000.7.266)': {
		image: 'https://numismatics.org/collectionimages/20002049/2000/2000.7.266.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/2000.7.266',
		license: 'Public domain',
		author: 'ANS 2000.7.266. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Janid tanga, Bukhara, 1603–04, front (ANS 2000.7.290)': {
		image: 'https://numismatics.org/collectionimages/20002049/2000/2000.7.290.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/2000.7.290',
		license: 'Public domain',
		author: 'ANS 2000.7.290. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Janid tanga, Bukhara, 1603–04, back (ANS 2000.7.290)': {
		image: 'https://numismatics.org/collectionimages/20002049/2000/2000.7.290.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/2000.7.290',
		license: 'Public domain',
		author: 'ANS 2000.7.290. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Dirham of Abd al-Rahman I, 783–84, front (ANS 1971.316.258)': {
		image: 'https://numismatics.org/collectionimages/19501999/1971/1971.316.258.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1971.316.258',
		license: 'Public domain',
		author: 'ANS 1971.316.258. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Dirham of Abd al-Rahman I, 783–84, back (ANS 1971.316.258)': {
		image: 'https://numismatics.org/collectionimages/19501999/1971/1971.316.258.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1971.316.258',
		license: 'Public domain',
		author: 'ANS 1971.316.258. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Dirham of Abd al-Rahman III, 950–51, front (ANS 1917.215.1604)': {
		image: 'https://numismatics.org/collectionimages/19001949/1917/1917.215.1604.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1917.215.1604',
		license: 'Public domain',
		author: 'ANS 1917.215.1604. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Dirham of Abd al-Rahman III, 950–51, back (ANS 1917.215.1604)': {
		image: 'https://numismatics.org/collectionimages/19001949/1917/1917.215.1604.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1917.215.1604',
		license: 'Public domain',
		author: 'ANS 1917.215.1604. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Yarkand pul, 1727–45, front (ANS 1920.153.98)': {
		image: 'https://numismatics.org/collectionimages/19001949/1920/1920.153.98.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1920.153.98',
		license: 'Public domain',
		author: 'ANS 1920.153.98. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Yarkand pul, 1727–45, back (ANS 1920.153.98)': {
		image: 'https://numismatics.org/collectionimages/19001949/1920/1920.153.98.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1920.153.98',
		license: 'Public domain',
		author: 'ANS 1920.153.98. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Didrachm of Perdiccas III, front (ANS 1963.268.54)': {
		image: 'https://numismatics.org/collectionimages/19501999/1963/1963.268.54.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1963.268.54',
		license: 'Public domain',
		author: 'ANS 1963.268.54. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Didrachm of Perdiccas III, back (ANS 1963.268.54)': {
		image: 'https://numismatics.org/collectionimages/19501999/1963/1963.268.54.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1963.268.54',
		license: 'Public domain',
		author: 'ANS 1963.268.54. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Gold kahavanu, seated figure (ANS 1970.7.1)': {
		image: 'scripts/pictures/originals/gold-kahavanu-seated-ans-1970.7.1.jpg',
		page: 'https://numismatics.org/collection/1970.7.1',
		license: 'Public domain',
		author: 'ANS 1970.7.1. American Numismatic Society (cropped and turned)',
		via: 'MANTIS, the ANS collection database'
	},
	'Gold kahavanu, standing figure (ANS 1970.7.1)': {
		image: 'scripts/pictures/originals/gold-kahavanu-standing-ans-1970.7.1.jpg',
		page: 'https://numismatics.org/collection/1970.7.1',
		license: 'Public domain',
		author: 'ANS 1970.7.1. American Numismatic Society (cropped and turned)',
		via: 'MANTIS, the ANS collection database'
	},
	'North Korean 10 chon, 1959, back (ANS 2001.23.3)': {
		image: 'scripts/pictures/originals/north-korea-10-chon-1959-back-ans-2001.23.3.jpg',
		page: 'https://numismatics.org/collection/2001.23.3',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 2001.23.3. American Numismatic Society (cropped and turned)',
		via: 'MANTIS, the ANS collection database'
	},
	'North Korean 10 chon, 1959, front (ANS 2001.23.3)': {
		image: 'scripts/pictures/originals/north-korea-10-chon-1959-front-ans-2001.23.3.jpg',
		page: 'https://numismatics.org/collection/2001.23.3',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 2001.23.3. American Numismatic Society (cropped and turned)',
		via: 'MANTIS, the ANS collection database'
	},
	'North Korean 5 chon, 1959, back (ANS 1974.118.5)': {
		image: 'scripts/pictures/originals/north-korea-5-chon-1959-back-ans-1974.118.5.jpg',
		page: 'https://numismatics.org/collection/1974.118.5',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 1974.118.5. American Numismatic Society (cropped and turned)',
		via: 'MANTIS, the ANS collection database'
	},
	'North Korean 5 chon, 1959, front (ANS 1974.118.5)': {
		image: 'scripts/pictures/originals/north-korea-5-chon-1959-front-ans-1974.118.5.jpg',
		page: 'https://numismatics.org/collection/1974.118.5',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 1974.118.5. American Numismatic Society (cropped and turned)',
		via: 'MANTIS, the ANS collection database'
	},
	'Yemeni imadi riyal, 1344 AH, front (Flickr, bmebay)': {
		image: 'scripts/pictures/originals/yemen-imadi-riyal-1926-front-flickr-bmebay.jpg',
		page: 'https://www.flickr.com/photos/159790300@N03/37720123994',
		license: 'CC BY-NC 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/2.0/',
		author: 'bmebay',
		via: 'Flickr'
	},
	'Yemeni imadi riyal, 1344 AH, back (Flickr, bmebay)': {
		image: 'scripts/pictures/originals/yemen-imadi-riyal-1926-back-flickr-bmebay.jpg',
		page: 'https://www.flickr.com/photos/159790300@N03/37547860375',
		license: 'CC BY-NC 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/2.0/',
		author: 'bmebay',
		via: 'Flickr'
	},
	// R-086, 2026-12-25: images under the Public Domain Mark, as each object's page says.
	'Azores 20 réis, 1795, front (ANS 1983.156.8)': {
		image: 'https://numismatics.org/collectionimages/19501999/1983/1983.156.8.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1983.156.8',
		license: 'Public domain',
		author: 'ANS 1983.156.8. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Azores 20 réis, 1795, back (ANS 1983.156.8)': {
		image: 'https://numismatics.org/collectionimages/19501999/1983/1983.156.8.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1983.156.8',
		license: 'Public domain',
		author: 'ANS 1983.156.8. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Azores 10 réis, 1795, front (ANS 1977.135.648)': {
		image: 'https://numismatics.org/collectionimages/19501999/1977/1977.135.648.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1977.135.648',
		license: 'Public domain',
		author: 'ANS 1977.135.648. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Azores 10 réis, 1795, back (ANS 1977.135.648)': {
		image: 'https://numismatics.org/collectionimages/19501999/1977/1977.135.648.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1977.135.648',
		license: 'Public domain',
		author: 'ANS 1977.135.648. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	// The coin reads 1191. The ANS's record for this number says 1188, and its record for 1937.1.24 says 1191 but pictures a
	// coin reading 1188: the two photographs look exchanged.
	'Moroccan silver mithqal, Rabat, AH 1191, front (photographed as ANS 1917.216.2713)': {
		image: 'https://numismatics.org/collectionimages/19001949/1917/1917.216.2713.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1917.216.2713',
		license: 'Public domain',
		author: 'ANS 1917.216.2713. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Moroccan silver mithqal, Rabat, AH 1191, back (photographed as ANS 1917.216.2713)': {
		image: 'https://numismatics.org/collectionimages/19001949/1917/1917.216.2713.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1917.216.2713',
		license: 'Public domain',
		author: 'ANS 1917.216.2713. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Moroccan silver mithqal, Marrakesh, AH 1190, front (ANS 1917.215.2632)': {
		image: 'https://numismatics.org/collectionimages/19001949/1917/1917.215.2632.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1917.215.2632',
		license: 'Public domain',
		author: 'ANS 1917.215.2632. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Moroccan silver mithqal, Marrakesh, AH 1190, back (ANS 1917.215.2632)': {
		image: 'https://numismatics.org/collectionimages/19001949/1917/1917.215.2632.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1917.215.2632',
		license: 'Public domain',
		author: 'ANS 1917.215.2632. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	// Its picture server signs its addresses, so the image is kept here. The faint red seal is the Memory Bank's.
	'Silver ingot of Nanhai county, 1798 (National Museum of History, Taipei, 83-02755)': {
		image: 'scripts/pictures/originals/qing-silver-ingot-nanhai-1798-nmh-83-02755.jpg',
		page: 'https://tcmb.culture.tw/zh-tw/detail?indexCode=MOCCOLLECTIONS&id=14000142055',
		license: 'CC BY 3.0 TW',
		licenseUrl: 'https://creativecommons.org/licenses/by/3.0/tw/',
		author: 'National Museum of History, Taipei (國立歷史博物館)',
		via: 'the Taiwan Cultural Memory Bank'
	},
	'Icelandic vaðmál from Laufásbær (National Museum of Iceland, 2000-32-13)': {
		image:
			'https://mdpi-res.com/heritage/heritage-09-00332/article_deploy/html/images/heritage-09-00332-g011.png',
		page: 'https://doi.org/10.3390/heritage9080332',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author:
			'Ívar Brynjólfsson, National Museum of Iceland; in Cubas Martín and King 2026, figure 11',
		via: 'Heritage (MDPI)'
	},
	'Icelandic vaðmál from Laufásbær, its weave (National Museum of Iceland, 2000-32-13)': {
		image: 'scripts/pictures/originals/icelandic-vadmal-laufasbaer-2000-32-13-weave.jpg',
		page: 'https://doi.org/10.3390/heritage9080332',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author:
			'Ívar Brynjólfsson, National Museum of Iceland; in Cubas Martín and King 2026, figure 11',
		via: 'Heritage (MDPI)'
	},
	// Cut from the whole map, which is too large for its title to survive the build's scaling.
	'Map of Virginia and Maryland by Fry and Jefferson, 1775, its title scene (NYPL 434595)': {
		image: 'scripts/pictures/originals/virginia-maryland-map-1775-title-nypl-434595.jpg',
		page: 'https://commons.wikimedia.org/wiki/File:A_map_of_the_most_inhabited_part_of_Virginia_containing_the_whole_province_of_Maryland_-_with_part_of_Pensilvania,_New_Jersey_and_North_Carolina_-_drawn_by_Joshua_Fry_and_Peter_Jefferson_in_1775._NYPL434595.tiff',
		license: 'CC0',
		licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
		author: 'The New York Public Library, Lionel Pincus and Princess Firyal Map Division',
		via: 'Wikimedia Commons'
	},
	// R-086, 2026-12-28: a state record, so in the public domain by the Library of Virginia's own policy.
	'Virginia tobacco warehouse note, Dixon’s Warehouse, 1795 (Library of Virginia)': {
		image:
			'scripts/pictures/originals/virginia-tobacco-warehouse-note-1795-library-of-virginia.jpg',
		page: 'https://archive.org/details/CNLno072/page/n17/mode/1up',
		license: 'Public domain (Virginia state record)',
		licenseUrl: 'https://www.lva.virginia.gov/use/policies/photography',
		author: 'Courtesy of the Library of Virginia (Auditor of Public Accounts, Record Group 48)',
		via: 'The Colonial Newsletter 72 (1986), p. 943'
	},
	// R-086, 2026-12-28: a tobacco note, from a book the American Numismatic Society has released on HathiTrust.
	'Virginia tobacco note, 1,000 pounds, 1780 (Newman 1976, p. 95)': {
		image: 'scripts/pictures/originals/virginia-tobacco-note-1000-pounds-1780-newman-ans-1976.jpg',
		page: 'https://hdl.handle.net/2027/mdp.39015005336733',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author:
			'American Numismatic Society, 1976; the note courtesy of the Eric P. Newman Numismatic Education Society',
		via: 'the University of Michigan and HathiTrust'
	},
	// R-086, 2026-12-25: the tobacco notes by the laws that made them.
	'The form of a tobacco receipt, Virginia act of 1764 (Acts of Assembly, 1769, p. 433)': {
		image: 'scripts/pictures/originals/virginia-tobacco-receipt-form-act-1764-printed-1769.jpg',
		page: 'https://archive.org/details/actsofassemblyno00virg/page/n436/mode/1up',
		license: 'Public domain',
		author: 'Colony of Virginia; printed by W. Rind, A. Purdie and J. Dixon, Williamsburg',
		via: 'the University of Pittsburgh Library System and the Internet Archive'
	},
	// R-086: used under Colonial Williamsburg's terms (D15), as the user decided 2026-12-28. The picture is shown whole and unaltered.
	'Maryland tobacco bond, 19 December 1744 (Colonial Williamsburg 2020-1)': {
		image: 'scripts/pictures/originals/maryland-tobacco-bond-1744-colonial-williamsburg.png',
		page: 'https://emuseum.colonialwilliamsburg.org/objects/107443/1744-maryland-tobacco-bond',
		license: "Colonial Williamsburg's terms: non-commercial use, unaltered, with credit",
		licenseUrl: 'https://www.colonialwilliamsburg.org/terms/',
		author:
			'Image courtesy of The Colonial Williamsburg Foundation, www.colonialwilliamsburg.com. All rights reserved',
		via: 'its online collections',
		use: {
			basis: 'terms',
			rationale: 'Shows a real debt in Maryland tobacco, which no freely licensed picture does.'
		}
	},
	'Dues payable in inspectors’ notes, Maryland act of 1763 (Bacon’s Laws, 1765)': {
		image: 'scripts/pictures/originals/maryland-inspectors-notes-act-1763-bacon-1765.jpg',
		page: 'https://msa.maryland.gov/megafile/msa/speccol/sc2900/sc2908/000001/000075/html/am75--592.html',
		license: 'Public domain',
		author: 'Province of Maryland; printed by Jonas Green, Annapolis',
		via: 'the Maryland State Archives'
	},
	// R-086, 2026-12-25 and 28: printed for Mongolia in Soviet Russia and never issued. The front is the side with the signatures.
	'Danzan dollar, 50 cents, 1921, front (Bank of Mongolia)': {
		image: 'scripts/pictures/originals/mongolia-danzan-50-cents-1921-front-bank-of-mongolia.jpg',
		page: 'https://www.mongolbank.mn/en/p/1392',
		license: 'Public domain (currency, Mongolia’s Law on Copyright, art. 7.1.5)',
		licenseUrl: 'https://www.wipo.int/wipolex/en/text/590421',
		author: 'Ministry of Finance of Mongolia',
		via: 'the Bank of Mongolia'
	},
	'Danzan dollar, 50 cents, 1921, back (Bank of Mongolia)': {
		image: 'scripts/pictures/originals/mongolia-danzan-50-cents-1921-back-bank-of-mongolia.jpg',
		page: 'https://www.mongolbank.mn/en/p/1392',
		license: 'Public domain (currency, Mongolia’s Law on Copyright, art. 7.1.5)',
		licenseUrl: 'https://www.wipo.int/wipolex/en/text/590421',
		author: 'Ministry of Finance of Mongolia',
		via: 'the Bank of Mongolia'
	},
	'Danzan dollar, 1 dollar, 1921, front (Bank of Mongolia)': {
		image: 'scripts/pictures/originals/mongolia-danzan-1-dollar-1921-front-bank-of-mongolia.jpg',
		page: 'https://www.mongolbank.mn/en/p/1392',
		license: 'Public domain (currency, Mongolia’s Law on Copyright, art. 7.1.5)',
		licenseUrl: 'https://www.wipo.int/wipolex/en/text/590421',
		author: 'Ministry of Finance of Mongolia',
		via: 'the Bank of Mongolia'
	},
	'Danzan dollar, 1 dollar, 1921, back (Bank of Mongolia)': {
		image: 'scripts/pictures/originals/mongolia-danzan-1-dollar-1921-back-bank-of-mongolia.jpg',
		page: 'https://www.mongolbank.mn/en/p/1392',
		license: 'Public domain (currency, Mongolia’s Law on Copyright, art. 7.1.5)',
		licenseUrl: 'https://www.wipo.int/wipolex/en/text/590421',
		author: 'Ministry of Finance of Mongolia',
		via: 'the Bank of Mongolia'
	},
	'Danzan dollar, 3 dollars, 1921, front (Bank of Mongolia)': {
		image: 'scripts/pictures/originals/mongolia-danzan-3-dollars-1921-front-bank-of-mongolia.jpg',
		page: 'https://www.mongolbank.mn/en/p/1392',
		license: 'Public domain (currency, Mongolia’s Law on Copyright, art. 7.1.5)',
		licenseUrl: 'https://www.wipo.int/wipolex/en/text/590421',
		author: 'Ministry of Finance of Mongolia',
		via: 'the Bank of Mongolia'
	},
	'Danzan dollar, 3 dollars, 1921, back (Bank of Mongolia)': {
		image: 'scripts/pictures/originals/mongolia-danzan-3-dollars-1921-back-bank-of-mongolia.jpg',
		page: 'https://www.mongolbank.mn/en/p/1392',
		license: 'Public domain (currency, Mongolia’s Law on Copyright, art. 7.1.5)',
		licenseUrl: 'https://www.wipo.int/wipolex/en/text/590421',
		author: 'Ministry of Finance of Mongolia',
		via: 'the Bank of Mongolia'
	},
	'Danzan dollar, 5 dollars, 1921, front (Bank of Mongolia)': {
		image: 'scripts/pictures/originals/mongolia-danzan-5-dollars-1921-front-bank-of-mongolia.jpg',
		page: 'https://www.mongolbank.mn/en/p/1392',
		license: 'Public domain (currency, Mongolia’s Law on Copyright, art. 7.1.5)',
		licenseUrl: 'https://www.wipo.int/wipolex/en/text/590421',
		author: 'Ministry of Finance of Mongolia',
		via: 'the Bank of Mongolia'
	},
	'Danzan dollar, 5 dollars, 1921, back (Bank of Mongolia)': {
		image: 'scripts/pictures/originals/mongolia-danzan-5-dollars-1921-back-bank-of-mongolia.jpg',
		page: 'https://www.mongolbank.mn/en/p/1392',
		license: 'Public domain (currency, Mongolia’s Law on Copyright, art. 7.1.5)',
		licenseUrl: 'https://www.wipo.int/wipolex/en/text/590421',
		author: 'Ministry of Finance of Mongolia',
		via: 'the Bank of Mongolia'
	},
	'Danzan dollar, 10 dollars, 1921, front (Bank of Mongolia)': {
		image: 'scripts/pictures/originals/mongolia-danzan-10-dollars-1921-front-bank-of-mongolia.jpg',
		page: 'https://www.mongolbank.mn/en/p/1392',
		license: 'Public domain (currency, Mongolia’s Law on Copyright, art. 7.1.5)',
		licenseUrl: 'https://www.wipo.int/wipolex/en/text/590421',
		author: 'Ministry of Finance of Mongolia',
		via: 'the Bank of Mongolia'
	},
	'Danzan dollar, 10 dollars, 1921, back (Bank of Mongolia)': {
		image: 'scripts/pictures/originals/mongolia-danzan-10-dollars-1921-back-bank-of-mongolia.jpg',
		page: 'https://www.mongolbank.mn/en/p/1392',
		license: 'Public domain (currency, Mongolia’s Law on Copyright, art. 7.1.5)',
		licenseUrl: 'https://www.wipo.int/wipolex/en/text/590421',
		author: 'Ministry of Finance of Mongolia',
		via: 'the Bank of Mongolia'
	},
	'Danzan dollar, 25 dollars, 1921, front (Bank of Mongolia)': {
		image: 'scripts/pictures/originals/mongolia-danzan-25-dollars-1921-front-bank-of-mongolia.jpg',
		page: 'https://www.mongolbank.mn/en/p/1392',
		license: 'Public domain (currency, Mongolia’s Law on Copyright, art. 7.1.5)',
		licenseUrl: 'https://www.wipo.int/wipolex/en/text/590421',
		author: 'Ministry of Finance of Mongolia',
		via: 'the Bank of Mongolia'
	},
	'Danzan dollar, 25 dollars, 1921, back (Bank of Mongolia)': {
		image: 'scripts/pictures/originals/mongolia-danzan-25-dollars-1921-back-bank-of-mongolia.jpg',
		page: 'https://www.mongolbank.mn/en/p/1392',
		license: 'Public domain (currency, Mongolia’s Law on Copyright, art. 7.1.5)',
		licenseUrl: 'https://www.wipo.int/wipolex/en/text/590421',
		author: 'Ministry of Finance of Mongolia',
		via: 'the Bank of Mongolia'
	},
	'Genbun koban, 1736–1740, front (ANS 1937.179.5417)': {
		image: 'https://numismatics.org/collectionimages/19001949/1937/1937.179.5417.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1937.179.5417',
		license: 'Public domain',
		author: 'ANS 1937.179.5417. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Genbun koban, 1736–1740, back (ANS 1937.179.5417)': {
		image: 'https://numismatics.org/collectionimages/19001949/1937/1937.179.5417.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1937.179.5417',
		license: 'Public domain',
		author: 'ANS 1937.179.5417. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Kashmir chilki rupee, 1862, front (ANS 1980.99.103)': {
		image: 'https://numismatics.org/collectionimages/19501999/1980/1980.99.103.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1980.99.103',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 1980.99.103. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Kashmir chilki rupee, 1862, back (ANS 1980.99.103)': {
		image: 'https://numismatics.org/collectionimages/19501999/1980/1980.99.103.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1980.99.103',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 1980.99.103. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	// R-086, 2026-12-25: the British Museum, searched through a browser; the notes' two sides are cut from one photograph.
	'Northern Russia 10 roubles, 1918, front (British Museum CIB.17566)': {
		image: 'scripts/pictures/originals/north-russia-10-roubles-note-1918-british-museum-front.jpg',
		page: 'https://www.britishmuseum.org/collection/object/C_CIB-17566',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'The Trustees of the British Museum',
		via: 'the British Museum'
	},
	'Northern Russia 10 roubles, 1918, back (British Museum CIB.17566)': {
		image: 'scripts/pictures/originals/north-russia-10-roubles-note-1918-british-museum-back.jpg',
		page: 'https://www.britishmuseum.org/collection/object/C_CIB-17566',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'The Trustees of the British Museum',
		via: 'the British Museum'
	},
	'El Salvador 2 reales, 1828 (British Museum 1866,0324.173)': {
		image: 'scripts/pictures/originals/el-salvador-2-reales-1828-british-museum-1866-0324-173.jpg',
		page: 'https://www.britishmuseum.org/collection/object/C_1866-0324-173',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'The Trustees of the British Museum',
		via: 'the British Museum'
	},
	'El Salvador 2 reales, 1835 (British Museum 1865,0612.48)': {
		image: 'scripts/pictures/originals/el-salvador-2-reales-1835-british-museum-1865-0612-48.jpg',
		page: 'https://www.britishmuseum.org/collection/object/C_1865-0612-48',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'The Trustees of the British Museum',
		via: 'the British Museum'
	},
	'Banco Nacional de la República de Colombia 1 peso, 1895, front (British Museum PM.371)': {
		image: 'scripts/pictures/originals/colombia-1-peso-note-1895-british-museum-front.jpg',
		page: 'https://www.britishmuseum.org/collection/object/C_PM-371',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'The Trustees of the British Museum',
		via: 'the British Museum'
	},
	'Banco Nacional de la República de Colombia 1 peso, 1895, back (British Museum PM.371)': {
		image: 'scripts/pictures/originals/colombia-1-peso-note-1895-british-museum-back.jpg',
		page: 'https://www.britishmuseum.org/collection/object/C_PM-371',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'The Trustees of the British Museum',
		via: 'the British Museum'
	},
	'Banco Nacional de la República de Colombia 50 centavos, 1886, proof (British Museum 1984,0605.1266)':
		{
			image: 'scripts/pictures/originals/colombia-50-centavos-note-1886-british-museum-front.jpg',
			page: 'https://www.britishmuseum.org/collection/object/C_1984-0605-1266',
			license: 'CC BY-NC-SA 4.0',
			licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
			author: 'The Trustees of the British Museum',
			via: 'the British Museum'
		},
	'Chinese silver ingot, 17th century (British Museum 1993,0638.2)': {
		image: 'scripts/pictures/originals/china-silver-ingot-1600s-british-museum-1993-0638-2.jpg',
		page: 'https://www.britishmuseum.org/collection/object/C_1993-0638-2',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'The Trustees of the British Museum',
		via: 'the British Museum'
	},
	'Terceira 80 réis, 1829 (British Museum C.181)': {
		image: 'scripts/pictures/originals/terceira-80-reis-1829-british-museum-c-181.jpg',
		page: 'https://www.britishmuseum.org/collection/object/C_C-181',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'The Trustees of the British Museum',
		via: 'the British Museum'
	},
	'Afghanistan 1 paisa, 1913–14 (British Museum 2005,1111.349)': {
		image: 'scripts/pictures/originals/afghanistan-paisa-1913-british-museum-2005-1111-349.jpg',
		page: 'https://www.britishmuseum.org/collection/object/C_2005-1111-349',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'The Trustees of the British Museum',
		via: 'the British Museum'
	},
	'Akkadian silver ring used as currency, about 2250 BCE (British Museum 141616)': {
		image: 'scripts/pictures/originals/akkadian-silver-ring-currency-british-museum-141616.jpg',
		page: 'https://www.britishmuseum.org/collection/object/W_1991-0128-1',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'The Trustees of the British Museum',
		via: 'the British Museum'
	},
	// R-086, 2026-12-24
	'Olivella nana shells, Benguela, Angola (Natural History Museum Rotterdam, NMR 62163)': {
		image: 'https://www.nmr-pics.nl/PICTURES/NMR993000062163A.jpg',
		page: 'https://www.gbif.org/occurrence/2570136332',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Joop Trausel and Frans Slieker, Natural History Museum Rotterdam',
		via: 'GBIF'
	},
	'Olive shell of Angola, side view (iNaturalist, jf_26)': {
		image: 'https://inaturalist-open-data.s3.amazonaws.com/photos/356306380/original.jpg',
		page: 'https://www.inaturalist.org/observations/201810624',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'jf_26',
		via: 'iNaturalist'
	},
	'Two samples of vadmal (Upplandsmuseet, UM32776)': {
		image: 'https://mm.dimu.org/image/012s93CExcRM?dimension=1200x1200',
		page: 'https://digitaltmuseum.se/011023877049/vadmal',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Upplandsmuseet',
		via: 'DigitaltMuseum'
	},
	'Hanover 2/3 thaler, 1801, value side (Münzkabinett Berlin, 18213937)': {
		image: 'https://ikmk.smb.museum/mk-edit/images/n14/14008/rs_org.jpg',
		page: 'https://ikmk.smb.museum/object?lang=en&id=18213937',
		license: 'Public Domain Mark 1.0',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'Münzkabinett, Staatliche Museen zu Berlin',
		via: 'the Münzkabinett’s catalogue'
	},
	'Hanover 2/3 thaler, 1801, head side (Münzkabinett Berlin, 18213937)': {
		image: 'https://ikmk.smb.museum/mk-edit/images/n14/14008/vs_org.jpg',
		page: 'https://ikmk.smb.museum/object?lang=en&id=18213937',
		license: 'Public Domain Mark 1.0',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'Münzkabinett, Staatliche Museen zu Berlin',
		via: 'the Münzkabinett’s catalogue'
	},
	'Calenberg 2/3 thaler, 1679 (Münzkabinett Berlin, 18264692)': {
		image: 'https://ikmk.smb.museum/mk-edit/images/n67/67591/rs_org.jpg',
		page: 'https://ikmk.smb.museum/object?lang=en&id=18264692',
		license: 'Public Domain Mark 1.0',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'Münzkabinett, Staatliche Museen zu Berlin',
		via: 'the Münzkabinett’s catalogue'
	},
	// Used as fair use (D15) through other Wikipedias' non-free copies, and from the issuer's site (2026-12-14).
	'Syrian pound 100 note of 2025, front (Arabic Wikipedia)': {
		image: 'https://upload.wikimedia.org/wikipedia/ar/a/a1/100_Pounds_Syria_2025.jpg',
		page: 'https://ar.wikipedia.org/wiki/%D9%85%D9%84%D9%81:100_Pounds_Syria_2025.jpg',
		license: 'Fair use',
		author: 'Central Bank of Syria',
		via: 'Arabic Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'Macedonian denar 5 denari coin (Bosnian Wikipedia, from the National Bank)': {
		image: 'https://upload.wikimedia.org/wikipedia/bs/0/0f/5_denari.jpg',
		page: 'https://bs.wikipedia.org/wiki/Datoteka:5_denari.jpg',
		license: 'Fair use',
		author: 'National Bank of the Republic of North Macedonia',
		via: 'Bosnian Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'Mozambican metical notes of the 2024 series (Banco de Moçambique)': {
		image: 'https://www.bancomoc.mz/media/v5unfhpf/notas-01.jpg',
		page: 'https://www.bancomoc.mz/pt/aprenda-mais/moeda/notas/',
		license: 'Fair use',
		author: 'Banco de Moçambique',
		via: 'the Banco de Moçambique',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	// A free photo kept on German Wikipedia after Commons deleted it (2026-12-14).
	'Icelandic króna coins of 1, 10, 50 and 100 krónur (German Wikipedia, Thorsten Schmidt)': {
		image: 'https://upload.wikimedia.org/wikipedia/de/f/f2/Iceland_Krona_Coins.jpg',
		page: 'https://de.wikipedia.org/wiki/Datei:Iceland_Krona_Coins.jpg',
		license: 'CC BY-SA 3.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
		author: 'Thorsten Schmidt',
		via: 'German Wikipedia'
	},
	// From the issuers' own sites, read through a browser (2026-12-14), as fair use (D15). The Central Bank of
	// Iceland forbids altering the pictures on its notes, so this one has no overprint.
	'Icelandic króna 10,000 note, front (Central Bank of Iceland)': {
		image: 'https://cb.is/library/?itemid=3d7d2d87-bd33-4b2d-a483-7f3d550b9f98',
		page: 'https://cb.is/payments/banknotes-and-coin/valid-banknotes-in-circulation/',
		license: 'Fair use',
		author: 'Central Bank of Iceland',
		via: 'the Central Bank of Iceland',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's notes in use now; neither Commons nor English Wikipedia has a picture of them, their design being under copyright."
		}
	},
	'São Tomé and Príncipe dobra: poster of the 2018 monetary reform (Banco Central de São Tomé e Príncipe)':
		{
			image: 'https://www.bcstp.st/Bcstp/rm/Poster.jpg',
			page: 'https://www.bcstp.st/Reforma_Monetaria',
			license: 'Fair use',
			author: 'Banco Central de São Tomé e Príncipe',
			via: 'the Banco Central de São Tomé e Príncipe',
			use: {
				basis: 'fair-use',
				rationale:
					"Shows this currency's notes in use now; neither Commons nor English Wikipedia has a picture of them, their design being under copyright."
			}
		},
	// The note's picture as it is stored in the same bank's poster as a PDF (2026-12-18).
	'São Tomé and Príncipe dobra 200 note of the 2018 family, front (Banco Central de São Tomé e Príncipe)':
		{
			image: 'https://bcstp.st/Bcstp/rm/Poster.pdf',
			pdfImage: { width: 692, height: 297 },
			page: 'https://www.bcstp.st/Reforma_Monetaria',
			license: 'Fair use',
			author: 'Banco Central de São Tomé e Príncipe',
			via: 'the Banco Central de São Tomé e Príncipe',
			use: {
				basis: 'fair-use',
				rationale:
					"Shows this currency's notes in use now; neither Commons nor English Wikipedia has a picture of them, their design being under copyright.",
				specimen: true
			}
		},
	// From the issuers' own sites, read through a browser (2026-12-14). The Taiwanese central bank's site lets
	// works published under its name be reproduced within reasonable scope, with the source credited.
	'New Taiwan dollar 100 note of 2001, front (Central Bank of the Republic of China (Taiwan) currency museum)':
		{
			image: 'https://museum.cbc.gov.tw/ExhibitsImg/Search/511010084_1.png',
			page: 'https://museum.cbc.gov.tw/web/zh-tw/circulation/banknote/43',
			license: "Central Bank's terms: reuse within reasonable scope, with credit",
			licenseUrl: 'https://museum.cbc.gov.tw/web/zh-tw/announcement/copyright',
			author: 'Central Bank of the Republic of China (Taiwan)',
			via: "the Central Bank's currency museum",
			use: {
				basis: 'terms',
				rationale:
					"Shows this currency's notes in use now; neither Commons nor English Wikipedia has a picture of them, their design being under copyright.",
				specimen: true
			}
		},
	'Zambian kwacha K200 note of the Heritage series, front (Bank of Zambia)': {
		image: 'https://www.boz.zm/sites/default/files/2026-03/Specimen%20K200%20Front%20%281%29.jpg',
		page: 'https://www.boz.zm/currency/all-denominations',
		license: 'Fair use',
		author: 'Bank of Zambia',
		via: 'the Bank of Zambia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's notes in use now; neither Commons nor English Wikipedia has a picture of them, their design being under copyright."
		}
	},
	'South Sudanese pound 1,000 note, front (Bank of South Sudan)': {
		image: 'https://boss.gov.ss/wp-content/uploads/2026/06/1000SSP-1.jpg',
		page: 'https://boss.gov.ss/bank-notes/',
		license: 'Fair use',
		author: 'Bank of South Sudan',
		via: 'the Bank of South Sudan',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's notes in use now; neither Commons nor English Wikipedia has a picture of them, their design being under copyright.",
			specimen: true
		}
	},
	// Used as fair use (D15), from the issuers' own sites (2026-12-14). The HKMA's notice requires its written
	// consent for reproductions of notes, but not for images viewed on screens; both images carry a specimen mark.
	'Hong Kong 1,000 dollars note of the 2018 series, HSBC (Hong Kong Monetary Authority)': {
		image:
			'https://www.hkma.gov.hk/media/eng/img/key-functions/money/notes-and-coins/notes/design-security-features-of-currency-notes/2018/HSBC/1000/banknotes_hsbc_1000_front_mark.jpg',
		page: 'https://www.hkma.gov.hk/eng/key-functions/money/hong-kong-currency/notes/design-and-security-features-of-currency-notes/',
		license: 'Fair use',
		author: 'Hong Kong Monetary Authority',
		via: 'the Hong Kong Monetary Authority',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's notes in use now; neither Commons nor English Wikipedia has a picture of them, their design being under copyright."
		}
	},
	"Renminbi 50 yuan note of the 2019 edition (People's Bank of China)": {
		image: 'http://www.pbc.gov.cn/rmyh/2019rmb/img/fangda-50-zheng_big.jpg',
		page: 'http://www.pbc.gov.cn/rmyh/2019rmb/index.html',
		license: 'Fair use',
		author: "People's Bank of China",
		via: "the People's Bank of China",
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's notes in use now; neither Commons nor English Wikipedia has a picture of them, their design being under copyright."
		}
	},
	// Used as fair use (D15), from the issuing bank's own site (2026-12-14), which states no terms.
	'Tonga 10 paʻanga note of the 2023 series (National Reserve Bank of Tonga)': {
		image: 'https://www.reservebank.to/data/imgs/corps/currency/series/2023/10Paanga_OBV.jpg',
		page: 'https://www.reservebank.to/index.php/banknotes/currency/the-2023-banknote-series',
		license: 'Fair use',
		author: 'National Reserve Bank of Tonga',
		via: 'the National Reserve Bank of Tonga',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's notes in use now; neither Commons nor English Wikipedia has a picture of them, their design being under copyright.",
			specimen: true
		}
	},
	'Samoa 10 tala polymer note, 2023 (Central Bank of Samoa)': {
		image: 'https://www.cbs.gov.ws/media/10-tala-polymer-A.jpg',
		page: 'https://www.cbs.gov.ws/samoan-polymer-bank-note',
		license: 'Fair use',
		author: 'Central Bank of Samoa',
		via: 'the Central Bank of Samoa',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's notes in use now; neither Commons nor English Wikipedia has a picture of them, their design being under copyright."
		}
	},
	// Used as fair use (D15), through English Wikipedia's copies (2026-12-14, second pass).
	'2019 Obverse 10 Florin.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/6/67/2019_Obverse_10_Florin.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:2019_Obverse_10_Florin.jpg',
		license: 'Fair use',
		author: 'Centrale Bank van Aruba',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'Brunei 5 dollar 2011 polymer note.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/c/c7/Brunei_5_dollar_2011_polymer_note.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:Brunei_5_dollar_2011_polymer_note.jpg',
		license: 'Fair use',
		author: 'Autoriti Monetari Brunei Darussalam',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'Billetes de Chile.png': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/f/f9/Billetes_de_Chile.png?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:Billetes_de_Chile.png',
		license: 'Fair use',
		author: 'Banco Central de Chile',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'New5fijidollar.png': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/0/09/New5fijidollar.png?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:New5fijidollar.png',
		license: 'Fair use',
		author: 'Reserve Bank of Fiji',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'GYDnotes.png': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/b/b1/GYDnotes.png?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:GYDnotes.png',
		license: 'Fair use',
		author: 'Bank of Guyana',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'20Lempira.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/a/a5/20Lempira.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:20Lempira.jpg',
		license: 'Fair use',
		author: 'Banco Central de Honduras',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'10 JOD Obverse1.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/5/5e/10_JOD_Obverse1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:10_JOD_Obverse1.jpg',
		license: 'Fair use',
		author: 'Central Bank of Jordan',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'1 Maldivian rufiyaa coin.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/c/c0/1_Maldivian_rufiyaa_coin.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:1_Maldivian_rufiyaa_coin.jpg',
		license: 'Fair use',
		author: 'Maldives Monetary Authority',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'Peru Currency.png': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/d/d3/Peru_Currency.png?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:Peru_Currency.png',
		license: 'Fair use',
		author: 'Banco Central de Reserva del Perú',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'K50back.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/e/ec/K50back.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:K50back.jpg',
		license: 'Fair use',
		author: 'Bank of Papua New Guinea',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'Central African CFA franc (1000-franc bill).jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/1/1d/Central_African_CFA_franc_%281000-franc_bill%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:Central_African_CFA_franc_(1000-franc_bill).jpg',
		license: 'Fair use',
		author: 'Bank of Central African States',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'Scan of 4 Algerian coins.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/9/9d/Scan_of_4_Algerian_coins.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:Scan_of_4_Algerian_coins.jpg',
		license: 'Fair use',
		author: 'Bank of Algeria',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'St helena£1.JPG': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/7/7c/St_helena%C2%A31.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:St_helena£1.JPG',
		license: 'Fair use',
		author: 'Government of St Helena',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'HKD coins both side.png': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/0/09/HKD_coins_both_side.png?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:HKD_coins_both_side.png',
		license: 'Fair use',
		author: 'Hong Kong Monetary Authority',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	// Used without a free license (D15), through English Wikipedia's copies (2026-12-14).
	'Bank of England £50 Series G II obverse.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/8/8b/Bank_of_England_%C2%A350_Series_G_II_obverse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:Bank_of_England_£50_Series_G_II_obverse.jpg',
		license: "Bank of England's reproduction conditions",
		licenseUrl: 'https://www.bankofengland.co.uk/banknotes/using-images-of-banknotes',
		author: 'Bank of England',
		via: 'English Wikipedia',
		use: {
			basis: 'terms',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'2016 Australian five dollar note obverse.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/9/98/2016_Australian_five_dollar_note_obverse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:2016_Australian_five_dollar_note_obverse.jpg',
		license: 'Fair use',
		author: 'Reserve Bank of Australia',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'New Zealand twenty-dollar banknote, Series 7.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/3/37/New_Zealand_twenty-dollar_banknote%2C_Series_7.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:New_Zealand_twenty-dollar_banknote,_Series_7.jpg',
		license: 'Fair use',
		author: 'Reserve Bank of New Zealand',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'2 Singapore dollar front - Portrait Series.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/4/42/2_Singapore_dollar_front_-_Portrait_Series.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:2_Singapore_dollar_front_-_Portrait_Series.jpg',
		license: 'Fair use',
		author: 'Monetary Authority of Singapore',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'Canadian Frontier Banknotes faces.png': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/9/92/Canadian_Frontier_Banknotes_faces.png?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:Canadian_Frontier_Banknotes_faces.png',
		license: 'Fair use',
		author: 'Bank of Canada',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'Collage SEK.png': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/d/d5/Collage_SEK.png?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:Collage_SEK.png',
		license: 'Fair use',
		author: 'Sveriges Riksbank',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'South African rand - 2023 banknotes.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/5/5d/South_African_rand_-_2023_banknotes.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:South_African_rand_-_2023_banknotes.jpg',
		license: 'Fair use',
		author: 'South African Reserve Bank',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'50dinarsfront (Small).jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/9/95/50dinarsfront_%28Small%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:50dinarsfront_(Small).jpg',
		license: 'Fair use',
		author: 'Central Bank of Iraq',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'Series 2020 TTD Polymer Design.png': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/4/4f/Series_2020_TTD_Polymer_Design.png?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:Series_2020_TTD_Polymer_Design.png',
		license: 'Fair use',
		author: 'Central Bank of Trinidad and Tobago',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'Dop2014notes 100 front.png': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/f/fc/Dop2014notes_100_front.png?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:Dop2014notes_100_front.png',
		license: 'Fair use',
		author: 'Banco Central de la República Dominicana',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'One pound coin (Gibraltar) reverse.png': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/9/93/One_pound_coin_%28Gibraltar%29_reverse.png?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:One_pound_coin_(Gibraltar)_reverse.png',
		license: 'Fair use',
		author: 'Government of Gibraltar',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'Falklands one pound coin.JPG': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/8/87/Falklands_one_pound_coin.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:Falklands_one_pound_coin.JPG',
		license: 'Fair use',
		author: 'Falkland Islands Government',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	'New Malaysian Currency Design.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/5/5c/New_Malaysian_Currency_Design.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:New_Malaysian_Currency_Design.jpg',
		license: 'Fair use',
		author: 'Bank Negara Malaysia',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'New-Generation-100-Shillings-Observe.png': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/6/6b/New-Generation-100-Shillings-Observe.png?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:New-Generation-100-Shillings-Observe.png',
		license: 'Fair use',
		author: 'Central Bank of Kenya',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'NPR 1000 (obverse).jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/c/c5/NPR_1000_%28obverse%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:NPR_1000_(obverse).jpg',
		license: 'Fair use',
		author: 'Nepal Rastra Bank',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'Botswana 2-pula banknote (1980s).png': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/5/57/Botswana_2-pula_banknote_%281980s%29.png?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:Botswana_2-pula_banknote_(1980s).png',
		license: 'Fair use',
		author: 'Bank of Botswana',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'500KMF obverse.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/d/d7/500KMF_obverse.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:500KMF_obverse.jpg',
		license: 'Fair use',
		author: 'Banque Centrale des Comores',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'UgandanShillings1000.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/c/ce/UgandanShillings1000.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:UgandanShillings1000.jpg',
		license: 'Fair use',
		author: 'Bank of Uganda',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'Zimbabwe Gold coins.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/f/fe/Zimbabwe_Gold_coins.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:Zimbabwe_Gold_coins.jpg',
		license: 'Fair use',
		author: 'Reserve Bank of Zimbabwe (coins); Kerngesund1985 (photograph)',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes in use now; Commons has none, their design being under copyright."
		}
	},
	// Public domain as a work of Ghana's government; on English Wikipedia only (2026-12-14).
	'Ghana Cedi banknotes.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/7/7a/Ghana_Cedi_banknotes.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:Ghana_Cedi_banknotes.jpg',
		license: 'Public domain (Ghana)',
		author: 'Yaw Owusu',
		via: 'English Wikipedia'
	},
	// Through DigitalNZ (no key; 2026-12-13). Auckland Museum serves only this 400 px copy openly.
	'Malta 1 shilling note, Government of Malta (Auckland Museum 2019.62.497)': {
		image:
			'https://collection-api.aucklandmuseum.com/records/images/medium/460211/960686234be953b7b5406a34f8a51412e1be749e.jpg',
		page: 'https://www.aucklandmuseum.com/discover/collections/record/915963',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Auckland War Memorial Museum Tāmaki Paenga Hira',
		via: 'Auckland Museum'
	},
	// A collector's own photos on the Internet Archive (2026-12-13).
	'Rhodesia and Nyasaland half crown, 1955 (Internet Archive, Valley of Coins)': {
		image:
			'https://archive.org/download/rhodesia-and-nyasaland-km-7-half-crown-1955/RhodesiaAndNyasaland_km_7_Half_Crown_1955_rev.JPG',
		page: 'https://archive.org/details/rhodesia-and-nyasaland-km-7-half-crown-1955',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'Valley of Coins',
		via: 'the Internet Archive'
	},
	'Rhodesia and Nyasaland penny, 1956 (Internet Archive, Valley of Coins)': {
		image:
			'https://archive.org/download/rhodesia-and-nyasaland-km-2-penny-1956/RhodesiaAndNyasaland_km_2_Penny_1956_rev.JPG',
		page: 'https://archive.org/details/rhodesia-and-nyasaland-km-2-penny-1956',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'Valley of Coins',
		via: 'the Internet Archive'
	},
	'Malawi florin, 1964, reverse (Internet Archive, Valley of Coins)': {
		image: 'https://archive.org/download/malawi-km-3-florin-1964/Malawi_km_3_Florin_1964_rev.JPG',
		page: 'https://archive.org/details/malawi-km-3-florin-1964',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'Valley of Coins',
		via: 'the Internet Archive'
	},
	'Malawi florin, 1964, obverse (Internet Archive, Valley of Coins)': {
		image: 'https://archive.org/download/malawi-km-3-florin-1964/Malawi_km_3_Florin_1964_obv.JPG',
		page: 'https://archive.org/details/malawi-km-3-florin-1964',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'Valley of Coins',
		via: 'the Internet Archive'
	},
	// The prewar Estonian kroon, and the ECU's official and private pieces (2026-12-12).
	'Estonia 100 krooni, 1935 (Flickr, tm-tm)': {
		image: 'https://live.staticflickr.com/3624/3542180732_d18ba55cdc_b.jpg',
		page: 'https://www.flickr.com/photos/52942259@N00/3542180732',
		license: 'CC BY-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
		author: 'tm-tm',
		via: 'Flickr'
	},
	'Estonia 5 krooni, 1929 (Flickr, tm-tm)': {
		image: 'https://live.staticflickr.com/3365/3215609036_8e9e8bebfc_b.jpg',
		page: 'https://www.flickr.com/photos/52942259@N00/3215609036',
		license: 'CC BY-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
		author: 'tm-tm',
		via: 'Flickr'
	},
	'France 100 francs / 15 écus, 1990 (Flickr, Numismatic Coins & History)': {
		image: 'https://live.staticflickr.com/282/19575564072_5d28bd7a74_b.jpg',
		page: 'https://www.flickr.com/photos/125701391@N05/19575564072',
		license: 'CC BY-NC-ND 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/2.0/',
		author: 'Numismatic Coins & History',
		via: 'Flickr'
	},
	'Gibraltar 35 ecus / 25 pounds, 1992 (Flickr, Numismatic Coins & History)': {
		image: 'https://live.staticflickr.com/3851/15265412885_a167b1e43d_b.jpg',
		page: 'https://www.flickr.com/photos/125701391@N05/15265412885',
		license: 'CC BY-NC-ND 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/2.0/',
		author: 'Numismatic Coins & History',
		via: 'Flickr'
	},
	'Netherlands 10 ecu, 1995 (Flickr, Numismatic Coins & History)': {
		image: 'https://live.staticflickr.com/553/18524637368_a2ddd0d19c_b.jpg',
		page: 'https://www.flickr.com/photos/125701391@N05/18524637368',
		license: 'CC BY-NC-ND 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/2.0/',
		author: 'Numismatic Coins & History',
		via: 'Flickr'
	},
	'Ireland 10 ECU, 1990 (Flickr, arseni.mourzenko)': {
		image: 'https://live.staticflickr.com/65535/49822775617_cc6876ca63_b.jpg',
		page: 'https://www.flickr.com/photos/129494664@N04/49822775617',
		license: 'CC BY-NC 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/2.0/',
		author: 'arseni.mourzenko',
		via: 'Flickr'
	},
	'ECU 1993 token (Flickr, Leo Reynolds)': {
		image: 'https://live.staticflickr.com/6/5545694_4b9a798dc6_b.jpg',
		page: 'https://www.flickr.com/photos/49968232@N00/5545694',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: 'Leo Reynolds',
		via: 'Flickr'
	},
	'ECU Europa III token (Flickr, Leo Reynolds)': {
		image: 'https://live.staticflickr.com/130/369780445_80d907af25_b.jpg',
		page: 'https://www.flickr.com/photos/49968232@N00/369780445',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: 'Leo Reynolds',
		via: 'Flickr'
	},
	'10 ECU specimen note, 1992 (Flickr, Vintage Printery)': {
		image: 'https://live.staticflickr.com/1508/25576026651_d6b3361ab3_b.jpg',
		page: 'https://www.flickr.com/photos/30438072@N07/25576026651',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: 'Vintage Printery',
		via: 'Flickr'
	},
	// Current currencies, for their galleries (2026-12-12).
	'Egypt 5 piastres coin (Flickr, Andersannipal)': {
		image: 'https://live.staticflickr.com/4767/25080987697_d3c4ce3294_b.jpg',
		page: 'https://www.flickr.com/photos/85384040@N05/25080987697',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'Andersannipal',
		via: 'Flickr'
	},
	'Iceland 1000 krónur (Flickr, James Cridland)': {
		image: 'https://live.staticflickr.com/2350/2324872085_9d5428d266_b.jpg',
		page: 'https://www.flickr.com/photos/18378655@N00/2324872085',
		license: 'CC BY 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
		author: 'James Cridland',
		via: 'Flickr'
	},
	'Poland 50 and 100 złotych (Flickr, Olgierd Pstrykotwórca)': {
		image: 'https://live.staticflickr.com/4667/25667055967_e622e13a79_b.jpg',
		page: 'https://www.flickr.com/photos/12896810@N00/25667055967',
		license: 'CC BY 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
		author: 'Olgierd Pstrykotwórca',
		via: 'Flickr'
	},
	'Vanuatu 1000 vatu (Flickr, meccanohig)': {
		image: 'https://live.staticflickr.com/4064/4485492363_3976b301e7_b.jpg',
		page: 'https://www.flickr.com/photos/9593528@N08/4485492363',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: 'meccanohig',
		via: 'Flickr'
	},
	'China 1 yuan (Flickr, nayukim)': {
		image: 'https://live.staticflickr.com/3452/3827179640_19606d61d8_b.jpg',
		page: 'https://www.flickr.com/photos/41506934@N03/3827179640',
		license: 'CC BY 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
		author: 'nayukim',
		via: 'Flickr'
	},
	'Iraq 25 dinars (Flickr, D-Stanley)': {
		image: 'https://live.staticflickr.com/2944/33979328161_60965d0905_b.jpg',
		page: 'https://www.flickr.com/photos/79721788@N00/33979328161',
		license: 'CC BY 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
		author: 'D-Stanley',
		via: 'Flickr'
	},
	'Nigeria 5 naira (Flickr, Shardayyy)': {
		image: 'https://live.staticflickr.com/4071/4711018977_622fe4dee0_b.jpg',
		page: 'https://www.flickr.com/photos/13983135@N08/4711018977',
		license: 'CC BY 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
		author: 'Shardayyy',
		via: 'Flickr'
	},
	'Pakistan 2 rupees coin (Flickr, rchughtai)': {
		image: 'https://live.staticflickr.com/2379/2362134140_d688a1781d_b.jpg',
		page: 'https://www.flickr.com/photos/19769914@N00/2362134140',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: "rchughtai -- 'not very active'",
		via: 'Flickr'
	},
	'Specimen florin, British East Africa, 1920, obverse (Museums Victoria 77295)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/18/512968-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/77295',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Taryn Ellis, Museums Victoria',
		via: 'Museums Victoria'
	},
	'Specimen florin, British East Africa, 1920, reverse (Museums Victoria 77295)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/20/512970-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/77295',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Taryn Ellis, Museums Victoria',
		via: 'Museums Victoria'
	},
	'Half rial Saidi note, Muscat and Oman, 1970 (Flickr, Vintage Printery)': {
		image: 'https://live.staticflickr.com/65535/50067412413_9f785a2c0d_b.jpg',
		page: 'https://www.flickr.com/photos/30438072@N07/50067412413',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: 'Vintage Printery',
		via: 'Flickr'
	},
	'Coin, 1 shilling, Zambia, 1964 (Museums Victoria 79479)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/25/540975-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/79479',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Heath Warwick, Museums Victoria',
		via: 'Museums Victoria'
	},
	'Laos 1 kip, 1976 (Flickr, Vintage Printery)': {
		image: 'https://live.staticflickr.com/65535/49820105653_d88db93c91_b.jpg',
		page: 'https://www.flickr.com/photos/30438072@N07/49820105653',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: 'Vintage Printery',
		via: 'Flickr'
	},
	'Portuguese Guinea 1 escudo, 1946 (Flickr, Numismatic Coins & History)': {
		image: 'https://live.staticflickr.com/3896/15165867491_4697dcd960_b.jpg',
		page: 'https://www.flickr.com/photos/125701391@N05/15165867491',
		license: 'CC BY-NC-ND 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/2.0/',
		author: 'Numismatic Coins & History',
		via: 'Flickr'
	},
	'Zaire 100 nouveaux zaïres, 1993 (Flickr, Vintage Printery)': {
		image: 'https://live.staticflickr.com/65535/54372809470_787bb7787f_b.jpg',
		page: 'https://www.flickr.com/photos/30438072@N07/54372809470',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: 'Vintage Printery',
		via: 'Flickr'
	},
	'Zaire 50 nouveaux zaïres, 1994 (Flickr, Vintage Printery)': {
		image: 'https://live.staticflickr.com/65535/49783050488_f70138ef59_b.jpg',
		page: 'https://www.flickr.com/photos/30438072@N07/49783050488',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: 'Vintage Printery',
		via: 'Flickr'
	},
	// The American Numismatic Society: each record states its images' licence (CC BY-NC 4.0, NC:
	// non-commercial use only); its credit line names the accession number.
	'Banco de Angola 10 angolares, 1947 (ANS 1992.117.31)': {
		image: 'https://numismatics.org/collectionimages/19501999/1992/1992.117.31.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1992.117.31',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 1992.117.31. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Banco de Angola 5 angolares, 1947 (ANS 1992.117.30)': {
		image: 'https://numismatics.org/collectionimages/19501999/1992/1992.117.30.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1992.117.30',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 1992.117.30. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Bahamas Government 1 pound (ANS 1992.117.460)': {
		image: 'https://numismatics.org/collectionimages/19501999/1992/1992.117.460.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1992.117.460',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 1992.117.460. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Bahamas Government 10 shillings (ANS 1992.117.457)': {
		image: 'https://numismatics.org/collectionimages/19501999/1992/1992.117.457.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1992.117.457',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 1992.117.457. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Banco Central de la República Argentina 1000 pesos argentinos, 1984 (ANS 1992.117.261)': {
		image: 'https://numismatics.org/collectionimages/19501999/1992/1992.117.261.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1992.117.261',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 1992.117.261. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Banco Central de la República Argentina 500 pesos argentinos, 1984 (ANS 1992.117.260)': {
		image: 'https://numismatics.org/collectionimages/19501999/1992/1992.117.260.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1992.117.260',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 1992.117.260. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	// Photos on Flickr; licence read on each photo's page (2026-12-12). NC: non-commercial use only (D13).
	'Tres Pesos Convertibles, 1994 (Flickr, mlcastle)': {
		image: 'https://live.staticflickr.com/47/145896126_3e6d9522b0_b.jpg',
		page: 'https://www.flickr.com/photos/66458073@N00/145896126',
		license: 'CC BY-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
		author: 'mike (mlcastle)',
		via: 'Flickr'
	},
	'Guinea 500 francs, 1960 (Flickr, Vintage Printery)': {
		image: 'https://live.staticflickr.com/65535/53616153651_4b4cfb8bfa_b.jpg',
		page: 'https://www.flickr.com/photos/30438072@N07/53616153651',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: 'Vintage Printery',
		via: 'Flickr'
	},
	// ND: shown whole.
	'Qatar and Dubai 50 dirhems, 1966, reverse (Flickr, Icarus Kuwait)': {
		image: 'https://live.staticflickr.com/2269/2184482239_b2c2431801_b.jpg',
		page: 'https://www.flickr.com/photos/36327859@N00/2184482239',
		license: 'CC BY-NC-ND 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/2.0/',
		author: 'Icarus Kuwait',
		via: 'Flickr'
	},
	'Qatar and Dubai 50 dirhems, 1966, obverse (Flickr, Icarus Kuwait)': {
		image: 'https://live.staticflickr.com/2240/2184481899_6b66ca7073_b.jpg',
		page: 'https://www.flickr.com/photos/36327859@N00/2184481899',
		license: 'CC BY-NC-ND 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/2.0/',
		author: 'Icarus Kuwait',
		via: 'Flickr'
	},
	'Macedonia 5000 denari, 1992 (Flickr, kradeki)': {
		image: 'https://live.staticflickr.com/6196/6133519591_6a2eddd0e7_b.jpg',
		page: 'https://www.flickr.com/photos/22521203@N06/6133519591',
		license: 'CC BY-NC 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/2.0/',
		author: 'kradeki',
		via: 'Flickr'
	},
	'Angola 500 kwanzas, 1979 (Flickr, Vintage Printery)': {
		image: 'https://live.staticflickr.com/4492/37348178541_e1a8c05eaa_b.jpg',
		page: 'https://www.flickr.com/photos/30438072@N07/37348178541',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: 'Vintage Printery',
		via: 'Flickr'
	},
	'Angola 500 novos kwanzas, 1991 issue (Flickr, Vintage Printery)': {
		image: 'https://live.staticflickr.com/65535/53412012304_aaacb77e4a_b.jpg',
		page: 'https://www.flickr.com/photos/30438072@N07/53412012304',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: 'Vintage Printery',
		via: 'Flickr'
	},
	'Angola 50,000 kwanzas reajustados, 1995 (Flickr, Vintage Printery)': {
		image: 'https://live.staticflickr.com/313/19371814903_001c1ea96e_b.jpg',
		page: 'https://www.flickr.com/photos/30438072@N07/19371814903',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: 'Vintage Printery',
		via: 'Flickr'
	},
	'Uruguay 500 nuevos pesos, 1991 (Flickr, Vintage Printery)': {
		image: 'https://live.staticflickr.com/65535/54074039332_622630d1b4_b.jpg',
		page: 'https://www.flickr.com/photos/30438072@N07/54074039332',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: 'Vintage Printery',
		via: 'Flickr'
	},
	// Licence and photographer as Openverse records them; the museum's site refuses automated requests.
	'Proof coin, 1 cent, British Caribbean Territories, 1955 (Museums Victoria 74391)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/7/496007-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/74391',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Jennifer McNair, Museums Victoria',
		via: 'Museums Victoria'
	},
	// Museums Victoria: licence and photographer as Openverse records them (2026-12-15).
	'Anchor money quarter dollar, British West Indies, 1822 (Museums Victoria 77233)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/3/495803-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/77233',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Jennifer McNair, Museums Victoria',
		via: 'Museums Victoria'
	},
	'Anchor money quarter dollar, British West Indies, 1822, reverse (Museums Victoria 77233)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/5/495805-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/77233',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Jennifer McNair, Museums Victoria',
		via: 'Museums Victoria'
	},
	'Anchor money quarter dollar, British West Indies, 1822 (Museums Victoria 51533)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/15/495815-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/51533',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Jennifer McNair, Museums Victoria',
		via: 'Museums Victoria'
	},
	'Anchor money quarter dollar, British West Indies, 1822 (Museums Victoria 51532)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/11/495811-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/51532',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Jennifer McNair, Museums Victoria',
		via: 'Museums Victoria'
	},
	'Anchor money eighth dollar, British West Indies, 1822 (Museums Victoria 51534)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/27/495827-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/51534',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Jennifer McNair, Museums Victoria',
		via: 'Museums Victoria'
	},
	'Anchor money sixteenth dollar, British West Indies, 1822 (Museums Victoria 58756)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/5/495855-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/58756',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Jennifer McNair, Museums Victoria',
		via: 'Museums Victoria'
	},
	'Anchor money sixteenth dollar, British West Indies, 1822 (Museums Victoria 51537)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/43/495843-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/51537',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Jennifer McNair, Museums Victoria',
		via: 'Museums Victoria'
	},
	'Anchor money sixteenth dollar, British West Indies, 1822, reverse (Museums Victoria 51536)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/41/495841-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/51536',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Jennifer McNair, Museums Victoria',
		via: 'Museums Victoria'
	},
	'Three halfpence, Jamaica, 1834 (Museums Victoria 1408145)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/46/520896-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/1408145',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Jennifer McNair, Museums Victoria',
		via: 'Museums Victoria'
	},
	'Penny token of Sir Philip Gibbes, Barbados, 1792 (Museums Victoria 77236)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/45/495895-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/77236',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Museums Victoria',
		via: 'Museums Victoria'
	},
	'Penny token of William Smith, Kingston, Jamaica, before 1840 (Museums Victoria 78991)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/14/519064-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/78991',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Museums Victoria',
		via: 'Museums Victoria'
	},
	// Smithsonian Open Access (CC0 object and image records), 2026-12-15.
	'Barbados pineapple penny, 1788 (NMAAHC 2018.17.13)': {
		image: 'https://ids.si.edu/ids/deliveryService?id=NMAAHC-2018_17_13_002&max=1600',
		page: 'https://nmaahc.si.edu/object/nmaahc_2018.17.13',
		license: 'CC0',
		licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
		author: 'National Museum of African American History and Culture',
		via: 'the Smithsonian'
	},
	'String of cowrie shells, West Africa (NMAAHC 2014.182.59)': {
		image: 'https://ids.si.edu/ids/deliveryService?id=NMAAHC-2725C85FC2C22_5001&max=1600',
		page: 'https://nmaahc.si.edu/object/nmaahc_2014.182.59',
		license: 'CC0',
		licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
		author: 'National Museum of African American History and Culture',
		via: 'the Smithsonian'
	},
	// American Numismatic Society: images under the Public Domain Mark, as each record's NUDS/XML states
	// (`<license for="images">`), 2026-12-15.
	'Vienna pfennig of Albert V, about 1427 (Kunsthistorisches Museum MK 4298a)': {
		image: 'http://imageapi.khm.at/images/1009762/MK_004298aa_1.jpg',
		page: 'https://www.khm.at/de/objektdb/detail/1009762/',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'KHM-Museumsverband',
		via: 'Kunsthistorisches Museum Wien, Münzkabinett'
	},
	'Vienna pfennig of Frederick V, about 1460–1462 (Kunsthistorisches Museum MA 13158)': {
		image: 'http://imageapi.khm.at/images/1141685/MK_MA_013158_1.jpg',
		page: 'https://www.khm.at/de/objektdb/detail/1141685/',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'KHM-Museumsverband',
		via: 'Kunsthistorisches Museum Wien, Münzkabinett'
	},
	// Facsimiles in the issuer's own book, which gives no terms for reuse. The somalo has a free picture (the 10 somali
	// below), so D15 would not allow these: an exception, allowed by the user 2026-12-24.
	'Somalia 100 somali note, 1950 (La Cassa 1966, plate 13)': {
		image: 'scripts/pictures/originals/somalia-100-somali-note-1950-cassa-1966.jpg',
		page: 'https://sites.krieger.jhu.edu/iae/research-programs/digital-archive-on-currency-boards/',
		license: 'Fair use',
		author: 'Cassa per la Circolazione Monetaria della Somalia',
		via: 'its history of 1966, plate 13, in the Johns Hopkins Digital Archive on Currency Boards',
		use: {
			basis: 'fair-use',
			rationale: 'Shows a denomination of this currency, now withdrawn, that no free picture does.',
			specimen: true
		}
	},
	'Somalia 20 somali note, 1950 (La Cassa 1966, plate 12)': {
		image: 'scripts/pictures/originals/somalia-20-somali-note-1950-cassa-1966.jpg',
		page: 'https://sites.krieger.jhu.edu/iae/research-programs/digital-archive-on-currency-boards/',
		license: 'Fair use',
		author: 'Cassa per la Circolazione Monetaria della Somalia',
		via: 'its history of 1966, plate 12, in the Johns Hopkins Digital Archive on Currency Boards',
		use: {
			basis: 'fair-use',
			rationale: 'Shows a denomination of this currency, now withdrawn, that no free picture does.',
			specimen: true
		}
	},
	'Somalia 5 somali note, 1950 (La Cassa 1966, plate 9)': {
		image: 'scripts/pictures/originals/somalia-5-somali-note-1950-cassa-1966.jpg',
		page: 'https://sites.krieger.jhu.edu/iae/research-programs/digital-archive-on-currency-boards/',
		license: 'Fair use',
		author: 'Cassa per la Circolazione Monetaria della Somalia',
		via: 'its history of 1966, plate 9, in the Johns Hopkins Digital Archive on Currency Boards',
		use: {
			basis: 'fair-use',
			rationale: 'Shows a denomination of this currency, now withdrawn, that no free picture does.',
			specimen: true
		}
	},
	'Somalia 5 somali note, 1951 (La Cassa 1966, plate 10)': {
		image: 'scripts/pictures/originals/somalia-5-somali-note-1951-cassa-1966.jpg',
		page: 'https://sites.krieger.jhu.edu/iae/research-programs/digital-archive-on-currency-boards/',
		license: 'Fair use',
		author: 'Cassa per la Circolazione Monetaria della Somalia',
		via: 'its history of 1966, plate 10, in the Johns Hopkins Digital Archive on Currency Boards',
		use: {
			basis: 'fair-use',
			rationale: 'Shows a denomination of this currency, now withdrawn, that no free picture does.',
			specimen: true
		}
	},
	'Somalia 1 somalo note, 1950 (La Cassa 1966, plate 8)': {
		image: 'scripts/pictures/originals/somalia-1-somalo-note-1950-cassa-1966.jpg',
		page: 'https://sites.krieger.jhu.edu/iae/research-programs/digital-archive-on-currency-boards/',
		license: 'Fair use',
		author: 'Cassa per la Circolazione Monetaria della Somalia',
		via: 'its history of 1966, plate 8, in the Johns Hopkins Digital Archive on Currency Boards',
		use: {
			basis: 'fair-use',
			rationale: 'Shows a denomination of this currency, now withdrawn, that no free picture does.',
			specimen: true
		}
	},
	// Proofs, from the coins' own maker, within its published conditions (D15). The user chose them over the Cassa's
	// plates, 2026-12-25.
	'Somalia 1 somalo coin, 1950, proof (Museo della Zecca di Roma, moneta 743)': {
		image: 'scripts/pictures/originals/somalia-1-somalo-1950-proof-museo-zecca.jpg',
		page: 'https://www.museozecca.ipzs.it/collezione/monete/dettaglio.html?monetaId=743&vetrinaId=14',
		license: "Rome Mint's terms: scientific and educational use, not for profit",
		licenseUrl: 'https://www.museozecca.ipzs.it/notelegali.html',
		author: 'Istituto Poligrafico e Zecca dello Stato',
		via: 'the Museo della Zecca di Roma',
		use: {
			basis: 'terms',
			rationale: 'Shows a denomination of this currency, now withdrawn, that no free picture does.'
		}
	},
	'Somalia 50 centesimi coin, 1950, proof (Museo della Zecca di Roma, moneta 746)': {
		image: 'scripts/pictures/originals/somalia-50-centesimi-1950-proof-museo-zecca.jpg',
		page: 'https://www.museozecca.ipzs.it/collezione/monete/dettaglio.html?monetaId=746&vetrinaId=14',
		license: "Rome Mint's terms: scientific and educational use, not for profit",
		licenseUrl: 'https://www.museozecca.ipzs.it/notelegali.html',
		author: 'Istituto Poligrafico e Zecca dello Stato',
		via: 'the Museo della Zecca di Roma',
		use: {
			basis: 'terms',
			rationale: 'Shows a denomination of this currency, now withdrawn, that no free picture does.'
		}
	},
	'Somalia 10 centesimi coin, 1950, proof (Museo della Zecca di Roma, moneta 748)': {
		image: 'scripts/pictures/originals/somalia-10-centesimi-1950-proof-museo-zecca.jpg',
		page: 'https://www.museozecca.ipzs.it/collezione/monete/dettaglio.html?monetaId=748&vetrinaId=14',
		license: "Rome Mint's terms: scientific and educational use, not for profit",
		licenseUrl: 'https://www.museozecca.ipzs.it/notelegali.html',
		author: 'Istituto Poligrafico e Zecca dello Stato',
		via: 'the Museo della Zecca di Roma',
		use: {
			basis: 'terms',
			rationale: 'Shows a denomination of this currency, now withdrawn, that no free picture does.'
		}
	},
	'Somalia 5 centesimi coin, 1950, proof (Museo della Zecca di Roma, moneta 749)': {
		image: 'scripts/pictures/originals/somalia-5-centesimi-1950-proof-museo-zecca.jpg',
		page: 'https://www.museozecca.ipzs.it/collezione/monete/dettaglio.html?monetaId=749&vetrinaId=14',
		license: "Rome Mint's terms: scientific and educational use, not for profit",
		licenseUrl: 'https://www.museozecca.ipzs.it/notelegali.html',
		author: 'Istituto Poligrafico e Zecca dello Stato',
		via: 'the Museo della Zecca di Roma',
		use: {
			basis: 'terms',
			rationale: 'Shows a denomination of this currency, now withdrawn, that no free picture does.'
		}
	},
	'Somalia 1 centesimo coin, 1950, proof (Museo della Zecca di Roma, moneta 751)': {
		image: 'scripts/pictures/originals/somalia-1-centesimo-1950-proof-museo-zecca.jpg',
		page: 'https://www.museozecca.ipzs.it/collezione/monete/dettaglio.html?monetaId=751&vetrinaId=14',
		license: "Rome Mint's terms: scientific and educational use, not for profit",
		licenseUrl: 'https://www.museozecca.ipzs.it/notelegali.html',
		author: 'Istituto Poligrafico e Zecca dello Stato',
		via: 'the Museo della Zecca di Roma',
		use: {
			basis: 'terms',
			rationale: 'Shows a denomination of this currency, now withdrawn, that no free picture does.'
		}
	},
	// Found through a browser (2026-12-20): the collection's site is behind a bot check, and its image server
	// leaves out its intermediate certificate. Its one photograph shows both sides; each is cut from it.
	'Cassa per la Circolazione Monetaria della Somalia 10 somali, 1950, front (British Museum 1984,0605.1699)':
		{
			image: 'scripts/pictures/originals/somalia-10-somali-note-1950-british-museum-front.jpg',
			page: 'https://www.britishmuseum.org/collection/object/C_1984-0605-1699',
			license: 'CC BY-NC-SA 4.0',
			licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
			author: 'The Trustees of the British Museum',
			via: 'the British Museum'
		},
	'Cassa per la Circolazione Monetaria della Somalia 10 somali, 1950, back (British Museum 1984,0605.1699)':
		{
			image: 'scripts/pictures/originals/somalia-10-somali-note-1950-british-museum-back.jpg',
			page: 'https://www.britishmuseum.org/collection/object/C_1984-0605-1699',
			license: 'CC BY-NC-SA 4.0',
			licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
			author: 'The Trustees of the British Museum',
			via: 'the British Museum'
		},
	// Found through a browser (2026-12-21) and fetched with the image server's missing intermediate certificate
	// added. The museum's 1862 gold 10 dollars has a photograph of its crown side only; the other is its ticket.
	'Government of British Columbia 10 dollars, 1862, gold trial issue (British Museum 1864,1203.2)':
		{
			image:
				'scripts/pictures/originals/british-columbia-10-dollars-1862-british-museum-1864-1203-2.jpg',
			page: 'https://www.britishmuseum.org/collection/object/C_1864-1203-2',
			license: 'CC BY-NC-SA 4.0',
			licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
			author: 'The Trustees of the British Museum',
			via: 'the British Museum'
		},
	// The museum dates these notes 1950–1960. Each photograph shows both sides, one above the other; the sides shown are cut from it.
	'Caisse Centrale de la France d’Outre-Mer 5 francs for Saint-Pierre-et-Miquelon, 1950–1960, front (British Museum 2005,1212.1)':
		{
			image:
				'scripts/pictures/originals/saint-pierre-5-francs-note-caisse-centrale-british-museum-front.jpg',
			page: 'https://www.britishmuseum.org/collection/object/C_2005-1212-1',
			license: 'CC BY-NC-SA 4.0',
			licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
			author: 'The Trustees of the British Museum',
			via: 'the British Museum'
		},
	'Caisse Centrale de la France d’Outre-Mer 5 francs for Saint-Pierre-et-Miquelon, 1950–1960, back (British Museum 2005,1212.1)':
		{
			image:
				'scripts/pictures/originals/saint-pierre-5-francs-note-caisse-centrale-british-museum-back.jpg',
			page: 'https://www.britishmuseum.org/collection/object/C_2005-1212-1',
			license: 'CC BY-NC-SA 4.0',
			licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
			author: 'The Trustees of the British Museum',
			via: 'the British Museum'
		},
	'Caisse Centrale de la France d’Outre-Mer 10 francs for Saint-Pierre-et-Miquelon, 1950–1960, front (British Museum 2005,1212.2)':
		{
			image:
				'scripts/pictures/originals/saint-pierre-10-francs-note-caisse-centrale-british-museum-front.jpg',
			page: 'https://www.britishmuseum.org/collection/object/C_2005-1212-2',
			license: 'CC BY-NC-SA 4.0',
			licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
			author: 'The Trustees of the British Museum',
			via: 'the British Museum'
		},
	'Caisse Centrale de la France d’Outre-Mer 20 francs for Saint-Pierre-et-Miquelon, 1950–1960, front (British Museum 2005,1212.3)':
		{
			image:
				'scripts/pictures/originals/saint-pierre-20-francs-note-caisse-centrale-british-museum-front.jpg',
			page: 'https://www.britishmuseum.org/collection/object/C_2005-1212-3',
			license: 'CC BY-NC-SA 4.0',
			licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
			author: 'The Trustees of the British Museum',
			via: 'the British Museum'
		},
	// Saved from the page by hand (2026-12-18): the site answers automated requests with a bot check.
	'Bahamas penny, 1806, reverse (Museums Victoria 82759)': {
		image: 'scripts/pictures/originals/bahamas-penny-1806-reverse-museums-victoria-82759.png',
		page: 'https://collections.museumsvictoria.com.au/items/82759',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Museums Victoria',
		via: 'Museums Victoria'
	},
	'Bahamas penny, 1806, obverse (Museums Victoria 82759)': {
		image: 'scripts/pictures/originals/bahamas-penny-1806-obverse-museums-victoria-82759.png',
		page: 'https://collections.museumsvictoria.com.au/items/82759',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Museums Victoria',
		via: 'Museums Victoria'
	},
	'St Vincent six bits, 1811–1814 (ANS 1969.118.107)': {
		image: 'https://numismatics.org/collectionimages/19501999/1969/1969.118.107.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1969.118.107',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1969.118.107. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'St Vincent cut half dollar, 1797 (ANS 1930.62.7)': {
		image: 'https://numismatics.org/collectionimages/19001949/1930/1930.62.7.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1930.62.7',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1930.62.7. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'St Lucia cut dollar segment, 1813 (ANS 1969.222.3393)': {
		image: 'https://numismatics.org/collectionimages/19501999/1969/1969.222.3393.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1969.222.3393',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1969.222.3393. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Trinidad shilling, 1811 (ANS 1969.222.3431)': {
		image: 'https://numismatics.org/collectionimages/19501999/1969/1969.222.3431.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1969.222.3431',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1969.222.3431. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Bank of Nassau 5 shillings, 1800s, specimen (ANS 1992.117.453)': {
		image: 'https://numismatics.org/collectionimages/19501999/1992/1992.117.453.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1992.117.453',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1992.117.453. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Martinique 1 franc, 1922 (ANS 1950.122.281)': {
		image: 'https://numismatics.org/collectionimages/19501999/1950/1950.122.281.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1950.122.281',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1950.122.281. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Montserrat countermarked dollar, 1777 (ANS 1969.222.3408)': {
		image: 'https://numismatics.org/collectionimages/19501999/1969/1969.222.3408.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1969.222.3408',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1969.222.3408. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Grenada cut bitt, 1787 (ANS 1969.222.3396)': {
		image: 'https://numismatics.org/collectionimages/19501999/1969/1969.222.3396.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1969.222.3396',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1969.222.3396. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Grenada cut four bitts, 1814 (ANS 1969.118.109)': {
		image: 'https://numismatics.org/collectionimages/19501999/1969/1969.118.109.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1969.118.109',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1969.118.109. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Antigua farthing token, 1836 (ANS 1969.222.3407)': {
		image: 'https://numismatics.org/collectionimages/19501999/1969/1969.222.3407.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1969.222.3407',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1969.222.3407. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Belgian Congo 5 francs, 1947 (ANS 1950.122.509)': {
		image: 'https://numismatics.org/collectionimages/19501999/1950/1950.122.509.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1950.122.509',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 1950.122.509. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Portuguese India rupia, 1881 (ANS 1956.163.1586)': {
		image: 'https://numismatics.org/collectionimages/19501999/1956/1956.163.1586.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1956.163.1586',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1956.163.1586. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Angola 1,000 reis note, 1909 (ANS 1987.88.11)': {
		image: 'https://numismatics.org/collectionimages/19501999/1987/1987.88.11.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1987.88.11',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1987.88.11. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Haiti 2 gourdes note of President Geffrard (Norrbottens museum 025944)': {
		image: 'https://samlingar.norrbottensmuseum.se/web/image/blob/1406594/025944_1.jpeg',
		page: 'http://kulturarvsdata.se/nbm/objekt/1390361',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Ola Norén, Norrbottens museum',
		via: 'K-samsök, the Swedish National Heritage Board'
	},
	// From the coins' own maker, the Rome Mint, within its published conditions (D15); R-086, 2026-12-25.
	'Italian Somaliland 10 lire, 1925 (Museo della Zecca di Roma, moneta 735)': {
		image: 'scripts/pictures/originals/italian-somaliland-10-lire-1925-museo-zecca.jpg',
		page: 'https://www.museozecca.ipzs.it/collezione/monete/dettaglio.html?monetaId=735&vetrinaId=14',
		license: "Rome Mint's terms: scientific and educational use, not for profit",
		licenseUrl: 'https://www.museozecca.ipzs.it/notelegali.html',
		author: 'Istituto Poligrafico e Zecca dello Stato',
		via: 'the Museo della Zecca di Roma',
		use: {
			basis: 'terms',
			rationale:
				"Shows this currency's own coins, now withdrawn, which no freely licensed picture does."
		}
	},
	'Italian Somaliland 5 lire, 1925 (Museo della Zecca di Roma, moneta 738)': {
		image: 'scripts/pictures/originals/italian-somaliland-5-lire-1925-museo-zecca.jpg',
		page: 'https://www.museozecca.ipzs.it/collezione/monete/dettaglio.html?monetaId=738&vetrinaId=14',
		license: "Rome Mint's terms: scientific and educational use, not for profit",
		licenseUrl: 'https://www.museozecca.ipzs.it/notelegali.html',
		author: 'Istituto Poligrafico e Zecca dello Stato',
		via: 'the Museo della Zecca di Roma',
		use: {
			basis: 'terms',
			rationale:
				"Shows this currency's own coins, now withdrawn, which no freely licensed picture does."
		}
	},
	// Marked "Usage Conditions Apply", not CC0: used under the Smithsonian's terms (D15), as the user decided 2026-12-25.
	'Gambian 1 pound note, about 1965, front (NMAH NU.79.112)': {
		image: 'scripts/pictures/originals/gambia-1-pound-1965-nmah-front.jpg',
		page: 'https://americanhistory.si.edu/collections/object/nmah_986713',
		license: "Smithsonian's terms: non-commercial use, with credit",
		licenseUrl: 'https://www.si.edu/termsofuse',
		author: 'National Numismatic Collection, National Museum of American History',
		via: 'the Smithsonian',
		use: {
			basis: 'terms',
			rationale:
				"Shows this currency's coins or notes, now withdrawn, which no freely licensed picture does.",
			specimen: true
		}
	},
	'Gambian 1 pound note, about 1965, back (NMAH NU.79.112)': {
		image: 'scripts/pictures/originals/gambia-1-pound-1965-nmah-back.jpg',
		page: 'https://americanhistory.si.edu/collections/object/nmah_986713',
		license: "Smithsonian's terms: non-commercial use, with credit",
		licenseUrl: 'https://www.si.edu/termsofuse',
		author: 'National Numismatic Collection, National Museum of American History',
		via: 'the Smithsonian',
		use: {
			basis: 'terms',
			rationale:
				"Shows this currency's coins or notes, now withdrawn, which no freely licensed picture does.",
			specimen: true
		}
	},
	'Gambian 4 shillings coin, 1966 (NMAH 1941423)': {
		image: 'scripts/pictures/originals/gambia-4-shillings-1966-nmah.jpg',
		page: 'https://americanhistory.si.edu/collections/object/nmah_1941423',
		license: "Smithsonian's terms: non-commercial use, with credit",
		licenseUrl: 'https://www.si.edu/termsofuse',
		author: 'National Numismatic Collection, National Museum of American History',
		via: 'the Smithsonian',
		use: {
			basis: 'terms',
			rationale:
				"Shows this currency's coins or notes, now withdrawn, which no freely licensed picture does."
		}
	},
	'Gambian 2 shillings coin, 1966 (NMAH 1935369)': {
		image: 'scripts/pictures/originals/gambia-2-shillings-1966-nmah.jpg',
		page: 'https://americanhistory.si.edu/collections/object/nmah_1935369',
		license: "Smithsonian's terms: non-commercial use, with credit",
		licenseUrl: 'https://www.si.edu/termsofuse',
		author: 'National Numismatic Collection, National Museum of American History',
		via: 'the Smithsonian',
		use: {
			basis: 'terms',
			rationale:
				"Shows this currency's coins or notes, now withdrawn, which no freely licensed picture does."
		}
	},
	'Gambian 1 shilling coin, 1966 (NMAH 1935371)': {
		image: 'scripts/pictures/originals/gambia-1-shilling-1966-nmah.jpg',
		page: 'https://americanhistory.si.edu/collections/object/nmah_1935371',
		license: "Smithsonian's terms: non-commercial use, with credit",
		licenseUrl: 'https://www.si.edu/termsofuse',
		author: 'National Numismatic Collection, National Museum of American History',
		via: 'the Smithsonian',
		use: {
			basis: 'terms',
			rationale:
				"Shows this currency's coins or notes, now withdrawn, which no freely licensed picture does."
		}
	},
	'Gambian 6 pence coin, 1966 (NMAH 1935373)': {
		image: 'scripts/pictures/originals/gambia-6-pence-1966-nmah.jpg',
		page: 'https://americanhistory.si.edu/collections/object/nmah_1935373',
		license: "Smithsonian's terms: non-commercial use, with credit",
		licenseUrl: 'https://www.si.edu/termsofuse',
		author: 'National Numismatic Collection, National Museum of American History',
		via: 'the Smithsonian',
		use: {
			basis: 'terms',
			rationale:
				"Shows this currency's coins or notes, now withdrawn, which no freely licensed picture does."
		}
	},
	'Gambian 3 pence coin, 1966 (NMAH 1935377)': {
		image: 'scripts/pictures/originals/gambia-3-pence-1966-nmah.jpg',
		page: 'https://americanhistory.si.edu/collections/object/nmah_1935377',
		license: "Smithsonian's terms: non-commercial use, with credit",
		licenseUrl: 'https://www.si.edu/termsofuse',
		author: 'National Numismatic Collection, National Museum of American History',
		via: 'the Smithsonian',
		use: {
			basis: 'terms',
			rationale:
				"Shows this currency's coins or notes, now withdrawn, which no freely licensed picture does."
		}
	},
	'Gambian 1 penny coin, 1966 (NMAH 1935379)': {
		image: 'scripts/pictures/originals/gambia-1-penny-1966-nmah.jpg',
		page: 'https://americanhistory.si.edu/collections/object/nmah_1935379',
		license: "Smithsonian's terms: non-commercial use, with credit",
		licenseUrl: 'https://www.si.edu/termsofuse',
		author: 'National Numismatic Collection, National Museum of American History',
		via: 'the Smithsonian',
		use: {
			basis: 'terms',
			rationale:
				"Shows this currency's coins or notes, now withdrawn, which no freely licensed picture does."
		}
	},
	// Cory's own plate of 1910, out of copyright: not the Cory Library's scans, which need its licence.
	'Cape 1 rix-dollar note, 1822 (Cory 1910)': {
		image:
			'https://iiif.archive.org/image/iiif/3/riseofsouthafric01cory%2Friseofsouthafric01cory_jp2.zip%2Friseofsouthafric01cory_jp2%2Friseofsouthafric01cory_0218.jp2/405,775,1062,592/max/90/default.jpg',
		page: 'https://archive.org/details/riseofsouthafric01cory/page/n217',
		license: 'Public domain',
		author:
			'Hepburn & Jeanes, in George E. Cory, The Rise of South Africa, vol. 1 (1910), plate facing p. 161',
		via: 'the Internet Archive (University of Pretoria)'
	},
	'Cape 20 rix-dollars note, 1814 (Cory 1910)': {
		image:
			'https://iiif.archive.org/image/iiif/3/riseofsouthafric01cory%2Friseofsouthafric01cory_jp2.zip%2Friseofsouthafric01cory_jp2%2Friseofsouthafric01cory_0218.jp2/480,1460,922,440/max/90/default.jpg',
		page: 'https://archive.org/details/riseofsouthafric01cory/page/n217',
		license: 'Public domain',
		author:
			'Hepburn & Jeanes, in George E. Cory, The Rise of South Africa, vol. 1 (1910), plate facing p. 161',
		via: 'the Internet Archive (University of Pretoria)'
	},
	// Cut from p. 32 of the museum's book of 2011 (a scan of the whole page); the notes are out of copyright.
	'Dominican 2 pesos note, 1867 (Banco Central, Museo Numismático)': {
		image: 'scripts/pictures/originals/dominican-2-pesos-note-1867-banco-central.png',
		page: 'https://repositoriocultural.bancentral.gov.do/items/26ac348c-aa68-4aef-8c95-37b5651b7b71',
		license: 'Public domain',
		author: 'Comisión de Hacienda, República Dominicana',
		via: 'the Museo Numismático y Filatélico, Banco Central de la República Dominicana'
	},
	'Dominican 5 centavos fuertes note, 1866 (Banco Central, Museo Numismático)': {
		image: 'scripts/pictures/originals/dominican-5-centavos-fuertes-note-1866-banco-central.png',
		page: 'https://repositoriocultural.bancentral.gov.do/items/26ac348c-aa68-4aef-8c95-37b5651b7b71',
		license: 'Public domain',
		author: 'Comisión de Hacienda, República Dominicana',
		via: 'the Museo Numismático y Filatélico, Banco Central de la República Dominicana'
	},
	// Cut from p. 33 of Schaaf's book of 2011 (the Internet Archive's scan of the whole page), as the user
	// decided on 2026-12-20: no other picture of these notes was found, and they are out of copyright.
	'Haitian 20 gourdes note, 1871 (Schaaf, Paper Money of Haïti, p. 33)': {
		image: 'scripts/pictures/originals/haiti-20-gourdes-note-1871-schaaf-p33.jpg',
		page: 'https://archive.org/details/haitipapermoney/page/n38/mode/1up',
		license: 'Public domain',
		author: 'Trésor public, République d’Haïti',
		via: 'Bernard Schaaf, Paper Money of Haïti (2011), p. 33, on the Internet Archive (Newman Numismatic Portal)'
	},
	'Haitian 10 gourdes note, 1871 (Schaaf, Paper Money of Haïti, p. 33)': {
		image: 'scripts/pictures/originals/haiti-10-gourdes-note-1871-schaaf-p33.jpg',
		page: 'https://archive.org/details/haitipapermoney/page/n38/mode/1up',
		license: 'Public domain',
		author: 'Trésor public, République d’Haïti',
		via: 'Bernard Schaaf, Paper Money of Haïti (2011), p. 33, on the Internet Archive (Newman Numismatic Portal)'
	},
	'Tobago moco, 1798 (ANS 1969.222.3399)': {
		image: 'https://numismatics.org/collectionimages/19501999/1969/1969.222.3399.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1969.222.3399',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1969.222.3399. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Trinidad holed dollar, 1811 (ANS 1969.222.3429)': {
		image: 'https://numismatics.org/collectionimages/19501999/1969/1969.222.3429.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1969.222.3429',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1969.222.3429. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Trinidad shilling, 1811 (ANS 1969.118.152)': {
		image: 'https://numismatics.org/collectionimages/19501999/1969/1969.118.152.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1969.118.152',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1969.118.152. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Costa Rica countermarked 8 reales, 1846 (ANS 1932.999.372)': {
		image: 'https://numismatics.org/collectionimages/19001949/1932/1932.999.372.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1932.999.372',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1932.999.372. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Honduras 1 real, Tegucigalpa, 1832 (ANS 1916.100.31)': {
		image: 'https://numismatics.org/collectionimages/19001949/1916/1916.100.31.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1916.100.31',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 1916.100.31. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Colombia 2 reales, Bogotá, 1823 (ANS 1950.190.184)': {
		image: 'https://numismatics.org/collectionimages/19501999/1950/1950.190.184.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1950.190.184',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1950.190.184. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Colombia 8 reales, Bogotá, 1821 (ANS 1942.92.2)': {
		image: 'https://numismatics.org/collectionimages/19001949/1942/1942.92.2.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1942.92.2',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1942.92.2. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'British Honduras countermarked dollar, 1817 (ANS 1913.130.43)': {
		image: 'https://numismatics.org/collectionimages/19001949/1913/1913.130.43.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1913.130.43',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1913.130.43. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'British Honduras countermarked dollar, 1807 (ANS 1913.129.12)': {
		image: 'https://numismatics.org/collectionimages/19001949/1913/1913.129.12.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1913.129.12',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1913.129.12. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Madras half Arcot rupee (ANS 1920.999.380)': {
		image: 'https://numismatics.org/collectionimages/19001949/1920/1920.999.380.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1920.999.380',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1920.999.380. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Dominica moco, 1798 (ANS 1996.31.1)': {
		image: 'https://numismatics.org/collectionimages/19501999/1996/1996.31.1.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1996.31.1',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1996.31.1. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Demerary and Essequibo 3 guilder, 1816, reverse (ANS 1969.111.58)': {
		image: 'https://numismatics.org/collectionimages/19501999/1969/1969.111.58.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1969.111.58',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1969.111.58. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Demerary and Essequibo 3 guilder, 1816, obverse (ANS 1969.111.58)': {
		image: 'https://numismatics.org/collectionimages/19501999/1969/1969.111.58.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1969.111.58',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1969.111.58. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Essequibo and Demerary 1 guilder, 1809, reverse (ANS 1969.111.56)': {
		image: 'https://numismatics.org/collectionimages/19501999/1969/1969.111.56.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/1969.111.56',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1969.111.56. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Tortola cut half dollar, 1801 (ANS 1969.222.3382)': {
		image: 'https://numismatics.org/collectionimages/19501999/1969/1969.222.3382.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1969.222.3382',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1969.222.3382. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'St Kitts black dog, 1801 (ANS 1965.267.9)': {
		image: 'https://numismatics.org/collectionimages/19501999/1965/1965.267.9.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1965.267.9',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1965.267.9. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Nevis dog, 1801 (ANS 1969.222.3405)': {
		image: 'https://numismatics.org/collectionimages/19501999/1969/1969.222.3405.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1969.222.3405',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1969.222.3405. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Montserrat cut half bitt, before 1801 (ANS 1913.130.104)': {
		image: 'https://numismatics.org/collectionimages/19001949/1913/1913.130.104.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1913.130.104',
		license: 'Public domain (PDM 1.0)',
		licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
		author: 'ANS 1913.130.104. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	// KENOM, the German museums' coin portal: the Staatliche Münzsammlung München's photos, licence as each
	// record's "Fotoinformationen" give it (2026-12-15).
	'Cologne 4 albus of Clemens August, 1739 (KENOM 351529)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-099114_kenom_351529/files/images/record_DE-MUS-099114_kenom_351529_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-099114_kenom_351529/1/-/',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'Florian Batorfi, Staatliche Münzsammlung München',
		via: 'KENOM'
	},
	'Cologne 2 albus of Joseph Clemens, 1718 (KENOM 351477)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-099114_kenom_351477/files/images/record_DE-MUS-099114_kenom_351477_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-099114_kenom_351477/1/-/',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'Florian Batorfi, Staatliche Münzsammlung München',
		via: 'KENOM'
	},
	'Cologne 2 albus of Max Heinrich, 1660 (KENOM 351343)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-099114_kenom_351343/files/images/record_DE-MUS-099114_kenom_351343_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-099114_kenom_351343/1/-/',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'Ursa Kosi, Staatliche Münzsammlung München',
		via: 'KENOM'
	},
	'Cologne 8 albus of Gebhard, 1583 (KENOM 351287)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-099114_kenom_351287/files/images/record_DE-MUS-099114_kenom_351287_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-099114_kenom_351287/1/-/',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'Florian Batorfi, Staatliche Münzsammlung München',
		via: 'KENOM'
	},
	'Cologne albus of Philipp II, 1509 (KENOM 351089)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-099114_kenom_351089/files/images/record_DE-MUS-099114_kenom_351089_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-099114_kenom_351089/1/-/',
		license: 'CC BY-NC-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
		author: 'Ursa Kosi, Staatliche Münzsammlung München',
		via: 'KENOM'
	},
	// Frankfurt's and Valencia's coins, from KENOM (the licence is the record's "Fotoinformationen", 2026-12-15).
	'Frankfurt bracteate of Rudolf I, 1273–1291 (KENOM 41915)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-163517_kenom_41915/files/images/record_DE-MUS-163517_kenom_41915_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-163517_kenom_41915/1/-/',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'Sebastian Steinbach, Landesmuseum Hannover',
		via: 'KENOM'
	},
	'Frankfurt Schüsselpfennig, early 1600s (KENOM 316657)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-805310_kenom_316657/files/images/record_DE-MUS-805310_kenom_316657_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-805310_kenom_316657/1/-/',
		license: 'CC0',
		licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
		author: 'LDA Sachsen-Anhalt, Landesmuseum für Vorgeschichte Halle',
		via: 'KENOM'
	},
	'Danish West Indies 10 cents, 1859 (KENOM 422050)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-15_kenom_422050/files/images/record_DE-15_kenom_422050_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-15_kenom_422050/1/-/',
		license: 'CC0',
		licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
		author: 'Universitätsbibliothek Leipzig',
		via: 'KENOM'
	},
	'Eritrea 5 lire (tallero), 1891 (KENOM 391589)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-15_kenom_391589/files/images/record_DE-15_kenom_391589_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-15_kenom_391589/1/-/',
		license: 'CC0',
		licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
		author: 'Pooya Sedighi, Universitätsbibliothek Leipzig',
		via: 'KENOM'
	},
	'Dirham of Hassan I of Morocco, 1299 AH (KENOM 179465)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-104627_kenom_179465/files/images/record_DE-MUS-104627_kenom_179465_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-104627_kenom_179465/1/-/',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'Wolfgang Pechstedt, Deutsche Morgenländische Gesellschaft',
		via: 'KENOM'
	},
	'Half dirham of Hassan I of Morocco, 1310 AH (KENOM 179477)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-104627_kenom_179477/files/images/record_DE-MUS-104627_kenom_179477_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-104627_kenom_179477/1/-/',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'Wolfgang Pechstedt, Deutsche Morgenländische Gesellschaft',
		via: 'KENOM'
	},
	'Half ackey of the Gold Coast, 1818, obverse (KENOM 11725)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-163517_kenom_11725/files/images/record_DE-MUS-163517_kenom_11725_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-163517_kenom_11725/1/-/',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'Landesmuseum Hannover',
		via: 'KENOM'
	},
	'Half ackey of the Gold Coast, 1818, reverse (KENOM 11725)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-163517_kenom_11725/files/images/record_DE-MUS-163517_kenom_11725_rs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-163517_kenom_11725/1/-/',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'Landesmuseum Hannover',
		via: 'KENOM'
	},
	'Danish West Indies 24 skilling, 1766, reverse (KENOM 421990)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-15_kenom_421990/files/images/record_DE-15_kenom_421990_rs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-15_kenom_421990/1/-/',
		license: 'CC0',
		licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
		author: 'Universitätsbibliothek Leipzig',
		via: 'KENOM'
	},
	'Danish West Indies 24 skilling, 1766, obverse (KENOM 421990)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-15_kenom_421990/files/images/record_DE-15_kenom_421990_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-15_kenom_421990/1/-/',
		license: 'CC0',
		licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
		author: 'Universitätsbibliothek Leipzig',
		via: 'KENOM'
	},
	'Danish West Indies 2 skilling, 1816 (KENOM 422046)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-15_kenom_422046/files/images/record_DE-15_kenom_422046_rs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-15_kenom_422046/1/-/',
		license: 'CC0',
		licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
		author: 'Universitätsbibliothek Leipzig',
		via: 'KENOM'
	},
	'Danish West Indies 20 skilling, 1840 (KENOM 422049)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-15_kenom_422049/files/images/record_DE-15_kenom_422049_rs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-15_kenom_422049/1/-/',
		license: 'CC0',
		licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
		author: 'Universitätsbibliothek Leipzig',
		via: 'KENOM'
	},
	'Banque de l’Indochine 1 roupie, Pondicherry, 1919 (KENOM 381234)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-106425_kenom_381234/files/images/record_DE-MUS-106425_kenom_381234_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-106425_kenom_381234/1/-/',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Katharina Depner, HVB Stiftung Geldscheinsammlung',
		via: 'KENOM'
	},
	'Banque de l’Indochine 5 roupies, Pondicherry, about 1937 (KENOM 381235)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-106425_kenom_381235/files/images/record_DE-MUS-106425_kenom_381235_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-106425_kenom_381235/1/-/',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Katharina Depner, HVB Stiftung Geldscheinsammlung',
		via: 'KENOM'
	},
	'Pagoda with Vishnu, southern India (KENOM 184857)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-062622_kenom_184857/files/images/record_DE-MUS-062622_kenom_184857_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-062622_kenom_184857/1/-/',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'Stephan Eckardt, Archäologisches Institut Göttingen',
		via: 'KENOM'
	},
	'Zentralnotenbank Ukraine 100 karbovanets, 1942, back (KENOM 384174)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-106425_kenom_384174/files/images/record_DE-MUS-106425_kenom_384174_rs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-106425_kenom_384174/1/-/',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Katharina Depner, HVB Stiftung Geldscheinsammlung',
		via: 'KENOM'
	},
	'Zentralnotenbank Ukraine 5 karbovanets, 1942, back (KENOM 384170)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-106425_kenom_384170/files/images/record_DE-MUS-106425_kenom_384170_rs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-106425_kenom_384170/1/-/',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Katharina Depner, HVB Stiftung Geldscheinsammlung',
		via: 'KENOM'
	},
	'Zentralnotenbank Ukraine 1 karbovanets, 1942, back (KENOM 384168)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-106425_kenom_384168/files/images/record_DE-MUS-106425_kenom_384168_rs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-106425_kenom_384168/1/-/',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Katharina Depner, HVB Stiftung Geldscheinsammlung',
		via: 'KENOM'
	},
	'Banque de l’Algérie 50 francs, 1880 (KENOM 380765)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-106425_kenom_380765/files/images/record_DE-MUS-106425_kenom_380765_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-106425_kenom_380765/1/-/',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Katharina Depner, HVB Stiftung Geldscheinsammlung',
		via: 'KENOM'
	},
	'Banque de l’Algérie 20 francs, 1884 (KENOM 380764)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-106425_kenom_380764/files/images/record_DE-MUS-106425_kenom_380764_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-106425_kenom_380764/1/-/',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Katharina Depner, HVB Stiftung Geldscheinsammlung',
		via: 'KENOM'
	},
	'Serbian National Bank 100 dinara, 1941 (KENOM 387684)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-106425_kenom_387684/files/images/record_DE-MUS-106425_kenom_387684_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-106425_kenom_387684/1/-/',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Katharina Depner, HVB Stiftung Geldscheinsammlung',
		via: 'KENOM'
	},
	'Government of Sarawak 10 dollars, 1929 (KENOM 383273)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-106425_kenom_383273/files/images/record_DE-MUS-106425_kenom_383273_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-106425_kenom_383273/1/-/',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Katharina Depner, HVB Stiftung Geldscheinsammlung',
		via: 'KENOM'
	},
	"Banca d'Italia 1 rupia for Italian Somaliland, 1920 (KENOM 383249)": {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-106425_kenom_383249/files/images/record_DE-MUS-106425_kenom_383249_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-106425_kenom_383249/1/-/',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Katharina Depner, HVB Stiftung Geldscheinsammlung',
		via: 'KENOM'
	},
	// The same foundation's Haitian notes. KENOM was down (2026-12-24): dates and licence are from bavarikon's records,
	// whose numbers are KENOM's, and the images from the Deutsche Digitale Bibliothek.
	'Banque Nationale d’Haïti 25 centimes, September 1875 (KENOM 398073)': {
		image:
			'https://iiif.deutsche-digitale-bibliothek.de/image/2/3cba96db-9c8f-44d4-80fe-192eda021eaf/full/1600,/0/default.jpg',
		page: 'https://www.bavarikon.de/object/bav:HVB-LAT-0000000000398073',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Giesecke+Devrient Stiftung Geldscheinsammlung',
		via: 'bavarikon and the Deutsche Digitale Bibliothek'
	},
	// The copy appears to come from a collector's site (Numismondo, which asks for permission), so the encyclopaedia's
	// CC licence is not relied on: a one-off exception to D15, allowed by the user 2026-12-25 (R-086).
	'Solomon Islands 5 shillings, 1926 (Solomon Islands Historical Encyclopaedia)': {
		image: 'scripts/pictures/originals/solomon-islands-5-shillings-1926.png',
		page: 'https://www.solomonencyclopaedia.net/objects/D00000114.htm',
		license: 'Fair use',
		author: 'The Government of the British Solomon Islands',
		via: 'the Solomon Islands Historical Encyclopaedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes, now withdrawn; no freely licensed picture of its own money was found.",
			specimen: true
		}
	},
	'Haiti 1 gourde, 1892 (KENOM 340684)': {
		image:
			'https://iiif.deutsche-digitale-bibliothek.de/image/2/7e8d3a7a-3156-4d2c-820d-db1a465f7cd0/full/1600,/0/default.jpg',
		page: 'https://www.bavarikon.de/object/bav:HVB-SGW-0000000000340684',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Giesecke+Devrient Stiftung Geldscheinsammlung',
		via: 'bavarikon and the Deutsche Digitale Bibliothek'
	},
	'Haiti 2 gourdes, 22 December 1914 (KENOM 398495)': {
		image:
			'https://iiif.deutsche-digitale-bibliothek.de/image/2/221a05d4-7b8a-4e26-8b08-d11e8e2048f1/full/1600,/0/default.jpg',
		page: 'https://www.bavarikon.de/object/bav:HVB-LAT-0000000000398495',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Giesecke+Devrient Stiftung Geldscheinsammlung',
		via: 'bavarikon and the Deutsche Digitale Bibliothek'
	},
	'Banque Nationale de la République d’Haïti 2 gourdes, 1925–1932 (KENOM 398501)': {
		image:
			'https://iiif.deutsche-digitale-bibliothek.de/image/2/a0a51b41-47df-4245-a422-6e3e47fb8951/full/1600,/0/default.jpg',
		page: 'https://www.bavarikon.de/object/bav:HVB-LAT-0000000000398501',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Giesecke+Devrient Stiftung Geldscheinsammlung',
		via: 'bavarikon and the Deutsche Digitale Bibliothek'
	},
	'Mauritius Commercial Bank 50 dollars, 1840 (KENOM 340855)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-106425_kenom_340855/files/images/record_DE-MUS-106425_kenom_340855_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-106425_kenom_340855/1/-/',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Katharina Depner, HVB Stiftung Geldscheinsammlung',
		via: 'KENOM'
	},
	'Mauritius Government 1 dollar, 1842 (KENOM 383259)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-106425_kenom_383259/files/images/record_DE-MUS-106425_kenom_383259_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-106425_kenom_383259/1/-/',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Katharina Depner, HVB Stiftung Geldscheinsammlung',
		via: 'KENOM'
	},

	'Real of Martin I, Valencia, 1396–1410 (KENOM 429195)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-15_kenom_429195/files/images/record_DE-15_kenom_429195_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-15_kenom_429195/1/-/',
		license: 'CC0 1.0',
		licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
		author: 'Pooya Sedighi, Universitätsbibliothek Leipzig',
		via: 'KENOM'
	},
	// MuIS, the Estonian museums' catalogue (licence shown on the object's page), through Europeana.
	'Paberraha Divdesmit Latvijas Rublu 1992 (Võrumaa Muuseum, VK 5328:8 N 68:2)': {
		image:
			'https://www.muis.ee/digitaalhoidla/api/meedia/originaal?id=cc0cd2e7-3a7f-453c-9f64-f43e3804b124',
		page: 'https://www.muis.ee/museaalView/1291358',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Võrumaa Muuseum',
		via: 'MuIS (Estonian museums)'
	},
	// Used as fair use (D15, widened to withdrawn currencies), through Wikipedias' non-free copies (2026-12-14).
	'Bosnia and Herzegovina dinar 100 dinara note of 1992 (Bosnian Wikipedia)': {
		image:
			'https://upload.wikimedia.org/wikipedia/bs/5/55/100_din_BiH_Serija_I_lice.jpg?utm_source=bs.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://bs.wikipedia.org/wiki/Datoteka:100_din_BiH_Serija_I_lice.jpg',
		license: 'Fair use',
		author: 'National Bank of the Republic of Bosnia and Herzegovina',
		via: 'Bosnian Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes, now withdrawn; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'Bosnia and Herzegovina dinar 1,000 dinara note of 1992 (Bosnian Wikipedia)': {
		image:
			'https://upload.wikimedia.org/wikipedia/bs/e/e9/1000_din_BiH_Serija_I_lice.jpg?utm_source=bs.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://bs.wikipedia.org/wiki/Datoteka:1000_din_BiH_Serija_I_lice.jpg',
		license: 'Fair use',
		author: 'National Bank of the Republic of Bosnia and Herzegovina',
		via: 'Bosnian Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes, now withdrawn; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'Bosnia and Herzegovina new dinar 100 dinara note of 1994 (Bosnian Wikipedia)': {
		image:
			'https://upload.wikimedia.org/wikipedia/bs/3/3f/100_din_BiH_Serija_II_lice.jpg?utm_source=bs.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://bs.wikipedia.org/wiki/Datoteka:100_din_BiH_Serija_II_lice.jpg',
		license: 'Fair use',
		author: 'National Bank of the Republic of Bosnia and Herzegovina',
		via: 'Bosnian Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes, now withdrawn; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'Bosnia and Herzegovina new dinar 500 dinara note of 1994 (Bosnian Wikipedia)': {
		image:
			'https://upload.wikimedia.org/wikipedia/bs/a/a5/500_din_BiH_Serija_II_lice.jpg?utm_source=bs.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://bs.wikipedia.org/wiki/Datoteka:500_din_BiH_Serija_II_lice.jpg',
		license: 'Fair use',
		author: 'National Bank of the Republic of Bosnia and Herzegovina',
		via: 'Bosnian Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes, now withdrawn; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'Croatian dinar 100,000 dinara note of 1993 (Bosnian Wikipedia)': {
		image:
			'https://upload.wikimedia.org/wikipedia/bs/d/d5/100000_Din_Hrvatska_lice.jpg?utm_source=bs.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://bs.wikipedia.org/wiki/Datoteka:100000_Din_Hrvatska_lice.jpg',
		license: 'Fair use',
		author: 'Republic of Croatia',
		via: 'Bosnian Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes, now withdrawn; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'Croatian dinar 1,000 dinara note of 1991 (Bosnian Wikipedia)': {
		image:
			'https://upload.wikimedia.org/wikipedia/bs/c/ca/1000_Din_Hrvatska_lice.jpg?utm_source=bs.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://bs.wikipedia.org/wiki/Datoteka:1000_Din_Hrvatska_lice.jpg',
		license: 'Fair use',
		author: 'Republic of Croatia',
		via: 'Bosnian Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes, now withdrawn; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'Malian franc 1,000 francs note (German Wikipedia)': {
		image:
			'https://upload.wikimedia.org/wikipedia/de/2/22/1000_Mali-Franc.png?utm_source=de.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://de.wikipedia.org/wiki/Datei:1000_Mali-Franc.png',
		license: 'Fair use',
		author: 'Banque centrale du Mali',
		via: 'German Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes, now withdrawn; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'Mozambican escudo 1,000 escudos note of 1972 (Russian Wikipedia)': {
		image:
			'https://upload.wikimedia.org/wikipedia/ru/9/98/1000_escudo_Mosambique_Av.jpg?utm_source=ru.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://ru.wikipedia.org/wiki/%D0%A4%D0%B0%D0%B9%D0%BB:1000_escudo_Mosambique_Av.jpg',
		license: 'Fair use',
		author: 'Banco Nacional Ultramarino',
		via: 'Russian Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes, now withdrawn; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'Mozambican escudo 2.50 escudos coin of 1955 (German Wikipedia)': {
		image:
			'https://upload.wikimedia.org/wikipedia/de/5/51/2.5Mosambik-Escudos.jpg?utm_source=de.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://de.wikipedia.org/wiki/Datei:2.5Mosambik-Escudos.jpg',
		license: 'Fair use',
		author: 'Portuguese Republic',
		via: 'German Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes, now withdrawn; Commons has none, their design being under copyright."
		}
	},
	'Vietnamese dong 1 dong note of 1976 (Italian Wikipedia)': {
		image:
			'https://upload.wikimedia.org/wikipedia/it/4/4f/Vietnam_1_dong_1976.jpg?utm_source=it.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://it.wikipedia.org/wiki/File:Vietnam_1_dong_1976.jpg',
		license: 'Fair use',
		author: 'State Bank of Vietnam',
		via: 'Italian Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes, now withdrawn; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'Angolan escudo 10 escudos coin of 1952 (German Wikipedia)': {
		image:
			'https://upload.wikimedia.org/wikipedia/de/8/83/Angola_10Escudos_1952.png?utm_source=de.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://de.wikipedia.org/wiki/Datei:Angola_10Escudos_1952.png',
		license: 'Fair use',
		author: 'Portuguese Republic',
		via: 'German Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes, now withdrawn; Commons has none, their design being under copyright."
		}
	},
	'Gulf rupee 10 rupees note (German Wikipedia)': {
		image:
			'https://upload.wikimedia.org/wikipedia/de/4/42/10_Gulf_Rupees.jpg?utm_source=de.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://de.wikipedia.org/wiki/Datei:10_Gulf_Rupees.jpg',
		license: 'Fair use',
		author: 'Reserve Bank of India',
		via: 'German Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes, now withdrawn; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'New Hebrides franc 2 francs coin of 1979 (German Wikipedia)': {
		image:
			'https://upload.wikimedia.org/wikipedia/de/0/0e/2Francs_NouvellesHebrides.jpg?utm_source=de.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://de.wikipedia.org/wiki/Datei:2Francs_NouvellesHebrides.jpg',
		license: 'Fair use',
		author: "Institut d'émission d'outre-mer",
		via: 'German Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes, now withdrawn; Commons has none, their design being under copyright."
		}
	},
	'Malaya&BritishBorneo 5Dollars front.jpg': {
		image:
			'https://upload.wikimedia.org/wikipedia/en/a/a1/Malaya%26BritishBorneo_5Dollars_front.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original',
		page: 'https://en.wikipedia.org/wiki/File:Malaya%26BritishBorneo_5Dollars_front.jpg',
		license: 'Fair use',
		author: 'Board of Commissioners of Currency, Malaya and British Borneo',
		via: 'English Wikipedia',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's coins or notes, now withdrawn; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	// Notes of the Banco Nacional Ultramarino, printed 1868 to 1909 and out of copyright (public domain),
	// from the Caixa Geral de Depósitos' study of the bank's printers, taken out of the PDF (2026-12-14).
	'São Tomé 5,000 réis note of the Banco Nacional Ultramarino (Caixa Geral de Depósitos)': {
		image:
			'https://www.cgd.pt/Institucional/Patrimonio-Historico-CGD/Estudos/Documents/Casa-fabricantes-papel-moeda-BNU.pdf',
		pdfImage: { width: 926, height: 544 },
		page: 'https://www.cgd.pt/Institucional/Patrimonio-Historico-CGD/Estudos/Pages/Estudos.aspx',
		license: 'Public domain',
		author: 'Banco Nacional Ultramarino',
		via: 'the Caixa Geral de Depósitos'
	},
	'Portuguese Guinea 5,000 réis specimen note of 1909 (Caixa Geral de Depósitos)': {
		image:
			'https://www.cgd.pt/Institucional/Patrimonio-Historico-CGD/Estudos/Documents/Casa-fabricantes-papel-moeda-BNU.pdf',
		pdfImage: { width: 943, height: 589 },
		page: 'https://www.cgd.pt/Institucional/Patrimonio-Historico-CGD/Estudos/Pages/Estudos.aspx',
		license: 'Public domain',
		author: 'Banco Nacional Ultramarino',
		via: 'the Caixa Geral de Depósitos'
	},
	'Mozambique 2,500 réis note of 1906 (Caixa Geral de Depósitos)': {
		image:
			'https://www.cgd.pt/Institucional/Patrimonio-Historico-CGD/Estudos/Documents/Casa-fabricantes-papel-moeda-BNU.pdf',
		pdfImage: { width: 784, height: 595 },
		page: 'https://www.cgd.pt/Institucional/Patrimonio-Historico-CGD/Estudos/Pages/Estudos.aspx',
		license: 'Public domain',
		author: 'Banco Nacional Ultramarino',
		via: 'the Caixa Geral de Depósitos'
	},
	// Used as fair use (D15), from the National Reserve Bank of Tonga's history of the currency (2026-12-14).
	'Tongan pound £1 note of 1921–1935, both sides (National Reserve Bank of Tonga)': {
		image:
			'https://www.reservebank.to/data/imgs/corps/Tongan%20Currency/1921%20-%201935/1%20Pound.png',
		page: 'https://www.reservebank.to/index.php/banknotes/history-of-the-tongan-paanga',
		license: 'Fair use',
		author: 'Government of Tonga',
		via: 'the National Reserve Bank of Tonga',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's notes, now withdrawn; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	'Tongan pound 4 shillings note of 1936–1941, both sides (National Reserve Bank of Tonga)': {
		image:
			'https://www.reservebank.to/data/imgs/corps/Tongan%20Currency/1936%20-%201941/4%20Shillings.png',
		page: 'https://www.reservebank.to/index.php/banknotes/history-of-the-tongan-paanga',
		license: 'Fair use',
		author: 'Government of Tonga',
		via: 'the National Reserve Bank of Tonga',
		use: {
			basis: 'fair-use',
			rationale:
				"Shows this currency's notes, now withdrawn; Commons has none, their design being under copyright.",
			specimen: true
		}
	},
	// R-121: second pictures (2026-12-18). Licences as each page, or Openverse, states them.
	'Spain 100 pesetas note, 1970 (Flickr, FaceMePLS)': {
		image: 'https://live.staticflickr.com/7034/6690144973_8e962bfca4_b.jpg',
		page: 'https://www.flickr.com/photos/38891071@N00/6690144973',
		license: 'CC BY 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
		author: 'FaceMePLS',
		via: 'Flickr'
	},
	'Malta 10 shillings note, 1949 (HVB Stiftung MLT-21)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-106425_kenom_387764/files/images/record_DE-MUS-106425_kenom_387764_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-106425_kenom_387764/1/-/',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Katharina Depner, HVB Stiftung Geldscheinsammlung',
		via: 'KENOM'
	},
	'Cambodia 10 sen, 1959 (Moritzburg MOMK62348)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-805518_kenom_159515/files/images/record_DE-MUS-805518_kenom_159515_rs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-805518_kenom_159515/1/-/',
		license: 'CC BY-NC-SA 3.0 DE',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/3.0/de/',
		author: 'Falk Wenzel, Kunstmuseum Moritzburg Halle (Saale)',
		via: 'KENOM'
	},
	'Angola 50 centavos note, 1921 (HVB Stiftung AGO-62)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-106425_kenom_380919/files/images/record_DE-MUS-106425_kenom_380919_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-106425_kenom_380919/1/-/',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Katharina Depner, HVB Stiftung Geldscheinsammlung',
		via: 'KENOM'
	},
	'Cape Verde 10,000 réis note, 1909 (HVB Stiftung CPV-7a)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-106425_kenom_383252/files/images/record_DE-MUS-106425_kenom_383252_vs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-106425_kenom_383252/1/-/',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Katharina Depner, HVB Stiftung Geldscheinsammlung',
		via: 'KENOM'
	},
	'New Zealand penny token, 1881 (Landesmuseum Hannover 2014:000:0982)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-163517_kenom_44753/files/images/record_DE-MUS-163517_kenom_44753_rs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-163517_kenom_44753/1/-/',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'Ursula Bohnhorst, Niedersächsisches Landesmuseum Hannover',
		via: 'KENOM'
	},
	'South African Republic 2 shillings, 1897 (Landesmuseum Hannover 06:083:031)': {
		image:
			'https://www.kenom.de/api/v1/records/record_DE-MUS-163517_kenom_10417/files/images/record_DE-MUS-163517_kenom_10417_rs.jpg/full/1600,/0/default.jpg',
		page: 'https://www.kenom.de/objekt/record_DE-MUS-163517_kenom_10417/1/-/',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'Ursula Bohnhorst, Niedersächsisches Landesmuseum Hannover',
		via: 'KENOM'
	},
	'Egypt 20 para, 1867–1868 (ANS 1940.160.160)': {
		image: 'https://numismatics.org/collectionimages/19001949/1940/1940.160.160.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1940.160.160',
		license: 'Public domain',
		author: 'ANS 1940.160.160. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Comoros 100 francs, 1977 (ANS 1978.223.1)': {
		image: 'https://numismatics.org/collectionimages/19501999/1978/1978.223.1.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1978.223.1',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 1978.223.1. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Macedonia 1 denar, 1997 (ANS 2001.18.21)': {
		image: 'https://numismatics.org/collectionimages/20002049/2001/2001.18.21.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/2001.18.21',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 2001.18.21. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Cuba 25 centavos convertibles, 2000 (ANS 2004.33.6)': {
		image: 'https://numismatics.org/collectionimages/20002049/2004/2004.33.6.rev.noscale.jpg',
		page: 'https://numismatics.org/collection/2004.33.6',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 2004.33.6. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Angola 100 kwanzas, 1976 (ANS 1980.70.1)': {
		image: 'https://numismatics.org/collectionimages/19501999/1980/1980.70.1.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1980.70.1',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 1980.70.1. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Uruguay 5 nuevos pesos, 1976 (ANS 1987.81.232)': {
		image: 'https://numismatics.org/collectionimages/19501999/1987/1987.81.232.obv.noscale.jpg',
		page: 'https://numismatics.org/collection/1987.81.232',
		license: 'CC BY-NC 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
		author: 'ANS 1987.81.232. American Numismatic Society',
		via: 'MANTIS, the ANS collection database'
	},
	'Botswana 100 pula note (Flickr, eric2b01.ec)': {
		image: 'https://live.staticflickr.com/65535/52356892488_87faf284d9_b.jpg',
		page: 'https://www.flickr.com/photos/186773210@N06/52356892488',
		license: 'CC BY 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
		author: 'eric2b01.ec',
		via: 'Flickr'
	},
	'Vanuatu notes and coins (Flickr, Samenargentine)': {
		image: 'https://live.staticflickr.com/65535/52424107767_b3f47aebd6_b.jpg',
		page: 'https://www.flickr.com/photos/74809170@N08/52424107767',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: 'Samenargentine',
		via: 'Flickr'
	},
	'Mexico 10 pesos, 2015 (Flickr, THE Holy Hand Grenade!)': {
		image: 'https://live.staticflickr.com/8628/30114991095_247ba0451c_b.jpg',
		page: 'https://www.flickr.com/photos/27572989@N02/30114991095',
		license: 'CC BY-ND 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nd/2.0/',
		author: 'THE Holy Hand Grenade!',
		via: 'Flickr'
	},
	'Polish grosz and złoty coins (Flickr, zakwitnij)': {
		image: 'https://live.staticflickr.com/42/124661350_f489bcd6f5_b.jpg',
		page: 'https://www.flickr.com/photos/11656083@N00/124661350',
		license: 'CC BY-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
		author: 'zakwitnij',
		via: 'Flickr'
	},
	'Chile 5 escudos, 1971 (Flickr, gotencool)': {
		image: 'https://live.staticflickr.com/4092/4957232583_22baca8faa_b.jpg',
		page: 'https://www.flickr.com/photos/12071643@N00/4957232583',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: 'gotencool',
		via: 'Flickr'
	},
	'Uganda 1 to 500 shillings, 1987–2008 (Flickr, Vintage Printery)': {
		image: 'https://live.staticflickr.com/2836/33679033275_fb45b6fbc1_b.jpg',
		page: 'https://www.flickr.com/photos/30438072@N07/33679033275',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: 'Vintage Printery',
		via: 'Flickr'
	},
	'Proof coin, 10 cents, British Caribbean Territories, 1955 (Museums Victoria 74389)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/29/495979-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/74389',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Jennifer McNair, Museums Victoria',
		via: 'Museums Victoria'
	},
	'German New Guinea 5 marks, 1894 (Museums Victoria 64418)': {
		image: 'https://collections.museumsvictoria.com.au/content/media/9/660109-large.jpg',
		page: 'https://collections.museumsvictoria.com.au/items/64418',
		license: 'CC BY 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		author: 'Justine Philip, Museums Victoria',
		via: 'Museums Victoria'
	},
	'Guinea 25 francs, 1962 (Šiauliai Aušros Museum)': {
		image:
			'https://www.epaveldas.lt/static/sam-bucket/LIMIS-266553787/thumbnail-original/LIMIS-266553787.jpg',
		page: 'https://www.epaveldas.lt/preview?id=LIMIS-266553787',
		license: 'CC BY-NC-ND 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
		author: 'Šiauliai Aušros Museum',
		via: 'Europeana'
	},
	'Equatorial Guinea 1,000 ekuele, 1975 (Flickr, Vintage Printery)': {
		image: 'https://live.staticflickr.com/338/20177730391_3baf12f9e7.jpg',
		page: 'https://www.flickr.com/photos/30438072@N07/20177730391',
		license: 'CC BY-NC-SA 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/2.0/',
		author: 'Vintage Printery',
		via: 'Flickr'
	}
};

/**
 * Bespoke images (docs/spec.md D7, I1): a coin or note for notable legacy currencies, from Wikimedia
 * Commons. The build fetches each file's license and author from Commons and refuses one that
 * isn't free (I4). `crop` and `shape` only say how to render it: a coin is trimmed and masked to
 * a circle; `crop` keeps one side of a file showing obverse and reverse together, or one object of a
 * group (a box, in fractions of the picture). An `object` (for a unit that was never a coin or a
 * note: a weight, a grain, a bar) is drawn whole, in its frame. Chosen by eye for one clear object of the currency's own era; Nazi-era coins (with a swastika) are avoided.
 */
export const CURRENCY_IMAGES: Record<string, CuratedPicture> = {
	// R-128, 2026-12-31: currencies that had no picture.
	'X-XAL': {
		file: 'Drachm of Alexander, Babylon, front (ANS 1944.100.80994)',
		shape: 'coin',
		alt: 'Drachm struck at Babylon, about 325–323 BCE: Heracles in a lion’s skin, and Zeus on a throne with Alexander’s name (American Numismatic Society)'
	},
	'X-MMA': {
		file: 'Arakan tanka of 1742–43, front (ANS 1925.11.7)',
		shape: 'coin',
		alt: 'Silver tanka of Arakan, 1742–43, with writing in Rakhine on both sides (American Numismatic Society)'
	},
	'X-JPK': {
		file: 'Wadō Kaichin copper coin, front (ANS 2004.7.2)',
		shape: 'coin',
		alt: 'Wadō Kaichin, the first of the imperial coins, of copper, 708–760 (American Numismatic Society)'
	},
	'X-YER': {
		file: 'Khalili Collection Hajj and Arts of Pilgrimage arc.mx 0061.1.jpg',
		shape: 'coin',
		alt: 'Silver dirham of 636 AH (1238–39), thought to have been struck at Mina, near Mecca, for the first Rasulid sultan, al-Mansur Umar (Khalili Collections)'
	},
	'X-CNS': {
		file: 'Chinese shell money 16th 8th century BCE.jpg',
		shape: 'object',
		crop: { x: 0.33, y: 0.03, width: 0.44, height: 0.92 },
		alt: 'Cowrie shells from China, 16th to 8th century BCE, with holes for stringing them (Japan Currency Museum)'
	},
	'X-THC': {
		file: 'Money cowrie from Thailand, underside (iNaturalist 379658619)',
		shape: 'object',
		alt: 'A money cowrie found in Thailand, 2026, from below and above. This is the kind of shell that was money there'
	},
	'X-ECQ': {
		file: 'String of bone beads from Loreto and Ávila, Ecuador (Musée du quai Branly, 71.1930.39.43)',
		shape: 'object',
		// The icon only: the gallery shows the whole picture.
		crop: { x: 0.3, y: 0.675, width: 0.4, height: 0.272 },
		trim: false,
		alt: 'A necklace of small bone beads, with a few of glass, from Loreto and Ávila in the Quijos’ country, in Paris since 1930 (Musée du quai Branly). Who made it is uncertain. It isn’t the money, strings of 24 bone beads some 300 years earlier, of which no picture was found'
	},
	'X-AGS': {
		file: 'Shipping Sugar, Antigua.jpg',
		shape: 'object',
		crop: { x: 0.183, y: 0.755, width: 0.123, height: 0.175 },
		trim: false,
		alt: 'Enslaved people loading hogsheads of sugar at Antigua: a view by William Clark first published in 1823, here in a later printing. Such prints made the work look gentle'
	},
	'X-BRK': {
		file: 'Cacao beans drying, Medicilândia, Pará (iNaturalist 35833214)',
		shape: 'object',
		crop: { x: 0.3, y: 0.4, width: 0.65, height: 0.6 },
		trim: false,
		alt: 'Cacao beans drying at Medicilândia, Pará, 2016'
	},
	'X-MAI': {
		file: 'Ear of maize, Plympton, Massachusetts (iNaturalist 315633082)',
		shape: 'object',
		crop: { x: 0.1, y: 0.12, width: 0.85, height: 0.66 },
		trim: false,
		alt: 'An ear of maize in a field at Plympton, Massachusetts, 2025. The corn of the 1600s was of older kinds'
	},
	'X-USK': {
		file: 'White-tailed buck, Ohio (iNaturalist 416213179)',
		shape: 'object',
		crop: { x: 0.38, y: 0.02, width: 0.56, height: 0.98 },
		trim: false,
		alt: 'A white-tailed buck in Ohio, 2026. A buck was the price of one such animal’s skin'
	},
	'X-USH': {
		file: 'White-tailed buck, St Catherines Island, Georgia (iNaturalist 403723583)',
		shape: 'object',
		crop: { x: 0.02, y: 0.18, width: 0.92, height: 0.62 },
		trim: false,
		alt: 'A white-tailed buck on St Catherines Island, Georgia, 2026. A chalk was no object but a count, used in the deerskin trade with the Creek (Muscogee) towns'
	},
	'X-BRP': {
		file: 'Cotton bolls, São Vicente Ferrer, Maranhão (iNaturalist 297962674)',
		shape: 'object',
		crop: { x: 0.05, y: 0.3, width: 0.8, height: 0.57 },
		trim: false,
		alt: 'Cotton in Maranhão, 2025: what its cloth money was woven from. No picture of the cloth was found'
	},
	'X-COT': {
		file: 'Cotton bolls, Villanueva, Santander (iNaturalist 254984546)',
		shape: 'object',
		crop: { x: 0.1, y: 0.3, width: 0.8, height: 0.38 },
		trim: false,
		alt: 'Cotton at Villanueva, Santander, Colombia, 2024: what the Muisca’s mantas were woven from. Most surviving mantas come from burials, so none is shown'
	},
	'X-NGK': {
		file: 'Cotton strips sewn together, Bornu Province, about 1926 (British Museum Af1926,0705.6)',
		shape: 'object',
		crop: { x: 0.46, y: 0.17, width: 0.2, height: 0.52 },
		trim: false,
		alt: 'Three cotton strips sewn together, the middle one dyed and embroidered, made by Bura people in British-ruled Bornu Province, Nigeria, about 1926. Loose strips about this wide had been Bornu’s money'
	},
	'X-TDT': {
		file: 'Cotton strip of Wadai, early 1900s (Musée du quai Branly, 71.1930.42.98.2)',
		shape: 'object',
		// The icon only: the gallery shows the whole picture.
		crop: { x: 0.06, y: 0.36, width: 0.5, height: 0.28 },
		trim: false,
		alt: 'A roll of plain cotton strip from Abéché in Wadai, early 1900s, of a cloth made across Wadai and called gabag (Musée du quai Branly, Paris). This piece was for a girl to wear; plain local cloth like it had been Wadai’s money'
	},
	'X-YES': {
		file: 'South Arabian silver unit, imitation of Athens, front (ANS 1944.100.69451)',
		shape: 'coin',
		alt: 'Silver unit of Saba, about 350–250 BCE, copying the coins of Athens: the head of Athena (American Numismatic Society)'
	},
	'X-USY': {
		file: 'Elk-horn money box and string of dentalium shells (Goddard 1903, plate 18)',
		shape: 'object',
		trim: false,
		alt: 'Elk-horn box for shell money, and a string of dentalium shells wrapped as money, of the Hupa people on the Trinity River, which joins the Klamath; published in 1903'
	},
	'X-BRA': {
		file: 'Sugar house in Brazil, 1648 (Piso, p. 51)',
		shape: 'object',
		crop: { x: 0.185, y: 0.67, width: 0.125, height: 0.18 },
		trim: false,
		alt: 'A sugar house in Brazil, in a book of 1648: enslaved workers boil the cane juice and fill the moulds, while a man with a stick looks on. Finished loaves stand in rows'
	},
	'X-BBS': {
		file: 'Sugar cane, Barbados (iNaturalist 37630515)',
		shape: 'object',
		crop: { x: 0, y: 0.33, width: 1, height: 0.42 },
		trim: false,
		alt: 'Sugar cane in Barbados, 2020. Its raw brown sugar was the money'
	},
	'X-USL': {
		file: 'White-tailed deer, St Louis County, Missouri (iNaturalist 171871490)',
		shape: 'object',
		crop: { x: 0.36, y: 0.33, width: 0.32, height: 0.58 },
		trim: false,
		alt: 'A white-tailed deer in St Louis County, Missouri, 2023. The skins of such deer were money in Upper Louisiana, by weight'
	},
	'X-USF': {
		file: 'Capitol-replica-greeneville-tn1.jpg',
		shape: 'object',
		crop: { x: 0.15, y: 0.05, width: 0.75, height: 0.75 },
		trim: false,
		alt: 'Replica of the State of Franklin’s log capitol at Greeneville, Tennessee, 2008. The state paid its officers in goods, or in its own money'
	},
	'X-USS': {
		file: 'White-tailed deer, Horry County, South Carolina (iNaturalist 64387866)',
		shape: 'object',
		crop: { x: 0.2, y: 0.05, width: 0.76, height: 0.85 },
		trim: false,
		alt: 'A white-tailed deer in Horry County, South Carolina, 2020. The colony’s traders took the dressed skins of such deer, by weight'
	},
	'X-MMP': {
		file: 'Pyu coins.jpg',
		shape: 'coin',
		crop: { x: 0.57, y: 0.02, width: 0.41, height: 0.96 },
		alt: 'Two silver coins of the Pyu; the one on the right has a srivatsa, a sign of good fortune'
	},
	'X-KRC': {
		file: 'Sambe.jpg',
		shape: 'object',
		trim: false,
		alt: 'Korean hemp cloth, sambe, woven today; photographed for the National Institute of Korean Language in 2011'
	},
	'X-USB': {
		file: 'Clam-shell money of California (Stearns 1889, plate IX)',
		shape: 'object',
		crop: { x: 0, y: 0, width: 0.6, height: 0.88 },
		trim: false,
		alt: 'Clam-shell beads, the money of the Pomo, Nisenan, Patwin and other peoples of California: a large and a small one from the front and the edge, drawn for the US National Museum’s report for 1887'
	},
	'X-USM': {
		file: 'Purple olive shell, San Diego (iNaturalist 217779191)',
		shape: 'object',
		crop: { x: 0.05, y: 0, width: 0.75, height: 1 },
		trim: false,
		alt: 'Shell of the purple olive snail, San Diego, 2024. The Chumash cut their bead money from shells of this kind'
	},
	'X-VER': {
		file: 'Atlantic pearl oyster, Margarita, Venezuela (iNaturalist 49806116)',
		shape: 'object',
		crop: { x: 0.1, y: 0.12, width: 0.7, height: 0.8 },
		trim: false,
		alt: 'An Atlantic pearl oyster at Punta de Piedras, Margarita, 2015: the kind that captive Indigenous people, and later enslaved Africans, were made to dive for'
	},
	// The digital assets (R-148): no coin or note exists, so each is shown by its logo.
	BTC: { file: 'Bitcoin.svg', shape: 'object', drawing: true, alt: 'Bitcoin logo' },
	ETH: {
		file: 'Ethereum-icon-purple.svg',
		shape: 'object',
		drawing: true,
		trim: false,
		alt: 'Ethereum logo'
	},
	DOGE: {
		file: 'Dogecoin logo (Dogecoin Core)',
		shape: 'object',
		drawing: true,
		alt: 'Dogecoin logo'
	},
	LTC: {
		file: 'Litecoin logo (Litecoin Core)',
		shape: 'object',
		drawing: true,
		alt: 'Litecoin logo'
	},
	XRP: {
		file: 'XRP symbol (XRP Ledger Dev Portal)',
		shape: 'object',
		drawing: true,
		trim: false,
		alt: 'XRP symbol, proposed by Ripple in 2018'
	},
	SOL: {
		file: 'Solana logo (Solana Explorer)',
		shape: 'object',
		drawing: true,
		trim: false,
		alt: 'Solana logo'
	},
	// R-171
	'X-JPB': {
		file: 'B-yen.jpg',
		shape: 'note',
		alt: '10 yen note of military currency, series B, used in Okinawa'
	},
	'X-DZB': {
		file: '1 Budju, 1239 (1824), Mahmud II Algeria - Bielik-coins 01.jpg',
		shape: 'coin',
		alt: 'Silver budju of Algiers, 1239 AH (1823–24), in the name of Sultan Mahmud II'
	},
	// R-086, 2026-12-25: units of account, shown by their own law or official table; X-XWA had notes.
	'X-COA': {
		file: 'Decreto 1229 of 1972, creating the UPAC (Revista del Banco de la República)',
		shape: 'object',
		crop: { x: 0, y: 0, width: 0.5, height: 0.22 },
		trim: false,
		alt: 'Decree 1229 of 1972, which created the UPAC, as printed in the central bank’s review: a page of law, not money'
	},
	COU: {
		file: 'Resolución Externa 13 of 2000, on the UVR (Revista del Banco de la República)',
		shape: 'object',
		trim: false,
		alt: 'The central bank’s resolution of 11 August 2000 on the UVR, with its value in pesos for five days: a page of rules, not money'
	},
	'X-BRU': {
		file: 'URV table, Medida Provisória 434 of 1994 (Diário Oficial da União)',
		shape: 'object',
		crop: { x: 0, y: 0, width: 0.75, height: 0.5 },
		trim: false,
		alt: 'Table in the official gazette of 28 February 1994, giving the URV in cruzeiros reais, worked out back to January 1993: a page of law, not money'
	},
	MXV: {
		file: 'Value of the UDI, 11 to 25 April 1995 (Diario Oficial de la Federación)',
		shape: 'object',
		trim: false,
		alt: 'The Bank of Mexico’s table of the UDI in new pesos, 11 to 25 April 1995, in the official gazette (the site’s copy, marked “Copia”): a notice, not money'
	},
	UYI: {
		file: 'Ley 17.761 of 2004, creating the UI (Diario Oficial)',
		shape: 'object',
		trim: false,
		alt: 'Law 17.761 on the Unidad Indexada (UI) in Uruguay’s official gazette, 19 May 2004, with its value and formula: a page of law, not money'
	},
	UYW: {
		file: 'Ley 19.608 of 2018, creating the UP (Diario Oficial)',
		shape: 'object',
		trim: false,
		alt: 'Law 19.608 creating the Unidad Previsional (UP) in Uruguay’s official gazette, 19 April 2018, with its value and formula: a page of law, not money'
	},
	CLF: {
		file: 'Values of the UF, 10 September to 9 October 2026 (Diario Oficial de la República de Chile)',
		shape: 'object',
		trim: false,
		alt: 'The Central Bank of Chile’s table of the UF in pesos, 10 September to 9 October 2026, in the official gazette, with another index beside it: a notice, not money'
	},
	XDR: {
		file: 'Special Drawing Rights Act, 1968 (Statutes at Large)',
		shape: 'object',
		crop: { x: 0, y: 0, width: 1, height: 0.35 },
		trim: false,
		alt: 'The Special Drawing Rights Act of the United States, 19 June 1968, by which it joined the scheme: a page of law, not money'
	},
	'X-TRR': {
		file: 'Agreement on settlements in transferable roubles (Dziennik Ustaw 1966, no. 44)',
		shape: 'object',
		crop: { x: 0, y: 0, width: 1, height: 0.42 },
		trim: false,
		alt: 'Poland’s official gazette of 31 October 1966 with the agreement of 1963 on settlements in transferable roubles: a page of law, not money'
	},
	// Its file name says Trinidad, 1920; the note itself says Bridgetown, Barbados, 3 January 1938.
	'X-XWA': {
		file: 'Royal Bank of Canada, Trinidad, 1920, $20 or £4.3.4.jpg',
		shape: 'note',
		alt: '20 Barbados dollars, “the equivalent of £4-3-4”, Royal Bank of Canada, Bridgetown, 1938: a cart of sugar cane'
	},
	// R-086, 2026-12-25: circulating currencies that still had no picture
	'X-CDK': {
		file: 'Katanga croisettes.jpg',
		shape: 'coin',
		alt: '1 franc coin of Katanga, 1961: a copper cross, an older money of the region'
	},
	'X-MDK': {
		file: '50 Kupon Ruble Obverse.jpg',
		shape: 'note',
		alt: '50 roubles coupon note of the Transnistrian bank, dated 1993: the statue of the Russian general Alexander Suvorov in Tiraspol'
	},
	'X-MDR': {
		file: '50-Rbl Transnistr ob 2007 6200px-1200dpi.jpg',
		shape: 'note',
		alt: '50 roubles note of the Transnistrian Republican Bank, 2007: the Ukrainian poet Taras Shevchenko'
	},
	'X-SOH': {
		file: '500 Somaliland Shillings.jpg',
		shape: 'note',
		alt: '500 shillings note of the Bank of Somaliland, Hargeysa, 2008'
	},
	'X-INS': {
		file: 'Baroda 1 rupee, 1892, bust side (Museums Victoria 73547)',
		shape: 'coin',
		alt: 'Silver rupee of Sayajirao III of Baroda, 1892 (Museums Victoria)'
	},
	'X-ZAT': {
		file: 'South African Republic £1, 1872 (Scott Balson, tokencoins.com)',
		shape: 'note',
		alt: 'One pound note of the South African Republic (the Transvaal), Pretoria, 1872, with the photograph’s owner’s name printed across it'
	},
	'X-INJ': {
		file: 'Kashmir chilki rupee, 1862, front (ANS 1980.99.103)',
		shape: 'coin',
		alt: 'Silver chilki rupee of Jammu and Kashmir, Srinagar, dated 1919 of the Vikrama era (1862) (American Numismatic Society)'
	},
	'X-ITC': {
		file: 'StampModena1852Michel1.jpg',
		shape: 'object',
		alt: 'Modena counted in lire but struck no lira coin. This is its own postage stamp of 1852, for 5 centesimi: a twentieth of a lira'
	},
	'X-YUL': {
		file: 'Jugolira.jpg',
		shape: 'note',
		crop: { x: 0, y: 0.787, width: 0.99, height: 0.213 },
		alt: 'Notes of 1, 5, 10, 20 and 50 lire for the Yugoslav zone of Istria, Rijeka and the Slovene Littoral, 1945'
	},
	// The three added on 2026-12-25.
	'X-ARF': {
		file: '200 pesosfuertes belgrano tren 1869.jpg',
		shape: 'note',
		alt: '200 pesos fuertes, Bank of the Province of Buenos Aires, 1 January 1869: Manuel Belgrano, and a train'
	},
	'X-GQP': {
		file: 'Old Equatorial Guinean 1000 pesetas banknote, 1969.jpg',
		shape: 'note',
		alt: '1,000 pesetas guineanas note of Equatorial Guinea, 12 October 1969: President Macías Nguema'
	},
	// R-086, 2026-12-25
	'X-RUN': {
		file: 'Northern Russia 10 roubles, 1918, front (British Museum CIB.17566)',
		shape: 'note',
		alt: '10 roubles note of Northern Russia, 1918, which promises sterling at 40 roubles to the pound'
	},
	'X-SVR': {
		file: 'El Salvador 2 reales, 1828 (British Museum 1866,0324.173)',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver 2 reales of El Salvador, 1828, inscribed “Moneda provisional”: a volcano'
	},
	'X-COB': {
		file: 'Banco Nacional de la República de Colombia 1 peso, 1895, front (British Museum PM.371)',
		shape: 'note',
		alt: '1 peso note of the Banco Nacional de la República de Colombia, 1895, “en moneda corriente”'
	},
	// R-086, 2026-12-24
	'X-ARE': {
		file: '8 Reales, Argentina, 1813 - Bode-Museum - DSC02721.JPG',
		shape: 'coin',
		crop: { x: 0.04, y: 0.05, width: 0.915, height: 0.915 },
		trim: false,
		alt: 'Silver 8 reales of the Provinces of the Río de la Plata, Potosí, 1813 (Bode Museum, Berlin)'
	},
	'X-UAN': {
		file: 'Karbovanets 50 1918 01.jpg',
		shape: 'note',
		alt: '50 karbovantsi note of the State Treasury of Ukraine, 1918'
	},
	'X-LRL': {
		file: 'LIB-10A-Republic of Liberia-25 cents (1880).jpg',
		shape: 'note',
		alt: '25 cents note of the Republic of Liberia, 1880 (National Museum of American History)'
	},
	'X-VNO': {
		file: '1000 Đồng - North Vietnam (1951) 01.jpg',
		shape: 'note',
		alt: '1,000 đồng note of the National Bank of Vietnam, 1951'
	},
	'X-VNH': {
		file: '1 Đồng - North Vietnam (1958) 01.jpg',
		shape: 'note',
		alt: '1 đồng note of North Vietnam, dated 1958, for the đồng of 1959'
	},
	'X-ITF': {
		file: 'Monnaie - Italie, Principauté de Lucques, 5 francs, 1805, Lucques - btv1b113129970 (2 of 2).jpg',
		shape: 'coin',
		alt: 'Silver 5 franchi of the Principality of Lucca and Piombino, 1805'
	},
	'X-ITB': {
		file: 'Monnaie - Italie, République de Lucques, Bolognino, 1790, Lucques - btv1b113129936 (2 of 2).jpg',
		shape: 'coin',
		alt: 'Copper bolognino of the Republic of Lucca, 1790'
	},
	'X-LBN': {
		file: 'Truck system of payment by order of Robert Owen and Benj Woolfield, July 22nd 1833 (1294620).jpg',
		shape: 'note',
		alt: 'Labour note for two hours, National Equitable Labour Exchange, Birmingham branch, 1833 (National Library of Wales)'
	},
	'X-UST': {
		file: 'Peerless Coal Scrip.jpg',
		shape: 'coin',
		alt: 'One dollar scrip token of the Peerless Coal & Coke Co., Vivian, West Virginia, undated'
	},
	'X-ETS': {
		file: 'Amole1.jpg',
		shape: 'object',
		alt: 'Bar of salt (amole), once used as money in Ethiopia'
	},
	'X-NGM': {
		file: 'Manillaokhapo.JPG',
		shape: 'object',
		alt: 'Okpoho manilla of south-eastern Nigeria'
	},
	'X-NFC': {
		file: 'Codstamp.jpg',
		shape: 'object',
		alt: 'One-cent stamp of Newfoundland, 1932: a heap of cod, captioned “Codfish, ‘Newfoundland Currency’”'
	},
	'X-MBV': {
		file: "Hudson's Bay Company brass token set.jpg",
		shape: 'object',
		crop: { x: 0.2, y: 0, width: 0.215, height: 1 },
		trim: false,
		alt: 'Brass token of the Hudson’s Bay Company for one Made Beaver, Eastmain district, about 1854'
	},
	'X-RSM': {
		file: 'Regno di serbia, Stefano Uroš IV Dušan, in argento, col re e la regina elena di bulgaria che reggono croce patriarcale, 1331-1355.jpg',
		shape: 'coin',
		alt: 'Silver dinar of Stefan Dušan of Serbia with Queen Helena, 1331–1355 (Numismatic Museum of Athens)'
	},
	'X-XIS': {
		file: 'Silver tetradrachm of Azes II of Scythia, 35 BC to 5 AD - Sackler Museum - Harvard University - PXL 20250722 152741228.jpg',
		shape: 'coin',
		alt: 'Silver tetradrachm of the Indo-Scythian king Azes II, 35 BCE–5 CE (Harvard, Sackler Museum)'
	},
	'X-XWS': {
		file: 'I86 drachme Nahapana MACW2682 1ar (8501310554).jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver drachm of Nahapana, of the Western Satraps'
	},
	'X-XTT': {
		file: 'Timur (Tamerlane, 1370-1405) Citing Chagatai khan Mahmud. Baghdad mint. Dated AH 795 (1393 CE).jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver tanga of Timur, Baghdad, AH 795 (1393)'
	},
	'X-XKB': {
		file: 'Chaghatayid Khans. Kebek. Second reign, circa AH 720-726 AD 1320-1326 Bukhara mint. Dated AH (7)22 (AD 1322).jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver coin of the Chagatai khan Kebek, Bukhara, AH 722 (1322)'
	},
	'X-XBA': {
		file: 'Yuan Silver Ingot.jpg',
		shape: 'object',
		alt: 'Silver ingot of 50 liang, Yangzhou, 1277, under the Mongols (Shanghai Museum)'
	},
	'X-XHF': {
		file: "Hafsiden- Abu 'Amr Uthman - Münzkabinett, Berlin - 5891195.jpg",
		shape: 'coin',
		crop: 'left',
		alt: 'Gold dinar of the Hafsid Abu ‘Amr ‘Uthman, 1435–1488 (Münzkabinett Berlin)'
	},
	'X-XEE': {
		file: 'Thrymsa Witmen type Circa 620-645.jpg',
		shape: 'coin',
		crop: { x: 0, y: 0, width: 0.5, height: 1 },
		alt: 'Gold shilling from the Crondall hoard, about 620–645: a head in profile'
	},
	'X-XSC': {
		file: 'Silver sceat (FindID 54318).jpg',
		shape: 'coin',
		crop: { x: 0.465, y: 0.07, width: 0.345, height: 0.83 },
		alt: 'Early silver penny of Series A, about 685–690: a head with a crown of rays'
	},
	'X-NOP': {
		file: 'Harald Hardråde mynt b.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Penny of Harald Hardrada, King of Norway 1046–1066, in a drawing'
	},
	'X-HUA': {
		file: 'Denary Koloman.jpg',
		shape: 'coin',
		alt: 'Silver denár of Coloman, King of Hungary 1095–1116'
	},
	'X-DEO': {
		file: 'Otto-Adelheid-Pfennig, 983-1040, Wien Museum.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Otto-Adelheid pfennig, about 983–1040 (Wien Museum)'
	},
	'X-XMA': {
		file: 'Silver coins from the Shailendra Dynasty (800-950 AD) - Scott Semans.jpg',
		shape: 'object',
		alt: 'Silver massas and quarters of Java, 800–950, with a sandalwood flower'
	},
	'X-XIK': {
		file: 'M1 Ilkhan AbuSaidBahadurIbnUljaitu 2dirhem 1 (8062722135).jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver 2 dirhams of the Ilkhan Abu Sa‘id, Kashan, AH 729 (1328–29), a third of a dinar'
	},
	'X-XGH': {
		file: 'M38 Juchides Saray 1 (8227766434).jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver dang of Jani Beg, New Sarai, AH 747 (1346–47)'
	},
	'X-CHZ': {
		file: 'Zürich, ½ Taler 1721 (CH-2088-6-ID734) rv.jpg',
		shape: 'coin',
		alt: 'Silver half thaler of Zurich, 1721, with a view of the city (Münzkabinett Winterthur)'
	},
	'X-AOZ': {
		file: 'Olivella nana shells, Benguela, Angola (Natural History Museum Rotterdam, NMR 62163)',
		shape: 'object',
		crop: { x: 0.09, y: 0.05, width: 0.86, height: 0.76 },
		trim: false,
		alt: 'Shells of the olive snail Olivella nana, the nzimbu of Kongo, from Benguela, Angola'
	},
	'X-RUV': {
		file: 'Russia-High Command of Armed Forces of South Russia-1919-Banknote-1000-Obverse.png',
		shape: 'note',
		alt: '1,000 roubles note of the High Command of the Armed Forces of South Russia, 1919'
	},
	'X-NGB': {
		file: 'Biafran 2½ shilling coin from 1969 of aluminium..JPG',
		shape: 'coin',
		alt: '2½ shillings coin of the Republic of Biafra, 1969'
	},
	'X-RUC': {
		file: 'Chita State Bank Branch Ataman Semyonov 100 rubles emergency note (1920) - Lyuban Museum.jpg',
		shape: 'note',
		alt: '100 roubles note of the State Bank’s Chita branch, 1920'
	},
	'X-RUF': {
		file: '1000 roubles Far Eastern Republic front.png',
		shape: 'note',
		alt: '1,000 roubles note of the Far Eastern Republic, 1920'
	},
	'X-RUP': {
		file: 'Russia-Far East Provisional Government-1920-Banknote-1-Obverse.png',
		shape: 'note',
		alt: '1 rouble note of the Provisional Government of the Far East, 1920'
	},
	'X-DEN': {
		file: 'Hanover 2/3 thaler, 1801, value side (Münzkabinett Berlin, 18213937)',
		shape: 'coin',
		alt: 'Silver ⅔ thaler of Hanover, 1801, “18 to a fine mark”'
	},
	'X-JPS': {
		file: '年貢米俵 (30736313125).jpg',
		shape: 'object',
		alt: 'Straw bales for tribute rice, a museum display in Japan'
	},
	'X-VAT': {
		file: 'Tobacco ships from the Making of Virginia (Drake 1893) cu31924032738738 0076.jpg',
		shape: 'object',
		alt: 'Tobacco ships and hogsheads in colonial Virginia, from a book of 1893'
	},
	'X-MDT': {
		file: 'Map of Virginia and Maryland by Fry and Jefferson, 1775, its title scene (NYPL 434595)',
		shape: 'object',
		crop: { x: 0.08, y: 0.725, width: 0.105, height: 0.25 },
		trim: false,
		alt: 'Tobacco and its casks on a wharf, with enslaved people at work, from the title of a map of Virginia and Maryland printed in 1775'
	},
	'X-MAF': {
		file: 'Coin MA 2 Falus 1857 Obverse.jpg',
		shape: 'coin',
		alt: 'Copper 2 falus of Morocco, 1857, the side with Solomon’s seal'
	},
	'X-MAM': {
		file: 'Moroccan silver mithqal, Rabat, AH 1191, front (photographed as ANS 1917.216.2713)',
		shape: 'coin',
		alt: 'Silver mithqal of Morocco, about 28 g, struck at Rabat, AH 1191 (1777–78) (American Numismatic Society)'
	},
	'X-MNZ': {
		file: 'Mongolian Dollar 10.png',
		shape: 'note',
		alt: '10 dollars note of the Mongolian government, 1921, both sides, from a reprint'
	},
	'X-CNQ': {
		file: 'Iron coin of Sichuan, 1234–1237, front (ANS 1937.179.8979)',
		shape: 'coin',
		crop: { x: 0.065, y: 0.177, width: 0.825, height: 0.625 },
		alt: 'Iron coin cast in Sichuan, 1234–1237 (American Numismatic Society). No note of Sichuan’s is known to survive'
	},
	'X-ISV': {
		file: 'Icelandic vaðmál from Laufásbær, its weave (National Museum of Iceland, 2000-32-13)',
		shape: 'object',
		trim: false,
		alt: 'The twill weave of a piece of Icelandic vaðmál, undated, dug up at the turf farm of Laufásbær (National Museum of Iceland)'
	},
	// R-129
	'X-NSC': {
		file: 'NOVA SCOTIA, VICTORIA, 1856 -HALFPENNY TOKEN b - Flickr - woody1778a.jpg',
		shape: 'coin',
		alt: 'Halfpenny token of Nova Scotia, 1856'
	},
	'X-NSD': {
		file: 'NOVA SCOTIA, VICTORIA, 1861 -ONE CENT a - Flickr - woody1778a.jpg',
		shape: 'coin',
		alt: '1 cent of Nova Scotia, 1861'
	},
	'X-PEP': {
		file: 'R.7517 R.14216 Ocho reales (52614937455).jpg',
		shape: 'coin',
		alt: 'Silver 8 reales of Peru, Lima, 1822'
	},
	'X-YEH': {
		file: "'Amdan Bayyin coin.jpg",
		shape: 'coin',
		crop: 'left',
		alt: 'Silver coin of ʿAmdan Bayyin, king of Himyar, the side with two heads facing outwards'
	},
	'X-UAC': {
		file: 'Kırım Hanlığı döneminden kalma Tarak damgalı paralar.jpg',
		shape: 'object',
		crop: { x: 0, y: 0, width: 1, height: 0.68 },
		trim: false,
		alt: 'Coins of the Crimean Khanate; some show the comb-shaped tamga, the khans’ seal'
	},
	// From a display of the stages of fermenting: the beans once dry, close enough to tell apart as an icon.
	'X-CRM': {
		file: 'Costa Rica - Sarapiqui 05.jpg',
		shape: 'object',
		crop: { x: 0.14, y: 0.82, width: 0.2, height: 0.1 },
		trim: false,
		alt: 'Cacao beans grown in Costa Rica, fermented and dried, photographed in 2016; 80 or 100 beans were a real of cacao'
	},
	'X-XCA': {
		file: 'Central American Republic 8 Reales Coin 1824 Guatemala.png',
		shape: 'coin',
		alt: 'Silver 8 reales of the Central American Republic, Guatemala, 1824'
	},
	'X-NFP': {
		file: 'Union Bank of Newfoundland 1 Pound.png',
		shape: 'note',
		alt: '1 pound note of the Union Bank of Newfoundland, payable in “one pound currency in specie”'
	},
	'X-VEP': {
		file: '1 de Centavo de Peso Fuerte 1843.jpg',
		shape: 'coin',
		alt: 'Copper centavo of Venezuela, 1843'
	},
	'X-BMP': {
		file: '1952 £1 banknote of Bermuda.png',
		shape: 'note',
		alt: '1 pound note of the Bermuda Government, 1952'
	},
	'X-CWG': {
		file: '2½ Gulden - Wilhelmina of Curacao 1944.jpg',
		shape: 'coin',
		alt: 'Silver 2½ gulden of Curaçao, 1944'
	},
	'X-PEI': {
		file: '1 Inca.jpg',
		shape: 'note',
		alt: '1 inca note of Peru, 1880, payable “en moneda de oro”'
	},
	'X-PEB': {
		file: '20 soles de 1879.JPG',
		shape: 'note',
		alt: '20 soles note of Peru, 1879'
	},
	'X-PEL': {
		file: 'Una libra oro 1918.jpg',
		shape: 'coin',
		alt: 'Gold libra of Peru, 1918'
	},
	'X-DOS': {
		file: '1 peso Dominican - 1897.png',
		shape: 'coin',
		alt: 'Silver peso of the Dominican Republic, 1897'
	},
	'X-DOR': {
		file: 'DOM-9-Republica Dominica-1 peso (1849).jpg',
		shape: 'note',
		alt: '1 peso note of the Dominican Republic, by the decree of 23 July 1849'
	},
	'X-CWP': {
		file: 'Driekantje van 5 realen Curacao circa 1818.jpg',
		shape: 'coin',
		alt: 'Third of a Spanish dollar, stamped for 5 realen, Curaçao, about 1818'
	},
	'X-AUC': {
		file: 'Holey dollar coinage NSW 1813 a128577 01.jpg',
		shape: 'coin',
		alt: 'Holey dollar of New South Wales, 1813 (State Library of New South Wales)'
	},
	'X-PEC': {
		file: '½ Penny Speed the Plough (52777823294).jpg',
		shape: 'coin',
		alt: 'Halfpenny token, “Success to the Fisheries” (reverse: “Speed the Plough”), Prince Edward Island'
	},
	'X-CAL': {
		file: 'Monnaie de carte, Canada, 1714.jpg',
		shape: 'note',
		alt: 'Card money of 50 livres, Canada, 1714 (a later painted copy)'
	},
	'X-ARC': {
		file: 'Cinco pesos moneda corriente.jpg',
		shape: 'note',
		alt: '5 pesos moneda corriente, Province of Buenos Aires, 1 January 1869'
	},
	'X-SRC': {
		file: 'Dutch Guiana-Suriname-1 Guilder (1801) card money.jpg',
		shape: 'note',
		crop: { x: 0.508, y: 0, width: 0.492, height: 1 },
		alt: 'Card money of 1 guilder, Suriname, 1801: the playing card’s face (National Numismatic Collection)'
	},
	'X-TXD': {
		file: 'Republic of Texas 1839 five dollar bill.jpg',
		shape: 'note',
		alt: '5 dollar note of the Republic of Texas, 1839'
	},
	// R-124
	'X-VNQ': {
		file: 'Gia Long Thong Bao Hai Mat.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Zinc cash coin of the Gia Long emperor (1802–1820), one of 600 to the quan'
	},
	'X-UZB': {
		file: 'Buxoro kumush tangasi. silver coin.jpg',
		shape: 'coin',
		crop: { x: 0.04, y: 0.23, width: 0.41, height: 0.53 },
		alt: 'Silver tenga of Amir Haydar, Bukhara (1800–1826)'
	},
	'X-UZV': {
		file: '500 Tingov or 100 Rubles - Khiva Khanate (1918) 01.jpg',
		shape: 'note',
		alt: '500 tenga note of the Khanate of Khiva, 1918'
	},
	'X-UZQ': {
		file: 'Silver tenga of Muhammad Khudayar.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver tenga of Muhammad Khudayar Khan, Kokand, 1279 AH (1862–63)'
	},
	// R-155, R-024
	'X-LYM': {
		file: '5 Tripolitanian lira note.jpg',
		shape: 'note',
		crop: { x: 0, y: 0, width: 1, height: 0.5 },
		alt: '5 lire note of the Military Authority in Tripolitania, 1943'
	},
	'X-INB': {
		file: 'Silver 5 Kori coin struck of Kutch in the name of Maharaja Dhiraj Mirza Maharau Shree Khengarji Sawai Bahadur, AD 1919, photographed from a personal collection in West Bengal, India.jpg',
		shape: 'coin',
		crop: { x: 0.12, y: 0.16, width: 0.75, height: 0.66 },
		alt: 'Silver 5 koris of Khengarji III, Bhuj, 1919'
	},
	'X-XRP': {
		file: 'Ragusa Gros Av.JPG',
		shape: 'coin',
		alt: 'Silver grosso (dinar) of Ragusa, a twelfth of a perpera'
	},
	'X-INL': {
		file: 'Travancore Rupee - Front.jpg',
		shape: 'coin',
		alt: 'Silver half rupee (Chitra) of Bala Rama Varma, Travancore, ME 1116 (1940–41)'
	},
	'X-ITA': {
		file: 'Maria Luigia 10 soldi 768767.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver 10 soldi of Marie Louise, Parma, 1815'
	},
	'X-YUK': {
		file: 'YUG-19-Finance Ministry-Kingdom of Serbs, Croats & Slovenes-400 Kronen (1919).jpg',
		shape: 'note',
		crop: { x: 0, y: 0, width: 1, height: 0.5 },
		alt: '100 dinar note overprinted 400 krone, Kingdom of Serbs, Croats and Slovenes, 1919'
	},
	'X-ITJ': {
		file: 'FIU-S108-Free State of Fiume (Provisional)-10 Kronen (1920).jpg',
		shape: 'note',
		crop: { x: 0, y: 0.505, width: 1, height: 0.49 },
		alt: 'Austro-Hungarian 10 kronen note stamped “Città di Fiume”'
	},
	// R-119
	'X-INO': {
		file: 'Hyderabad - One Rupee - Osman Ali Khan - 1335 AH Silver - Kolkata 2016-06-29 5351-5352.png',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver rupee of Mir Osman Ali Khan with the Charminar, Hyderabad, 1335 AH (1916–17)'
	},
	'X-KRJ': {
		file: 'Sangpyeongtongbo 02.jpg',
		shape: 'coin',
		alt: 'Sangpyeong Tongbo cash coin of the Joseon kingdom, reverse'
	},
	'X-KRW': {
		file: '½ Won of Korea Empire 1905.png',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver half won of the Korean Empire, 1905'
	},
	'X-TZS': {
		file: '1ryal1299Zanzibar.jpg',
		shape: 'coin',
		crop: { x: 0.5, y: 0, width: 0.5, height: 1 },
		alt: 'Silver ryal of Sultan Barghash, Zanzibar, 1299 AH (1882)'
	},
	'X-TZZ': {
		file: 'Zanzibar 1 Rupee banknote 1920.jpg',
		shape: 'note',
		alt: '1 rupee note of the Zanzibar Government, 1 September 1920'
	},
	'X-ETM': {
		file: '1932EthioBIrr.JPG',
		shape: 'note',
		crop: 'top',
		alt: '100 thalers note of the Bank of Ethiopia, 1932'
	},
	'X-KER': {
		file: '1cent BritishEastAfrica 1913.png',
		shape: 'coin',
		crop: 'left',
		alt: '1 cent of the East Africa and Uganda Protectorates, 1913'
	},
	'X-XTB': {
		file: 'Tibetan Gaden Tangka.jpg',
		shape: 'coin',
		crop: { x: 0.265, y: 0.2, width: 0.405, height: 0.6 },
		alt: 'Silver Gaden tangka, Tibet, about 1840'
	},
	'X-XTS': {
		file: 'Tibetan 1 srang year 1.jpg',
		shape: 'coin',
		alt: 'Silver srang of Tibet, 1909'
	},
	// R-122
	'X-ITO': {
		file: 'INC-435-r Тридцать тари Сицилия Фердинанд III 1793 г. (реверс).png',
		shape: 'coin',
		alt: 'Silver onza of 30 tarì of Ferdinand III, Palermo, 1793: a phoenix on its pyre'
	},
	'X-MEP': {
		file: '1 Perper (1912). Kingdom of Montenegro.jpg',
		shape: 'note',
		alt: '1 perper treasury note of the Kingdom of Montenegro, 1912'
	},
	// R-120
	'X-PLD': {
		file: '5guldenow gdansk.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver 5 gulden of the Free City of Danzig, 1923'
	},
	// R-138
	'X-ESR': {
		file: 'Monnaie - Espagne, Philippe V, 1 réal, 1721, Ségovie - btv1b11336013g (1 of 2).jpg',
		shape: 'coin',
		alt: 'Silver real of Philip V, Segovia, 1721, which later passed for two reales de vellón'
	},
	'X-PLK': {
		file: 'Półgrosz koronny Władysław Jagiełło bez znaków.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Half-grosz of Władysław II Jagiełło, Kraków, with the crown, about 1394–1434'
	},
	'X-ITD': {
		file: 'Carlo Emanuele III di Savoia, 1755.jpg',
		shape: 'coin',
		alt: 'Silver coin of Charles Emmanuel III of Sardinia, 1755, the year of the new coinage'
	},
	'X-EGR': {
		file: 'Billon Tetradrachm of Hadrian, Alexandria, 124–125. 1944.100.56605 (Obverse).jpg',
		shape: 'coin',
		alt: 'Billon tetradrachm (four drachmas) of Hadrian, Alexandria, 124–125 (American Numismatic Society)'
	},
	// R-137
	'X-XGA': {
		file: 'Aigina - 480-457 BC - silver stater - turtle - incusum - Berlin MK AM.jpg',
		shape: 'coin',
		crop: { x: 0.172, y: 0.13, width: 0.655, height: 0.735 },
		trim: false,
		alt: 'Stater of Aegina with its turtle, about 480–457 BCE'
	},
	'X-XGK': {
		file: 'Corinth - 350-338 BC - silver stater - Pegasos - head of Athena - Berlin MK AM.jpg',
		shape: 'coin',
		crop: { x: 0.157, y: 0.137, width: 0.688, height: 0.672 },
		trim: false,
		alt: 'Stater of Corinth with Pegasus, about 350–338 BCE'
	},
	'X-XTY': {
		file: 'TyrianHalfShekel102-101-BNF-Gallica.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Half-shekel of Tyre, Melqart’s head, 102–101 BCE'
	},
	'X-XAK': {
		file: "Abu Muhammad 'Abd Allah - Almohad AV Dinar 10401144.jpg",
		shape: 'coin',
		crop: 'left',
		alt: 'Double dinar (dobla) of the Almohad caliph Abu Muhammad, 1224–1227'
	},
	'X-XCB': {
		file: 'Two crusader gold bezants minted in the Kingdom of Jerusalem in the 1250s.jpg',
		shape: 'coin',
		crop: { x: 0.037, y: 0.13, width: 0.4, height: 0.74 },
		trim: false,
		alt: 'Gold bezant of the Kingdom of Jerusalem, 1250s'
	},
	'X-XVT': {
		file: 'Chindaswinth tremissis 642 76001708.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Tremissis of King Chindaswinth, struck at Seville, 642–653'
	},
	// R-130. The note's print, beside its printing plate.
	'X-CNZ': {
		file: 'Yuan dynasty banknote with its printing plate 1287.jpg',
		shape: 'note',
		crop: { x: 0.506, y: 0.04, width: 0.477, height: 0.937 },
		trim: false,
		alt: 'Zhiyuan note for 2 guan, first issued in 1287'
	},
	'X-DEI': {
		file: 'Kurfürst August, Reichstaler 1575.JPG',
		shape: 'coin',
		crop: 'left',
		alt: 'Reichsthaler of Augustus, Elector of Saxony, 1575'
	},
	'X-DEL': {
		file: '48 Schilling of Lübeck 1752.jpg',
		shape: 'coin',
		crop: 'left',
		alt: '48 schilling (3 marks) of Lübeck, 1752'
	},
	'X-NLL': {
		file: 'Holland Leeuwendaalder 1480529.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Lion dollar (leeuwendaalder) of Holland, 1585'
	},
	'X-CZG': {
		file: 'Prague Groschen, Bohemia, 14th century - Bode-Museum - DSC02611.JPG',
		shape: 'coin',
		crop: { x: 0.072, y: 0.058, width: 0.845, height: 0.868 },
		trim: false,
		alt: 'Prague groschen, 14th century, the Bohemian lion'
	},
	'X-PLT': {
		file: '1 Schilling - Michael Kuchmeister of Sternberg, 1414-1422.png',
		shape: 'coin',
		crop: 'left',
		alt: 'Schilling of Grand Master Michael Küchmeister, 1414–1422: 60 made a mark'
	},
	'X-XAM': {
		file: 'Coin of Almoravid ruler Ali ibn Yusuf, struck at the Isbiliya (Seville) mint.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Dinar of Ali ibn Yusuf, struck at Seville'
	},
	'X-INY': {
		file: 'Vijayanagara Coins 1.jpg',
		shape: 'object',
		crop: { x: 0.085, y: 0.27, width: 0.29, height: 0.105 },
		trim: false,
		alt: 'Coin of Vijayanagara, both sides, from a plate of 1936'
	},
	'X-ITR': {
		file: 'Scudo pontificio, 1846.jpg',
		shape: 'coin',
		crop: { x: 0.51, y: 0, width: 0.49, height: 1 },
		alt: 'Silver scudo of Gregory XVI, 1846'
	},
	'X-ITH': {
		file: 'Papal States 20 Lire.png',
		shape: 'coin',
		alt: 'Gold 20 lire of Pius IX, 1866–1870'
	},
	'X-ITS': {
		file: 'Carlo Felice 1 lira genova.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver lira of Charles Felix, Genoa, 1828'
	},
	'X-ITK': {
		file: 'Pièce de 5 lires en argent de Napoléon, 1809, NM2837.jpg',
		shape: 'coin',
		alt: 'Silver 5 lire of Napoleon as King of Italy, Milan, 1809'
	},
	'X-ITQ': {
		file: 'Murat mezza lira 1813 768769.jpg',
		shape: 'coin',
		alt: 'Half lira of Joachim Murat, Naples, 1813'
	},
	'X-ITU': {
		file: 'Lira di Lucca 1838.jpg',
		shape: 'coin',
		alt: 'Lira of Lucca, 1838'
	},
	'X-PLF': {
		file: 'DAN-13-Danzig-100 Mark (1922).jpg',
		shape: 'note',
		crop: { x: 0, y: 0, width: 1, height: 0.49 },
		alt: '100 mark emergency note of the city of Danzig, 1922'
	},
	'X-IDJ': {
		file: 'NI-123-Netherlands Indies-Japanese Occupation-1 Gulden (1942).jpg',
		shape: 'note',
		crop: { x: 0, y: 0, width: 1, height: 0.49 },
		alt: '1 gulden Japanese occupation note for the Netherlands Indies, 1942'
	},
	'X-XTR': {
		file: 'Banknot-zakaukazie-rubel.jpg',
		shape: 'note',
		alt: '100,000 ruble note of the Transcaucasian Soviet Federative Socialist Republic'
	},
	'X-ITE': {
		file: 'Moneta di Venezia del governo provvisorio (1848-1849) - Finalborgo.jpg',
		shape: 'coin',
		alt: 'Coin of the provisional government of Venice, 1848–1849'
	},
	'X-ITT': {
		file: '5-Centesimi-Toscana-1859-Front.jpg',
		shape: 'coin',
		alt: '5 centesimi of Tuscany, 1859'
	},
	'X-ITV': {
		file: 'Svanzica reverse.jpg',
		shape: 'coin',
		alt: 'Silver 20 kreuzer (svanzica) of Ferdinand I, Milan, 1843, which passed for a lira'
	},
	'X-MTS': {
		file: 'Hompesch Tari 1798 2070482.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver 30 tarì (2½ scudi) of Grand Master Hompesch, Malta, 1798'
	},
	'X-AOM': {
		file: 'Portuguese Angola, 1 makuta 1814.jpg',
		shape: 'coin',
		alt: 'Copper makuta of Portuguese Angola, 1814'
	},
	ATS: { file: '1959-Austria-1-schilling-d.jpg', shape: 'coin', alt: '1 schilling coin, 1959' },
	BEF: {
		file: 'Belgium 1835 40 Francs.jpg',
		shape: 'coin',
		crop: 'left',
		alt: '40 francs coin, 1835'
	},
	CSK: { file: 'One Czechoslovak Crown.png', shape: 'coin', crop: 'left', alt: '1 koruna coin' },
	CYP: { file: '1998 coin cyprus pounds.jpg', shape: 'coin', alt: 'Cypriot coin, 1998' },
	DDM: { file: '1 Mark DDR Wertseite.JPG', shape: 'coin', alt: '1 Mark coin' },
	DEM: {
		file: '1-DM-Münze v. u. r. (2023-05-16 Sp 2).JPG',
		shape: 'coin',
		crop: 'left',
		alt: '1 Deutsche Mark coin'
	},
	ESP: { file: '100 pesetas.png', shape: 'coin', alt: '100 pesetas coin' },
	GRD: { file: '1drachma1954rev.jpg', shape: 'coin', alt: '1 drachma coin, 1954' },
	FIM: { file: 'Finland 1 markka.jpg', shape: 'coin', crop: 'left', alt: '1 markka coin' },
	FRF: { file: '1Franc1999avers.png', shape: 'coin', alt: '1 franc coin (Semeuse), 1999' },
	IEP: {
		file: '1 pound coin of Ireland (51681756966).jpg',
		shape: 'coin',
		alt: 'Irish coin with harp'
	},
	ITL: { file: 'IT-1994--Italia-Lire-100-d.jpg', shape: 'coin', alt: '100 lire coin, 1994' },
	NLG: { file: '1 Gulden (1979) - Vorderseite.jpg', shape: 'coin', alt: '1 gulden coin, 1979' },
	PTE: { file: 'Portugal 100 escudo.JPG', shape: 'coin', alt: '100 escudos coin' },
	// The back: the article's infobox has the front (Rouble-1961-Paper-1-Obverse.jpg).
	SUR: {
		file: 'Государственный казначейский билет СССР, 1 рубль образца 1961 г. Оборотная сторона--moneymuseum-by.jpg',
		shape: 'note',
		// The plain margin on the left would be taken for the whole note.
		trim: false,
		alt: '1 ruble note, 1961 (back; a specimen)'
	},
	// One coin of the infobox's group photo (Commons has no picture of a circulating one alone), the
	// same denomination as XOF's. The gallery shows the whole photo.
	XAF: {
		file: 'Africacoins.png',
		shape: 'coin',
		crop: { x: 0.417, y: 0.03, width: 0.262, height: 0.508 },
		alt: '100 francs coin, and the others of the current series'
	},
	// One coin, not the infobox's group photo of the whole series.
	XOF: { file: '100 francs CFA (XOF) revers.png', shape: 'coin', alt: '100 francs coin' },
	YUD: {
		file: 'Yugoslav 1 dinar 1965.png',
		shape: 'coin',
		crop: 'left',
		alt: '1 dinar coin, 1965'
	},
	ZWD: { file: 'Zimbabwe $5 1980 Obverse.jpg', shape: 'note', alt: '5 dollars note, 1980' },
	ZWR: {
		file: 'Zimbabwe $100 trillion 2009 Obverse.jpg',
		shape: 'note',
		alt: '100 trillion dollars note, January 2009'
	},
	'X-ZWF': {
		file: 'Zimbabwe fourth dollar - $100 Obverse (2009).jpg',
		shape: 'note',
		alt: '100 dollars note, February 2009'
	},
	'X-AUP': {
		file: 'AUS-31-Commonwealth Bank of Australia-Five Pounds (1954).jpg',
		shape: 'note',
		crop: 'top',
		alt: '5 pounds note, 1954'
	},
	'X-FRR': {
		file: 'France. 5 francs coin, 1795-1796, First Republic.jpg',
		shape: 'coin',
		crop: 'left',
		alt: '5 francs coin, 1795–1796'
	},
	'X-JMP': { file: 'JAM008.JPG', shape: 'coin', crop: 'left', alt: 'Jamaican penny' },
	'X-NZP': {
		file: '1940 New Zealand Penny, Reverse, Proof (edit1).png',
		shape: 'coin',
		alt: '1 penny coin, 1940'
	},
	'X-DER': {
		file: 'German Banknote 10 Reichsmark 1929, obverse.jpg',
		shape: 'note',
		alt: '10 Reichsmark banknote, 1929'
	},
	'X-ZAP': { file: 'South African Pound.jpg', shape: 'note', alt: '1 pound note' },
	// Its only other picture is a collage of several notes, fanned out.
	ZWL: {
		file: 'Reserve Bank of Zimbabwe 5 dollars 2019 obverse.jpg',
		shape: 'note',
		alt: '5 dollars banknote, 2019'
	},
	// The only one on Commons: the front note of a display case, photographed in a dark room.
	XCG: {
		file: '20 gliders 2025.jpg',
		shape: 'note',
		crop: { x: 0.13, y: 0.37, width: 0.84, height: 0.47 },
		alt: '50 guilders banknote'
	},
	// Units before banknotes, and without a flag: one coin of the unit, or of its system, from its
	// own era. Museum and auction photographs (the Met, the BnF, CNG, the Portable Antiquities Scheme).
	// The anonymous Roma and Dioscuri type, the denarius's first.
	'X-XRD': {
		file: 'Caecidius Noctua, denarius, 194-190 BC, RRC 135-1.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Denarius with the head of Roma, 194–190 BCE'
	},
	'X-XRS': {
		file: 'Gold Solidus of Justinian I (527–65) MET DP100644.jpg',
		shape: 'coin',
		alt: 'Gold solidus of Justinian I, 527–565'
	},
	'X-XAR': {
		file: '001-athens-drachm-1.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Athenian drachm with the head of Athena, 449–420 BCE'
	},
	'X-XFD': {
		file: 'Charlemagne denier Mayence 812 814.jpg',
		shape: 'coin',
		alt: 'Denier of Charlemagne, Mainz, 812–814'
	},
	// Offa's, from about 765: the first English pennies.
	'X-XEP': {
		file: 'Offa, King of Mercia, silver penny; (obverse).png',
		shape: 'coin',
		alt: 'Silver penny of Offa of Mercia'
	},
	'X-XVD': {
		file: 'Venezia Ducato 1400.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Gold ducat of Doge Michele Steno, 1400–1413'
	},
	// A unit of account: the gros tournois was worth a sou (12 deniers) of it when first struck.
	'X-XLT': {
		file: 'Louis IX Gros Tournois 1266-1270.jpg',
		shape: 'coin',
		// Inside the display's clips, which hold it at either side.
		crop: { x: 0.05, y: 0.05, width: 0.9, height: 0.9 },
		alt: 'Gros tournois of Louis IX, 1266–1270'
	},
	// The pillars side: the pillars of Hercules. The origin of the $ sign is unsettled (R-059).
	'X-XSD': {
		file: '8 Reales Carlos III 1763 MM.png',
		shape: 'coin',
		crop: 'left',
		alt: '8 reales (pillar dollar), Mexico City, 1763'
	},
	'X-OTK': {
		file: '6 Kurus of Mahmud II 1834.png',
		shape: 'coin',
		crop: 'left',
		alt: '6 kuruş coin of Mahmud II, 1834'
	},
	'X-IRQ': {
		file: 'Obverse of 1 Qiran Iranian Coin - Fath Ali Shah Qhajar - 1830.jpg',
		shape: 'coin',
		alt: '1 qiran coin of Fath Ali Shah, 1830'
	},
	'X-XBH': {
		file: 'Hyperpyron of John II Komnenos.png',
		shape: 'coin',
		alt: 'Gold hyperpyron of John II Komnenos, Constantinople, about 1118–1122'
	},
	// The first coin worth a lira (20 soldi), struck under Doge Nicolò Tron.
	'X-XVL': {
		file: 'Lira Tron dritto.jpg',
		shape: 'coin',
		alt: 'Silver lira (trono) of Doge Nicolò Tron, 1472–1473'
	},
	'X-XFF': {
		file: "Fiorino d'oro dritto.jpg",
		shape: 'coin',
		alt: 'Gold florin of Florence with the lily, 1252–1303'
	},
	// A unit of account (20 soldi) for three centuries before Cosimo I struck a coin worth one.
	'X-XFL': {
		file: "Firenze, lira da 20 soldi con giudizio universale di cosimo I de' medici (di pietro paolo galeotti), 1544, argento.JPG",
		shape: 'coin',
		// Inside the red cloth it lies on.
		crop: { x: 0.07, y: 0.06, width: 0.86, height: 0.86 },
		alt: "Silver lira of 20 soldi of Cosimo I de' Medici, Florence, 1544"
	},
	'X-OTA': {
		file: 'Akçe of Murad II Obverse.JPG',
		shape: 'coin',
		crop: { x: 0.09, y: 0.07, width: 0.83, height: 0.85 },
		alt: 'Silver akçe of Murad II, 1430–1431'
	},
	// The reverse: the arms of the four electors of the Rhenish monetary union (Mainz, Cologne, Trier,
	// the Palatinate) around Nassau's.
	'X-XRG': {
		file: 'Fr 1617-Schlegel 19var.jpg',
		shape: 'coin',
		crop: { x: 0.5, y: 0, width: 0.5, height: 1 },
		alt: 'Gold gulden of Johann II of Nassau, Archbishop of Mainz, struck at Höchst, 1399–1402'
	},
	// Held between two fingers: the box is the coin alone.
	'X-INM': {
		file: 'Silver Rupee struck in the name of Mughal emperor Farrukhsiyar, minted in Itawa, AD 1714.jpg',
		shape: 'coin',
		crop: { x: 0.25, y: 0.18, width: 0.53, height: 0.64 },
		alt: 'Silver rupee of Farrukhsiyar, Itawa mint, 1714'
	},
	// The monme was a weight: silver passed in cast pieces, weighed at each payment. This small
	// bean-shaped piece (mameitagin) weighs one monme.
	'X-JPM': {
		file: 'Keichogin 1monme.png',
		shape: 'coin',
		round: false,
		alt: 'Keichō mameitagin weighing one monme of silver (3.77 g), from 1601'
	},
	// The harp side of a bright, unworn specimen.
	'X-IEO': {
		file: '1 Penny - Ireland - Coins2.calkinsc.com (1805).jpg',
		shape: 'coin',
		crop: { x: 0.5, y: 0, width: 0.5, height: 1 },
		alt: 'Irish penny of George III, 1805: the crowned harp and HIBERNIA'
	},
	// Colonial pounds, dollars and piastres, and others without a flag of their own: a note or coin
	// of the currency, from its own years. Notes in a grading holder are cut out of it.
	'X-GBP-ZA': {
		file: '5 Pounds - Montagu Bank (circa 1860) Bisco5 01.jpg',
		shape: 'note',
		crop: { x: 0.07, y: 0.22, width: 0.86, height: 0.76 },
		alt: '5 pounds note of the Montagu Bank, Cape of Good Hope, about 1860 (unissued)'
	},
	'X-XTF': {
		file: 'Toscana Fiorino 1856.jpg',
		shape: 'coin',
		crop: 'left',
		alt: '1 fiorino coin of Leopold II of Tuscany, 1856'
	},
	'X-GBP-NZ': {
		file: '1 Pound - Bank of Australasia, New Zealand (1889) Confucians 01.jpg',
		shape: 'note',
		crop: { x: 0.05, y: 0.2, width: 0.93, height: 0.72 },
		alt: '1 pound note of the Bank of Australasia, Dunedin, 1889 (proof)'
	},
	'X-FJP': {
		file: 'FIJI 10 Shillings 1940 A.jpg',
		shape: 'note',
		alt: '10 shillings note of the Government of Fiji, 1940'
	},
	'X-ICP': {
		file: '1 piastre Indochine 1896.png',
		shape: 'coin',
		crop: 'left',
		alt: '1 piastre de commerce coin, 1896'
	},
	'X-XWP': {
		file: 'West Africa Currency Board 20s 1953.JPG',
		shape: 'note',
		alt: '20 shillings note of the West African Currency Board, 1953'
	},
	'X-MYD': {
		file: 'Malayan dollar note, $1, Obverse.jpg',
		shape: 'note',
		alt: '1 dollar note of the Board of Commissioners of Currency, Malaya, 1941'
	},
	'X-CSR': {
		file: '1000 Czechoslovak korun (Kčs) from 1945.jpg',
		shape: 'note',
		crop: 'top',
		alt: '1,000 korun note, 1945'
	},
	'X-XMB': {
		file: 'Banknote (AM 786991-1).jpg',
		shape: 'note',
		crop: { x: 0.11, y: 0.21, width: 0.76, height: 0.6 },
		alt: '1 dollar note, Malaya and British Borneo, 1959'
	},
	'X-LRK': { file: 'Laos-1kip-1957-a.png', shape: 'note', alt: '1 kip note, 1957' },
	'X-SVP': {
		file: '1 Đồng - South Vietnam (1955) 01.png',
		shape: 'note',
		alt: '1 đồng note, 1955'
	},
	// Dated 1956, issued in 1958 with the escudo itself.
	'X-AOE': {
		file: 'Nota angola 20 escudos.jpg',
		shape: 'note',
		crop: 'top',
		alt: '20 escudos note of the Banco de Angola, dated 1956'
	},
	// Short-lived and transitional currencies, between redenominations and reforms: a note or coin
	// of the currency itself, not of the one before or after it. Where an era flag is the icon,
	// this goes to the gallery.
	ILR: { file: '1 שקל ישן.jpg', shape: 'coin', crop: 'left', alt: '1 shekel coin' },
	YUN: { file: '100-dinar-Yugoslav-1990 01.jpg', shape: 'note', alt: '100 dinara note, 1990' },
	YUR: { file: '500-Dinara-1992b.jpg', shape: 'note', alt: '500 dinara note, 1992' },
	'X-YUO': {
		file: '5000-dinar-Yugoslav-1993 05.jpg',
		shape: 'note',
		alt: '5,000 dinara note with Nikola Tesla, 1993'
	},
	'X-YUG': { file: '10 динара 1994.jpg', shape: 'note', alt: '10 dinara note, 1994' },
	YUM: {
		file: '5NovihDinara-1994.jpg',
		shape: 'note',
		alt: '5 novih dinara note with Nikola Tesla, 1994'
	},
	'X-YUF': {
		file: '100 Yugoslav dinar banknote of 1949 - obverse.jpg',
		shape: 'note',
		alt: '100 dinara note, 1949'
	},
	'X-YUA': { file: '100-Dinara-1934.jpg', shape: 'note', alt: '100 dinara note, 1934' },
	'X-HUK': { file: 'HUK 1000 1920 obverse.jpg', shape: 'note', alt: '1,000 korona note, 1920' },
	'X-HUP': { file: 'HUP 10 1929 obverse.jpg', shape: 'note', alt: '10 pengő note, 1929' },
	'X-HUT': {
		file: 'HAP 500000 obverse.jpg',
		shape: 'note',
		alt: '500,000 tax pengő note, 1946'
	},
	'X-PLB': { file: '1 złoty 1944 awers.jpg', shape: 'note', alt: '1 złoty note, 1944' },
	'X-SUB': {
		file: 'Soviet Union-1938-Banknote-3-Reverse.png',
		shape: 'note',
		alt: '3 rubles note, 1938 (back)'
	},
	'X-SUL': { file: 'SUR 50 1947 F.jpg', shape: 'note', alt: '50 rubles note, 1947' },
	TJR: { file: 'Tajikistan-1994-Bill-5-Obverse.jpg', shape: 'note', alt: '5 rubles note, 1994' },
	'X-TWL': {
		file: 'Taiwan (Republic of China) 1946 bank note - 5 old Taiwan dollars (front).jpg',
		shape: 'note',
		alt: '5 dollars note of the Bank of Taiwan, 1946'
	},
	'X-ZWN': { file: 'Zimbabwe $1 2007 Obverse.jpg', shape: 'note', alt: '1 dollar note, 2007' },
	ZRZ: { file: 'Banknote Zaire 5 1972 front.jpg', shape: 'note', alt: '5 zaïres note, 1972' },
	SDP: { file: 'Sudan 1 pound 1987 obverse.jpg', shape: 'note', alt: '1 pound note, 1987' },
	UGS: { file: '10CentsUganda.PNG', shape: 'coin', alt: '10 cents coin of the Bank of Uganda' },
	'X-NGP': {
		file: '1 Nigerian Shilling (Reverse).png',
		shape: 'coin',
		alt: '1 shilling coin of the Federation of Nigeria, 1959'
	},
	SLL: {
		file: '20 Sierra Leone Cents (1964).jpg',
		shape: 'coin',
		crop: 'left',
		alt: '20 cents coin, 1964'
	},
	'X-BCF': {
		file: '1 franc du Congo Belge 1924.png',
		shape: 'coin',
		crop: 'left',
		alt: '1 franc coin, Belgian Congo, 1924'
	},
	'X-SYL': { file: '10-Livres-syria-1949.jpg', shape: 'note', alt: '10 livres note, 1949' },
	SRG: {
		file: '2½ Guilders - De Surinaamsche Bank (1940-1942) 01.jpg',
		shape: 'note',
		alt: '2½ guilders note of De Surinaamsche Bank, 1940–1942'
	},
	'X-VEL': { file: 'Billete de 2brs S.jpg', shape: 'note', alt: '2 bolívares note, 2018 (back)' },
	'X-PLG': {
		file: '1 zł 1940 awers v2.JPG',
		shape: 'note',
		alt: '1 złoty note of the Bank Emisyjny w Polsce, 1940'
	},
	'X-PLO': {
		file: 'POL-A1a-Bilet Skarbowy-5 Zlotych (1794 First Issue).jpg',
		shape: 'note',
		alt: '5 złotych treasury note (bilet skarbowy) of the Kościuszko Uprising, 1794'
	},
	// Of the first series, from the People's Bank of China.
	'X-CNR': {
		file: 'RMB1-1-1A.gif',
		shape: 'note',
		alt: '1 yuan note of the People’s Bank of China, 1949'
	},
	// Bond notes, issued at par with the US dollar from 2016.
	'X-USD-ZW': {
		file: 'Zimbabwe $2 Bond Note 2016.png',
		shape: 'note',
		alt: '2 dollars bond note of the Reserve Bank of Zimbabwe, 2016'
	},
	ECS: {
		file: 'ECU-S126b-Banco Comercial Y Agricola-1 Sucre (1910).jpg',
		shape: 'note',
		crop: 'top',
		alt: '1 sucre note of the Banco Comercial y Agrícola, Guayaquil, 1910'
	},
	'X-DKC': {
		file: 'Kurantbanken Rigsdaler Banknote 1794.jpg',
		shape: 'note',
		alt: '1 rigsdaler note of the Kurantbank, Copenhagen, 1784'
	},
	// In the Numismatic Museum, Athens; the photo shows its label too.
	'X-EGQ': {
		file: '20 kurus, Egypt, 1838 (3542891075).jpg',
		shape: 'coin',
		crop: { x: 0.06, y: 0.03, width: 0.78, height: 0.69 },
		alt: '20 qirsh silver coin, Egypt, 1838'
	},
	// Allowed since D13 (2026-12-12): the design's copyright is no longer a test.
	BGM: {
		file: 'MUS B.14.1. Uang Bulgaria 1 Leva, 1952; 1.jpg',
		shape: 'note',
		crop: { x: 0.27, y: 0.08, width: 0.48, height: 0.36 },
		alt: '1 lev note, 1951 issue, of the Bulgarian National Bank'
	},
	BGL: { file: '1962-Bulgaria-5-stotinka-r.jpg', shape: 'coin', alt: '5 stotinki coin, 1962' },
	CLE: {
		file: 'Billete chileno de quinientos escudos.jpg',
		shape: 'note',
		alt: '500 escudos note of the Central Bank of Chile'
	},
	MZM: {
		file: '5000 Mozambican meticals (meticais) 1991.jpg',
		shape: 'note',
		alt: '5,000 meticais note, 1991'
	},
	STD: {
		file: 'Coins Dobra Sao Tome.png',
		shape: 'coin',
		crop: { x: 0.38, y: 0.36, width: 0.25, height: 0.25 },
		alt: 'Dobra coins of São Tomé and Príncipe'
	},
	NIC: {
		file: '1millionCordobas.png',
		shape: 'note',
		crop: 'top',
		alt: '1,000,000 córdobas, overprinted in 1990 on a 1,000 córdobas note'
	},
	GQE: {
		file: 'Coins of the Equatorial Guinean Ekwele.jpg',
		shape: 'coin',
		crop: { x: 0, y: 0, width: 0.34, height: 0.5 },
		alt: 'Ekwele coin of Equatorial Guinea, 1975'
	},
	// No notes or circulating coins: a commemorative coin in ECU (the gallery has more, private ones too).
	XEU: {
		file: '25 Ecu of Luxembourg - Henri Prince 1998.png',
		shape: 'coin',
		crop: { x: 0.5, y: 0, width: 0.5, height: 1 },
		alt: '25 ECU silver coin of Luxembourg, 1998'
	},
	// Older currencies added on 2026-12-13 (R-024).
	'X-CNW': {
		file: 'KaiyuanTongbao.png',
		shape: 'coin',
		alt: 'Kaiyuan Tongbao cash coin of the Tang dynasty, from 621'
	},
	// On a plain ground, without its museum number.
	'X-CNL': {
		file: '20241025 Sycee of Ruzhou, Qing Dynasty.jpg',
		shape: 'object',
		crop: { x: 0.28, y: 0.17, width: 0.45, height: 0.5 },
		alt: 'Silver sycee of Ruzhou, Qing dynasty'
	},
	'X-FRA': {
		file: 'FRA-A39-Domaines Nationaux-100 livres (1790).jpg',
		shape: 'note',
		alt: 'Assignat of 100 livres, 1790'
	},
	// The National Numismatic Collection's photograph shows the front above the back.
	'X-PTI': {
		file: 'AZO-11-Banco De Portugal-10 Mil Reis Ouro (1905).jpg',
		shape: 'note',
		crop: { x: 0.02, y: 0.013, width: 0.962, height: 0.479 },
		alt: '10,000 réis note in “moeda insulana” of the Banco de Portugal for the Azores, 1905'
	},
	// The National Numismatic Collection's photograph shows the front above the back.
	'X-CZB': {
		file: 'BOH&MOR-16-Protectorate of Bohemia and Moravia-5000 Korun (1943).jpg',
		shape: 'note',
		crop: { x: 0, y: 0, width: 1, height: 0.5 },
		alt: '5,000 korun note, 1943'
	},
	// The photograph shows the front above the back.
	'X-MMJ': {
		file: 'BUR-14-Burma-Japanese Occupation-One Rupee ND (1942).jpg',
		shape: 'note',
		crop: { x: 0, y: 0, width: 1, height: 0.48 },
		alt: '1 rupee note for Burma, 1942'
	},
	'X-OMS': {
		file: 'Half rial Saidi note, Muscat and Oman, 1970 (Flickr, Vintage Printery)',
		shape: 'note',
		crop: { x: 0, y: 0, width: 1, height: 0.46 },
		alt: '½ rial Saidi note, 1970'
	},
	// The National Numismatic Collection's photographs show the front above the back.
	'X-MYJ': {
		file: 'MAL-M5c-Malaya-Japanese Occupation-One Dollar ND (1942).jpg',
		shape: 'note',
		crop: { x: 0, y: 0, width: 1, height: 0.5 },
		alt: '1 dollar note, 1942'
	},
	'X-PHJ': {
		file: 'PHI-106-Japanese Government (Philippines)-1 Peso (1942).jpg',
		shape: 'note',
		crop: { x: 0, y: 0, width: 1, height: 0.5 },
		alt: '1 peso note, 1942'
	},
	// The photograph shows the front above the back.
	'X-CNN': {
		file: "The 10000 yuan note printed by Wang Jingwei's regime.jpg",
		shape: 'note',
		crop: { x: 0, y: 0, width: 1, height: 0.5 },
		alt: '10,000 yuan note of the Central Reserve Bank of China, 1944'
	},
	'X-THS': {
		file: 'Rama II era Pod Duang.jpg',
		shape: 'coin',
		round: false,
		crop: { x: 0.427, y: 0.044, width: 0.167, height: 0.217 },
		trim: false,
		alt: 'Pod duang (bullet money), 1 baht, reign of Rama II (1809–1824)'
	},
	// Icons cropped to one object: the whole photo shows a label, a scale or a second piece.
	'X-EGB': {
		file: 'Weight of 3 Deben in the Shape of a Gazelle MET DT226230.jpg',
		shape: 'object',
		crop: { x: 0.145, y: 0.24, width: 0.7, height: 0.66 },
		trim: false,
		alt: 'Bronze weight of three deben (262 g, a deben of 87 g) in the shape of a gazelle, about 1390–1352 BCE (Metropolitan Museum of Art)'
	},
	'X-XSE': {
		file: 'Monnaie - Drachme, argent, Séleucie du Tigre, Mésopotamie, Séleucos I Nikator - btv1b85667148 (1 of 2).jpg',
		shape: 'coin',
		alt: 'Drachm of Seleucus I, Seleucia on the Tigris, 305–281 BCE (Bibliothèque nationale de France)'
	},
	'X-XTP': {
		file: 'Gallica-BNF Monnaie 1 4 de sicle (...)Tyr Phénicie btv1b10322884x.jpg',
		shape: 'coin',
		crop: { x: 0.02, y: 0.06, width: 0.46, height: 0.86 },
		alt: 'Quarter-shekel of Tyre, about 437–425 BCE: a dolphin over waves, with a murex shell below (Bibliothèque nationale de France)'
	},
	'X-XSI': {
		file: 'Dishekelsmall-crop obv-horz.jpg',
		shape: 'coin',
		crop: { x: 0.04, y: 0.06, width: 0.45, height: 0.63 },
		alt: 'Double shekel of Baalshillem II of Sidon, about 401–365 BCE: a war galley over waves'
	},
	'X-XBY': {
		file: 'Monnaie - Tétradrachme, argent, Byblos, Phénicie, Ozbaal - btv1b8479812r (1 of 2).jpg',
		shape: 'coin',
		alt: 'Shekel of King Ozbaal of Byblos, about 400–370 BCE: a war galley with three helmeted soldiers above a winged sea-horse and a murex shell (Bibliothèque nationale de France)'
	},
	'X-XAW': {
		file: 'Monnaie - Sicle, argent, Arados (Arwad), Phénicie - btv1b10322867f (1 of 2).jpg',
		shape: 'coin',
		alt: 'Shekel of Arwad, 4th century BCE: the bearded head of a god in a laurel wreath (Bibliothèque nationale de France)'
	},
	'X-XLC': {
		file: 'DYNASTS of LYCIA. Kuprilli. Circa 480-440 BC.jpg',
		shape: 'coin',
		crop: { x: 0.5, y: 0, width: 0.5, height: 1 },
		alt: 'Silver stater of Kuprlli of Lycia, about 480–440 BCE: a triskeles, three curved arms about a ring, in a dotted square with his name (CNG)'
	},
	'X-XKN': {
		file: 'CARIA, Kaunos. Circa 470-450 BC.jpg',
		shape: 'coin',
		crop: { x: 0, y: 0, width: 0.51, height: 1 },
		alt: 'Silver stater of Caunus, about 470–450 BCE: a winged goddess, Iris, kneeling as she runs (CNG)'
	},
	'X-XHE': {
		file: 'SATRAPS of CARIA. Maussolos. Circa 377-6-353-2 BC.jpg',
		shape: 'coin',
		crop: { x: 0, y: 0, width: 0.495, height: 1 },
		alt: 'Silver tetradrachm of Mausolus, about 377–353 BCE: the head of Apollo in a laurel wreath, turned a little to the right (CNG)'
	},
	'X-XCI': {
		file: 'Persischer Satrap- Tarkuwarma-Datames - Münzkabinett, Berlin - 5477714.jpg',
		shape: 'coin',
		crop: { x: 0.51, y: 0, width: 0.49, height: 1 },
		alt: 'Silver stater of Tarsus, about 378–372 BCE: the governor Datames on a stool, looking along an arrow, with a bow before him (Münzkabinett Berlin)'
	},
	'X-XLS': {
		file: 'Lydia - king Kroisos - 561-520 BC - silver stater - foreparts of lion and bull - two quadrata incusa - Berlin MK AM 18216052.jpg',
		shape: 'coin',
		crop: { x: 0.14, y: 0.31, width: 0.74, height: 0.56 },
		alt: 'Silver stater of Croesus or one of his successors, about 561–520 BCE: the foreparts of a lion and a bull (Münzkabinett Berlin)'
	},
	'X-XPS': {
		file: 'Achemenid Siglos (5385122907).jpg',
		shape: 'coin',
		crop: { x: 0.02, y: 0.15, width: 0.36, height: 0.58 },
		alt: 'Achaemenid silver siglos with the king kneeling with a bow and spear'
	},
	'X-CNB': {
		file: '大理市博物馆-南诏、大理国-崇圣寺三塔-贝币.jpg',
		shape: 'object',
		crop: { x: 0.1, y: 0.1, width: 0.78, height: 0.82 },
		trim: false,
		alt: 'Cowries from the Three Pagodas of Chongsheng Temple, Dali, of the Nanzhao and Dali kingdoms (Dali Museum)'
	},
	'X-INC': {
		file: 'I55 Chalukya drachme 1 (8097366696).jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver drachm (gadhaiya) of the Chaulukyas of Gujarat, about 950–1050'
	},
	'X-RUG': {
		file: 'Various grivnas (GIM) 01 by shakko.jpg',
		shape: 'object',
		crop: { x: 0.5, y: 0.63, width: 0.26, height: 0.225 },
		trim: false,
		alt: 'Silver grivnas of Novgorod, Chernigov and Kyiv, State Historical Museum, Moscow'
	},
	'X-RUM': {
		file: 'Russian silver coin; kopec of Tsar Mikhail Fedorovich Romanov (FindID 544021).jpg',
		shape: 'coin',
		round: false,
		crop: { x: 0.66, y: 0.05, width: 0.3, height: 0.56 },
		alt: 'Silver wire kopeck of Tsar Mikhail Fyodorovich, 1613–1645 (Portable Antiquities Scheme)'
	},
	'X-ITG': {
		file: "3 scudi d'argento, genova 1713.JPG",
		shape: 'coin',
		crop: { x: 0, y: 0.02, width: 0.445, height: 0.96 },
		trim: false,
		alt: 'Silver 3 scudi of the Republic of Genoa, 1713'
	},
	'X-SER': {
		file: '1 Riksdaler Specie 1845, 1.jpg',
		shape: 'coin',
		alt: '1 riksdaler specie of Oscar I, 1845'
	},
	'X-ROW': {
		file: 'Kurushturkishottoman (FindID 442839).jpg',
		shape: 'coin',
		crop: { x: 0.09, y: 0.075, width: 0.84, height: 0.86 },
		alt: 'Ottoman 6 kuruş of Mahmud II, dated 1808 (AH 1223): Wallachia struck no leu, and Ottoman silver circulated there (Portable Antiquities Scheme)'
	},
	'X-BEG': {
		file: 'Double patard of Charles the Bold, Duke of Burgundy and Count of Flanders (1467-1477). (FindID 237020).jpg',
		shape: 'coin',
		crop: { x: 0.05, y: 0.22, width: 0.46, height: 0.75 },
		alt: 'Silver double patard of Charles the Bold as Count of Flanders, 1467–1477 (Portable Antiquities Scheme)'
	},
	'X-MLC': {
		file: 'Lister Nigritarum moneta.png',
		shape: 'object',
		crop: { x: 0.35, y: 0.51, width: 0.4, height: 0.29 },
		trim: false,
		alt: "The money cowry as “Nigritarum moneta”, money of West Africa, in Martin Lister's Historia conchyliorum, 1688"
	},
	'X-NGC': {
		file: 'Cowry shells- Volta Region.jpg',
		shape: 'object',
		trim: false,
		alt: 'Cowrie shells from the Volta Region of Ghana, where they were used as money'
	},
	'X-INW': {
		file: 'Cowries - Nalanda Museum (1).jpg',
		shape: 'object',
		crop: { x: 0.07, y: 0.47, width: 0.8, height: 0.37 },
		trim: false,
		alt: 'A hoard of 242 cowries of the Pala period, 8th–12th century CE, found at Nalanda in 2023 (Nalanda Museum)'
	},
	'X-ITP': {
		file: 'Pisa, fiorino a nome di federico II, 1370-80 ca.jpg',
		shape: 'coin',
		crop: { x: 0.057, y: 0.048, width: 0.88, height: 0.9 },
		trim: false,
		alt: 'Gold florin of Pisa in the name of Frederick II, about 1370–1380'
	},
	'X-CVR': {
		file: 'Portugal 40 Reis 1847 - Obverse.JPG',
		shape: 'coin',
		crop: { x: 0.14, y: 0.028, width: 0.703, height: 0.937 },
		trim: false,
		alt: "Portuguese 40 réis of the Prince Regent João, 1814: Cape Verde used Portugal's coins"
	},
	'X-TNR': {
		file: 'Rial Tunisien - Sultan Abdul Mejid - 1267 AH - 1850 AD.jpg',
		shape: 'coin',
		crop: { x: 0.015, y: 0.05, width: 0.47, height: 0.9 },
		alt: 'Silver rial of Tunis in the name of Sultan Abdulmejid, 1850/51 (AH 1267)'
	},
	'X-KPA': {
		file: '1947-1won-1.jpg',
		shape: 'note',
		crop: { x: 0.01, y: 0.01, width: 0.975, height: 0.955 },
		trim: false,
		alt: '1 won note of the Central Bank of North Korea, 1947'
	},
	'X-BOS': {
		file: 'Monnaie - Bolivie, République, 8 soles, 1832 - btv1b113469566 (1 of 2).jpg',
		shape: 'coin',
		alt: 'Silver 8 soles of Bolivia with the head of Bolívar, 1832 (Bibliothèque nationale de France)'
	},
	'X-LTA': {
		file: 'GER-R134-Darlehnskassenschein-1000 Mark (1918).jpg',
		shape: 'note',
		crop: { x: 0.016, y: 0.016, width: 0.97, height: 0.47 },
		trim: false,
		alt: '1000 mark note of the Darlehnskasse Ost, Kaunas, 1918'
	},
	'X-DEF': {
		file: '1170 Münze Deutsches Reich Friedrich I..jpg',
		shape: 'coin',
		alt: 'Silver bracteate of Frederick Barbarossa struck at Frankfurt, about 1170 (Münzkabinett Berlin)'
	},
	'X-MGC': {
		file: '100 Francs Comores.jpg',
		shape: 'note',
		alt: '100 francs note of the Banque de Madagascar et des Comores, overprinted COMORES for the Comoros'
	},
	'X-ESE': {
		file: '10E1868.png',
		shape: 'coin',
		crop: { x: 0.005, y: 0.01, width: 0.49, height: 0.98 },
		alt: 'Gold 10 escudos of Isabel II, 1868'
	},
	'X-NIP': {
		file: 'Monnaie - Nicaragua, République, 10 cents, 1880 - btv1b11346782w (1 of 2).jpg',
		shape: 'coin',
		alt: 'Silver 10 centavos of Nicaragua, 1880 (Bibliothèque nationale de France)'
	},
	'X-HTA': {
		file: 'Monnaie - Haïti, Président Boyer, 100 centimes, An 26 - btv1b113370165 (1 of 2).jpg',
		shape: 'coin',
		alt: 'Silver 100 centimes (a gourde) of President Boyer, year 26 of independence (1829) (Bibliothèque nationale de France)'
	},
	'X-ERT': {
		file: '1 Tallero, 1891. Eritrea.JPG',
		shape: 'coin',
		alt: 'Silver tallero of Umberto I for the colony of Eritrea, 1891'
	},
	'X-SOR': {
		file: "Banca d'Italia 1 rupia for Italian Somaliland, 1920 (KENOM 383249)",
		shape: 'note',
		alt: "1 rupia note of the Banca d'Italia for Italian Somaliland, 1920"
	},
	'X-TZR': {
		file: 'Ostafrika rupie 1890 obverse.jpg',
		shape: 'coin',
		alt: 'Silver rupie of the German East Africa Company, 1890, with Wilhelm II'
	},
	'X-HIP': {
		file: 'Hawaii 1883 One Dollar.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver dollar of King Kalākaua, 1883 (National Numismatic Collection)'
	},
	'X-GYB': {
		file: '4 pence 1891, British Guiana and the West Indies.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver four pence of British Guiana and the West Indies, 1891'
	},
	'X-PRP': {
		file: '1 peso = 5 pesetas.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver peso of Alfonso XIII for Puerto Rico, 1895'
	},
	'X-NPM': {
		file: 'Mohar Nepal KM454 2 1774 1ar3085 (8524637988).jpg',
		shape: 'coin',
		crop: { x: 0.01, y: 0.02, width: 0.49, height: 0.96 },
		alt: 'Silver mohar of Prithvi Narayan Shah, 1774'
	},
	'X-MMR': {
		file: 'Military Administration of Burma WW2 Rupee.jpg',
		shape: 'note',
		alt: '1 rupee note of the Government of India overprinted for the Military Administration of Burma, 1945'
	},
	'X-LVU': {
		file: 'Latvia 1rublis.jpg',
		shape: 'note',
		alt: '1 rublis treasury note of Latvia, 1919'
	},
	'X-XOX': {
		file: 'Greek - Geometric Statuette of a Bull - Walters 542379.jpg',
		shape: 'object',
		trim: false,
		alt: 'A bronze bull of the Geometric period, a votive offering of a kind common at Olympia (Walters Art Museum)'
	},
	// Cattle as money (R-181), each from its own country
	'X-XRB': {
		file: 'As signatus Gallica 23096 face A.jpg',
		shape: 'object',
		trim: false,
		alt: 'A cast bronze bar from Rome with an ox or a cow on it, about 400 BCE, 1,376 g (Bibliothèque nationale de France)'
	},
	'X-GBB': {
		file: '1975 autumn show and sale of the Welsh Black Cattle Society at Dolgellau (1526668).jpg',
		shape: 'object',
		crop: { x: 0.35, y: 0.36, width: 0.41, height: 0.44 },
		trim: false,
		alt: 'A Welsh Black at the breed society’s autumn sale, Dolgellau, 1975 (photograph by Geoff Charles)'
	},
	'X-GBK': {
		file: 'Father and son, Highland cattle, 1890–1900 (Library of Congress, ppmsc.09099)',
		shape: 'object',
		crop: { x: 0.42, y: 0.27, width: 0.47, height: 0.47 },
		trim: false,
		alt: 'Highland cattle in Scotland, about 1890–1900 (Library of Congress)'
	},
	'X-ISG': {
		file: "Are YOU Talkin' To Me? (3000791044).jpg",
		shape: 'object',
		crop: { x: 0.1, y: 0.1, width: 0.48, height: 0.72 },
		trim: false,
		alt: 'A cow in Iceland, 2008'
	},
	'X-INX': {
		file: 'Krishna Mandapam Cowherd Milking Cow-Mahabalipuram-Tamil-Nadu-India.jpg',
		shape: 'object',
		crop: { x: 0.17, y: 0.43, width: 0.31, height: 0.35 },
		trim: false,
		alt: 'A cowherd milks a cow that licks its calf: a relief of the 7th century in the Krishna Mandapam, Mahabalipuram, Tamil Nadu'
	},
	'X-IRO': {
		file: 'کشاورز ایرانی.jpg',
		shape: 'object',
		drawing: true,
		trim: false,
		alt: 'A man ploughing with humped oxen, drawn from a Persian cylinder seal of the 5th century BCE, long before the Sasanians'
	},
	'X-DEY': {
		file: 'NSG Hemmeker Bruch Rotes Höhenvieh.JPG',
		shape: 'object',
		crop: { x: 0.38, y: 0.42, width: 0.29, height: 0.36 },
		trim: false,
		alt: 'Red upland cattle, an old breed of the German hills, at Menden in Westphalia, once Saxon land'
	},
	'X-IEB': {
		file: 'O de Penne Vache Kerry.jpg',
		shape: 'object',
		crop: { x: 0.2, y: 0.14, width: 0.62, height: 0.66 },
		trim: false,
		alt: 'A Kerry cow and calf, the old Irish breed of small dairy cattle, drawn by Charles-Olivier de Penne (Maison rustique, 1911)'
	},
	'X-USW': {
		file: 'Wampum at Seneca Iroquois National Museum.jpg',
		shape: 'object',
		crop: { x: 0.06, y: 0.32, width: 0.36, height: 0.36 },
		trim: false,
		alt: 'Strands of white wampum said to have belonged to Red Jacket, Seneca Iroquois National Museum'
	},
	'X-XMS': {
		file: 'Dagobert I solidus Marseille 623 629.jpg',
		shape: 'coin',
		alt: 'Solidus of Dagobert I, struck at Marseille, 623–629 (Cabinet des Médailles)'
	},
	'X-XBT': {
		file: 'Monnaie. Stavraton, Manuel II Paléologue, Empire byzantin, Constantinople - btv1b10455281j (2 of 2).jpg',
		shape: 'coin',
		alt: 'Silver stavraton of Manuel II Palaiologos, Constantinople, 1391–1425 (Bibliothèque nationale de France)'
	},
	// Shared by eight territories, so no one flag: the dollar coin's sailing ship.
	XCD: {
		file: 'Monnaie - Caraïbes orientales anglaises, Elisabeth II, 1 dollar, 2015 - btv1b11337173p (2 of 2).jpg',
		shape: 'coin',
		alt: 'East Caribbean 1 dollar coin, 2015, with a sailing ship (Bibliothèque nationale de France)'
	},
	// The Provisional Revolutionary Government's notes, dated 1968 and put into use in 1975.
	'X-VNL': {
		file: '10 Đồng - Việt Cộng (1968) 01.jpg',
		shape: 'note',
		alt: '10 đồng note of the National Liberation Front of South Vietnam, dated 1968, issued 1975'
	},
	// From outside Commons (OUTSIDE_FILES).
	'X-CNG': {
		file: '100.000 Gold Yuan, Central Bank of China (1949) 01.jpg',
		shape: 'note',
		alt: '100,000 gold yuan note of the Central Bank of China, 1949'
	},
	'X-ZMP': {
		file: 'Coin, 1 shilling, Zambia, 1964 (Museums Victoria 79479)',
		shape: 'coin',
		alt: '1 shilling coin of Zambia, 1964'
	},
	'X-LAL': {
		file: 'Laos 1 kip, 1976 (Flickr, Vintage Printery)',
		shape: 'note',
		crop: 'top',
		alt: "1 kip note of the Lao People's Democratic Republic, 1976"
	},
	GWE: {
		file: 'Portuguese Guinea 1 escudo, 1946 (Flickr, Numismatic Coins & History)',
		shape: 'coin',
		alt: '1 escudo coin of Portuguese Guinea, 1946 (fifth centenary of its discovery)'
	},
	ZRN: {
		file: 'Zaire 100 nouveaux zaïres, 1993 (Flickr, Vintage Printery)',
		shape: 'note',
		crop: 'top',
		alt: '100 nouveaux zaïres note of the Banque du Zaïre, 1993 (Mobutu)'
	},
	'X-AOG': {
		file: 'Banco de Angola 10 angolares, 1947 (ANS 1992.117.31)',
		shape: 'note',
		alt: '10 angolares note of the Banco de Angola, 1947'
	},
	'X-LCC': {
		file: 'St Lucia cut dollar segment, 1813 (ANS 1969.222.3393)',
		shape: 'object',
		alt: 'Side segment of a Spanish dollar stamped S. Lucie, 1813: 2 livres 5 sols'
	},
	'X-TTC': {
		file: 'Trinidad shilling, 1811 (ANS 1969.222.3431)',
		shape: 'coin',
		alt: 'Eight-sided centre of a Spanish dollar stamped T for Trinidad: a shilling, 1811'
	},
	'X-BSC': {
		file: 'Bahamas penny, 1806, reverse (Museums Victoria 82759)',
		shape: 'coin',
		alt: 'Copper penny of the Bahamas, 1806: a ship, and “Expulsis piratis restituta commercia” (pirates expelled, commerce restored)'
	},
	'X-BSP': {
		file: 'Bahamas Government 1 pound (ANS 1992.117.460)',
		shape: 'note',
		alt: '£1 note of the Bahamas Government (Currency Note Act 1936), with Elizabeth II'
	},
	ARP: {
		file: 'Banco Central de la República Argentina 1000 pesos argentinos, 1984 (ANS 1992.117.261)',
		shape: 'note',
		trim: false,
		alt: '1,000 pesos argentinos note, 1984 (José de San Martín)'
	},
	CUC: {
		file: 'Tres Pesos Convertibles, 1994 (Flickr, mlcastle)',
		shape: 'note',
		alt: '3 pesos convertibles note of the Banco Central de Cuba, 1994 (Che Guevara monument)'
	},
	'X-GNR': {
		file: 'Guinea 500 francs, 1960 (Flickr, Vintage Printery)',
		shape: 'note',
		crop: 'top',
		alt: '500 francs note of the Banque Centrale de la République de Guinée, 1960'
	},
	'X-QDR': {
		file: 'Qatar and Dubai 50 dirhems, 1966, reverse (Flickr, Icarus Kuwait)',
		shape: 'coin',
		alt: '50 dirhems coin of Qatar and Dubai, 1966'
	},
	MKN: {
		file: 'Macedonia 5000 denari, 1992 (Flickr, kradeki)',
		shape: 'note',
		crop: { x: 0.03, y: 0.1, width: 0.93, height: 0.78 },
		alt: '5,000 denari note of the National Bank of Macedonia, 1992'
	},
	AOK: {
		file: 'Angola 500 kwanzas, 1979 (Flickr, Vintage Printery)',
		shape: 'note',
		crop: { x: 0.06, y: 0.02, width: 0.88, height: 0.44 },
		trim: false,
		alt: '500 kwanzas note of the Banco Nacional de Angola, 1979'
	},
	AON: {
		file: 'Angola 500 novos kwanzas, 1991 issue (Flickr, Vintage Printery)',
		shape: 'note',
		crop: 'top',
		alt: '500 novos kwanzas note, overprinted NOVO KWANZA on the 1987 design, issued 1991'
	},
	AOR: {
		file: 'Angola 50,000 kwanzas reajustados, 1995 (Flickr, Vintage Printery)',
		shape: 'note',
		crop: 'top',
		alt: '50,000 kwanzas reajustados note, 1995'
	},
	UYP: {
		file: 'Uruguay 500 nuevos pesos, 1991 (Flickr, Vintage Printery)',
		shape: 'note',
		crop: 'top',
		alt: '500 nuevos pesos note of the Banco Central del Uruguay, 1991'
	},
	'X-XWD': {
		file: 'Proof coin, 1 cent, British Caribbean Territories, 1955 (Museums Victoria 74391)',
		shape: 'coin',
		alt: '1 cent proof coin of the British Caribbean Territories, Eastern Group, 1955'
	},
	LVR: {
		file: 'Paberraha Divdesmit Latvijas Rublu 1992 (Võrumaa Muuseum, VK 5328:8 N 68:2)',
		shape: 'note',
		crop: 'top',
		alt: '20 rubļu note of the Bank of Latvia, 1992'
	},
	// Dollars, and their worth in Halifax currency, the pound of the Canadas: 5 shillings a dollar.
	'X-CAP': {
		file: '3 Dollars (15 Shillings), Bank of Montreal, 1844 - Bank of Montréal Museum - Bank of Montreal, Main Montreal Branch - 119, rue Saint-Jacques, Montreal, Quebec, Canada - DSC08488.jpg',
		shape: 'note',
		alt: 'Bank of Montreal note for 3 dollars, “Fifteen Shillings currency”, 1844'
	},
	'X-ATT': { file: 'Maria-Theresien-Taler-A hg.jpg', shape: 'coin', alt: 'Maria Theresa thaler' },
	// An engraving: Burns, The Coinage of Scotland (1887), no. 947.
	'X-GBS': {
		file: 'James VI of Scotland 20-pound coin 1576 Burns no 947 pl 69.jpg',
		shape: 'coin',
		crop: 'left',
		alt: '20 pounds gold piece of James VI, 1576 (engraving, 1887)'
	},
	'X-JPC': {
		file: 'B-1668-1-Kaneitsuho-Bunsen.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Kan’ei Tsūhō, a 1 mon copper coin (bunsen), from 1668'
	},
	// Oval: not masked to a circle.
	'X-JPR': {
		file: 'Keichokin 1ryo.png',
		shape: 'coin',
		round: false,
		alt: 'Keichō koban, a gold piece of 1 ryō, from 1601'
	},
	// Units that were never coins or notes. Babylon weighed its silver: a shekel was a weight.
	// The Met's 1980.324.2: Mesopotamia, late 3rd–early 2nd millennium BCE, 2,470 g (about five
	// minas). In profile on a plain ground, it reads as a duck even at icon size.
	'X-XBS': {
		file: 'Weight in the shape of a duck MET me 1980 324 2.jpg',
		shape: 'object',
		crop: { x: 0.04, y: 0.15, width: 0.94, height: 0.75 },
		alt: 'Duck-shaped stone weight, Mesopotamia, about 2000 BCE'
	},
	'X-XBL': {
		file: 'Hordeum vulgare f. hexastichon, ripe ear.jpg',
		shape: 'object',
		alt: 'Ripe ear of six-row barley'
	},
	'X-XWT': {
		file: 'Wheat close-up.JPG',
		shape: 'object',
		crop: { x: 0.3, y: 0.22, width: 0.6, height: 0.45 },
		alt: 'Ripe ears of wheat'
	},
	// The goods and livestock that had no picture (the user, 2026-12-28).
	'X-XCT': {
		file: 'De veemarkt, SK-A-3370.jpg',
		shape: 'object',
		crop: { x: 0.27, y: 0.36, width: 0.5, height: 0.56 },
		trim: false,
		alt: 'The cattle market, watercolour by Willem de Zwart, about 1900 (Rijksmuseum)'
	},
	'X-XHO': {
		file: 'Rosa Bonheur, The Horse Fair (Met 87.25)',
		shape: 'object',
		crop: { x: 0.54, y: 0.36, width: 0.32, height: 0.48 },
		trim: false,
		alt: 'The Horse Fair, the horse market of Paris painted by Rosa Bonheur, 1852–55 (Metropolitan Museum of Art)'
	},
	'X-XOV': {
		file: 'Flock of sheep.jpg',
		shape: 'object',
		crop: { x: 0, y: 0.25, width: 1, height: 0.6 },
		trim: false,
		alt: 'Sheep of a research flock in Idaho, United States'
	},
	'X-XRI': {
		file: 'U.S. long grain rice K7577-1.jpg',
		shape: 'object',
		crop: { x: 0, y: 0.06, width: 1, height: 0.6 },
		trim: false,
		alt: 'Ripe heads of long-grain rice (US Department of Agriculture)'
	},
	'X-XSK': {
		file: 'Court Ladies Preparing Newly Woven Silk (cropped).jpg',
		shape: 'object',
		crop: { x: 0, y: 0.05, width: 0.4, height: 0.9 },
		trim: false,
		alt: 'Court ladies stretching and ironing newly woven silk, a 12th-century painting after Zhang Xuan of the Tang (Museum of Fine Arts, Boston)'
	},
	'X-XBD': {
		file: 'Mong Horse Herd.jpg',
		shape: 'object',
		crop: { x: 0.52, y: 0.28, width: 0.45, height: 0.34 },
		trim: false,
		alt: 'A herd of horses in Mongolia; a horse or a cow counted as one bodo'
	},
	'X-CNO': {
		file: 'Western Han Ban Liang, no rim, M-type Liang.jpg',
		shape: 'coin',
		crop: { x: 0, y: 0, width: 0.5, height: 1 },
		alt: 'Bronze ban liang of the Western Han, with a square hole: 半兩, half an ounce'
	},
	'X-AFB': {
		file: 'Silver tetradrachm of Euthydemus I as a young-man.jpg',
		shape: 'coin',
		crop: { x: 0, y: 0, width: 0.5, height: 1 },
		alt: 'Silver tetradrachm of Euthydemus I of Bactria, about 230–200 BCE: his portrait'
	},
	'X-PKJ': {
		file: 'Billon Jital of Khusrau Malik, ruler of the Ghaznavid empire, struck in Lahore.jpg',
		shape: 'coin',
		crop: { x: 0.09, y: 0.14, width: 0.81, height: 0.76 },
		alt: 'Billon jital of Khusrau Malik, the last Ghaznavid, struck at Lahore, 1160–1186: his name'
	},
	'X-XIG': {
		file: 'Menander I Drachm, Sear7604.jpg',
		shape: 'coin',
		crop: { x: 0, y: 0, width: 0.5, height: 1 },
		alt: 'Silver drachm of Menander I, with his portrait and Greek legend'
	},
	'X-INZ': {
		file: 'Silver coin of Krishnaraja Kalachuri.jpg',
		shape: 'coin',
		crop: { x: 0, y: 0, width: 0.5, height: 1 },
		alt: 'Silver rupaka of Krishnaraja of the Kalachuris, about 550–575: his portrait'
	},
	'X-XRN': {
		file: 'TheodosiusII ae4.jpg',
		shape: 'coin',
		crop: { x: 0, y: 0, width: 0.5, height: 1 },
		alt: 'Small bronze coin of Theodosius II, 408–450: his portrait'
	},
	'X-INU': {
		file: 'Western Chalukyas of Kalyana King Somesvara I Trailokyamalla 1043-1068.jpg',
		shape: 'coin',
		crop: { x: 0, y: 0, width: 0.5, height: 1 },
		alt: 'Gold coin of Someshvara I of the Western Chalukyas, 1043–1068: a temple'
	},
	'X-XSB': {
		file: 'Sable near Khanty-Mansiysk, Siberia (iNaturalist 37848592)',
		shape: 'object',
		crop: { x: 0.08, y: 0.3, width: 0.6, height: 0.52 },
		trim: false,
		alt: 'A sable near Khanty-Mansiysk in western Siberia, 2010. The khanate’s envoys once offered Moscow a sable a year for each common man'
	},
	'X-XKS': {
		file: 'Fettschwanzschafe Usbekistan.JPG',
		shape: 'object',
		crop: { x: 0.12, y: 0.2, width: 0.75, height: 0.72 },
		trim: false,
		alt: 'Fat-tailed sheep, the kind kept on the steppe, at a livestock market near Chiroqchi, Uzbekistan, 2008'
	},
	'X-KGK': {
		file: 'Bringing the sheep home, on the southern shore of Issyk-Kul (3968109583).jpg',
		shape: 'object',
		crop: { x: 0.28, y: 0.56, width: 0.4, height: 0.19 },
		trim: false,
		alt: 'A flock of sheep brought home on the southern shore of Issyk-Kul, Kyrgyzstan, 2009'
	},
	'X-XBR': {
		file: 'Lingotti in oricalco, da contrada bulala , 550-500 ac ca. (gela, museo arch. regionale).jpg',
		shape: 'object',
		crop: { x: 0.12, y: 0.05, width: 0.62, height: 0.9 },
		trim: false,
		alt: 'Ingots of orichalcum, an ancient brass, about 550–500 BCE (Museo archeologico, Gela); no picture of the brass used at Aksum was found'
	},
	'X-XGZ': {
		file: 'Lead money of Upper Burma, chipped off a lump (Temple, Indian Antiquary 57, 1928, plate I, fig. 14)',
		shape: 'object',
		trim: false,
		alt: 'Two sides of a piece chipped off a lump of lead, probably used as money in Upper Burma about 1840. Pegu’s ganza was lump money too, of copper and lead; no picture of ganza itself was found'
	},
	'X-SNG': {
		file: 'Boilat-12-Princesse mauresse, Trarzas.jpg',
		shape: 'object',
		crop: { x: 0.2, y: 0.47, width: 0.66, height: 0.4 },
		trim: false,
		alt: 'A Moorish princess of the Trarza dressed in blue guinée cloth, which the Moors bought with gum on the Senegal, drawn by the abbé David Boilat, 1853'
	},
	'X-MXQ': {
		file: 'Bodl Arch.Selden.A.1 roll113D frame40.jpg',
		shape: 'object',
		crop: { x: 0.18, y: 0.08, width: 0.27, height: 0.18 },
		trim: false,
		alt: 'Cotton cloaks in the tribute of Tepequacuilco, each with the feather sign for 400, Codex Mendoza, folio 37r, about 1541 (Bodleian Library)'
	},
	'X-MXH': {
		// Another copy of the cloaks' page, as two crops of one file would share an icon.
		file: 'Codex Mendoza folio 37r.jpg',
		shape: 'object',
		crop: { x: 0.765, y: 0.165, width: 0.18, height: 0.122 },
		trim: false,
		alt: 'Small copper axes in the tribute of Tepequacuilco, in today’s Guerrero, Codex Mendoza, folio 37r, about 1541 (Bodleian Library)'
	},
	'X-BOC': {
		file: 'Boliviancocaleaves.jpg',
		shape: 'object',
		crop: { x: 0.3, y: 0.38, width: 0.32, height: 0.36 },
		trim: false,
		alt: 'A sack of dried coca leaves in Bolivia, 2004. At Potosí the leaf was also money'
	},
	'X-PYH': {
		file: 'Cut yerba mate leaves, Paraguay, 2003 (cut from a Commons photograph)',
		shape: 'object',
		trim: false,
		alt: 'Freshly cut yerba mate leaves in Paraguay, 2003: one of the goods the peso hueco was paid in, once dried'
	},
	'X-CLT': {
		file: 'Pared de tejuelas en Achao.jpg',
		shape: 'object',
		trim: false,
		alt: 'Wooden shingles on a wall at Achao, Chiloé: no picture of the boards that served as money was found'
	},
	'X-UGC': {
		file: 'Ensiimbi, cowrie shells at Igongo cultural center.jpg',
		shape: 'object',
		crop: { x: 0.1, y: 0.25, width: 0.48, height: 0.48 },
		trim: false,
		alt: 'Cowries (ensiimbi) once used as money, at the Igongo Cultural Centre in Ankole, Uganda'
	},
	XAU: { file: 'Gold1oz.jpg', shape: 'object', alt: 'One troy ounce gold bar' },
	XAG: { file: 'Silver Bar 01.jpg', shape: 'object', alt: '5 kg silver bar' },
	'X-XWG': {
		file: 'Mednyánszky, László - Day Labourer.jpg',
		shape: 'object',
		crop: { x: 0, y: 0.05, width: 1, height: 0.6 },
		alt: 'Day Labourer, painting by László Mednyánszky'
	},
	// R-092, R-093: public-domain scans, the National Numismatic Collection's and Notre Dame's.
	'X-XCD': {
		file: 'CSA-T10-$10-1861.jpg',
		shape: 'note',
		alt: 'Confederate States 10 dollars, Richmond, 25 July 1861 (National Numismatic Collection)'
	},
	'X-USC': {
		file: 'Continental Currency $20 banknote obverse (May 10, 1775).jpg',
		shape: 'note',
		alt: 'Continental Currency 20 dollars, by the resolution of Congress of 10 May 1775 (University of Notre Dame)'
	},
	// R-121: these keep the icon they had before their galleries gained a second picture.
	ARL: { file: '1973-Argentina-50-centavos-d.jpg', shape: 'coin', alt: '50 centavos coin, 1973' },
	RHD: { file: 'Rhodesia $1 1978 Obverse.png', shape: 'note', alt: '1 dollar note' },
	SDD: { file: 'Sudan-1-dinar-1994 (1).jpg', shape: 'coin', alt: '1-dinar coin' },
	'X-NOR': {
		file: '1 Speciedaler Noorwegen 1821.jpg',
		shape: 'coin',
		crop: 'left',
		alt: '1 speciedaler coin, 1821'
	},
	'X-TWY': {
		file: 'CHI-TAI-1921-Bank of Taiwan Limited-1 Yen (1915).jpg',
		shape: 'note',
		alt: '1 yen banknote'
	},
	// R-139. A one-guan note of the Hongwu reign (1368–1398).
	'X-CNP': {
		file: '1 Guàn (1000 wén) - Treasury of the Ming Dynasty (1368-1399) 01.jpg',
		shape: 'note',
		alt: 'Ming one-guan note of the Hongwu reign (1368–1398), with the Ministry of Revenue’s red seals'
	},
	// R-139
	'X-MMS': {
		file: 'Burma (Myanmar), 1853 - 1 kyat, Mindon Min.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver kyat of Mindon, dated 1214 of the Burmese era (1852–53), struck at Mandalay'
	},
	// R-139
	'X-DEB': {
		file: 'Thaler gold 1865 obverse.jpg',
		shape: 'coin',
		alt: 'Silver thaler of Bremen, 1865, struck as “Ein Thaler Gold”, the city’s gold unit of account'
	},
	'X-CHR': {
		file: 'GE 5Francs (1848).jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver 5 francs of the Republic and Canton of Geneva, 1848'
	},
	'X-IDG': {
		file: 'VOC-tienstuiverstuk of halve gulden, objectnr PA 3058.jpg',
		shape: 'coin',
		alt: 'Silver 10 stuivers, or half guilder, of the Dutch East India Company'
	},
	'X-IDV': {
		file: 'Netherlands East Indies Java Rupee 1803-Z.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver rupee of Java, 1803, with an Arabic inscription'
	},
	'X-CHG': {
		file: 'GE - 1SOL 6D(1825).jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Billon 1 sol 6 deniers of the Republic and Canton of Geneva, 1825, in the florin’s sols and deniers'
	},
	// R-139
	'X-SEM': {
		file: 'Örtug, Albrekt av Mecklenburg Stockholm obverse.jpg',
		shape: 'coin',
		alt: 'Silver örtug of Albert of Mecklenburg, Stockholm, 1364–1389: a third of an öre, 8 penningar'
	},
	'X-PTL': {
		file: 'Real Joao I Lisboa.jpg',
		shape: 'coin',
		alt: 'Real branco of João I, Lisbon, 1415–1433: ten reais, 35 libras (Museu do Dinheiro, Lisbon)'
	},
	// R-139
	'X-AMT': {
		file: 'Silver takvorin of Levon III, Sis, 1301 - 1307. 1965.72.51 (Obverse).jpg',
		shape: 'coin',
		alt: 'Silver takvorin of Levon III, Sis, 1301–1307 (American Numismatic Society)'
	},
	'X-XTA': {
		file: 'Trapezunt- Manuel I. - Münzkabinett, Berlin - 5530503.jpg',
		shape: 'coin',
		crop: 'left',
		alt: 'Silver asper of Manuel I of Trebizond, 1238–1263, the emperor standing (Münzkabinett, Berlin)'
	},
	'X-BDT': {
		file: 'Silver Tanka of Fakhruddin Mubarak Shah, Bengal, 749 H. 1920.153.376 (Obverse).jpg',
		shape: 'coin',
		alt: 'Silver tanka of Fakhruddin Mubarak Shah, Sonargaon, 749 H (1348–49) (American Numismatic Society)'
	},
	// R-171
	'X-VNT': {
		file: '1 piastre annam 1946.jpg',
		shape: 'note',
		alt: '1 đồng note of central Vietnam’s resistance committee, 1946, both sides: Hồ Chí Minh, and a farmer ploughing with buffaloes'
	},
	'X-CNC': {
		file: '20 Custom Gold Units 1930.JPG',
		shape: 'note',
		alt: '20 customs gold units note of the Central Bank of China, dated 1930, both sides: Sun Yat-sen, and the customs house in Shanghai'
	},
	'X-SDM': {
		file: 'Sudan - Mahdiyah State - 20 qurush coin.jpg',
		shape: 'coin',
		alt: '20 piastres coin struck at Omdurman under the Khalifa Abdullahi, both sides'
	},
	'X-XTU': {
		file: '10 Akşa - Tannu Tuva (1940) 01.jpg',
		shape: 'note',
		alt: '10 akşa note of the Tuvan People’s Republic, 1940: a man ploughing'
	},
	'X-IDB': {
		file: 'Indonesia (Irian Barat) 1960 100r o.jpg',
		shape: 'note',
		alt: '100 rupiah note of Bank Indonesia marked “Irian Barat”, dated 1960: President Sukarno'
	},
	'X-IDK': {
		file: 'Indonesia (Riau) 1960 5r o.jpg',
		shape: 'note',
		alt: '5 rupiah note of Bank Indonesia marked “Riau”, dated 1960: President Sukarno'
	},
	'X-AZR': {
		file: 'Azerbaijanp5-100rubles-1919-donatedos f.jpg',
		shape: 'note',
		alt: '100 roubles note of the Azerbaijan Republic, 1919'
	},
	'X-AMS': {
		file: '1921 Soviet Armenia 5000 Rubles a.jpg',
		shape: 'note',
		alt: '5,000 roubles note of the Armenian Soviet Socialist Republic, 1921'
	},
	'X-AMR': {
		file: 'ArmeniaP31-100Rubles1919-donatedoy f.jpg',
		shape: 'note',
		alt: '100 roubles note of the Republic of Armenia, dated 1919: Mount Ararat'
	}
};

/**
 * The year a gallery picture stands for, by its Commons file, where neither its caption nor its
 * file name gives one (picture-year.ts): each gallery is shown newest first, and an undated picture
 * is otherwise taken to be of the currency's last years.
 */
export const PICTURE_YEARS: Record<string, number> = {
	// A cloth of the 1920s, shown for the kind that was money in 1814: after the cloth of Darfur's weaving.
	'Dammur cloth of Sennar, 1920s (Textile Research Centre, Leiden, TRC 2016.0034)': 1814,
	// Its caption has the year it was proposed; it is the symbol in use.
	'XRP symbol (XRP Ledger Dev Portal)': 2026,
	'Monnaie - Haïti, Président Boyer, 100 centimes, An 26 - btv1b113370165 (1 of 2).jpg': 1829,
	'Monnaie - Haïti, Président Pétion, 25 centimes, An 14 - btv1b11337011x (1 of 2).jpg': 1817,
	// The Dali kingdom ended in 1253, before the Yunnan cowrie's years begin.
	'大理市博物馆-南诏、大理国-崇圣寺三塔-贝币.jpg': 1253,
	// Philip III's reign; the coin's own year is not given, so it sorts in the middle.
	'Dihuité de Felipe III de España. Ceca de Valencia. Museo de Prehistoria de Valencia.jpg': 1610,
	// England's flag over the colonies until the union of 1707 (FLAG_ERAS), whose first year is centuries
	// before any colonial pound's
	'Flag of England.svg': 1706,
	// its description: a coin of 1999
	'100 pesetas.png': 1999,
	// the file's date
	'10CentsUganda.PNG': 1966,
	// the file's date
	'NFLD dollar bill.jpg': 1920,
	// its description: from 1958
	'South African Pound.jpg': 1958,
	// the file's date
	'Billete 10 australes.png': 1985,
	// its description: issued for the copper nationalisation of 1971
	'Billete chileno de quinientos escudos.jpg': 1971,
	// AH 1336 in its file name
	'36-1336-01-500K-kost-au.jpg': 1918,
	// every thaler since is dated 1780
	'Maria-Theresien-Taler-A hg.jpg': 1780,
	// with Elizabeth II, so 1953 at the earliest
	'Bahamas Government 10 shillings (ANS 1992.117.457)': 1953,
	// the file's date
	'10 PESOS SPECIMEN.JPG': 1927,
	// Northern Song, 960–1127
	'String of 200 Cash Coins - Northern Song Dynasty - Scott Semans.jpg': 1050,
	// the Hindenburg 2 Reichsmark was struck from 1936
	'2ReichsMark.JPG': 1936,
	// the 5 marka coin was struck in 1924
	'Eesti 5-margase avers.jpg': 1924,
	// a Keichō mameitagin, from 1601
	'1monme-gin&zeni.jpg': 1601,
	// John IV reigned 1640–1656
	'Post-Medieval Coin, Half Cruzado (200-reis) of King John IV of Portugal (FindID 227236).jpg': 1640,
	// John V reigned 1706–1750
	'400 reis of John V of Portugal (obverse) (FindID 854834).jpg': 1706,
	// Sebastian reigned 1557–1578
	'500 reais ouro D. Sebastião.JPG': 1557,
	// of the Sukhothai kingdom
	'Silver Bullet Money, Ramkhamhaeng Museum, Sukhothai (47648387221).jpg': 1300,
	// Offa's pennies, from about 765
	'Offa, King of Mercia, silver penny; (obverse).png': 765,
	// issued in the Second World War
	'Malta 1 shilling note, Government of Malta (Auckland Museum 2019.62.497)': 1940,
	// the 100 escudos coin was struck from 1989
	'Portugal 100 escudo.JPG': 1989,
	// the last series, from 1995
	'Ultima Série das Notas do Escudo Português.png': 1995,
	// dated 1953-02-17 in its file name
	'1 hwan 530217 reverse.jpg': 1953,
	// the file's date
	'100 Rupee Note issued by the Government of India.jpg': 1864,
	// the first notes of 1902
	'Ngeon Kradad Luang 1 Baht.jpg': 1902,
	// the Victory series of 1949
	'20-peso VICTORY-CBP banknote obverse.png': 1949,
	// the Victory series of 1949
	'50-peso VICTORY-CBP banknote obverse.png': 1949,
	// the Victory series of 1949
	'500-peso VICTORY-CBP banknote obverse.png': 1949,
	// the first kwacha coins, 1971
	'MalawiK.png': 1971,
	// the Sphinx 5 piastres of 1984
	'Egypt 5 piastres coin (Flickr, Andersannipal)': 1984
};

/**
 * More pictures for a currency's gallery, after its icon (CURRENCY_IMAGES; without one, the first of
 * these can become the icon, like any banknote or coin): chosen by eye, checked for a free licence
 * like the rest.
 */
export const GALLERY_IMAGES: Record<string, CuratedPicture[]> = {
	// Never the icon unless it is shown to be the money (the user, 2027-01-01).
	'X-COQ': [
		{
			file: 'String of shell beads attributed to highland Nariño (Museo del Oro, Bogotá, K01110)',
			shape: 'object',
			icon: false,
			alt: 'A string of red and white shell beads attributed to highland Nariño, 600–1700 (Museo del Oro, Bogotá), probably from a grave, though the museum gives no find place. It isn’t known to be the money: historians differ on whether the Pastos’ red or white beads were of bone or shell'
		}
	],
	'X-GBB': [
		{
			file: 'Laws of Hywel Dda (f.1.v) King Hywel.jpg',
			shape: 'object',
			icon: false,
			alt: 'King Hywel Dda in a Latin copy of the Welsh laws, about 1250 (National Library of Wales, Peniarth MS 28)'
		}
	],
	'X-ISG': [
		{
			file: 'Skarðsbók Jónsbókar.jpg',
			shape: 'object',
			icon: false,
			alt: 'A page of Jónsbók, the law book that says which cow is good for a payment, in a copy of 1363 (Árni Magnússon Institute)'
		}
	],
	'X-XCI': [
		{
			file: 'Persia - satrap Mazaios - 361-328 BC - silver stater - Baaltars - lion attacking bull over city walls - München SMS.jpg',
			shape: 'coin',
			alt: 'Silver stater of the governor Mazaeus, about 361–328 BCE: a lion attacks a bull above city walls (Staatliche Münzsammlung München)'
		}
	],
	'X-XTP': [
		{
			file: 'PhoenicianSilverCoinTyre MelqartDolphin 347-346 BNF-Gallica.jpg',
			shape: 'coin',
			alt: 'Silver coin of Tyre, about 347–346 BCE: Melqart rides a winged sea-horse over waves and a dolphin; an owl with a crook and flail (Bibliothèque nationale de France)'
		}
	],
	'X-XSI': [
		{
			file: 'Sidon - 420-410 BC - silver double shekel - Sidon with two lions - Persian king in chariot - Berlin MK BM 18200451.jpg',
			shape: 'coin',
			alt: 'Double shekel of Sidon, about 420–410 BCE: a galley before the city’s walls, with two lions below (Münzkabinett Berlin)'
		},
		{
			file: 'Sidon - 342-341 BC - silver double shekel - galley - Persian king in quadriga - Berlin MK AM 18216657.jpg',
			shape: 'coin',
			alt: 'Double shekel of Sidon, about 342–341 BCE, of the lighter coinage: a war galley over waves (Münzkabinett Berlin)'
		}
	],
	'X-XBY': [
		{
			file: "Monnaie - Sicle, argent, Byblos, Phénicie, Elp'al - btv1b8535985w (1 of 2).jpg",
			shape: 'coin',
			alt: 'Shekel of King Elpaal of Byblos, about 420–400 BCE: a war galley with helmeted soldiers above a winged sea-horse (Bibliothèque nationale de France)'
		}
	],
	'X-XAW': [
		{
			file: 'Monnaie - Sicle, argent, Arados (Arwad), Phénicie - btv1b8479797h (1 of 2).jpg',
			shape: 'coin',
			alt: 'Shekel of Arwad, 4th century BCE: a war galley over waves, with letters above (Bibliothèque nationale de France)'
		}
	],
	'X-BBS': [
		{
			file: 'Plan of a sugar works, Barbados, 1657 (Ligon)',
			shape: 'object',
			alt: 'Plan of a sugar works in Barbados, 1657: the cane mill, which enslaved workers fed, and above it the coppers where the juice was boiled'
		}
	],
	'X-ITC': [
		{
			file: '1 lira napoleonica.jpg',
			shape: 'coin',
			crop: 'left',
			alt: 'Silver 1 lira of Napoleon’s Kingdom of Italy, 1812, which then ruled Modena. The duchy, restored in 1814, kept counting in this lira but struck none'
		}
	],
	'X-TDT': [
		{
			file: 'Home of Sabun, Wadai (El-Tounsy, 1851, plate III)',
			shape: 'object',
			// The cloth is the icon, as the user allowed.
			icon: false,
			alt: 'The home in Wadai of Sabun before he was sultan, in El-Tounsy’s book of 1851. Sabun sent El-Tounsy a load of the cotton strips used as money'
		}
	],
	'X-NGK': [
		{
			file: 'Cotton shirt from Bornu (Berlin III C 15330)',
			shape: 'object',
			trim: false,
			alt: 'A woman’s shirt of cotton from Bornu, embroidered with silk, collected by Gustav Nachtigal by 1876'
		}
	],
	'X-CNQ': [
		{
			file: 'Designs of Sichuan’s notes, 1167–1179 (Quan Shu yiwen zhi, 1889, ch. 57)',
			shape: 'object',
			alt: 'A list of the designs on Sichuan’s notes, issue by issue, 1167–1179, with the sums issued: Fei Zhu’s account, in a printing of 1889'
		}
	],
	'X-USS': [
		{
			file: 'Map copied from a painted deerskin, South Carolina, about 1721 (Library of Congress)',
			shape: 'object',
			alt: 'An English copy, about 1721–1724, of a map that an Indigenous leader painted on a deerskin for South Carolina’s governor. The circles are Indigenous nations and towns; Charleston is at the left. The maker is usually thought to be Catawba; one historian argues for Cherokee'
		}
	],
	'X-XSB': [
		{
			file: 'Zobel Bargusinski roh.jpg',
			shape: 'object',
			trim: false,
			alt: 'Raw skins of Barguzin sable, 2008. They are from near Lake Baikal, far to the east of the khanate'
		}
	],
	'X-BOC': [
		{
			file: 'Gathering coca in Bolivia, about 1867 (Wellcome Collection V0043210)',
			shape: 'object',
			alt: 'Women gathering coca leaves in Bolivia: a wood engraving of about 1867, long after coca was money at Potosí (Wellcome Collection)'
		}
	],
	'X-PYH': [
		{
			file: 'Yerba mate, Itapúa, Paraguay (iNaturalist 187723254)',
			shape: 'object',
			trim: false,
			alt: 'Yerba mate growing in Itapúa, Paraguay, 2023'
		}
	],
	'X-VER': [
		{
			file: 'Pearl Fishing, Margarita Island, Venezuela, 1560s-1570s.jpg',
			shape: 'object',
			alt: 'Black divers fishing for pearl oysters off Margarita, in a French manuscript of about 1586 (Morgan Library). Many of the divers there were enslaved'
		}
	],
	// R-128, 2026-12-31: how shell money was made
	'X-MMA': [
		{
			file: 'Arakan tanka of 1612–13, front (ANS 1920.146.27)',
			shape: 'coin',
			alt: 'Silver tanka of Arakan, 1612–13, with Rakhine on one side and Persian and Nagari on the other (American Numismatic Society)'
		}
	],
	'X-JPK': [
		{
			file: 'Jingū Kaihō copper coin, front (ANS 2004.7.4)',
			shape: 'coin',
			alt: 'Jingū Kaihō, copper, 765–796 (American Numismatic Society)'
		},
		{
			file: 'Kengen Taihō coin of 958, front (ANS 2004.7.13)',
			shape: 'coin',
			alt: 'Kengen Taihō of 958, the last of the twelve issues: small, and its writing hardly legible (American Numismatic Society)'
		}
	],
	'X-USB': [
		{
			file: 'Pomo Indian drilling shell money with primitive hand drill.jpg',
			shape: 'object',
			icon: false,
			alt: 'Two Pomo men, one with the drill that pierces shell beads for money and finished beads in front of him; photographed by Victor King Chesnut about 1890. The source doesn’t name them'
		}
	],
	'X-USM': [
		{
			file: 'Olivella shells cut for beads (Stearns 1889, fig. 17)',
			shape: 'object',
			trim: false,
			alt: 'Olive snail shells, drawn for the US National Museum’s report for 1887; the circle on the first shows where a disc bead was cut'
		}
	],
	// R-086, 2026-12-28: the last currencies without a picture, and four of the goods
	'X-MUL': [
		{
			file: 'Billet de 100 livres tournois, Isles de France et de Bourbon, n° 3715, édit du 10 juin 1788, GB242.jpg',
			shape: 'note',
			alt: '100 livres note of the Isles of France and Bourbon, under the edict of 10 June 1788 (Musée Carnavalet, Paris)'
		},
		{
			file: 'Bon pour 6 livres tournois, Isles de France et de Bourbon, édit du mois de (.) 1768, GB239.jpg',
			shape: 'note',
			alt: '6 livres note of the Isles of France and Bourbon, under the edict of July 1768, crossed out (Musée Carnavalet, Paris)'
		},
		{
			file: 'Bon pour 100 livres tournois, Isles de France et de Bourbon, n° 1736, GB249.jpg',
			shape: 'note',
			alt: '100 livres note of the Isles of France and Bourbon, crossed out (Musée Carnavalet, Paris)'
		},
		{
			file: 'Pièce de 3 sols, Ile de France et Bourbon de Louis XV, 1715-1774, NM1001 (2 of 2).jpg',
			shape: 'coin',
			alt: '3 sols coin inscribed “Isles de Fr. et de Bourbon” (Musée Carnavalet, Paris)'
		},
		{
			file: 'Isles of France and Bonaparte 10 livres, 1810 (Zay, 1892, p. 261)',
			shape: 'object',
			icon: false,
			alt: 'The piastre Decaen, a silver coin of 10 livres for the Isles of France and Bonaparte, 1810, engraved for a book of 1892'
		}
	],
	'X-XRU': [
		{
			file: 'Rwanda and Burundi 100 francs, 15 September 1960 (Commons, from Ron Wise’s World Paper Money)',
			shape: 'note',
			alt: '100 francs note of the Banque d’Émission du Rwanda et du Burundi, 15 September 1960'
		}
	],
	'X-CNE': [
		{
			file: 'Northeast China 100 yuan, 1945, front (National Museum of History, Taipei, 33671)',
			shape: 'note',
			alt: '100 yuan note of the Central Bank of China for circulation in the nine north-eastern provinces, 1945: the gate at Shanhaiguan (National Museum of History, Taipei)'
		}
	],
	'X-XMD': [
		{
			file: 'Dirham of the Chagatai Khanate, 1272–91, front (ANS 1917.216.1326)',
			shape: 'coin',
			alt: 'Silver dirham of the Chagatai Khanate from Samarkand, 1272–91 (American Numismatic Society)'
		},
		{
			file: 'Dirham of the Chagatai Khanate, 1278–79, front (ANS 1959.165.193)',
			shape: 'coin',
			alt: 'Silver dirham of the Chagatai Khanate from Farghana, 677 AH (1278–79), broken at the edge (American Numismatic Society)'
		}
	],
	'X-XBR': [
		{
			file: 'Periplus of the Erythraean Sea, brass at Adulis (Cod. Pal. graec. 398, f. 41v)',
			shape: 'object',
			icon: false,
			alt: 'The Periplus of the Erythraean Sea, copied in Constantinople in the late 800s: the first two lines here say that brass was used at Adulis “for ornament and in cut pieces instead of coin” (Heidelberg University Library)'
		}
	],
	'X-XKS': [
		{
			file: 'Fat-tailed sheep, Golodnaya Steppe, 1905–15 (Library of Congress, ppem.02152)',
			shape: 'object',
			alt: 'Fat-tailed sheep in the Golodnaya (Hungry) Steppe, photographed by Sergei Prokudin-Gorskii, 1905–15 (Library of Congress)'
		}
	],
	// Goods and livestock: the trade in them (the user, 2026-12-28)
	'X-XGZ': [
		{
			file: 'Tin and lead pieces of Tenasserim, plate IV of Phayre’s Coins of Arakan, of Pegu, and of Burma, 1882',
			shape: 'object',
			crop: { x: 0.335, y: 0.447, width: 0.308, height: 0.232 },
			trim: false,
			icon: false,
			alt: 'Cast pieces of tin and lead from Tenasserim, drawn for Arthur Phayre’s book of 1882; some may have passed as money'
		},
		{
			file: 'Tin coin of Tenasserim (British Museum CH.320)',
			shape: 'coin',
			round: false,
			alt: 'Tin coin of Tavoy in Tenasserim, 1600s–1700s, with a bird (British Museum). A study of these coins links the octagonal ones to Caesar Frederick’s account of ganza, which “every man may stampe”; but they are tin, and ganza was copper and lead'
		},
		{
			file: 'Tin coin of Tenasserim (British Museum CH.319, front)',
			shape: 'coin',
			round: false,
			alt: 'Another octagonal tin coin of Tenasserim, 1600s–1700s (British Museum)'
		},
		{
			file: 'Burmese bronze weight with a snake, 1500–1600 (ANS 1957.187.923)',
			shape: 'object',
			alt: 'A Burmese bronze weight of 106 g with a snake, 1500–1600 (American Numismatic Society); ganza was paid by weight'
		}
	],
	'X-SNG': [
		{
			file: 'Boilat-16-Mauresse, Dowiche.jpg',
			shape: 'object',
			alt: 'A Moorish woman of the Dowiches in blue guinée cloth, by the French fort of Sénoudébou, drawn by the abbé David Boilat, 1853'
		},
		{
			file: 'GommeBakel.jpg',
			shape: 'object',
			alt: 'Moors trading gum at Bakel on the Senegal, where guinée cloth was the main good given for it, from Frey’s Côte occidentale d’Afrique, 1890'
		}
	],
	'X-XCT': [
		{
			file: 'Otto Piltz - Die Preisverhandlung.jpg',
			shape: 'object',
			alt: 'Die Preisverhandlung (“Agreeing the price”): the sale of a cow, painted by Otto Piltz, 1877'
		},
		{
			file: 'Karl Stuhlmüller - Dachauer Viehmarkt 1890.jpg',
			shape: 'object',
			alt: 'The cattle market at Dachau, Bavaria, painted by Karl Stuhlmüller, 1890'
		},
		{
			file: 'Fair day at Cahirciveen, County Kerry (National Library of Ireland, L_CAB_03872)',
			shape: 'object',
			alt: 'A fair day at Cahirciveen, County Kerry, Ireland, about 1900–1910'
		}
	],
	'X-XHO': [
		{
			file: 'Le marché aux chevaux de Paris, 1853.jpg',
			shape: 'object',
			alt: 'The horse market of Paris, 1853'
		}
	],
	'X-XOV': [
		{
			file: 'Fair day at Glenties, County Donegal (National Library of Ireland, L_ROY_09763)',
			shape: 'object',
			alt: 'Sheep for sale on a fair day at Glenties, County Donegal, Ireland, about 1900 (photograph by Robert French)'
		},
		{
			file: 'Fettschwanzschafe Usbekistan.JPG',
			shape: 'object',
			alt: 'Fat-tailed sheep at a livestock market near Chiroqchi, Uzbekistan, 2008'
		}
	],
	'X-XRI': [
		{
			file: 'Dojima-Rice-Exchange-Osaka-by-Yoshimitsu-Sasaki.png',
			shape: 'object',
			alt: 'The Dōjima rice exchange in Osaka, where rice was bought and sold for later delivery, print by Yoshimitsu Sasaki, about 1880'
		},
		{
			file: 'A rice seller weighing out rice in an outdoor bazaar Wellcome V0045528.jpg',
			shape: 'object',
			alt: 'A rice seller weighing out rice in a bazaar in Delhi (Wellcome Collection)'
		},
		{
			file: 'OsakaRiceMarket.jpg',
			shape: 'object',
			alt: 'Dealers at the Dōjima rice exchange, Osaka, 1914'
		}
	],
	'X-XSK': [
		{
			file: 'Tang Silk (10096177555).jpg',
			shape: 'object',
			alt: 'Silk cloth of the Tang dynasty (Gansu Provincial Museum, Lanzhou)'
		}
	],
	'X-UGC': [
		{
			file: 'Cowries, ivory discs and beads of Buganda (Roscoe 1911, fig. 81)',
			shape: 'object',
			alt: 'Money of Buganda: a string of cowries, with the beads and ivory discs used before them, from Roscoe’s The Baganda, 1911'
		},
		{
			file: 'Carrying cowries for the king’s tax, Buganda (Roscoe 1911, fig. 38)',
			shape: 'object',
			alt: 'Carrying loads of cowries for the king’s tax in Buganda, from Roscoe’s The Baganda, 1911'
		},
		{
			file: 'Ensimbi at Igongo cultural center.jpg',
			shape: 'object',
			alt: 'Cowries in a basket, at the Igongo Cultural Centre in Ankole, Uganda'
		},
		{
			file: 'Currency Evolution from Cowrie Shells to shillings in Ankole by Bank of Uganda inside Igongo Cultural Centre Museum.jpg',
			shape: 'object',
			alt: 'From cowries to shillings: a display of Uganda’s money at the Igongo Cultural Centre'
		}
	],
	'X-XBD': [
		{
			file: 'Sheep in Mongolia 01.jpg',
			shape: 'object',
			alt: 'Sheep in Khövsgöl Province, Mongolia, 2023; five counted as one bodo'
		}
	],
	'X-XZD': [
		{
			file: 'Plain cotton cloth from Xinjiang, by 1907 (Etnografiska museet, 1907.57.0091)',
			shape: 'object',
			// One end for the icon only: the gallery shows the whole picture.
			crop: { x: 0.01, y: 0.05, width: 0.27, height: 0.88 },
			trim: false,
			alt: 'Plain-woven brown cotton cloth from Xinjiang, 162 by 36 cm, acquired in 1907 (Etnografiska museet, Stockholm). Cloth from the same region passed as money in the Dzungar Khanate; no piece from that time was found'
		},
		{
			file: 'Printed cotton cloth from Xinjiang, by 1907 (Etnografiska museet, 1907.57.0113)',
			shape: 'object',
			icon: false,
			trim: false,
			alt: 'Printed cotton cloth from Xinjiang, 150 by 44.5 cm, acquired in 1907 (Etnografiska museet, Stockholm). Prices at the khan’s camp in 1723 were put in plain and printed cloths'
		}
	],
	'X-XDF': [
		{
			file: 'Cotton farda of Wadai, early 1900s (Musée du quai Branly, 71.1930.42.101)',
			shape: 'object',
			// The icon only: the gallery shows the whole picture.
			crop: { x: 0.15, y: 0.22, width: 0.66, height: 0.6 },
			trim: false,
			alt: 'A cotton cloth (farda) from Wadai, early 1900s, of a weave the museum says was generally imported from Darfur (Musée du quai Branly, Paris). In Wadai in the 1870s a farda was half a toqqija, the cloth used as money'
		},
		{
			file: 'Dammur cloth of Sennar, 1920s (Textile Research Centre, Leiden, TRC 2016.0034)',
			shape: 'object',
			trim: false,
			alt: 'Dammur, a coarse hand-woven Sudanese cotton cloth, made near Sennar in the 1920s; pieces of it passed as money at Berber in 1814'
		},
		{
			file: 'Jibbah Essex Regiment Museum.JPG',
			shape: 'object',
			icon: false,
			crop: { x: 0.12, y: 0.08, width: 0.76, height: 0.56 },
			trim: false,
			alt: 'A Sudanese jibba, a patched tunic, of 1885 (Essex Regiment Museum)'
		},
		{
			file: "COSV - Darfur 2005 - Draper's shop.jpg",
			shape: 'object',
			icon: false,
			alt: 'A draper’s shop in Darfur, 2005'
		},
		{
			file: 'William Browne Darfur audience.jpg',
			shape: 'object',
			icon: false,
			alt: 'William Browne before the sultan of Darfur in the 1790s, an illustration of 1880'
		}
	],
	'X-XBL': [
		{
			file: 'Ripe barley MET 1985.328.24 EGDP010144.jpg',
			shape: 'object',
			alt: 'Ripe barley carved on a block from Amarna, Egypt, about 1353–1336 BCE (Metropolitan Museum of Art)'
		}
	],
	// The digital assets in use (R-148, 2026-12-28), beside their logos.
	BTC: [
		{
			file: 'Physical Bitcoin 2011 Casascius 1 Bitcoin Coin Token.png',
			shape: 'object',
			icon: false,
			alt: 'Casascius brass piece for 1 bitcoin, 2011, front'
		},
		{
			file: 'Physical Bitcoin 2011 Casascius 1 Bitcoin Coin Token Typo Hologram Back.png',
			shape: 'object',
			icon: false,
			alt: 'Casascius brass piece for 1 bitcoin, 2011, back: the key that spends the bitcoin is under the hologram'
		},
		{
			file: 'De Waag Bitcoin.jpg',
			shape: 'object',
			icon: false,
			alt: 'Café board in Delft, the Netherlands, 2013: “Paying with bitcoins possible”'
		},
		{
			file: 'Argo Blockchain Mirabel Facility.jpg',
			shape: 'object',
			icon: false,
			alt: 'Bitcoin mining computers at Mirabel, Quebec, 2018'
		}
	],
	ETH: [
		{
			file: 'Eth-diamond-(color).svg',
			shape: 'object',
			icon: false,
			alt: 'Ethereum logo in the Ethereum Foundation’s rainbow colours'
		},
		{
			file: 'Mining-Rig.jpg',
			shape: 'object',
			icon: false,
			alt: 'Home computer with five graphics cards, built to mine ether, 2017'
		},
		{
			file: 'Ethereum was invented here plaque.jpg',
			shape: 'object',
			icon: false,
			alt: 'Plaque in Rivington Street, London, for the start of Ethereum on 30 July 2015'
		}
	],
	DOGE: [
		{
			file: 'Josh Wise Sonoma 2014.jpg',
			shape: 'object',
			icon: false,
			alt: 'Racing car in Dogecoin colours at Sonoma, California, 22 June 2014'
		}
	],
	LTC: [
		{
			file: 'Litecoin mining computers, 2013 (Flickr, Aleksandr Zykov)',
			shape: 'object',
			icon: false,
			alt: 'Home computers mining litecoin, December 2013'
		},
		{
			file: 'Litecoin Client Overview Tab.jpg',
			shape: 'object',
			icon: false,
			alt: 'Litecoin wallet program, October 2012'
		},
		{
			file: 'CoinFlip Cryptocurrency ATM in a shop (Los Angeles) July 2022.JPG',
			shape: 'object',
			icon: false,
			alt: 'Machine selling litecoin, bitcoin and ether in a Los Angeles shop, July 2022'
		}
	],
	XRP: [
		{
			file: 'SEC v. Ripple Labs, order of 13 July 2023, page 1',
			shape: 'object',
			icon: false,
			alt: 'US court order on whether sales of XRP were sales of securities, 13 July 2023, first page'
		},
		{
			file: 'XRP Ledger, ledger 32570, in the XRPL Explorer',
			shape: 'object',
			icon: false,
			alt: 'The oldest record left of the XRP Ledger, 1 January 2013, in the XRPL Explorer'
		}
	],
	SOL: [
		{
			file: 'Federal Register, 19 March 2025, notice on a Solana fund',
			shape: 'object',
			icon: false,
			alt: 'US notice of a plan to trade shares in a fund holding SOL, March 2025 (part)'
		},
		{
			file: 'Solana’s first block in Solana Explorer',
			shape: 'object',
			icon: false,
			alt: 'Solana’s first block, 16 March 2020, in Solana Explorer'
		}
	],
	USDC: [
		{
			file: 'Over-the-counter-crypto-exchange.jpeg',
			shape: 'object',
			icon: false,
			alt: 'Shop dealing in USDT and USDC, 85 Queen’s Road Central, Hong Kong'
		},
		{
			file: 'OCC letter on Circle’s trust bank, 12 December 2025, page 2',
			shape: 'object',
			icon: false,
			alt: 'US bank regulator’s letter describing USDC and its issuer, 12 December 2025 (part)'
		}
	],
	USDT: [
		{
			file: 'Over-the-counter-crypto-exchange.jpeg',
			shape: 'object',
			icon: false,
			alt: 'Shop dealing in USDT and USDC, 85 Queen’s Road Central, Hong Kong'
		},
		{
			file: 'Reklamo de ĉifromono ĉe bazaro de brokantaj libroj ĉe strato Moskovjan en Erevano 02.jpg',
			shape: 'object',
			icon: false,
			alt: 'Board at a bookstall in Yerevan, Armenia, offering to buy and sell Bitcoin and Tether, 2021'
		}
	],
	// R-086, 2026-12-28: currencies catalogued since with no picture
	'X-XNB': [
		{
			file: 'Nabataean drachm of Aretas IV, front (ANS 2017.38.172)',
			shape: 'coin',
			alt: 'Silver drachm of Aretas IV of the Nabataeans, 9 BCE – 40 CE: the king (American Numismatic Society)'
		}
	],
	'X-XSH': [
		{
			file: 'Shaybanid tanga, Bukhara, 1585, front (ANS 2000.7.266)',
			shape: 'coin',
			alt: 'Silver tanga of the Shaybanid khan Abdullah II, 993 AH (1585) (American Numismatic Society)'
		},
		{
			file: 'Janid tanga, Bukhara, 1603–04, front (ANS 2000.7.290)',
			shape: 'coin',
			alt: 'Silver tanga of the Janid khan Baqi Muhammad, Bukhara, 1012 AH (1603–04) (American Numismatic Society)'
		}
	],
	'X-XCO': [
		{
			file: 'Dirham of Abd al-Rahman I, 783–84, front (ANS 1971.316.258)',
			shape: 'coin',
			alt: 'Silver dirham of the emir Abd al-Rahman I of Córdoba, 167 AH (783–84), pierced later (American Numismatic Society)'
		},
		{
			file: 'Dirham of Abd al-Rahman III, 950–51, front (ANS 1917.215.1604)',
			shape: 'coin',
			alt: 'Silver dirham of the caliph Abd al-Rahman III, Madinat al-Zahra, 339 AH (950–51) (American Numismatic Society)'
		}
	],
	'X-XYP': [
		{
			file: 'Yarkand pul, 1727–45, front (ANS 1920.153.98)',
			shape: 'coin',
			alt: 'Copper pul of Yarkand, 1727–45, struck under Dzungar rule (American Numismatic Society)'
		}
	],
	'X-XMK': [
		{
			file: 'Didrachm of Perdiccas III, front (ANS 1963.268.54)',
			shape: 'coin',
			alt: 'Silver stater (didrachm) of Perdiccas III of Macedon, 365–359 BCE: Heracles (American Numismatic Society)'
		},
		{
			file: 'Archelaos, Stater, 413-399 BC, HGC 3-I-794.jpg',
			shape: 'coin',
			round: false,
			trim: false,
			alt: 'Silver stater of Archelaus of Macedon, 413–399 BCE, both sides: a rider; a goat'
		}
	],
	'X-XKH': [
		{
			file: 'Gold kahavanu, seated figure (ANS 1970.7.1)',
			shape: 'coin',
			alt: 'Gold kahavanu of Sri Lanka, 980–1070: the side with a seated figure (American Numismatic Society)'
		},
		{
			file: 'Gold kahavanu, standing figure (ANS 1970.7.1)',
			shape: 'coin',
			alt: 'Gold kahavanu of Sri Lanka, 980–1070: the side with a standing figure (American Numismatic Society)'
		}
	],
	'X-KPL': [
		{
			file: 'North Korean 10 chon, 1959, back (ANS 2001.23.3)',
			shape: 'coin',
			alt: '10 chon coin of North Korea, 1959: the value (American Numismatic Society)'
		},
		{
			file: 'North Korean 5 chon, 1959, front (ANS 1974.118.5)',
			shape: 'coin',
			alt: '5 chon coin of North Korea, 1959: the state emblem (American Numismatic Society)'
		}
	],
	'X-YEM': [
		{
			file: 'Yemeni imadi riyal, 1344 AH, front (Flickr, bmebay)',
			shape: 'coin',
			alt: 'Silver imadi riyal of Imam Yahya of Yemen, 1344 AH (1925–26)'
		}
	],
	'X-XYU': [
		{
			file: 'Tetradrachm Heraos NMAT H377-1.jpg',
			shape: 'coin',
			alt: 'Silver tetradrachm of Heraus, a Yuezhi ruler, about 1–30 CE: his portrait (National Museum of Antiquities of Tajikistan)'
		},
		{
			file: 'Heraios coin.jpg',
			shape: 'coin',
			round: false,
			trim: false,
			alt: 'Silver tetradrachm of Heraus, about 1–30 CE, both sides: his portrait; the king on horseback, crowned by Victory'
		}
	],
	'X-NVD': [
		{
			file: 'Four Novgorod dengas, 1420-1478.jpg',
			shape: 'coin',
			crop: { x: 0.265, y: 0.525, width: 0.215, height: 0.45 },
			alt: 'Four silver dengas of Novgorod, 1420–78, both sides'
		},
		{
			file: 'Two Novgorod dengas, 1420-1478.jpg',
			shape: 'coin',
			icon: false,
			round: false,
			trim: false,
			alt: 'Two silver dengas of Novgorod, 1420–78, both sides'
		}
	],
	// R-171
	'X-JPB': [
		{
			file: '100B-yen.JPG',
			shape: 'note',
			alt: '100 yen note of military currency, series B, used in Okinawa'
		}
	],
	'X-DZB': [
		{
			file: "Mahmud II, Budju, 1825 (1241 AH), Jaza'ir - Numis-corner 01.jpg",
			shape: 'coin',
			alt: 'Silver budju of Algiers, 1241 AH (1825–26)'
		}
	],
	// R-086: only in the gallery, so that its letters, UVC, stay as its badge.
	ECV: [
		{
			file: 'Ley 2000-4 of Ecuador, articles 12 and 13, fixing the UVC in dollars (Ministry of Finance copy)',
			shape: 'object',
			icon: false,
			trim: false,
			alt: 'Articles 12 and 13 of Ecuador’s law of March 2000, which fixed the UVC at 2.6289 US dollars and banned new indexed contracts, in the finance ministry’s later copy: a page of law, not money'
		}
	],
	// R-086, 2026-12-25: circulating currencies that still had no picture
	'X-CDK': [
		{
			file: 'Katanga bananes.jpg',
			shape: 'coin',
			alt: '1 franc coin of Katanga, 1961: a bunch of bananas'
		}
	],
	'X-MDR': [
		{
			file: '100-Rbl Transnistr obv 2007 6000px-1200dpi.jpg',
			shape: 'note',
			alt: '100 roubles note of the Transnistrian Republican Bank, 2007: Dimitrie Cantemir, writer and prince of Moldavia'
		}
	],
	'X-SOH': [
		{
			file: '5000 Somaliland Shillings.jpg',
			shape: 'note',
			alt: '5,000 shillings note of the Bank of Somaliland, Hargeysa, 2011'
		},
		{
			file: '50 USD in Somaliland Shillings.jpg',
			shape: 'note',
			alt: '500 shillings notes of Somaliland worth 50 US dollars, 2011'
		}
	],
	'X-INS': [
		{
			file: 'Baroda 1 rupee, 1892, value side (Museums Victoria 73547)',
			shape: 'coin',
			alt: 'Silver rupee of Sayajirao III of Baroda, 1892: “one rupee”, and a sword'
		}
	],
	// R-086, 2026-12-25
	'X-XWA': [
		{
			file: '5 dollar note, Colonial Bank, Barbados, 1902. On display at the British Museum in London.jpg',
			shape: 'note',
			alt: '5 dollars note of the Colonial Bank, Bridgetown, Barbados, 1902'
		}
	],
	'X-SVR': [
		{
			file: 'El Salvador 2 reales, 1835 (British Museum 1865,0612.48)',
			shape: 'coin',
			alt: 'Silver 2 reales of El Salvador, 1835: a volcano, and a column'
		}
	],
	'X-COB': [
		{
			file: 'Banco Nacional de la República de Colombia 50 centavos, 1886, proof (British Museum 1984,0605.1266)',
			shape: 'note',
			alt: '50 centavos note of the Banco Nacional de la República de Colombia, 1 September 1886, a printer’s proof'
		}
	],
	'X-AFR': [
		{
			file: 'Kabul silver rupee under the Durrani Shahs of Afghanistan 18th century.jpg',
			shape: 'coin',
			alt: 'Silver rupee of the Durrani shahs, Kabul, 1700s (in the British Museum)'
		},
		{
			file: 'Afghanistan 1 paisa, 1913–14 (British Museum 2005,1111.349)',
			shape: 'coin',
			alt: 'Brass paisa of Habibullah Khan, 1913–14, both sides, later pierced'
		}
	],
	// Both sides, with the emblem named: shown once, as history, beside a note on the regime (the user, 2026-12-25).
	'X-DER': [
		{ file: '1 Reichsmark 1925 VS.jpg', shape: 'coin', alt: '1 Reichsmark coin, 1925' },
		{
			file: '2ReichsMark.JPG',
			shape: 'coin',
			round: false,
			alt: '2 Reichsmark coin of Nazi Germany, 1938, both sides: Paul von Hindenburg; the eagle and swastika'
		}
	],
	'X-SKS': [
		{
			file: '50 Slovak Koruna 1944 front Jozef Tiso.png',
			shape: 'coin',
			alt: '50-koruna coin, 1944, with Jozef Tiso, president of the wartime Slovak Republic'
		}
	],
	// R-086, 2026-12-24
	'X-ARE': [
		{
			file: 'Argentina 1828 8 Escudos.jpg',
			shape: 'coin',
			alt: 'Gold 8 escudos of the Provinces of the Río de la Plata, La Rioja, 1828'
		},
		{
			file: 'Monnaie - Argentine, Ferdinand VII, 1-4 réal, La Rioxa - btv1b11346860j (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver quarter real of La Rioja, the castle side, dated by the library to 1800–1850 (Bibliothèque nationale de France)'
		}
	],
	'X-UAN': [
		{
			file: 'Billet russe.jpg',
			shape: 'note',
			alt: '1,000 karbovantsi note of Ukraine, issued in 1918–1919'
		},
		{
			file: '100karbovantsev1918 A.jpg',
			shape: 'note',
			alt: '100 karbovantsi note of the Ukrainian State, 1918'
		}
	],
	'X-LRL': [
		{
			file: '19century liberian dollar.jpg',
			shape: 'note',
			alt: '2 dollars note of the Republic of Liberia, 1880 (Library of Congress)'
		},
		{
			file: 'Liberian two-cent coin, 1862, reverse.jpg',
			shape: 'coin',
			crop: { x: 0.29, y: 0.19, width: 0.45, height: 0.6 },
			alt: 'Copper 2 cents of Liberia, 1862'
		},
		{
			file: 'Liberian one-cent coin, 1896, reverse.jpg',
			shape: 'coin',
			crop: { x: 0.32, y: 0.27, width: 0.36, height: 0.46 },
			alt: 'Bronze cent of Liberia, 1896'
		},
		{
			file: 'Liberian one-cent coin, 1847, obverse.jpg',
			shape: 'coin',
			crop: { x: 0.27, y: 0.3, width: 0.49, height: 0.38 },
			alt: 'Copper cent of Liberia, 1847'
		}
	],
	'X-VNO': [
		{
			file: 'Vietnam 5000 Dong 1953 Averse.jpg',
			shape: 'note',
			alt: '5,000 đồng note of the National Bank of Vietnam, 1953'
		},
		{
			file: '20 Đồng - North Vietnam (1951) 01.jpg',
			shape: 'note',
			alt: '20 đồng note of the National Bank of Vietnam, 1951'
		},
		{
			file: '10 Đồng - North Vietnam (1951) 01.jpg',
			shape: 'note',
			alt: '10 đồng note of the National Bank of Vietnam, 1951'
		}
	],
	'X-VNH': [
		{
			file: 'Vietnam 10 Dong 1958 Averse.jpg',
			shape: 'note',
			alt: '10 đồng note of North Vietnam, dated 1958, for the đồng of 1959'
		},
		{
			file: '5 Đồng - North Vietnam (1958) 01.jpg',
			shape: 'note',
			alt: '5 đồng note of North Vietnam, dated 1958, for the đồng of 1959'
		},
		{
			file: '2 Xu - North-Vietnam (1958) Art-Hanoi 01.jpg',
			shape: 'coin',
			alt: 'Aluminium 2 xu of North Vietnam, 1958'
		}
	],
	'X-ITF': [
		{
			file: 'Lucca und Piombo- Felix und Elisa - Münzkabinett, Berlin - 5505171.jpg',
			shape: 'coin',
			alt: 'Silver 5 franchi of Felice and Elisa of Lucca and Piombino, 1805–1808, both sides (Münzkabinett, Berlin)'
		}
	],
	'X-ITB': [
		{
			file: 'Monnaie - Italie, République de Lucques, Duetto, 1789, Lucques - btv1b113129953 (2 of 2).jpg',
			shape: 'coin',
			alt: 'Copper duetto of the Republic of Lucca, 1789'
		}
	],
	'X-NGM': [
		{
			file: 'ManillaOkhapos.JPG',
			shape: 'object',
			alt: 'Okpoho manillas of south-eastern Nigeria'
		}
	],
	'X-NFC': [
		{
			file: 'Codstamp.jpg',
			shape: 'object',
			alt: 'One-cent stamp of Newfoundland, 1932, captioned “Codfish, ‘Newfoundland Currency’”'
		},
		{
			file: 'FMIB 34059 Curing Cod at Newfoundland.jpeg',
			shape: 'object',
			trim: false,
			alt: 'Cod drying on wooden flakes across the harbour from St John’s, with women at work, an engraving of 1887'
		}
	],
	'X-MBV': [
		{
			file: "Hudson's Bay Company brass token set.jpg",
			shape: 'object',
			alt: 'Brass tokens of the Hudson’s Bay Company, one Made Beaver and its fractions, about 1854'
		},
		{
			file: 'Beaver skin.jpg',
			shape: 'object',
			alt: 'Beaver skin, photographed in 2008: a Made Beaver was the value of one prime skin'
		}
	],
	'X-RSM': [
		{
			file: 'Regno di serbia, Lazar Hrebeljanović, grosh slavico in argento, 1371-1389.jpg',
			shape: 'coin',
			alt: 'Silver dinar of Prince Lazar of Serbia, 1371–1389 (Numismatic Museum of Athens)'
		},
		{
			file: 'Srebrni novac despota Đurđa Brankovića.jpg',
			shape: 'coin',
			alt: 'Silver coin of Despot Đurađ Branković, Smederevo, 1427–1456, both sides (Smederevo Museum)'
		},
		{
			file: 'Stefanserbiandinar (FindID 442980).jpg',
			shape: 'coin',
			crop: { x: 0, y: 0, width: 1, height: 0.83 },
			alt: 'Silver dinar of Stefan Uroš II Milutin, 1282–1321, found in Northamptonshire'
		}
	],
	'X-XIK': [
		{
			file: 'M5 Ilkhan KhudabandaMohammedibnArghun 2dirhem 1 (8062728896).jpg',
			shape: 'coin',
			alt: 'Silver 2 dirhams of the Ilkhan Öljaitü, Mosul, AH 710 (1310–11), both sides'
		},
		{
			file: 'M4 Ilkhan GhazanMahmudIbnArghun dirhem 1 (8062723375).jpg',
			shape: 'coin',
			alt: 'Silver dirham of the Ilkhan Ghazan, AH 699 (1299–1300), a sixth of a dinar, both sides'
		},
		{
			file: 'Gold Dinar of Sulayman Khan, Hamadan, 740 H (1340).jpg',
			shape: 'coin',
			alt: 'Gold dinar of Sulayman Khan, Hamadan, 740 H (1340), a gold coin and not the silver dinar of account (American Numismatic Society)'
		}
	],
	'X-XGH': [
		{
			file: "Khanato dell'orda d'oro, Tokhtamysh khan, dirham in argento, 1380-1405.jpg",
			shape: 'coin',
			alt: 'Silver dang of Tokhtamysh, 1380–1405 (Numismatic Museum of Athens)'
		}
	],
	'X-CHZ': [
		{
			file: 'Zürich, Guldiner 1512 (CH-2088-6-ID3697) av.jpg',
			shape: 'coin',
			alt: 'Silver guldiner of Zurich, 1512 (Münzkabinett Winterthur)'
		},
		{
			file: 'Zürich, Taler 1723 (CH-2088-6-ID619) av.jpg',
			shape: 'coin',
			alt: 'Silver thaler of Zurich, 1723 (Münzkabinett Winterthur)'
		},
		{
			file: '40 Batz of Zurich 1813.png',
			shape: 'coin',
			alt: 'Silver 40 batzen of the canton of Zurich, 1813, both sides'
		}
	],
	'X-AOZ': [
		{
			file: 'Olive shell of Angola, side view (iNaturalist, jf_26)',
			shape: 'object',
			alt: 'Olive shell of the coast of Angola, photographed there'
		}
	],
	'X-RUV': [
		{
			file: 'Russia-High Command of Armed Forces of South Russia-1920-Banknote-500-Obverse.png',
			shape: 'note',
			alt: '500 roubles note of the High Command of the Armed Forces of South Russia, 1920'
		},
		{
			file: 'Armed Forces of South Russia General Wrangel 100 rubles Treasury note (1920) - Lyuban Museum.jpg',
			shape: 'note',
			alt: '100 roubles note of General Wrangel’s government, 1920'
		},
		{
			file: 'Armed Forces of South Russia 10000 rubles treasury note (1919) - Lyuban Museum.jpg',
			shape: 'note',
			alt: '10,000 roubles note of the Armed Forces of South Russia, 1919'
		}
	],
	'X-NGB': [
		{
			file: 'Biafran 2½ shilling coin from 1969 of aluminium II..JPG',
			shape: 'coin',
			alt: '2½ shillings coin of the Republic of Biafra, 1969, the other side: a palm and a rising sun'
		}
	],
	'X-RUF': [
		{
			file: '3 roubles Far Eastern Republic front.png',
			shape: 'note',
			alt: '3 roubles note of the Far Eastern Republic, 1920, with its arms: a sheaf, an anchor and a pick'
		}
	],
	'X-RUP': [
		{
			file: '100 rubles bill of the Far East provisional government,1920,Japan.jpg',
			shape: 'note',
			alt: '100 roubles note of the Provisional Government of the Far East, 1920'
		}
	],
	'X-DEN': [
		{
			file: 'Hanover 2/3 thaler, 1801, head side (Münzkabinett Berlin, 18213937)',
			shape: 'coin',
			alt: 'Silver ⅔ thaler of George III of Hanover, 1801'
		},
		{
			file: '1754 Johann Wilhelm Schlemm Münze Clausthal Zweidrittel Taler = 24 Mariengroschen = Gulden, König Georg II. von Großbritannien, Niedersächsisches Landesmuseum Hannover, Münzkabinett, Kulturerbe Niedersachsen.jpg',
			shape: 'coin',
			alt: 'Silver ⅔ thaler of George II of Hanover, Clausthal, 1754'
		},
		{
			file: 'Calenberg 2/3 thaler, 1679 (Münzkabinett Berlin, 18264692)',
			shape: 'coin',
			alt: 'Silver ⅔ thaler of Johann Friedrich of Calenberg, 1679'
		}
	],
	'X-JPS': [
		{
			file: 'Twee mensen maken rijstbalen, Japan Making The Rice Bales (titel op object), RP-F-F13104.jpg',
			shape: 'object',
			alt: 'Making rice bales in Japan, 1900–1907, some decades after the stipends ended (Rijksmuseum)'
		}
	],
	'X-ISV': [
		{
			file: 'Icelandic vaðmál from Laufásbær (National Museum of Iceland, 2000-32-13)',
			shape: 'object',
			alt: 'Piece of Icelandic vaðmál, 6.5 cm across, undated, dug up at the turf farm of Laufásbær, both sides. The numbers mark where a study measured its colour (National Museum of Iceland)'
		},
		{
			file: 'Two samples of vadmal (Upplandsmuseet, UM32776)',
			shape: 'object',
			alt: 'Two samples of vadmal, the Nordic woollen cloth, from Sweden (Upplandsmuseet)'
		}
	],
	'X-VAT': [
		{
			file: 'Virginia tobacco note, 1,000 pounds, 1780 (Newman 1976, p. 95)',
			shape: 'note',
			alt: 'A note of Virginia’s Treasurer, 25 July 1780, for 1,000 pounds of “nett inspected tobacco”, payable to a soldier at the end of his enlistment'
		},
		{
			file: 'Virginia tobacco warehouse note, Dixon’s Warehouse, 1795 (Library of Virginia)',
			shape: 'note',
			alt: 'A later tobacco inspectors’ note, from Dixon’s Warehouse on the Rappahannock, 8 August 1795: one hogshead of 994 pounds net, to be delivered to Joseph Smith “or his order”'
		},
		{
			file: 'The form of a tobacco receipt, Virginia act of 1764 (Acts of Assembly, 1769, p. 433)',
			shape: 'object',
			alt: 'The wording Virginia’s law of 1764 set for tobacco receipts, “current in all Tobacco Payments”, printed at Williamsburg in 1769'
		},
		{
			file: 'Map of Virginia and Maryland by Fry and Jefferson, 1775, its title scene (NYPL 434595)',
			shape: 'object',
			alt: 'Tobacco and its casks on a wharf, with enslaved people at work, from the title of a map of Virginia and Maryland printed in 1775'
		}
	],
	'X-MDT': [
		{
			file: 'Maryland tobacco bond, 19 December 1744 (Colonial Williamsburg 2020-1)',
			shape: 'object',
			trim: false,
			alt: 'A bond of 19 December 1744, in which Thomas Gittings, a planter of Prince George’s County, promises to pay 1,213 pounds of tobacco'
		},
		{
			file: 'Dues payable in inspectors’ notes, Maryland act of 1763 (Bacon’s Laws, 1765)',
			shape: 'object',
			alt: 'Maryland’s law of 1763 on paying levies, church dues and fees in tobacco inspectors’ notes, printed at Annapolis in 1765'
		}
	],
	'X-MNZ': [
		{
			file: 'Danzan dollar, 1 dollar, 1921, front (Bank of Mongolia)',
			shape: 'note',
			alt: '1 dollar of Mongolia, 1921, a “Danzan dollar”: printed in Soviet Russia for the People’s Government but never issued'
		},
		{
			file: 'Danzan dollar, 3 dollars, 1921, front (Bank of Mongolia)',
			shape: 'note',
			alt: '3 dollars of Mongolia, 1921, printed in Soviet Russia but never issued'
		},
		{
			file: 'Danzan dollar, 5 dollars, 1921, front (Bank of Mongolia)',
			shape: 'note',
			alt: '5 dollars of Mongolia, 1921, printed in Soviet Russia but never issued'
		},
		{
			file: 'Danzan dollar, 10 dollars, 1921, front (Bank of Mongolia)',
			shape: 'note',
			alt: '10 dollars of Mongolia, 1921, printed in Soviet Russia but never issued'
		},
		{
			file: 'Danzan dollar, 25 dollars, 1921, front (Bank of Mongolia)',
			shape: 'note',
			alt: '25 dollars of Mongolia, 1921, printed in Soviet Russia but never issued'
		},
		{
			file: 'Danzan dollar, 50 cents, 1921, front (Bank of Mongolia)',
			shape: 'note',
			alt: '50 cents of Mongolia, 1921, printed in Soviet Russia but never issued'
		}
	],
	'X-MAF': [
		{
			file: 'Coin MA 2 Falus 1857 Reverse.jpg',
			shape: 'coin',
			alt: 'Copper 2 falus of Morocco, 1857, the side with the mint, Fez, and the date'
		},
		{
			file: 'Fulusmünze Av.JPG',
			shape: 'coin',
			alt: 'Copper falus of Morocco, 1871'
		},
		{
			file: 'Moroccan 4 Falus Coin (AH 1290).jpg',
			shape: 'coin',
			alt: 'Copper 4 falus of Morocco, Fes, AH 1290 (1873–74), both sides'
		}
	],
	'X-MAM': [
		{
			file: 'Moroccan silver mithqal, Marrakesh, AH 1190, front (ANS 1917.215.2632)',
			shape: 'coin',
			alt: 'Silver mithqal of Morocco, 27.9 g, struck at Marrakesh, AH 1190 (1776–77) (American Numismatic Society)'
		},
		{
			file: 'Coins of Sidi Mohammed ben Abdallah 1760 1767 minted in Essaouira.jpg',
			shape: 'coin',
			crop: { x: 0.06, y: 0.13, width: 0.385, height: 0.73 },
			trim: false,
			alt: 'Coin of Sidi Mohammed ben Abdallah, Essaouira, AH 1189 (1775–76)'
		}
	],
	// R-129
	'X-NFP': [
		{
			file: 'Commerical Bank of Newfoundland 1 Pound.png',
			shape: 'note',
			alt: '1 pound note of the Commercial Bank of Newfoundland'
		}
	],
	'X-VEP': [
		{
			file: '5 Reales de Peso Fuerte (Bamba) 1858.jpg',
			shape: 'coin',
			alt: 'Silver 5 reales of Venezuela, 1858, half a peso fuerte'
		},
		{
			file: '1 Real de Peso Fuerte 1858.jpg',
			shape: 'coin',
			alt: 'Silver real of Venezuela, 1858, a tenth of a peso fuerte'
		}
	],
	'X-BMP': [
		{
			file: '1941 £5 brown Bermuda banknote.jpg',
			shape: 'note',
			alt: '5 pounds note of the Bermuda Government, 1941'
		}
	],
	'X-CWG': [
		{
			file: 'Moneda de Curaçao 1944 000.jpg',
			shape: 'coin',
			alt: 'Tenth of a gulden of Curaçao, 1944'
		}
	],
	'X-PEI': [
		{
			file: 'Billetes de 100 Incas Anv.png',
			shape: 'note',
			alt: '100 incas note of Peru'
		},
		{
			file: '5 pesetas 1880 rev.jpg',
			shape: 'coin',
			alt: 'Silver 5 pesetas of Peru, 1880, struck for the inca'
		}
	],
	'X-PEL': [
		{
			file: 'Reverso libra oro 1918.jpg',
			shape: 'coin',
			alt: 'Back of the gold libra of Peru, 1918'
		}
	],
	'X-DOS': [
		{
			file: '2 y medio centavos.jpg',
			shape: 'coin',
			alt: '2½ centavos of the Dominican Republic, 1877'
		},
		{
			file: '5 centavos 1877.jpg',
			shape: 'coin',
			alt: '5 centavos of the Dominican Republic, 1877'
		}
	],
	'X-DOR': [
		{
			file: 'Cuarto de Real 1844.jpg',
			shape: 'coin',
			alt: 'Quarter real of the Dominican Republic, 1844'
		},
		{
			file: 'Cuarto de Real 1848.jpg',
			shape: 'coin',
			alt: 'Quarter real of the Dominican Republic, 1848'
		}
	],
	'X-PEP': [
		{
			file: 'Monnaie - Pérou, Cuzco, République, 8 réaux, 1831 - btv1b11346943f (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver 8 reales of Peru, Cuzco, 1831 (Bibliothèque nationale de France)'
		},
		{
			file: 'Monnaie - Pérou, Cuzco, République, 8 réaux, 1838 - btv1b11346945b (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver 8 reales of South Peru, Cuzco, 1838 (Bibliothèque nationale de France)'
		},
		{
			file: 'Monnaie - Pérou, République, 1 réal, 1860 - btv1b113468773 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver 1 real of Peru, 1860 (Bibliothèque nationale de France)'
		}
	],
	'X-AUC': [
		{
			file: 'Holey dollar coinage NSW 1813 a128577 03.jpg',
			shape: 'coin',
			alt: 'Dump of New South Wales, 1813: the crown'
		},
		{
			file: 'Holey dollar coinage NSW 1813 a128577 04.jpg',
			shape: 'coin',
			alt: 'Dump of New South Wales, 1813: “Fifteen pence”'
		}
	],
	'X-NSD': [
		{
			file: 'NOVA SCOTIA, VICTORIA, 1861 -ONE CENT b - Flickr - woody1778a.jpg',
			shape: 'coin',
			alt: 'Queen Victoria on the 1 cent of Nova Scotia, 1861'
		}
	],
	// R-124
	'X-UZV': [
		{
			file: 'Inaqids (Khanate of Khiva). Qutlugh Murad. AH 1271-1272 AD 1856. AV Half Tilla (17mm, 2.22 g, 5h). Khwarezm mint. Dated AH 1271 (AD 1856).jpg',
			shape: 'coin',
			crop: 'left',
			alt: 'Gold half tilla of Qutlugh Murad Khan, Khiva, 1271 AH (about 1855), a coin worth several silver tenga'
		}
	],
	'X-VNQ': [
		{
			file: '6van TuDuc Hanoi 1ar85 (8561828944).jpg',
			shape: 'coin',
			crop: 'left',
			alt: 'Cash coin of the Tự Đức emperor (1848–1883), Hanoi mint'
		}
	],
	// R-119
	SAR: [
		{
			file: '1 Riyal - Abd al-Azīz Saudi Arabia 1935.png',
			shape: 'coin',
			crop: 'left',
			alt: 'Silver riyal of King Abdulaziz, 1935'
		}
	],
	'X-KRJ': [
		{
			file: 'Sangpyeong Tongbo (常平通寶) – All denominations (一文, 二文, 五文, 百文) 01.jpg',
			shape: 'object',
			alt: 'Sangpyeong Tongbo cash coins of 1, 2, 5 and 100 mun'
		}
	],
	'X-KRW': [
		{
			file: 'Korea 1907 20 Won.jpg',
			shape: 'coin',
			crop: { x: 0.5, y: 0, width: 0.5, height: 1 },
			alt: 'Gold 20 won of the Korean Empire, 1907'
		}
	],
	// R-122
	'X-ITO': [
		{
			file: 'INC-435-a Тридцать тари Сицилия Фердинанд III 1793 г. (аверс).png',
			shape: 'coin',
			alt: 'The other side of the silver onza of 1793: Ferdinand III, and “T. 30” for its value'
		}
	],
	'X-MEP': [
		{
			file: '20Perper(Montenegro).jpg',
			shape: 'note',
			alt: '20 perpera treasury note of the Kingdom of Montenegro, 1914'
		}
	],
	// R-120
	'X-PLD': [
		{
			file: 'DAN-63-Bank von Danzig-20 Gulden (1937) (cropped).jpg',
			shape: 'note',
			alt: '20 gulden note of the Bank of Danzig, 1937'
		}
	],
	'X-PLT': [
		{
			file: 'Deutscher Orden- Winrich von Kniprode - Münzkabinett, Berlin - 5534712.jpg',
			shape: 'coin',
			alt: 'Halbschoter of the Teutonic Order, from about 1360–1370: 48 made a mark'
		}
	],
	'X-XAM': [
		{
			file: 'Monnaies almoravide, 1056-1145.jpg',
			shape: 'object',
			alt: 'Seven Almoravid coins in a museum at Algiers, 1056–1145'
		}
	],
	'X-ITR': [
		{
			file: '100 Scudi pontifici, banconota.jpg',
			shape: 'note',
			alt: 'Treasury bond for 100 scudi of the Papal States, 1848'
		}
	],
	'X-ITS': [
		{
			file: '20 Lire CAlberto 1849.jpg',
			shape: 'coin',
			alt: 'Gold 20 lire of Charles Albert, 1849'
		}
	],
	'X-ITV': [
		{
			file: 'Scudo nuovo da 6 lire, 1824.jpg',
			shape: 'coin',
			alt: 'Silver scudo of 6 lire of Francis I, 1824'
		}
	],
	'X-MTS': [
		{
			file: '2 Scudi di Ramon Despuig.jpg',
			shape: 'coin',
			alt: 'Silver 2 scudi of Grand Master Despuig, Malta, 1738'
		}
	],
	// Currencies whose only picture was a flag: their notes and coins, found by hand on Commons.
	ADP: [
		{
			file: 'PessetaAndorrana.JPG',
			shape: 'note',
			alt: '10 pessetes note of the General Council of the Valleys of Andorra, 1936'
		},
		{
			file: 'Spain 100 pesetas note, 1970 (Flickr, FaceMePLS)',
			shape: 'note',
			alt: "Spanish 100 pesetas note, 1970: Andorra used Spain's money"
		}
	],
	AOA: [
		{
			file: 'Angolan kwanza.jpg',
			shape: 'object',
			alt: 'Kwanza coins: 10 and 50 cêntimos, 1, 2 and 5 kwanzas'
		},
		{
			file: 'Bank note of 50 Angolan kwanzas.jpg',
			shape: 'note',
			alt: '50 kwanzas note, 1999'
		}
	],
	AWG: [
		{ file: 'Aruba Florin munt.jpg', shape: 'coin', alt: 'Aruban 1 florin coin, 1998' },
		{ file: 'Aruba Florin kop.jpg', shape: 'coin', alt: 'Aruban 1 florin coin: Queen Beatrix' },
		{
			file: '2019 Obverse 10 Florin.jpg',
			shape: 'note',
			alt: '10 florin note of the 2019 series'
		}
	],
	BAM: [
		{
			file: '10 KM lice 1998 FBiH (BiH).jpg',
			shape: 'note',
			alt: '10 convertible marks note of the Central Bank of Bosnia and Herzegovina, 1998 (specimen)'
		},
		{
			file: '100 KM lice 1998 FBiH (BiH).jpg',
			shape: 'note',
			alt: '100 convertible marks note, 1998 (specimen)'
		},
		{
			file: '5 Feninga avers (BiH).png',
			shape: 'coin',
			alt: '5 fening coin, 2006'
		}
	],
	CVE: [
		{
			file: '10 Centavos - Banco Nacional Ultramarine (1914) Bisco5 01.jpg',
			shape: 'note',
			alt: '10 centavos of the Banco Nacional Ultramarino, 1914, a Mozambique note overprinted for Cape Verde'
		}
	],
	EEK: [
		{
			file: '100EstonianKrooni 01.JPG',
			shape: 'note',
			alt: '100 krooni note of the Bank of Estonia, with Lydia Koidula'
		},
		{ file: 'Eesti kroonid..jpg', shape: 'note', alt: '2, 10 and 25 krooni notes' }
	],
	ETB: [
		{
			file: 'ETHW2020-010o.jpg',
			shape: 'note',
			alt: '10 birr note of the National Bank of Ethiopia, 2020'
		},
		{ file: 'ETHW2020-200o.jpg', shape: 'note', alt: '200 birr note, 2020' },
		{
			file: '1966EthiopianBIrrKokaDam.JPG',
			shape: 'note',
			alt: '50 Ethiopian dollars note of the National Bank of Ethiopia, 1966: Haile Selassie and the Koka Dam'
		}
	],
	GHS: [
		{ file: '1 Cedi Münze 2007 B001.png', shape: 'coin', alt: '1 cedi coin, 2007' },
		{ file: '50 Cedi 2012 001.png', shape: 'note', alt: '50 cedis note, 2012' },
		{
			file: 'Ghana Cedi banknotes.jpg',
			shape: 'note',
			alt: 'Notes of the Ghana cedi of 2007'
		}
	],
	KYD: [
		{ file: '2 dollar Cayman 1975.png', shape: 'coin', alt: 'Cayman Islands 2 dollar coin, 1975' },
		{
			file: '5 Dollars - Elizabeth II Christopher Columbus 1988.png',
			shape: 'coin',
			alt: "Cayman Islands 5 dollar coin, 1988, for Columbus's voyage"
		}
	],
	MCF: [
		{
			file: 'Monnaie - Monaco, Rainier III & Grace Kelly, 10 francs, 1966 - btv1b11333433s (1 of 2).jpg',
			shape: 'coin',
			alt: 'Monaco 10 francs, 1966: Rainier III and Grace (Bibliothèque nationale de France)'
		},
		{ file: 'Monaco 100fr 1997 av.jpg', shape: 'coin', alt: 'Monaco 100 francs, 1997' }
	],
	MRU: [
		{
			file: '20o18.jpg',
			shape: 'coin',
			round: false,
			alt: '20 ouguiya coin, 2018'
		},
		{
			file: 'Ouguiya 2018 Bildseiten.jpg',
			shape: 'coin',
			round: false,
			alt: 'Ouguiya coins of 2018'
		},
		{
			file: '100 Mauritania Ouguiya observe.jpg',
			shape: 'note',
			alt: '100 ouguiya note, 2017'
		}
	],
	QAR: [
		{ file: 'QAT001.JPG', shape: 'coin', alt: '50 dirhams coin of the State of Qatar, 1973' },
		{
			file: 'خطوط العملة القطرية بريشة عبيدة البنكي.jpg',
			shape: 'object',
			alt: 'Calligraphy by Obaida Al-Banki for the fifth issue of notes, 2020: “Qatar Central Bank”, “five riyals”'
		}
	],
	RWF: [
		{ file: '100frw.png', shape: 'coin', alt: 'Rwandan 100 francs coin, 2007' },
		{ file: 'العمله 583.jpg', shape: 'note', alt: '500 francs note of the National Bank of Rwanda' }
	],
	SHP: [
		{
			file: 'Saint Helena - 1984 £1 - Sooty Tern - Reverse.jpg',
			shape: 'coin',
			alt: 'St Helena £1 coin, 1984: sooty terns'
		},
		{
			file: 'Saint Helena - 25p - 1973 Tercentenary.jpg',
			shape: 'coin',
			alt: 'St Helena 25 pence, 1973, for the tercentenary'
		},
		{
			file: 'St helena£1.JPG',
			shape: 'coin',
			alt: '£1 coin'
		}
	],
	TWD: [
		{
			file: 'Taiwan (Republic of China) 1949 bank note - 10 new Taiwan dollars (front).jpg',
			shape: 'note',
			alt: '10 new Taiwan dollars note of the Bank of Taiwan, 1949'
		},
		{
			file: 'Taiwan 1954 bank note - 1 new Taiwan dollar (front).jpg',
			shape: 'note',
			alt: '1 new Taiwan dollar note, 1954'
		},
		{ file: 'Taiwan-1Yuan-1973.jpg', shape: 'coin', alt: 'New Taiwan 1 dollar coin, 1973' },
		{
			file: 'New Taiwan dollar 100 note of 2001, front (Central Bank of the Republic of China (Taiwan) currency museum)',
			shape: 'note',
			alt: '100 dollars note, 2001'
		}
	],
	UYU: [
		{
			file: 'Carpincho – Anverso.png',
			shape: 'coin',
			alt: 'Uruguayan 1 peso coin, 2019 (the capybara series): the arms'
		},
		{
			file: 'Puma – Anverso.png',
			shape: 'coin',
			alt: 'Uruguayan 10 pesos coin, 2014 (the puma series): the arms'
		}
	],
	XCD: [
		{
			file: '2000 Eastern Caribbean dollar (5106285076).jpg',
			shape: 'coin',
			alt: 'East Caribbean 1 dollar coin, 2000'
		},
		{
			file: 'East-Caribbean-5dollar-banknote.035.JPG',
			shape: 'note',
			alt: 'East Caribbean Central Bank 5 dollar note'
		}
	],
	'X-VNL': [
		{ file: '50 Đồng - Việt Cộng (1968) 01.jpg', shape: 'note', alt: '50 đồng note, dated 1968' },
		{ file: '5 Đồng - Việt Cộng (1968) 01.jpg', shape: 'note', alt: '5 đồng note, dated 1968' },
		{ file: '2 Đồng - Việt Cộng (1968) 01.jpg', shape: 'note', alt: '2 đồng note, dated 1968' },
		{ file: '50 Xu - Việt Cộng (1968) 01.jpg', shape: 'note', alt: '50 xu note, dated 1968' }
	],
	'X-IEO': [
		{
			file: 'IRELAND, GEORGE III 1805 -ONE PENNY a - Flickr - woody1778a.jpg',
			shape: 'coin',
			alt: 'Irish penny of George III, 1805, as worn in circulation'
		},
		{
			file: '62cdd2f7394d34.03999185-original.jpg',
			shape: 'coin',
			alt: 'Irish halfpenny of George II, 1744: the crowned harp'
		}
	],
	'X-CAP': [
		{
			file: '1857 Bank of Upper Canada Half-Penny Token obv.jpg',
			shape: 'coin',
			alt: 'Halfpenny token of the Bank of Upper Canada, 1857'
		},
		{
			file: '5 Dollars (25 Shillings), Bank of Montreal, 1852 - Bank of Montréal Museum - Bank of Montreal, Main Montreal Branch - 119, rue Saint-Jacques, Montreal, Quebec, Canada - DSC08441.jpg',
			shape: 'note',
			alt: 'Bank of Montreal note for 5 dollars, “Twenty-five Shillings”, 1852'
		},
		{
			file: 'Deux piastres de la Banque Molson - 1853.jpg',
			shape: 'note',
			alt: 'Molsons Bank note for 2 dollars, “Ten Shillings”, Montreal, 1853'
		},
		{
			file: 'Canada $2 banknote proof, 1818.jpg',
			shape: 'note',
			alt: 'Proof of a Montreal Bank note for 2 dollars, 1818'
		},
		{
			file: '3 Dollars, Bank of Upper Canada, 1820 - Bank of Montréal Museum - Bank of Montreal, Main Montreal Branch - 119, rue Saint-Jacques, Montreal, Quebec, Canada - DSC08410.jpg',
			shape: 'note',
			alt: 'Bank of Upper Canada note for 3 dollars, 1820'
		},
		{
			file: 'Lower Canada, 1 bouquet sous 1835, Bank of Montreal.jpg',
			shape: 'coin',
			alt: 'Bank of Montreal “bouquet” sou token, Lower Canada, 1835'
		}
	],
	// Most Merovingian gold was struck as tremisses, a third of the solidus.
	'X-XMS': [
		{
			file: "Tiers de sou mérovingien au nom d'Aigobertus, 640-650, NM3005.jpg",
			shape: 'coin',
			alt: 'Tremissis (a third of a solidus) in the name of Aigobertus, 640–650 (Musée Carnavalet)'
		},
		{
			file: 'Frankish gold Tremissis issued by minter Madelinus Dorestad the Netherlands mid 600s.jpg',
			shape: 'coin',
			alt: 'Gold tremissis of the moneyer Madelinus, Dorestad, mid-7th century (Metropolitan Museum of Art)'
		},
		{
			file: 'N early-medieval gold Merovingian tremissis (c.580-670) minted at Quentovic (France) by Dagulfus (FindID 817052).jpg',
			shape: 'coin',
			alt: 'Gold tremissis of the moneyer Dagulfus, Quentovic, about 580–670, found in Kent'
		}
	],
	'X-XBT': [
		{
			file: 'Stavraton of Manuel II.jpg',
			shape: 'coin',
			alt: 'Stavraton of Manuel II, 1403–1425: Christ, and the emperor'
		},
		{ file: 'Stavraton of John VIII.jpg', shape: 'coin', alt: 'Stavraton of John VIII, 1425–1448' },
		{
			file: 'Silver stavraton of Constantine XI.png',
			shape: 'coin',
			alt: 'Stavraton of Constantine XI, the last emperor, 1449–1453 (Dumbarton Oaks)'
		}
	],
	'X-JPM': [
		{
			file: 'Keicho-chogin2.jpg',
			shape: 'coin',
			round: false,
			alt: 'Keichō chōgin, a larger cast piece of silver passed by weight, from 1601'
		},
		{
			file: '1monme-gin&zeni.jpg',
			shape: 'coin',
			round: false,
			alt: "A one-monme Keichō mameitagin (3.77 g) beside a Kan'ei Tsūhō copper coin of nearly the same weight (3.74 g)"
		},
		{
			file: 'Genbun-mameitagin.jpg',
			shape: 'coin',
			round: false,
			alt: 'Genbun mameitagin, small silver pieces of 1736 on, used to make up a weight'
		},
		{
			file: 'Tenpo-mameitagin.jpg',
			shape: 'coin',
			round: false,
			alt: 'Tenpō mameitagin, small silver pieces of 1837 on'
		}
	],
	'X-CNW': [
		{
			file: 'Wǔ Zhū (五銖) or 5 Zhu coin (Obverse).jpg',
			shape: 'coin',
			alt: 'Wu Zhu cash coin of the Han dynasty, the type first cast in 118 BCE'
		},
		{
			file: 'String of 200 Cash Coins - Northern Song Dynasty - Scott Semans.jpg',
			shape: 'object',
			alt: 'A string of 200 cash coins of the Northern Song dynasty'
		},
		{
			file: 'Coin. Qing Dynasty. Qianlong Tongbao. 1 cash. Bao Quan.jpg',
			shape: 'coin',
			alt: 'Qianlong Tongbao 1 cash coin of the Qing dynasty (1736–1795), Board of Revenue mint'
		},
		{
			file: '281 S-1137 Ming, Taizu (Hongwu), 1368-1398, 22.5mm.jpg',
			shape: 'coin',
			alt: 'Hongwu Tongbao cash coin of the Ming dynasty, from 1368'
		},
		{
			file: 'Eiraku-Tsuho.jpg',
			shape: 'coin',
			alt: 'Yongle Tongbao cash coin of the Ming dynasty, from 1408'
		},
		{
			file: 'S291 Xin huoquan (7157270308).jpg',
			shape: 'coin',
			alt: "Huoquan coin of Wang Mang's Xin dynasty, from 14 CE"
		},
		{
			file: 'S514 WuZhu HanEst 184 (6986320400).jpg',
			shape: 'coin',
			alt: 'Wuzhu coin of the Eastern Han dynasty, 184 CE'
		},
		{
			file: 'S407 Qianyuan SuZong (7243234232).jpg',
			shape: 'coin',
			alt: 'Qianyuan Zhongbao cash coin of Emperor Suzong of Tang, from 758'
		},
		{
			file: '118 S-414 WuDai, Later Zhou, 951-960, Shizong 954-959, 24mm.jpg',
			shape: 'coin',
			alt: 'Zhouyuan Tongbao cash coin of the Later Zhou, 955–959'
		},
		{
			file: '139 S-471 Zhenzong, 997-1022, 1004-1008, 24mm.jpg',
			shape: 'coin',
			alt: 'Jingde Yuanbao cash coin of Emperor Zhenzong of Song, 1004–1008'
		},
		{
			file: '285 S-1181 Ming, Shizong, 1521-1567, 25.5mm.jpg',
			shape: 'coin',
			alt: 'Jiajing Tongbao cash coin of the Ming dynasty, 1527 on'
		},
		{
			file: 'Qing Xian Feng obverse.jpg',
			shape: 'coin',
			alt: 'Cash coins of the Xianfeng reign of the Qing dynasty, 1851–1861'
		},
		{
			file: '210 S-621 Huizong, 1100-1125, 1102-1107, 34mm.jpg',
			shape: 'coin',
			alt: 'Chongning Tongbao 10-cash coin of Emperor Huizong of Song, 1102–1107'
		},
		{
			file: '260 S-1024 Lizong, 1225-1264, 1252-1258, 29mm.jpg',
			shape: 'coin',
			alt: 'Cash coin of Emperor Lizong of Southern Song, 1252–1258'
		},
		{
			file: '090 S-223 Liang Wuzhu, Wudi, 502-549 AD, 24.5mm.jpg',
			shape: 'coin',
			alt: 'Wuzhu coin of Emperor Wu of Liang, 502–549'
		},
		{
			file: 'S475 Kaiyuan HuiChang (7256102580).jpg',
			shape: 'coin',
			alt: 'Huichang Kaiyuan Tongbao cash coin of the Tang dynasty, 845'
		},
		{
			file: 'Kangxi Tongbao. Bao Yuan. Flickr 9066569084.jpg',
			shape: 'coin',
			alt: 'Kangxi Tongbao cash coin of the Qing dynasty, Board of Revenue mint, 1662–1722'
		},
		{
			file: 'Feng Huo (豐貨) - Later Zhao Kingdom - Scott Semans 01.jpg',
			shape: 'coin',
			alt: 'Feng Huo cash coins of the Later Zhao kingdom, 319–351'
		},
		{
			file: 'Xiao Jian - Si Zhu (孝建 - 四銖) - Southern Song Dynasty (420 - 479) - Scott Semans.jpg',
			shape: 'coin',
			alt: 'Xiao Jian four-zhu coin of the Liu Song dynasty, 454'
		}
	],
	'X-CNL': [
		{
			file: 'Silver ingot of Nanhai county, 1798 (National Museum of History, Taipei, 83-02755)',
			shape: 'object',
			alt: 'Silver ingot of 358 g, about 10 taels, cast for the taxes of Nanhai county, Guangdong, in 1798 (National Museum of History, Taipei)'
		},
		{
			file: 'Chinese silver ingot, 17th century (British Museum 1993,0638.2)',
			shape: 'object',
			alt: 'Silver ingot of 211 g, 1600s, both sides, made in China from American silver'
		},
		{
			file: 'Qing Silver Sycee (10129470344).jpg',
			shape: 'object',
			alt: 'Silver sycee ingot of the Qing dynasty'
		},
		{
			file: 'Silver Ingots of the Qing Dynasty.jpg',
			shape: 'object',
			alt: 'Silver ingots of the Qing dynasty, in a museum display'
		},
		{
			file: '清四川“荣兴楼”十两银锭.jpg',
			shape: 'object',
			alt: 'Ten-tael silver ingot of Sichuan, Qing dynasty'
		}
	],
	'X-FRA': [
		{
			file: 'Assignat 25 sols.jpg',
			shape: 'note',
			alt: 'Assignat of 25 sols, 1792'
		},
		{
			file: 'FRA-A50-Domaines Nationaux-5 livres (1791).jpg',
			shape: 'note',
			alt: 'Assignat of 5 livres, 1791'
		},
		{
			file: 'FRA-A39-Domaines Nationaux-100 livres (1790).jpg',
			shape: 'note',
			alt: 'Assignat of 100 livres, 1790'
		}
	],
	'X-FRM': [
		{
			file: 'Mandat territorial de 5 francs, 2eme émission, série 534, 28 Ventôse an 4, GB159.jpg',
			shape: 'note',
			alt: 'Mandat territorial of 5 francs, 1796'
		},
		{
			file: 'FRA-A83a-Mandats Territoriaux-25 Francs (1796).jpg',
			shape: 'note',
			alt: 'Promesse de mandat territorial of 25 francs, 1796'
		},
		{
			file: 'Promesse de mandat territorial de 500 francs, n°974, 28 ventôse an 4, GB164.jpg',
			shape: 'note',
			alt: 'Promesse de mandat territorial of 500 francs, 1796'
		}
	],
	'X-SUA': [
		{
			file: 'Государственный денежный знак 50 рублей образца 1922 года front.jpg',
			shape: 'note',
			alt: '50 roubles note, 1922'
		},
		{
			file: 'RSFSR 25 Rubles State Currency Note obverse (1922) - Lyuban Museum.jpg',
			shape: 'note',
			alt: '25 roubles note, 1922'
		}
	],
	'X-SUC': [
		{
			file: 'Государственный денежный знак 500 рублей образца 1923 года front.jpg',
			shape: 'note',
			alt: '500 roubles note, 1923'
		},
		{
			file: '100 рублей РСФСР 1923 года. Аверс--moneymuseum-by.jpg',
			shape: 'note',
			alt: '100 roubles note, 1923'
		},
		{
			file: '1 рубль РСФСР 1923 года. Аверс--moneymuseum-by.jpg',
			shape: 'note',
			alt: '1 rouble note, 1923'
		}
	],
	'X-SUD': [
		{
			file: 'Chervonetz 1922.jpg',
			shape: 'note',
			alt: '1 chervonets note of the State Bank, 1922'
		}
	],
	'X-CZB': [
		{
			file: 'BOH&MOR-16-Protectorate of Bohemia and Moravia-5000 Korun (1943).jpg',
			shape: 'note',
			alt: '5,000 korun note, 1943'
		},
		{
			file: 'BOH&MOR-7a-Protectorate of Bohemia and Moravia-100 Korun (1940).jpg',
			shape: 'note',
			alt: '100 korun note, 1940'
		},
		{
			file: '1 Krone BM1940.jpg',
			shape: 'note',
			alt: '1 koruna note, 1940'
		}
	],
	OMR: [
		{
			file: 'Omani Rial 2025 Polymer (Obverse).jpg',
			shape: 'note',
			alt: '1 rial polymer note of 2025'
		},
		{
			file: '10 Omani Rial (Obverse).jpg',
			shape: 'note',
			alt: '10 rials note'
		},
		{
			file: '1 rial de Oman.jpg',
			shape: 'note',
			alt: '1 rial note'
		}
	],
	'X-RSO': [
		{
			file: 'Serbian National Bank 100 dinara, 1941 (KENOM 387684)',
			shape: 'note',
			alt: '100 dinara note of the Serbian National Bank, 1941, a Yugoslav note overprinted'
		}
	],
	'X-EAF': [
		{
			file: 'Specimen florin, British East Africa, 1920, reverse (Museums Victoria 77295)',
			shape: 'coin',
			alt: 'Specimen 1 florin coin, 1920'
		}
	],
	'X-MAR': [
		{
			file: 'Dirham of Hassan I of Morocco, 1299 AH (KENOM 179465)',
			shape: 'coin',
			alt: 'Silver dirham of Hassan I, a tenth of a rial, struck in Paris in 1299 AH (1881–1882)'
		},
		{
			file: 'Half dirham of Hassan I of Morocco, 1310 AH (KENOM 179477)',
			shape: 'coin',
			alt: 'Silver half dirham of Hassan I, a twentieth of a rial, struck in Paris in 1310 AH (1892–1893)'
		}
	],
	'X-PGM': [
		{
			file: 'German New Guinea 1895-A 20 Mark.jpg',
			shape: 'coin',
			alt: 'Gold 20 mark of the New Guinea Company, 1895'
		},
		{
			file: 'German New Guinea 5 marks, 1894 (Museums Victoria 64418)',
			shape: 'coin',
			alt: 'Silver 5 marks of the New Guinea Company, 1894: a bird of paradise'
		}
	],
	'X-LKR': [
		{
			file: 'British Ceylon, two Stivers 1815. George III.jpg',
			shape: 'coin',
			alt: 'Copper 2 stivers of George III, 1815'
		},
		{
			file: 'Reverse of Ceylon Government copper elephant dump coin (1803), Hannover, Germany, 2014.jpg',
			shape: 'coin',
			alt: 'Copper 4 stivers, a twelfth of a rix-dollar, 1803'
		},
		{
			file: 'British Ceylon, one stiver 1815. George III.jpg',
			shape: 'coin',
			alt: 'Copper stiver of George III, 1815'
		}
	],
	'X-PHF': [
		{
			file: '1865 Isabel 4p Philippines gold coin.jpg',
			shape: 'coin',
			alt: 'Gold 4 pesos of Isabella II, 1865'
		},
		{
			file: '1862 Isabel 1p Philippines gold coin.jpg',
			shape: 'coin',
			alt: 'Gold peso of Isabella II, 1862'
		}
	],
	'X-TTD': [
		{
			file: 'Canadian Bank of Commerce, Trinidad, 1939, $5.jpg',
			shape: 'note',
			alt: '5 dollars note of the Canadian Bank of Commerce, Port of Spain, 1939'
		}
	],
	'X-INH': [
		{
			file: 'Pagoda with Vishnu, southern India (KENOM 184857)',
			shape: 'coin',
			alt: 'Gold pagoda with Vishnu, a type also struck by the British at Madras'
		},
		{
			file: 'Double Pagoda, Madras.jpg',
			shape: 'coin',
			alt: 'Gold double pagoda of Madras, as engraved in 1834'
		}
	],
	'X-MMJ': [
		{
			file: 'BUR-17b-Burma-Japanese Occupation-100 Rupees ND (1944).jpg',
			shape: 'note',
			alt: '100 rupees note for Burma, 1944'
		},
		{
			file: 'BUR-16-Japanese occupation Burma-10 rupees (1942-44).jpg',
			shape: 'note',
			alt: '10 rupees note for Burma, 1942–1944'
		},
		{
			file: 'BUR-14-Burma-Japanese Occupation-One Rupee ND (1942).jpg',
			shape: 'note',
			alt: '1 rupee note for Burma, 1942'
		}
	],
	'X-USN': [
		{
			file: 'Recto Massachusetts 2 dollars 1780 urn-3 HBS.Baker.AC 1086035.jpeg',
			shape: 'note',
			alt: '2 dollars note of Massachusetts, 1780, with the hole that cancelled it'
		},
		{
			file: 'Verso Massachusetts 2 dollars 1780 urn-3 HBS.Baker.AC 1086036.jpeg',
			shape: 'note',
			alt: 'Back of the 2 dollars note of 1780, with the guarantee of the United States'
		}
	],
	'X-RUS': [
		{
			file: 'Siberian Government Omsk short-term treasury obligation 25 rubles (1 July 1919) - Orsha Museum Complex.jpg',
			shape: 'note',
			alt: '25 roubles treasury bond of the Omsk government, 1919'
		}
	],
	'X-GHA': [
		{
			file: 'Half ackey of the Gold Coast, 1818, obverse (KENOM 11725)',
			shape: 'coin',
			alt: 'Silver half ackey of George III, 1818'
		}
	],
	'X-VIR': [
		{
			file: 'Danish West Indies 24 skilling, 1766, reverse (KENOM 421990)',
			shape: 'coin',
			alt: 'Silver 24 skilling, with a ship, 1766'
		},
		{
			file: 'Danish West Indies 2 skilling, 1816 (KENOM 422046)',
			shape: 'coin',
			alt: 'Silver 2 skilling, 1816'
		},
		{
			file: 'Danish West Indies 20 skilling, 1840 (KENOM 422049)',
			shape: 'coin',
			alt: 'Silver 20 skilling, 1840'
		}
	],
	'X-INF': [
		{
			file: 'Banque de l’Indochine 5 roupies, Pondicherry, about 1937 (KENOM 381235)',
			shape: 'note',
			alt: '5 roupies note of the Banque de l’Indochine, about 1937'
		},
		{
			file: 'Banque de l’Indochine 1 roupie, Pondicherry, 1919 (KENOM 381234)',
			shape: 'note',
			alt: '1 roupie note of the Banque de l’Indochine, Pondicherry, 1919'
		}
	],
	'X-GYG': [
		{
			file: 'Demerary and Essequibo 3 guilder, 1816, reverse (ANS 1969.111.58)',
			shape: 'coin',
			alt: 'Silver 3 guilder of Demerary and Essequibo, 1816'
		},
		{
			file: 'Essequibo and Demerary 1 guilder, 1809, reverse (ANS 1969.111.56)',
			shape: 'coin',
			alt: 'Silver 1 guilder of Essequibo and Demerary, 1809'
		}
	],
	// The backs: the fronts carry a seal with the Nazi emblem.
	'X-UAO': [
		{
			file: 'Zentralnotenbank Ukraine 100 karbovanets, 1942, back (KENOM 384174)',
			shape: 'note',
			alt: 'Back of the 100 karbovanets note, 1942'
		},
		{
			file: 'Zentralnotenbank Ukraine 5 karbovanets, 1942, back (KENOM 384170)',
			shape: 'note',
			alt: 'Back of the 5 karbovanets note, 1942'
		},
		{
			file: 'Zentralnotenbank Ukraine 1 karbovanets, 1942, back (KENOM 384168)',
			shape: 'note',
			alt: 'Back of the 1 karbovanets note, 1942'
		}
	],
	UAK: [
		{
			file: '1,000,000 Karbovantsiv (1995 obverse).jpg',
			shape: 'note',
			alt: '1,000,000 karbovanets note, 1995'
		},
		{
			file: 'UkraineP91a-1000Karbovantsiv-1992-donatedao f.jpg',
			shape: 'note',
			alt: '1,000 karbovanets coupon, 1992'
		},
		{
			file: 'Ukraine-1992-Bill-100-Obverse.jpg',
			shape: 'note',
			alt: '100 karbovanets coupon, 1992'
		}
	],
	'X-DZR': [
		{
			file: 'Banque de l’Algérie 50 francs, 1880 (KENOM 380765)',
			shape: 'note',
			alt: '50 francs banknote, 1880'
		},
		{
			file: 'Banque de l’Algérie 20 francs, 1884 (KENOM 380764)',
			shape: 'note',
			alt: '20 francs banknote, 1884'
		}
	],
	'X-OMS': [
		{
			file: 'Half rial Saidi note, Muscat and Oman, 1970 (Flickr, Vintage Printery)',
			shape: 'note',
			alt: '½ rial Saidi note, 1970'
		}
	],
	'X-MYJ': [
		{
			file: 'MAL-M10b-Malaya-Japanese Occupation-1000 Dollars ND (1945).jpg',
			shape: 'note',
			alt: '1,000 dollars note, 1945'
		},
		{
			file: 'MAL-M8b-Malaya-Japanese Occupation-100 Dollars ND (1944).jpg',
			shape: 'note',
			alt: '100 dollars note, 1944'
		},
		{
			file: 'MAL-M5c-Malaya-Japanese Occupation-One Dollar ND (1942).jpg',
			shape: 'note',
			alt: '1 dollar note, 1942'
		}
	],
	'X-PHJ': [
		{
			file: 'PHI-115-Japanese Government (Philippines)-1000 Pesos (1945).jpg',
			shape: 'note',
			alt: '1,000 pesos note, 1945'
		},
		{
			file: 'PHI-112-Japanese Government (Philippines)-100 Pesos (1944).jpg',
			shape: 'note',
			alt: '100 pesos note, 1944'
		},
		{
			file: 'PHI-106-Japanese Government (Philippines)-1 Peso (1942).jpg',
			shape: 'note',
			alt: '1 peso note, 1942'
		}
	],
	'X-CNF': [
		{
			file: 'Federal Reserve Bank of China notes.jpg',
			shape: 'note',
			alt: 'Notes of the Federal Reserve Bank of China'
		}
	],
	'X-CNN': [
		{
			file: "The 10000 yuan note printed by Wang Jingwei's regime.jpg",
			shape: 'note',
			alt: '10,000 yuan note of the Central Reserve Bank of China, 1944'
		}
	],
	'X-CNJ': [
		{
			file: '5sen v Mengjiang-Bank 蒙疆銀行 pre1938.jpg',
			shape: 'note',
			alt: '5 fen note of the Mengchiang Bank'
		}
	],
	'X-CNM': [
		{
			file: 'Manchuria. 10 Cents. 1938.JPG',
			shape: 'coin',
			alt: '10 fen coin, 1938'
		},
		{
			file: '滿洲中央銀行五圓.jpg',
			shape: 'note',
			alt: '5 yuan note of the Central Bank of Manchukuo'
		},
		{
			file: 'Manchukuo fiber coin.jpg',
			shape: 'coin',
			alt: '5 fen coin of pressed fibre, from the last years of the war'
		}
	],
	'X-HRN': [
		{
			file: '5000 kuna 1. rujna 1943.jpg',
			shape: 'note',
			alt: '5,000 kuna note, 1943'
		},
		{
			file: 'Banknote (AM 1954.73.2).jpg',
			shape: 'note',
			alt: '1 kuna note, 1942'
		},
		{
			file: '100 kuna 26. svibnja 1941.jpg',
			shape: 'note',
			alt: '100 kuna note, 1941, with the Ustaše’s letter “U” above the arms'
		}
	],
	'X-HTL': [
		{
			file: 'Monnaie - Saint-Domingue, Toussaint Louverture, 1 escalin, Saint-Domingue, 1802 - btv1b113369669 (1 of 2).jpg',
			shape: 'coin',
			alt: '1 escalin of Toussaint Louverture, 1802'
		},
		{
			file: 'Monnaie - Saint-Domingue, colonie française, 4 escalins, Le Cap, 1781 - btv1b11336992r (1 of 2).jpg',
			shape: 'coin',
			alt: '4 escalins of Le Cap, 1781'
		},
		{
			file: 'Monnaie - Saint-Domingue, colonie française, 1 escalin, Le Cap, 1781 - btv1b11336989g (1 of 2).jpg',
			shape: 'coin',
			alt: '1 escalin of Le Cap, 1781'
		}
	],
	'X-THS': [
		{
			file: 'Rama IV era Pod Duang.jpg',
			shape: 'coin',
			round: false,
			alt: 'Pod duang, reign of Rama IV (1851–1868), the last before minted coins'
		},
		{
			file: 'Rama III era Pod Duang.jpg',
			shape: 'coin',
			round: false,
			alt: 'Pod duang, reign of Rama III (1824–1851)'
		},
		{
			file: 'Rama I era Pod Duang.jpg',
			shape: 'coin',
			round: false,
			alt: 'Pod duang, reign of Rama I (1782–1809), the first of Bangkok'
		},
		{
			file: 'Narai era Pod Duang.jpg',
			shape: 'coin',
			round: false,
			alt: 'Pod duang, 1 baht, reign of King Narai (1656–1688)'
		},
		{
			file: 'Silver Bullet Money, Ramkhamhaeng Museum, Sukhothai (47648387221).jpg',
			shape: 'object',
			alt: 'Silver bullet money in the Ramkhamhaeng National Museum, Sukhothai'
		},
		{
			file: 'Cowrie and Tical Phot Duang Money of Siam 1751.png',
			shape: 'object',
			alt: 'Cowries and tical bullet coins of Siam, an engraving of 1751'
		},
		{
			file: 'Maha Chakkraphat era Pod Duang.jpg',
			shape: 'coin',
			round: false,
			alt: 'Pod duang of 1 salueng (¼ baht), reign of King Maha Chakkraphat (1548–1563)'
		}
	],
	'X-XLY': [
		{
			file: 'Gold stater - MET 26.59.2.jpg',
			shape: 'coin',
			alt: 'Gold stater of Croesus, Sardis, about 560–546 BCE (Metropolitan Museum of Art)'
		},
		{
			file: 'BodeMuseum ÄltesteMünze.jpg',
			shape: 'coin',
			alt: 'Electrum coin of Lydia, among the oldest coins (Bode-Museum, Berlin)'
		},
		{
			file: 'Ephesus Artemision electrum coins 7th century BC.jpg',
			shape: 'object',
			alt: 'Electrum coins from the foundations of the Temple of Artemis at Ephesus, second half of the 600s BCE'
		}
	],
	'X-XPS': [
		{
			file: 'Persia - unidentified satrap - 400-385 BC - silver siglos - Persian king - incusum - Berlin MK AM 18218541.jpg',
			shape: 'coin',
			alt: 'Silver siglos with the Persian king, about 400–385 BCE (Münzkabinett Berlin)'
		},
		{
			file: 'Achemenid Siglos (5385122907).jpg',
			shape: 'coin',
			alt: 'Achaemenid silver siglos with the king kneeling with a bow and spear'
		}
	],
	'X-XSE': [
		{
			file: '1 Drachm of Antiochus VII Euergetes, King of the Seleucid Empire, from Antioch, Yale University Art Gallery, inv. 1938.6000.1505 - YDEA - 142612.jpg',
			shape: 'coin',
			alt: 'Drachm of Antiochus VII, Antioch, 138–129 BCE (Yale University Art Gallery)'
		},
		{
			file: '1 Drachm of Demetrius II Nicator, King of the Seleucid Empire, from Damascus, Yale University Art Gallery, inv. 1938.6000.1511 - YDEA - 142677.jpg',
			shape: 'coin',
			alt: 'Drachm of Demetrius II, Damascus, 145–125 BCE (Yale University Art Gallery)'
		},
		{
			file: 'Monnaie - Drachme, argent, Séleucie du Tigre, Mésopotamie, Séleucos I Nikator - btv1b85667148 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Drachm of Seleucus I, Seleucia on the Tigris, 305–281 BCE (Bibliothèque nationale de France)'
		}
	],
	'X-XPA': [
		{
			file: 'Drachm MET DP-13132-033.jpg',
			shape: 'coin',
			alt: 'Parthian drachm, about 78–110 CE (Metropolitan Museum of Art)'
		},
		{
			file: 'Drachm MET DP-13132-023.jpg',
			shape: 'coin',
			alt: 'Parthian drachm, about 70–57 BCE (Metropolitan Museum of Art)'
		},
		{
			file: 'Drachm MET DP-13132-019.jpg',
			shape: 'coin',
			alt: 'Parthian drachm of Mithridates I, about 171–138 BCE (Metropolitan Museum of Art)'
		}
	],
	'X-INA': [
		{
			file: 'Clevelandart 1967.242.jpg',
			shape: 'coin',
			alt: 'Punch-marked silver coin of the Maurya period, 322–185 BCE (Cleveland Museum of Art)'
		},
		{
			file: 'I42 1karshapana Maurya Bindusara MACW4165 1ar (8486583162).jpg',
			shape: 'coin',
			alt: "Punch-marked kārṣāpaṇa of the Maurya Empire, Bindusara's time, about 297–272 BCE"
		},
		{
			file: 'I12 1karshapana Maghada 1ar (8482307176).jpg',
			shape: 'coin',
			alt: 'Punch-marked kārṣāpaṇa of Magadha, Nanda dynasty, about 346–321 BCE'
		}
	],
	'X-CRP': [
		{
			file: 'Monnaie - Costa-Rica, République, 50 centavos, 1890 - btv1b113467891 (1 of 2).jpg',
			shape: 'coin',
			alt: '50 centavos coin, 1890 (Bibliothèque nationale de France)'
		},
		{
			file: 'Monnaie - Costa-Rica, République, 25 centavos, 1875 - btv1b11346790d (1 of 2).jpg',
			shape: 'coin',
			alt: '25 centavos coin, 1875 (Bibliothèque nationale de France)'
		},
		{
			file: 'Banco Herediano 1871 - 100 pesos.jpg',
			shape: 'note',
			alt: '100 pesos note of the Banco Herediano, Heredia, 2 May 1881'
		}
	],
	'X-SVO': [
		{
			file: 'ELS-S172-Banco Occidental-1 Peso (1910).jpg',
			shape: 'note',
			alt: '1 peso note of the Banco Occidental, 1910 (National Museum of American History)'
		},
		{
			file: 'Monnaie - Salvador, République, 20 pesos, 1892 - btv1b113467533 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Gold 20 pesos coin, 1892 (Bibliothèque nationale de France)'
		}
	],
	'X-HNP': [
		{
			file: 'HON-S111a-Banco Atlantida-1 Peso (1913).jpg',
			shape: 'note',
			alt: '1 peso note of the Banco Atlántida, 1913 (National Museum of American History)'
		},
		{
			file: 'Monnaie - Honduras, République, 50 centavos, 1885 - btv1b113467679 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver 50 centavos of Honduras, 1885 (Bibliothèque nationale de France)'
		},
		{
			file: 'Monnaie - Honduras, République, 1 réal, 1870 - btv1b113467696 (1 of 2).jpg',
			shape: 'coin',
			alt: '1 real of Honduras, 1870, when the peso had eight reales (Bibliothèque nationale de France)'
		}
	],
	'X-ECP': [
		{
			file: '1 peso Banco del Ecuador.jpg',
			shape: 'note',
			alt: '1 peso note of the Banco del Ecuador, Guayaquil, 1800s'
		},
		{
			file: '4 reales 1857.jpg',
			shape: 'coin',
			alt: '4 reales (half a peso), Quito, 1857, both sides'
		}
	],
	'X-CNB': [
		{
			file: 'Monetaria moneta.JPG',
			shape: 'object',
			alt: 'Money cowries on a beach in the Maldives, where the cowries used in Yunnan came from, by way of Bengal'
		}
	],
	// The mark banco was the Hamburger Bank's unit of account, not a coin.
	'X-DEH': [
		{
			file: 'Vier banken in Europa te Hamburg, Amsterdam, Neurenberg en Venetië, NG-VG-1-966.jpg',
			shape: 'coin',
			alt: 'Bank-portugaleser medal of 1665 by Johann Christoph Reteke: Hamburg, and the arms of the banks of Hamburg, Amsterdam, Nuremberg and Venice (Rijksmuseum)'
		},
		{
			file: 'Hamburg 32 Schilling 70177.jpg',
			shape: 'coin',
			alt: "32 schilling coin of Hamburg, 1809, in Hamburger Courant, the city's coin money, which ran at a discount to the mark banco"
		},
		{
			file: '8 schilling hamburg 1727.jpg',
			shape: 'coin',
			alt: '8 schilling (¼ Reichstaler) of Hamburg, 1727'
		}
	],
	MTP: [
		{
			file: 'Malta 1 shilling note, Government of Malta (Auckland Museum 2019.62.497)',
			shape: 'note',
			alt: '1 shilling note of the Government of Malta, Second World War (George VI)'
		},
		{
			file: 'Malta 10 shillings note, 1949 (HVB Stiftung MLT-21)',
			shape: 'note',
			alt: '10 shillings note of the Government of Malta, 1949: George VI and the George Cross'
		}
	],
	'X-RNP': [
		{
			file: 'Rhodesia and Nyasaland half crown, 1955 (Internet Archive, Valley of Coins)',
			shape: 'coin',
			alt: 'Half crown coin of Rhodesia and Nyasaland, 1955'
		},
		{
			file: 'Rhodesia and Nyasaland penny, 1956 (Internet Archive, Valley of Coins)',
			shape: 'coin',
			alt: 'Penny coin of Rhodesia and Nyasaland, 1956'
		}
	],
	'X-MWP': [
		{
			file: 'Malawi florin, 1964, obverse (Internet Archive, Valley of Coins)',
			shape: 'coin',
			alt: 'Florin coin of Malawi, 1964 (Hastings Banda)'
		}
	],
	'X-EER': [
		{
			file: 'Estonia 100 krooni, 1935 (Flickr, tm-tm)',
			shape: 'note',
			alt: '100 krooni note of the Eesti Pank, 1935 (smith)'
		},
		{
			file: 'Estonia 5 krooni, 1929 (Flickr, tm-tm)',
			shape: 'note',
			alt: '5 krooni note of the Eesti Pank, 1929 (fisherman)'
		}
	],
	// The ECU had no notes or circulating coins: these are commemorative coins that some states issued
	// in ECU, and private pieces. Each alt says which. See scripts/pictures/README.md.
	XEU: [
		{
			file: 'France 100 francs / 15 écus, 1990 (Flickr, Numismatic Coins & History)',
			shape: 'coin',
			alt: '100 francs / 15 écus silver coin of the French Republic, 1990 (Charlemagne), official commemorative'
		},
		{
			file: 'Gibraltar 35 ecus / 25 pounds, 1992 (Flickr, Numismatic Coins & History)',
			shape: 'coin',
			alt: '35 ecus / 25 pounds silver coin of Gibraltar, 1992, in its case'
		},
		{
			file: 'Netherlands 10 ecu, 1995 (Flickr, Numismatic Coins & History)',
			shape: 'coin',
			alt: '10 ecu silver proof of the Netherlands, 1995 (Grotius)'
		},
		{
			file: 'Ireland 10 ECU, 1990 (Flickr, arseni.mourzenko)',
			shape: 'coin',
			alt: "10 ECU proof struck in 1990 for Ireland's presidency of the European Community (National Museum of Ireland)"
		},
		{
			file: 'Ecu der Nederlanden. Geslagen ter gelegenheid van het honderdjarig bestaan van het Kon. Ned. Genootschap voor Munt- en Penningkunde, NG-1992-5-A.jpg',
			shape: 'coin',
			alt: '“Ecu der Nederlanden”, a private medal of 1992 for the centenary of the Royal Dutch Numismatic Society (Rijksmuseum)'
		},
		{
			file: 'ECU 1993 token (Flickr, Leo Reynolds)',
			shape: 'coin',
			alt: 'ECU 1993 brass token, a private piece'
		},
		{
			file: 'ECU Europa III token (Flickr, Leo Reynolds)',
			shape: 'coin',
			alt: '“Europa III” ECU brass token, a private piece'
		},
		{
			file: '10 ECU specimen note, 1992 (Flickr, Vintage Printery)',
			shape: 'note',
			alt: '10 ECU specimen note, 1992, a private specimen sponsored by Euroserv, both sides'
		}
	],
	// Current currencies with no coin or note picture before (flag icons; 2026-12-12).
	EGP: [
		{
			file: 'Egypt 5 piastres coin (Flickr, Andersannipal)',
			shape: 'coin',
			alt: '5 piastres coin of Egypt (Sphinx), both sides'
		},
		{
			file: 'King Faruq I. - 2 Qurusch octagonal Egypt 1944.jpg',
			shape: 'coin',
			alt: '2 piastres coin of King Farouk, 1944'
		},
		{
			file: '10 EGP 2022 Polymer - front.jpg',
			shape: 'note',
			alt: '10 pounds polymer banknote, 2022'
		}
	],
	ISK: [
		{
			file: 'Iceland 1000 krónur (Flickr, James Cridland)',
			shape: 'note',
			alt: '1,000 krónur note of Iceland (Brynjólfur Sveinsson)'
		},
		{
			file: 'Icelandic króna 10,000 note, front (Central Bank of Iceland)',
			shape: 'note',
			alt: '10,000 krónur note, 2013'
		},
		{
			file: 'Icelandic króna coins of 1, 10, 50 and 100 krónur (German Wikipedia, Thorsten Schmidt)',
			shape: 'coin',
			alt: 'Coins of 1, 10, 50 and 100 krónur, photographed 2005'
		}
	],
	PLN: [
		{
			file: 'Poland 50 and 100 złotych (Flickr, Olgierd Pstrykotwórca)',
			shape: 'note',
			alt: '50 and 100 złotych notes of the National Bank of Poland'
		},
		{
			file: 'Polish grosz and złoty coins (Flickr, zakwitnij)',
			shape: 'coin',
			round: false,
			alt: 'Grosz and złoty coins'
		}
	],
	VUV: [
		{
			file: 'Vanuatu 1000 vatu (Flickr, meccanohig)',
			shape: 'note',
			alt: '1,000 vatu note of the Reserve Bank of Vanuatu'
		},
		{
			file: 'Vanuatu notes and coins (Flickr, Samenargentine)',
			shape: 'object',
			alt: 'Notes of 200 to 5,000 vatu, and coins'
		}
	],
	CNY: [
		{
			file: 'China 1 yuan (Flickr, nayukim)',
			shape: 'note',
			alt: "1 yuan note of the People's Bank of China (detail)"
		},
		{
			file: "Renminbi 50 yuan note of the 2019 edition (People's Bank of China)",
			shape: 'note',
			alt: '50 yuan note of the 2019 edition'
		}
	],
	IQD: [
		{
			file: 'Iraq 25 dinars (Flickr, D-Stanley)',
			shape: 'note',
			alt: '25 dinars note of the Central Bank of Iraq, 1986, both sides'
		},
		{
			file: '50dinarsfront (Small).jpg',
			shape: 'note',
			alt: '50 dinars note, 2003'
		}
	],
	NGN: [
		{
			file: 'Nigeria 5 naira (Flickr, Shardayyy)',
			shape: 'note',
			alt: '5 naira note of the Central Bank of Nigeria, 2009'
		},
		{
			file: 'Early 20 Naira Note used in Nigeria.jpg',
			shape: 'note',
			alt: '20 naira note of the Central Bank of Nigeria: Murtala Mohammed'
		},
		{
			file: 'Nigerian Kobo coins (20930).jpg',
			shape: 'object',
			alt: 'Coins of Nigeria, both sides: 2 naira of 2006, and 10 kobo of 1973 and 1991'
		}
	],
	PKR: [
		{
			file: 'Pakistan 2 rupees coin (Flickr, rchughtai)',
			shape: 'coin',
			alt: '2 rupee coin of Pakistan (Badshahi Mosque)'
		},
		{
			file: 'YNK1033485 Pakistan-1-pice-1957.jpg',
			shape: 'coin',
			alt: '1 pice coin of Pakistan, 1957 (National Museum in Kraków)'
		},
		{
			file: 'Pakistani one rupee coin 1948.JPG',
			shape: 'coin',
			alt: '1 rupee coin of Pakistan, 1948'
		}
	],
	BYN: [
		{
			file: 'Belarusian 10 ruble banknote (52190334468).jpg',
			shape: 'note',
			alt: '10 rubles note of the National Bank of Belarus (2009 design, issued 2016)'
		},
		{
			file: '2 rubles Belarus 2009 obverse.png',
			shape: 'coin',
			alt: '2 rubles coin (2009 design, issued 2016)'
		}
	],
	CLP: [
		{
			file: '20000-chilean-pesos-banknote-andres-bello-obverse-1.jpg',
			shape: 'note',
			alt: '20,000 pesos note of the Central Bank of Chile (Andrés Bello)'
		},
		{
			file: 'Billetes de Chile.png',
			shape: 'note',
			alt: 'Notes of the 2009 series'
		}
	],
	MMK: [
		{
			file: '2020MyanmarKyat.png',
			shape: 'note',
			alt: '1,000 kyats note of the Central Bank of Myanmar, 2020'
		},
		{
			file: '20 kyat front.jpg',
			shape: 'note',
			alt: '20 kyats note of the Central Bank of Myanmar'
		}
	],
	'X-CNG': [
		{
			file: '1000 Gold Yuan, Central Bank of China (1949) 03.jpg',
			shape: 'note',
			alt: '1,000 gold yuan note of the Central Bank of China, 1949'
		}
	],
	ZRN: [
		{
			file: 'Zaire 50 nouveaux zaïres, 1994 (Flickr, Vintage Printery)',
			shape: 'note',
			alt: '50 nouveaux zaïres note of the Banque du Zaïre, 1994'
		}
	],
	'X-AOG': [
		{
			file: 'Banco de Angola 5 angolares, 1947 (ANS 1992.117.30)',
			shape: 'note',
			alt: '5 angolares note of the Banco de Angola, 1947'
		}
	],
	'X-BSP': [
		{
			file: 'Bank of Nassau 5 shillings, 1800s, specimen (ANS 1992.117.453)',
			shape: 'note',
			alt: 'Five shillings note of the Bank of Nassau, with Queen Victoria, dated 18–– (a specimen)'
		},
		{
			file: 'Bahamas Government 10 shillings (ANS 1992.117.457)',
			shape: 'note',
			alt: '10 shillings note of the Bahamas Government, with Elizabeth II'
		}
	],
	ARP: [
		{
			file: 'Banco Central de la República Argentina 500 pesos argentinos, 1984 (ANS 1992.117.260)',
			shape: 'note',
			alt: '500 pesos argentinos note, 1984 (José de San Martín)'
		}
	],
	// Babylon weighed its silver; coins came only with the Persians, and stayed rare there. The
	// Persian siglos (Greek for shekel) and the silver struck at Babylon itself after 331 BCE.
	'X-XBS': [
		{
			file: 'Clay Cone - Louvre Museum- AO3278.jpg',
			shape: 'object',
			alt: 'Clay cone of Urukagina of Lagash, about 2350 BCE, on his reforms, which ended some taxes paid in silver (Louvre)'
		},
		{
			file: 'Akkadian silver ring used as currency, about 2250 BCE (British Museum 141616)',
			shape: 'object',
			crop: { x: 0.3, y: 0.25, width: 0.38, height: 0.5 },
			alt: 'Silver ring, 4.87 g, that passed as money by weight, about 2250 BCE, from Tell Taya in northern Mesopotamia (Akkadian period)'
		},
		{
			file: 'PERSIA, Alexandrine Empire. Mazaios. Satrap of Babylon, circa 331-328 BC.jpg',
			shape: 'coin',
			crop: 'left',
			alt: 'Silver lion stater of Mazaios, struck at Babylon, 331–328 BCE (Baal enthroned)'
		},
		{
			file: 'Coin of Achaemenid Empire (Xerxes II to Artaxerxes II).jpg',
			shape: 'coin',
			crop: 'left',
			alt: 'Persian silver siglos (shekel), 5.43 g, struck at Sardis, about 420–375 BCE'
		},
		{
			file: 'Seleucia sul tigri, orodes I, tetradracma, 90-77 ac ca.JPG',
			shape: 'coin',
			alt: 'Silver tetradrachm of Orodes I of Parthia, struck at Seleucia on the Tigris, 90–77 BCE (Altes Museum, Berlin)'
		},
		{
			file: 'Silver tetradrachm of Antiochos II, Seleukeia on the Tigris (Mesopotamia), 255-246 BC - Sackler Museum - Harvard University - PXL 20250722 152535384.jpg',
			shape: 'coin',
			alt: 'Silver tetradrachm of Antiochos II, struck at Seleucia on the Tigris, 255–246 BCE (Harvard Art Museums)'
		},
		{
			file: 'Duck-shaped weight mentioning the name of the priest Mashallim-Marduk, Kassite, from Babylon. Ancient Orient Museum.jpg',
			shape: 'object',
			alt: 'Duck-shaped stone weight naming the priest Mashallim-Marduk, Babylon, Kassite period, 1300–1200 BCE (Istanbul)'
		},
		{
			file: 'Code of Hammurabi.jpg',
			shape: 'object',
			alt: 'The Code of Hammurabi, about 1754 BCE, whose laws set fees and fines in shekels of silver (Louvre)'
		},
		{
			file: 'Weight Shulgi Louvre AO22187.jpg',
			shape: 'object',
			alt: 'Half-mina weight verified under Shulgi of Ur for the temple of Nanna, about 2094–2047 BCE (Louvre)'
		}
	],
	// The first Danish paper money, in courant.
	'X-DKC': [
		{
			file: 'DEN-A14-Kingdom of Denmark-1 Mark (1713).jpg',
			shape: 'note',
			alt: '1 mark note of the Kingdom of Denmark, 1713'
		}
	],
	// Most notes of the pound on Commons are under the Bank of Israel's terms, which aren't a free
	// licence; this one isn't.
	ILP: [
		{
			file: 'Israel 5 Sheqalim 1968 Obverse & Reverse Cut.jpg',
			shape: 'note',
			alt: '5 lirot note with Albert Einstein, 1968'
		}
	],
	// One picture or more for each century of a currency's life where its coins or notes changed,
	// found by hand on Commons (2026-12-14).
	CHF: [
		{
			file: 'Schweizer Franken 1850.jpg',
			shape: 'coin',
			alt: 'Coins of the first Swiss franc series, 1850'
		},
		{
			file: 'CHF100 2 front horizontal.jpg',
			shape: 'note',
			alt: '100 francs note of the Swiss National Bank, 2nd series, 1911'
		},
		{
			file: '20 CHF banknote (2017).jpg',
			shape: 'note',
			alt: '20 francs note of the ninth series (detail), 2017'
		}
	],
	JPY: [
		{
			file: 'Old 1 Yen Bank of Japan silver convertible note.jpg',
			shape: 'note',
			alt: '1 yen silver convertible note of the Bank of Japan, 1885'
		},
		{
			file: 'Gold standard one yen banknote 1916 Japan.jpg',
			shape: 'note',
			alt: '1 yen note, 1916'
		},
		{
			file: '500 yen bicolor clad coin reverse.jpg',
			shape: 'coin',
			alt: '500 yen coin, 2021'
		},
		{
			file: 'Series F 1K Yen Bank of Japan note - obverse.jpg',
			shape: 'note',
			alt: '1,000 yen note of Series F, 2024'
		}
	],
	USD: [
		{
			file: 'US-$10-LT-1880-Fr-102.jpg',
			shape: 'note',
			alt: '10 dollars United States Note, series of 1880'
		},
		{
			file: 'US-$10-GC-1907-Fr-1172.jpg',
			shape: 'note',
			alt: '10 dollars gold certificate, series of 1907'
		},
		{
			file: 'Obverse of the series 2013 $100 Federal Reserve Note.jpg',
			shape: 'note',
			alt: '$100 Federal Reserve note of series 2013'
		},
		{
			file: 'US one dollar bill, obverse, series 2009.jpg',
			shape: 'note',
			alt: '$1 Federal Reserve note of series 2009'
		},
		{
			file: '2021-P US Quarter Obverse.jpg',
			shape: 'coin',
			alt: 'Quarter dollar, 2021'
		}
	],
	ITL: [
		{
			file: 'Monnaie - Trésor de Déchy, Italie, Victor Emmanuel II, 5 Lires, Milan, 1873 - btv1b113472290 (1 of 2).jpg',
			shape: 'coin',
			alt: '5 lire coin of Victor Emmanuel II, Milan, 1873'
		}
	],
	SEK: [
		{ file: '2 kr 1876.jpg', shape: 'coin', alt: '2 kronor coin of Oscar II, 1876' },
		{
			file: 'Collage SEK.png',
			shape: 'note',
			alt: 'Notes of the 2015 series'
		}
	],
	LKR: [
		{
			file: 'British Ceylon, 5 cents 1892, Victoria.jpg',
			shape: 'coin',
			alt: '5 cents coin of British Ceylon, 1892'
		},
		{
			file: 'CBSL - Rear.jpg',
			shape: 'coin',
			alt: "20 rupees coin for the Central Bank's 70th anniversary, 2020"
		}
	],
	GIP: [
		{
			file: 'Gibraltar, Half Quart, 1842.jpg',
			shape: 'coin',
			alt: 'Half quart of Gibraltar, 1842'
		},
		{
			file: '1 Crown Elizabeth II of Gibraltar 2002 - Christening of William.png',
			shape: 'coin',
			alt: '1 crown of Gibraltar, 1982, for the christening of Prince William'
		},
		{
			file: 'One pound coin (Gibraltar) reverse.png',
			shape: 'coin',
			alt: '£1 coin'
		}
	],
	PES: [{ file: 'Un Sol of Peru 1934.png', shape: 'coin', alt: '1 sol coin, 1934' }],
	MNT: [{ file: '1 Tögrög of Mongolia 1925.png', shape: 'coin', alt: '1 tögrög coin, 1925' }],
	MOP: [{ file: 'Macau-1Pataca-1952.jpg', shape: 'coin', alt: '1 pataca coin, 1952' }],
	'X-XLT': [
		{
			file: 'Monnaie - Royaume de France, Charles VI, gros tournois, 1380-1422 - btv1b11334625c (1 of 2).jpg',
			shape: 'coin',
			alt: 'gros tournois of Charles VI, 1380–1422'
		},
		{
			file: 'Monnaie - Royaume de France, François Ier, écu au soleil, 1515-1547 - btv1b113342197 (1 of 2).jpg',
			shape: 'coin',
			alt: 'écu au soleil of Francis I, 1515–1547'
		},
		{
			file: 'Monnaie - France, Henri II, teston, Paris, 1550 - btv1b11298605h (1 of 2).jpg',
			shape: 'coin',
			alt: 'teston of Henry II, Paris, 1550'
		},
		{
			file: 'Monnaie - France, Louis XIV, demi-écu à la mèche courte, Paris, 1644 - btv1b11298623f (1 of 2).jpg',
			shape: 'coin',
			alt: 'half écu of Louis XIV, Paris, 1644'
		},
		{
			file: 'Monnaie - Royaume de France, Louis XV, 1-2 écu, 1730 - btv1b11333755n (1 of 2).jpg',
			shape: 'coin',
			alt: 'half écu of Louis XV, 1730'
		},
		{
			file: 'Monnaie - France, Louis XI, gros de roi, Tours - btv1b11296440g (1 of 2).jpg',
			shape: 'coin',
			alt: 'Gros de roi of Louis XI, struck at Tours, 1461–1483 (Bibliothèque nationale de France)'
		}
	],
	'X-XRD': [
		{
			file: 'Denario di galba, roma 68-69 dc.jpg',
			shape: 'coin',
			alt: 'Denarius of Galba, Rome, 68–69 CE'
		},
		{
			file: 'Traianus Denarius 114 90020186.jpg',
			shape: 'coin',
			alt: 'Denarius of Trajan, 114 CE'
		},
		{
			file: 'Septimius Severus Denarius 210 824434.jpg',
			shape: 'coin',
			alt: 'Denarius of Septimius Severus, 210 CE'
		},
		{
			file: 'Iulius Caesar denarius 44 BC 851830.jpg',
			shape: 'coin',
			alt: 'Denarius of Julius Caesar, 44 BCE'
		},
		{
			file: 'Fragment of Edict of Diocletian limiting prices for products and wages found in Aigeira 301 AD.jpg',
			shape: 'object',
			alt: "Fragment of Diocletian's edict on maximum prices, in denarii, 301 CE, from Aigeira"
		}
	],
	'X-XBH': [
		{
			file: 'Hyperpyron of John III Ducas Vatatzes, ca. 1232-1254.jpg',
			shape: 'coin',
			alt: 'Gold hyperpyron of John III Vatatzes, Nicaea, about 1232–1254'
		},
		{
			file: 'AndronicosIIGoldHyperpyron.jpg',
			shape: 'coin',
			alt: 'Gold hyperpyron of Andronikos II Palaiologos, 1282–1328'
		},
		{
			file: 'Hyperpyron of John V with John VI.jpg',
			shape: 'coin',
			alt: 'Hyperpyron of John V with John VI, 1347–1353'
		}
	],
	'X-GRR': [
		{
			file: '1 silver drachma, 1868, George I, Greece.jpg',
			shape: 'coin',
			alt: '1 drachma coin of George I, 1868'
		}
	],
	'X-XFF': [
		{
			file: 'Monnaie - Italie, République de Florence, Florin, 1325, - btv1b11312505v (1 of 2).jpg',
			shape: 'coin',
			alt: 'Gold florin of Florence, 1325'
		},
		{
			file: "1520 secondo semestre, fiorino d'oro XXX serie.JPG",
			shape: 'coin',
			alt: 'Gold florin of Florence, second half of 1520'
		},
		{
			file: "Firenze, fiorino d'oro largo, 1450 II semestre, stemma canigiani.JPG",
			shape: 'coin',
			alt: 'Gold fiorino largo of Florence, second half of 1450'
		}
	],
	'X-XFL': [
		{
			file: 'Monnaie - Italie, République de Florence, Poppolino, 1307, - btv1b11312561j (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver popolino of Florence, 1307'
		},
		{
			file: 'Monnaie - Italie, Grand-duché de Toscane, Pierre-Léopold de Lorraine, Écu, 1766, Florence - btv1b11313196v (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver écu (francescone) of Peter Leopold, Grand Duke of Tuscany, Florence, 1766'
		},
		{
			file: 'Monnaie - Italie, Grand-duché de Toscane, Charles-Louis de Bourbon, Marie-Louise (régente), Écu, 1806, Florence - btv1b11313226b (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver écu of Charles Louis of Bourbon under the regency of Maria Luisa, Florence, 1806'
		},
		{
			file: 'Cosimo III tallero 1665.jpg',
			shape: 'coin',
			alt: 'Silver tallero of Cosimo III, Grand Duke of Tuscany, 1695'
		},
		{
			file: 'Firenze, grosso guelfo, 1416.jpg',
			shape: 'coin',
			alt: 'Silver grosso guelfo of Florence, 1416'
		},
		{
			file: 'Firenze, repubblica, grosso da 1 soldo, 1250-56.JPG',
			shape: 'coin',
			alt: 'Silver grosso of 1 soldo of Florence, 1250–1256'
		}
	],
	'X-PTI': [
		{
			file: 'Azores 20 réis, 1795, front (ANS 1983.156.8)',
			shape: 'coin',
			alt: 'Copper 20 réis of Maria I for the Azores, 1795 (American Numismatic Society)'
		},
		{
			file: 'Azores 10 réis, 1795, front (ANS 1977.135.648)',
			shape: 'coin',
			alt: 'Copper 10 réis of Maria I for the Azores, 1795 (American Numismatic Society)'
		},
		{
			file: 'Terceira 80 réis, 1829 (British Museum C.181)',
			shape: 'coin',
			alt: 'Copper 80 réis of Maria II for the island of Terceira, 1829'
		},
		{
			file: 'AZO-11-Banco De Portugal-10 Mil Reis Ouro (1905).jpg',
			shape: 'note',
			alt: '10,000 réis note in “moeda insulana” of the Banco de Portugal for the Azores, 1905'
		},
		{
			file: 'Portugal, 1865 - 20 reals, Luis I (Azores).jpg',
			shape: 'coin',
			alt: 'Copper 20 réis of Luís I for the Azores, 1865'
		},
		{
			file: 'Azores I.jpg',
			shape: 'coin',
			alt: 'Spanish 5 pesetas of 1871 with the crowned G.P. countermark for the Azores'
		}
	],
	'X-PTR': [
		{
			file: 'Monnaie - Portugal, Sébastien, Cruzado, 1563 - btv1b11354910g (1 of 2).jpg',
			shape: 'coin',
			alt: 'Gold cruzado of Sebastian, 1563'
		},
		{
			file: 'Real Afonso V Lisboa.jpg',
			shape: 'coin',
			alt: 'Silver real of Afonso V, Lisbon, 1438–1481'
		}
	],
	'X-JPR': [
		{
			file: 'Genbun koban, 1736–1740, front (ANS 1937.179.5417)',
			shape: 'coin',
			round: false,
			alt: 'Genbun koban, a gold piece of 1 ryō, from 1736 (American Numismatic Society)'
		},
		{
			file: 'Keicho koban 1601 1695 vs Manen koban 1860 1867.jpg',
			shape: 'coin',
			alt: "Keichō koban of 1601 beside the much smaller Man'en koban of 1860"
		}
	],
	'X-JPC': [
		{
			file: '281 S-1137 Ming, Taizu (Hongwu), 1368-1398, 22.5mm.jpg',
			shape: 'coin',
			alt: 'Hongwu Tongbao, a Ming cash coin of 1368 on, of the kind imported into Japan'
		},
		{
			file: 'Eiraku-Tsuho.jpg',
			shape: 'coin',
			alt: 'Eiraku Tsūhō (Yongle Tongbao), a Ming cash coin of 1408 on, the commonest coin in Japan in the 15th and 16th centuries'
		},
		{
			file: 'J30 ShinKanei 4mon Fukagawa DH4253 1ar (11857283913).jpg',
			shape: 'coin',
			alt: 'Shin Kan’ei Tsūhō of 4 mon, Fukagawa mint, from 1768'
		},
		{ file: 'Tenpo-tsuho-chukaku.jpg', shape: 'coin', alt: 'Tenpō Tsūhō of 100 mon, from 1835' }
	],
	'X-XSD': [
		{
			file: '1588 FelipeII 8 reales Segovia.jpg',
			shape: 'coin',
			alt: '8 reales of Philip II, Segovia, 1588'
		},
		{
			file: '8 Reales, Boliva, 1647 - National Museum of American History - DSC00181.jpg',
			shape: 'coin',
			alt: '8 reales cob, Potosí, 1647'
		}
	],
	'X-OTA': [
		{
			file: 'Orhan Gazi Akçe.jpg',
			shape: 'coin',
			alt: 'Silver akçe of Orhan, the first Ottoman coin, 1320s–1350s'
		},
		{
			file: 'Sultani of Suleiman I, 1520.jpg',
			shape: 'coin',
			alt: 'Gold sultani of Suleiman I, 1520'
		},
		{
			file: 'Post-medieval coin, Uncertain denomination of Ahmed I (FindID 489958).jpg',
			shape: 'coin',
			alt: 'Silver coin of Ahmed I, 1603–1617'
		}
	],
	'X-OTK': [
		{
			file: '1 Piastre 1183 Mustafa III (obv)-8477.jpg',
			shape: 'coin',
			alt: '1 kuruş (piastre) of Mustafa III, 1769 (AH 1183)'
		}
	],
	NLG: [
		{
			file: 'Holland, halve leeuwendaalder 1585.JPG',
			shape: 'coin',
			alt: 'Half lion daalder of Holland, 1585'
		},
		{ file: '3 Gulden 1680.JPG', shape: 'coin', alt: '3 guilders coin, 1680' },
		{
			file: 'Filips de Schone St-Philippus goudgulden Holland Dordrecht.jpg',
			shape: 'coin',
			alt: 'St Philip gold gulden of Philip the Fair, Holland, Dordrecht, 1482–1506'
		},
		{
			file: 'Utrecht Gouden rijder 1750.jpg',
			shape: 'coin',
			alt: 'Gold rider (14 guilders) of Utrecht, 1750'
		}
	],
	'X-PLO': [
		{
			file: 'Groat of Sigismund I the Old type 210 AA (Belopolsky coll.) (1535).jpg',
			shape: 'coin',
			alt: 'Grosz of Sigismund I the Old, 1535'
		},
		{ file: '1 zloty polski 1830.jpg', shape: 'coin', alt: '1 złoty of Congress Poland, 1830' },
		{
			file: 'POLAND, SIGISIMUND III 1626 -6 GROSCHEN a - Flickr - woody1778a.jpg',
			shape: 'coin',
			alt: '6 groszy (szóstak) of Sigismund III, 1626'
		}
	],
	'X-INM': [
		{
			file: 'Silver Rupee of Akbar, Lahore Mint, Ilahi 44, Month Khurdad, circa 1559-1600 CE.jpg',
			shape: 'coin',
			alt: 'Silver rupee of Akbar, Lahore mint, regnal year 44 (1599)'
		},
		{
			file: 'Silver Rupee of Surat mint, Shah Jehan, 1038 Hijri.jpg',
			shape: 'coin',
			alt: 'Silver rupee of Shah Jahan, Surat mint, 1628 (AH 1038)'
		},
		{
			file: 'Coin of Shah Alam II, Ahmadnagar Mint, 1806-1837.jpg',
			shape: 'coin',
			alt: 'Rupee in the name of Shah Alam II, Ahmadnagar mint, struck 1806–1837'
		}
	],
	NOK: [{ file: '10 NOK Coin 2003 Obverse.jpg', shape: 'coin', alt: '10 kroner coin, 2003' }],
	PAB: [{ file: '1-balboa-panamc3a1-2011.jpg', shape: 'coin', alt: '1 balboa coin, 2011' }],
	MUR: [
		{
			file: 'Mauritius 10 Rupees 1971 Elizabeth II(obv)-4041.jpg',
			shape: 'coin',
			alt: '10 rupees coin of Elizabeth II, 1971'
		},
		{
			file: '10 rupee banknote, Government of Mauritius, 1930. On display at the British Museum in London.jpg',
			shape: 'note',
			alt: '10 rupees note of the Government of Mauritius, 1930 (British Museum)'
		},
		{ file: 'Mauritius-25rupees-banknote-2003.JPG', shape: 'note', alt: '25 rupees note, 2003' }
	],
	GBP: [
		{
			// "This Bill entitles the Bearer to Five Pounds to pass in all Paym[en]ts to Receiv[e]rs or Collect[o]rs of Supplys", "A farthing a day Interest."
			file: 'Kingdom of England Exchequer note-5 Pounds (1697).jpg',
			shape: 'note',
			icon: false,
			alt: 'Exchequer bill for £5, 6 August 1697, front and back: accepted by tax collectors and paying a farthing a day in interest, not a banknote (National Numismatic Collection)'
		},
		{
			// "Pay to the order of", signed by Montgomery Brothers: a draft, though Commons calls it a banknote.
			file: 'BelfastBankingCo-2Pounds NewYorkBranch 1866 UlsterMuseum-Belfast 20220531.jpg',
			shape: 'note',
			icon: false,
			alt: 'Draft for £2 on the Belfast Banking Company, drawn by Montgomery Brothers of New York and paid in 1866: an order to pay, not a banknote (Ulster Museum)'
		},
		{
			file: 'ENGLAND, LONDON, EDWARD I, 1279-1307 -NEW COINAGE PENNY a - Flickr - woody1778a.jpg',
			shape: 'coin',
			alt: 'Silver penny of Edward I, London, 1279–1307'
		},
		{
			file: 'Edward III 1344 noble gold 33mm 6780mg.jpg',
			shape: 'coin',
			alt: 'Gold noble of Edward III, 1344'
		},
		{
			file: 'Ryal 1465 692133.jpg',
			shape: 'coin',
			alt: 'Gold ryal (rose noble) of Edward IV, 1465'
		},
		{
			file: 'ENGLAND -ELIZABETH I SIXPENCE SECOND COINAGE LARGE SIZE 1561 a - Flickr - woody1778a.jpg',
			shape: 'coin',
			alt: 'Sixpence of Elizabeth I, 1561'
		},
		{ file: '1936 George V penny.jpg', shape: 'coin', alt: 'Penny of George V, 1936' },
		{
			file: 'Alan Turing £50 Banknote.jpg',
			shape: 'note',
			alt: '£50 polymer banknote with Alan Turing, 2021'
		},
		{
			file: '2003 50p coin.jpg',
			shape: 'coin',
			alt: '50 pence coin, 2003'
		},
		{
			file: 'British pre-decimal twopence 1797 obverse.png',
			shape: 'coin',
			alt: 'Cartwheel twopence of George III, 1797'
		},
		{
			file: 'GREAT BRITAIN, GEORGE II 1757 -SIXPENCE a - Flickr - woody1778a.jpg',
			shape: 'coin',
			alt: 'Sixpence of George II, 1757'
		},
		{
			file: 'Bank of England £50 Series G II obverse.jpg',
			shape: 'note',
			alt: '£50 note of the Bank of England with King Charles III, 2024'
		}
	],
	'X-GBS': [
		{
			file: 'William I Perth 1174 73001306.jpg',
			shape: 'coin',
			alt: 'Silver penny of William the Lion, Perth, 1174'
		},
		{
			file: 'Alexander III penny 1280 770125.jpg',
			shape: 'coin',
			alt: 'Silver penny of Alexander III, 1280'
		},
		{ file: 'James VI 1601 662018.jpg', shape: 'coin', alt: 'Coin of James VI, 1601' },
		{
			file: 'David II of Scotland groat 1367 612676.jpg',
			shape: 'coin',
			alt: 'Groat of David II, 1367'
		},
		{
			file: 'James III of Scotland groat 1482 692196.jpg',
			shape: 'coin',
			alt: 'Groat of James III, 1482'
		}
	],
	'X-XVD': [
		{
			file: 'Zecchino Antonio Venier 1382.jpg',
			shape: 'coin',
			alt: 'Gold ducat of Doge Antonio Venier, 1382–1400'
		},
		{
			file: "Ludovico manin, 105 zecchino d'oro, 1789-97.JPG",
			shape: 'coin',
			alt: 'Gold piece of 105 ducats (zecchini) of Ludovico Manin, the last doge, 1789–1797'
		},
		{
			file: 'Antonio priuli, zecchino, 1618-23.jpg',
			shape: 'coin',
			alt: 'Gold ducat (zecchino) of Doge Antonio Priuli, 1618–1623 (Museo Correr)'
		},
		{
			file: 'Andrea gritti, zecchino, 1523-38.jpg',
			shape: 'coin',
			alt: 'Gold ducat (zecchino) of Doge Andrea Gritti, 1523–1538 (Museo Correr)'
		}
	],
	'X-XVL': [
		{
			file: 'SilverGrossoDogeRanieroZeno1253-1268Venice.jpg',
			shape: 'coin',
			alt: 'Silver grosso of Doge Ranieri Zeno, 1253–1268'
		},
		{
			file: 'Venezia Soldino 1382 783997.jpg',
			shape: 'coin',
			alt: 'Silver soldino of Venice, 1382'
		},
		{
			file: 'Venezia Mocenigo 1539 75001322.jpg',
			shape: 'coin',
			alt: 'Silver lira (mocenigo) of Venice, 1539'
		},
		{ file: 'Ducatello 1666.jpg', shape: 'coin', alt: 'Silver ducatello of Venice, 1666' },
		{
			file: 'Venezia, repubblica, tallero 1769.jpg',
			shape: 'coin',
			alt: 'Silver tallero of Venice, 1769'
		},
		{
			file: '5 lire Venezia 1848.jpg',
			shape: 'coin',
			alt: '5 lire of the Republic of San Marco, Venice, 1848'
		}
	],
	'X-XAR': [
		{
			file: 'Tetradrachm Athens 340BC obverse CdM Paris.jpg',
			shape: 'coin',
			alt: 'Athenian tetradrachm (4 drachmas), about 340 BCE'
		},
		{
			file: 'Tetradrachm of Athens, 126-125 BC, head of Fidias sculpture Athena Parthenos.JPG',
			shape: 'coin',
			alt: 'New Style Athenian tetradrachm, 126–125 BCE'
		}
	],
	'X-XRG': [
		{ file: 'LIPPE - Goldgulden 1619.png', shape: 'coin', alt: 'Gold gulden of Lippe, 1619' },
		{
			file: 'Augsburg Goldgulden 1566.1 (obv).jpg',
			shape: 'coin',
			alt: 'Gold gulden of Augsburg, 1566'
		},
		{
			file: 'Trier- Werner von Falkenstein - Münzkabinett, Berlin - 5502565.jpg',
			shape: 'coin',
			alt: "Gold gulden of Werner von Falkenstein, archbishop of Trier, Oberwesel, after the Rhenish mint union's treaty of 1409/10"
		}
	],
	'X-AHG': [
		{
			file: 'AUSTRIA-HUNGARY, FRANCIS II 1797 -THALER a - Flickr - woody1778a.jpg',
			shape: 'coin',
			alt: 'Convention thaler (2 gulden) of Francis II, 1797'
		}
	],
	VEB: [
		{
			file: 'Moneda Venezolana de 5 Bolivares de 1886.png',
			shape: 'coin',
			alt: '5 bolívares coin, 1886'
		}
	],
	'X-JMP': [
		{
			file: 'Monnaie - Jamaïque, colonie britannique, Victoria, 1 penny, 1871 - btv1b113370773 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Jamaican penny of Victoria, 1871'
		}
	],
	'X-IRQ': [
		{ file: 'Persian 5000 dinar 1902.jpg', shape: 'coin', alt: '5,000 dinars (5 qiran) coin, 1902' }
	],
	ESP: [{ file: 'ESP-5ptas1871.jpg', shape: 'coin', alt: '5 pesetas coin, 1871' }],
	BEF: [{ file: 'Belgie 1 frank 1922.JPG', shape: 'coin', alt: '1 franc coin, 1922' }],
	COP: [
		{
			file: 'Kolumbien (Neugranada)- 1819 - Münzkabinett, Berlin - 5497442.jpg',
			shape: 'coin',
			alt: 'Silver 8 reales of New Granada, 1819 (Münzkabinett, Berlin)'
		},
		{
			file: 'Colombia 8 Reales 1846.jpg',
			shape: 'coin',
			alt: 'Silver 8 reales of New Granada, “ley ocho dineros”, 1846'
		},
		{
			file: '1 peso colombiano papel moneda de 1914 - Anverso.jpg',
			shape: 'coin',
			alt: '1 peso, 1914'
		}
	],
	BZD: [
		{
			file: 'Proof-coin-25-cents-british-honduras-belize-1955-511332-large.jpg',
			shape: 'coin',
			alt: '25 cents of British Honduras, 1955 (proof)'
		}
	],
	'X-XEP': [
		{
			file: 'Alfred king of Wessex London 880.jpg',
			shape: 'coin',
			alt: 'Silver penny of Alfred the Great, London, about 880'
		},
		{
			file: 'Athelstan 924-939 coin.jpg',
			shape: 'coin',
			alt: 'Silver penny of Æthelstan, 924–939'
		},
		{
			file: 'Coin of King Æthelred the Unready.JPG',
			shape: 'coin',
			alt: 'Silver penny of Æthelred the Unready, 978–1016'
		},
		{ file: 'Henry II Penny.jpg', shape: 'coin', alt: 'Silver penny of Henry II, 1154–1189' },
		{
			file: 'Silver Penny of Cnut or Harthacnut (FindID 386624).jpg',
			shape: 'coin',
			alt: 'Silver penny of Cnut or Harthacnut, 1035–1042'
		}
	],
	'X-XRS': [
		{ file: 'Solidus Valens.jpg', shape: 'coin', alt: 'Gold solidus of Valens, 364–378' },
		{ file: 'Solidus-Leo I-RIC 0605.7.jpg', shape: 'coin', alt: 'Gold solidus of Leo I, 457–474' },
		{
			file: 'Solidus-Heraclius-sb0764.jpg',
			shape: 'coin',
			alt: 'Gold solidus of Heraclius, 610–641'
		},
		{
			file: 'Solidus-Leo III and Constantine V-sb1504.jpg',
			shape: 'coin',
			alt: 'Gold solidus of Leo III and Constantine V, 720–741'
		},
		{
			file: 'Solidus-Basil I with Constantine and Eudoxia-sb1703.jpg',
			shape: 'coin',
			alt: 'Gold solidus of Basil I with Constantine and Eudokia, 868–879'
		},
		{
			file: 'GoldSolidusConstantinVIIPorphyrogenetos913-959.jpg',
			shape: 'coin',
			alt: 'Gold solidus of Constantine VII, 913–959'
		},
		{
			file: 'GoldHistamenonIsaacIKomnenos1057-1059.jpg',
			shape: 'coin',
			alt: 'Gold histamenon of Isaac I Komnenos, 1057–1059'
		}
	],
	'X-XFD': [
		{
			file: 'Pepin le Bref denier Troyes 751 768.jpg',
			shape: 'coin',
			alt: 'Silver denier of Pepin the Short, Troyes, 751–768'
		}
	],
	CAD: [
		{ file: '2006 Canada 25 cents (5203940648).jpg', shape: 'coin', alt: '25 cents coin, 2006' },
		{
			file: 'Canadian Frontier Banknotes faces.png',
			shape: 'note',
			alt: 'Notes of the Frontier series, from 2011'
		}
	],
	THB: [{ file: '20 that baht averse (2013).jpg', shape: 'note', alt: '20 baht note, 2013' }],
	CRC: [
		{
			file: 'Billete 1000 colones serie A 2009 reverso.jpg',
			shape: 'note',
			alt: '1,000 colones banknote of series A, 2009'
		}
	],
	HTG: [
		{
			file: 'Banknote of the Bicentennial of Independence of Haiti (1804-2004) of 250 gourdes 01.jpg',
			shape: 'note',
			alt: '250 gourdes banknote for the bicentenary of independence, 2004'
		},
		{
			file: 'Banque Nationale d’Haïti 25 centimes, September 1875 (KENOM 398073)',
			shape: 'note',
			alt: '25 centimes note of the Banque Nationale d’Haïti, September 1875, with President Domingue'
		},
		{
			file: 'Haiti 1 gourde, 1892 (KENOM 340684)',
			shape: 'note',
			alt: '1 gourde note of the Republic of Haiti, 1892, with the Emperor Dessalines'
		},
		{
			file: 'Haiti 2 gourdes, 22 December 1914 (KENOM 398495)',
			shape: 'note',
			alt: '2 gourdes note of the Republic of Haiti, under the law of 22 December 1914, with the Emperor Dessalines'
		},
		{
			file: 'Banque Nationale de la République d’Haïti 2 gourdes, 1925–1932 (KENOM 398501)',
			shape: 'note',
			alt: '2 gourdes note of the Banque Nationale de la République d’Haïti, about 1925–1932, with the Citadelle La Ferrière'
		}
	],
	DKK: [
		{
			file: 'Danske kroner - Margrethe II 60 år.jpg',
			shape: 'coin',
			alt: "20 kroner coin for Queen Margrethe II's 60th birthday, 2000"
		}
	],
	'X-UYN': [
		{
			file: 'Uruguay 50Centesimos 1939 Side2.jpg',
			shape: 'note',
			alt: '50 centésimos banknote, 1939'
		}
	],
	'X-DET': [
		{
			file: '3 Pfennig 1761 Prussia Frederick II Nemat Zadeh Mohammad 01.jpg',
			shape: 'coin',
			alt: '3 pfennig coin of Frederick II of Prussia, 1761'
		}
	],
	INR: [
		{
			file: 'Indian 1-rupee coin 2019 reverse.png',
			shape: 'coin',
			alt: '1 rupee coin, 2019'
		}
	],
	KWD: [
		{
			file: '100 Kuwaitian fils in 2012 Obverse.jpg',
			shape: 'coin',
			alt: '100 fils coin, 2012'
		}
	],
	LBP: [
		{
			file: 'Lebanon 1000 lira 2011 obverse.jpg',
			shape: 'note',
			alt: '1,000 livres note, 2011'
		}
	],
	TZS: [
		{
			file: '10000 tz shillings front.jpg',
			shape: 'note',
			alt: '10,000 shillings note, issued 2003'
		}
	],
	SLE: [
		{
			file: 'Banknote of Sierra Leone.jpg',
			shape: 'note',
			alt: '1 leone note, 2022'
		}
	],
	PHP: [
		{
			file: '5 Peso Coin (Nontagon Shape) Philippines Font.png',
			shape: 'coin',
			alt: '5 piso coin of the New Generation series, 2019'
		}
	],
	BOB: [
		{
			file: 'Bolivia2010twentycentavosobv.jpg',
			shape: 'coin',
			alt: '20 centavos coin, 2010'
		}
	],
	CDF: [
		{
			file: '100 Congolese Francs.jpg',
			shape: 'note',
			alt: '100 francs note, 2007'
		},
		{
			file: 'العمله 705.jpg',
			shape: 'note',
			alt: '50 centimes note of the Banque Centrale du Congo: okapis'
		}
	],
	SDG: [
		{
			file: 'SUDAN.png',
			shape: 'coin',
			alt: 'Coins of the Sudanese pound, from 1 piastre to 1 pound, 2006'
		}
	],
	'X-XUD': [
		{
			file: 'Gold dinar of Abd al-Malik 697-98.png',
			shape: 'coin',
			alt: 'Gold dinar of Abd al-Malik, the first of the reformed coinage, 697–98 CE'
		},
		{
			file: 'Gold dinar of Sulayman ibn Abd al-Malik.jpg',
			shape: 'coin',
			alt: 'Gold dinar of Sulayman ibn Abd al-Malik, 716–17 CE'
		}
	],
	'X-XDH': [
		{
			file: 'Silver dirham of Sulayman ibn Abd al-Malik obverse.jpg',
			shape: 'coin',
			alt: 'Silver dirham of Sulayman ibn Abd al-Malik, 716–17 CE'
		},
		{
			file: 'Dirham of Marwan II ibn Muhammad, AH 127-132.jpg',
			shape: 'coin',
			alt: 'Silver dirham of Marwan II, 744–750'
		},
		{
			file: 'Dirham of Umar II, 718-719.jpg',
			shape: 'coin',
			alt: 'Silver dirham of Umar II, 718–719'
		}
	],
	AUD: [
		{
			file: '2016 Australian five dollar note obverse.jpg',
			shape: 'note',
			alt: '$5 note of the 2016 series'
		}
	],
	NZD: [
		{
			file: 'New Zealand twenty-dollar banknote, Series 7.jpg',
			shape: 'note',
			alt: '$20 note of Series 7, 2016'
		}
	],
	SGD: [
		{
			file: '2 Singapore dollar front - Portrait Series.jpg',
			shape: 'note',
			alt: '$2 note of the Portrait Series, from 1999'
		}
	],
	ZAR: [
		{
			file: 'South African rand - 2023 banknotes.jpg',
			shape: 'note',
			alt: 'Notes of the 2023 series'
		}
	],
	TTD: [
		{
			file: 'Series 2020 TTD Polymer Design.png',
			shape: 'note',
			alt: 'Notes of the 2020 polymer series'
		}
	],
	DOP: [
		{
			file: 'Dop2014notes 100 front.png',
			shape: 'note',
			alt: '100 pesos note of the 2014 series, its security features numbered'
		}
	],
	FKP: [
		{
			file: 'Falklands one pound coin.JPG',
			shape: 'coin',
			alt: '£1 coin, 1999'
		}
	],
	MYR: [
		{
			file: 'New Malaysian Currency Design.jpg',
			shape: 'note',
			alt: 'Notes and coins of the 2012 series'
		}
	],
	KES: [
		{
			file: 'New-Generation-100-Shillings-Observe.png',
			shape: 'note',
			alt: '100 shillings note of the 2019 series'
		}
	],
	NPR: [
		{
			file: 'NPR 1000 (obverse).jpg',
			shape: 'note',
			alt: '1,000 rupees note of the Everest series, from 2007'
		}
	],
	BWP: [
		{
			file: 'Botswana 2-pula banknote (1980s).png',
			shape: 'note',
			alt: '2 pula note, 1980s'
		},
		{
			file: 'Botswana 100 pula note (Flickr, eric2b01.ec)',
			shape: 'note',
			alt: '100 pula note of the Bank of Botswana: the three chiefs'
		}
	],
	KMF: [
		{
			file: '500KMF obverse.jpg',
			shape: 'note',
			alt: '500 francs note'
		},
		{
			file: 'Comoros 100 francs, 1977 (ANS 1978.223.1)',
			shape: 'coin',
			alt: "100 francs coin of the Institut d'Émission des Comores, 1977"
		}
	],
	UGX: [
		{
			file: 'UgandanShillings1000.jpg',
			shape: 'note',
			alt: '1,000 shillings note'
		},
		{
			file: 'Uganda 1 to 500 shillings, 1987–2008 (Flickr, Vintage Printery)',
			shape: 'coin',
			round: false,
			alt: 'Coins of 1 to 500 shillings, 1987–2008'
		}
	],
	ZWG: [
		{
			file: 'Zimbabwe Gold coins.jpg',
			shape: 'coin',
			alt: 'Coins of the Zimbabwe Gold, 2024'
		}
	],
	'X-XPD': [
		{
			file: 'Achaemenid coin daric 420BC front.jpg',
			shape: 'coin',
			alt: 'Gold daric with the king as an archer, about 420 BCE'
		},
		{
			file: 'PERSIA, Achaemenid Empire. temp. Darios I to Xerxes I. Circa 505-480 BC. AV Daric (14mm, 8.32 g).jpg',
			shape: 'coin',
			alt: 'Gold daric of Darius I to Xerxes I, about 505–480 BCE'
		}
	],
	'X-XSN': [
		{
			file: 'Drachm of Shapur I wearing diadem and mural crown with korymbos.jpg',
			shape: 'coin',
			alt: 'Silver drachm of Shapur I, 240–270 CE'
		},
		{
			file: 'Coin of Khosrow II, minted in Bishapur.jpg',
			shape: 'coin',
			alt: 'Silver drachm of Khosrow II, struck at Bishapur, 590–628 CE'
		}
	],
	BND: [
		{
			file: 'Brunei 5 dollar 2011 polymer note.jpg',
			shape: 'note',
			alt: '$5 polymer note, 2011'
		}
	],
	FJD: [
		{
			file: 'New5fijidollar.png',
			shape: 'note',
			alt: '$5 note, 2013'
		}
	],
	GYD: [
		{
			file: 'GYDnotes.png',
			shape: 'note',
			alt: 'Notes of the Guyanese dollar'
		}
	],
	HNL: [
		{
			file: 'Monnaie - Honduras, République, 10 cents, 1956 - btv1b113467785 (1 of 2).jpg',
			shape: 'coin',
			alt: '10 centavos coin, 1956'
		},
		{
			file: '20Lempira.jpg',
			shape: 'note',
			alt: '20 lempiras note, both sides'
		}
	],
	JOD: [
		{
			file: '10 JOD Obverse1.jpg',
			shape: 'note',
			alt: '10 dinars note'
		}
	],
	MVR: [
		{
			file: '1 Maldivian rufiyaa coin.jpg',
			shape: 'coin',
			alt: '1 rufiyaa coin'
		}
	],
	PEN: [
		{
			file: 'Peru Currency.png',
			shape: 'note',
			alt: 'Notes of the 2021 series'
		}
	],
	PGK: [
		{
			file: 'K50back.jpg',
			shape: 'note',
			alt: '50 kina commemorative note, 2008'
		}
	],
	XAF: [
		{
			file: 'Central African CFA franc (1000-franc bill).jpg',
			shape: 'note',
			alt: '1,000 francs note, 2022'
		}
	],
	DZD: [
		{
			file: 'Scan of 4 Algerian coins.jpg',
			shape: 'coin',
			alt: 'Coins of the Algerian dinar, 1998'
		},
		{
			file: 'فئه العمله 83.jpg',
			shape: 'note',
			alt: "10 dinars note of the Banque Centrale d'Algérie, dated 1 November 1970"
		}
	],
	HKD: [
		{
			file: 'HKD coins both side.png',
			shape: 'coin',
			alt: 'Coins of the Hong Kong dollar'
		},
		{
			file: 'Hong Kong 1,000 dollars note of the 2018 series, HSBC (Hong Kong Monetary Authority)',
			shape: 'note',
			alt: '1,000 dollars note of the 2018 series, issued by HSBC'
		}
	],
	AED: [
		{
			file: 'UAE 1 dirham coin, reverse.jpg',
			shape: 'coin',
			alt: '1 dirham coin, 2014'
		},
		{
			file: 'Paper currency.jpg',
			shape: 'note',
			alt: "5 and 10 dirhams notes of the UAE's first series"
		}
	],
	BHD: [
		{
			file: 'Bahrain 100 fils 1992.jpg',
			shape: 'coin',
			alt: '100 fils coin, 1992'
		}
	],
	ILS: [
		{
			file: 'Israeli 2 New-Shekel coins.jpg',
			shape: 'coin',
			alt: '2 new shekels coins, 2017'
		}
	],
	HUF: [
		{
			file: 'Hungarian money 2000 (cropped).jpg',
			shape: 'note',
			alt: '2,000 forints note, 2016 series'
		}
	],
	'X-INT': [
		{
			file: 'Islamic Sultanates. Delhi. Shams al-Dīn Iltutmish. AH 607-633 AD 1210-1235. AR Tanka (25mm, 11.07 g, 6h). Sind type.jpg',
			shape: 'coin',
			alt: 'Silver tanka of Iltutmish, 1210–1235'
		},
		{
			file: 'Billion Tanka of Firuz Shah Tughlaq, circa 1351-1388 CE, Mint Hazrat Delhi. INHCRF Coin Museum, Nashik, Maharashtra.jpg',
			shape: 'coin',
			alt: 'Billon tanka of Firuz Shah Tughlaq, struck at Delhi, 1351–1388'
		},
		{
			file: 'Quarter Tanka during the period of Ibrahim Lodhi.jpg',
			shape: 'coin',
			alt: 'Quarter tanka of Ibrahim Lodi, 1517–1526'
		},
		{
			file: 'Coin of Bahlul Lodi.jpg',
			shape: 'coin',
			alt: 'Coin of Bahlul Lodi, 1451–1489'
		}
	],
	'X-ING': [
		{
			file: 'Gupta Empire, Samudragupta, 335-380 AD, Gold Dinar, 7.9g, Javelin Type.jpg',
			shape: 'coin',
			alt: 'Gold dinar of Samudragupta, javelin type, 335–380 CE'
		},
		{
			file: 'India, Chandragupta II, Gupta Period - Coin with Figure of an Archer - 1977.62 - Cleveland Museum of Art.jpg',
			shape: 'coin',
			alt: 'Gold dinar of Chandragupta II, archer type, 375–415 CE'
		}
	],
	TOP: [
		{
			file: 'Tonga 10 paʻanga note of the 2023 series (National Reserve Bank of Tonga)',
			shape: 'note',
			alt: '10 paʻanga note of the 2023 series'
		}
	],
	WST: [
		{
			file: 'Samoa 10 tala polymer note, 2023 (Central Bank of Samoa)',
			shape: 'note',
			alt: '10 tala polymer note, 2023'
		}
	],
	LYD: [
		{
			file: 'Банкнота номиналом 10 динаров-cropped.jpg',
			shape: 'note',
			alt: '10 dinars note with Omar Mukhtar'
		},
		{
			file: 'Libya - 5 dinars 2.jpg',
			shape: 'note',
			alt: '5 dinars note, reverse'
		}
	],
	'X-EGD': [
		{
			file: 'Silver tetradrachm, Ptolemy IV Philopator, 221-205 BC.jpg',
			shape: 'coin',
			alt: 'Silver tetradrachm of Ptolemy IV with the eagle on a thunderbolt, 221–205 BCE'
		},
		{
			file: 'Tetradrachm from Alexandria 285-246 BC depicting Ptolemy II now in Palais de Rumine.jpg',
			shape: 'coin',
			alt: 'Tetradrachm of Ptolemy II struck at Alexandria, 285–246 BCE'
		}
	],
	'X-INK': [
		{
			file: 'Gold coin of Kanishka I.jpg',
			shape: 'coin',
			alt: 'Gold dinara of Kanishka I, about 127–150 CE'
		},
		{
			file: 'Double stater Vima Kadphises Guimet MG24356 (cropped).jpg',
			shape: 'coin',
			alt: 'Gold double dinara of Vima Kadphises, about 113–127 CE'
		}
	],
	VND: [
		{
			file: 'Several 500,000-dong banknotes fanned out on the reverse sides and stacked to form a circle-like shape.jpg',
			shape: 'note',
			alt: '500,000 đồng polymer notes, fanned out (photo 2025)'
		}
	],
	BIF: [
		{
			file: 'Burundi Franc 100 front.jpg',
			shape: 'note',
			alt: '100 francs note, 2011'
		}
	],
	ERN: [
		{
			file: '10 nakfa.jpg',
			shape: 'note',
			alt: '10 nakfa note of the 1997 series'
		}
	],
	'X-CRM': [
		{
			file: 'Cacao-moneda.jpg',
			shape: 'object',
			alt: 'Cacao beans shown as money, beside Spanish silver cob coins'
		}
	],
	'X-MXC': [
		{
			file: 'Cacao-moneda.jpg',
			shape: 'object',
			alt: 'Cacao beans shown as money, beside Spanish silver cob coins'
		},
		{
			file: 'Cacao en mercado.jpg',
			shape: 'object',
			alt: 'Cacao beans in a market in Mexico City'
		},
		{
			file: 'Bodl Arch.Selden.A.1 roll113D frame50.jpg',
			shape: 'object',
			alt: 'Cacao in the tribute of Xoconochco, Codex Mendoza, folio 47r, about 1541 (Bodleian Library)'
		},
		{
			file: 'Bodl Arch.Selden.A.1 roll113D frame51.jpg',
			shape: 'object',
			alt: 'Tribute of Quauhtochco, including 20 loads of cacao a year, Codex Mendoza, folio 48r, about 1541 (Bodleian Library)'
		},
		{
			file: 'Cacao - Fig 1. Aztec glyph or pictograph for 80 bales of cacao.png',
			shape: 'object',
			alt: 'Aztec glyph for 80 bales of cacao, each pennant standing for 20 (drawing, 1923)'
		}
	],
	ZMW: [
		{
			file: 'Zambian kwacha K200 note of the Heritage series, front (Bank of Zambia)',
			shape: 'note',
			alt: 'K200 note of the Heritage series'
		},
		{
			file: 'Cash bundel.jpg',
			shape: 'note',
			alt: 'Bundles of 100 kwacha notes'
		}
	],
	SSP: [
		{
			file: 'South Sudanese pound 1,000 note, front (Bank of South Sudan)',
			shape: 'note',
			alt: '1,000 pounds note, 2023'
		}
	],
	STN: [
		{
			file: 'São Tomé and Príncipe dobra 200 note of the 2018 family, front (Banco Central de São Tomé e Príncipe)',
			shape: 'note',
			alt: '200 dobras note of the 2018 family'
		},
		{
			file: 'São Tomé and Príncipe dobra: poster of the 2018 monetary reform (Banco Central de São Tomé e Príncipe)',
			shape: 'object',
			alt: 'Poster of the 2018 monetary reform, showing the new notes and coins'
		}
	],
	SYP: [
		{
			file: 'Syrian pound 100 note of 2025, front (Arabic Wikipedia)',
			shape: 'note',
			alt: '100 pounds note of 2025'
		}
	],
	MKD: [
		{
			file: 'Macedonian denar 5 denari coin (Bosnian Wikipedia, from the National Bank)',
			shape: 'coin',
			alt: '5 denari coin, 1993 design'
		},
		{
			file: 'Macedonia 1 denar, 1997 (ANS 2001.18.21)',
			shape: 'coin',
			alt: '1 denar coin, 1997: a sheepdog'
		}
	],
	MZN: [
		{
			file: 'Mozambican metical notes of the 2024 series (Banco de Moçambique)',
			shape: 'note',
			alt: 'Notes of the 2024 series, fronts and backs'
		}
	],
	VES: [
		{
			file: 'Moneda 1 Bolívar (Digital).png',
			shape: 'coin',
			alt: '1 bolívar coin, 2021'
		}
	],
	'X-ETA': [
		{
			file: 'Ezana gold coin with new moon and disc, 300-340 (circa). British Museum. 1989,0518.41.jpg',
			shape: 'coin',
			alt: 'Gold coin of Ezana with the crescent and disc, about 300–340 CE'
		},
		{
			file: 'Ezana gold coin with cross. British Museum. 1921,0316.1.jpg',
			shape: 'coin',
			alt: 'Gold coin of Ezana with the cross, about 340–400 CE'
		}
	],
	'X-TNC': [
		{
			file: 'Carthage EL shekel 2250013.jpg',
			shape: 'coin',
			alt: 'Electrum shekel with the head of Tanit and a horse, about 310–290 BCE'
		},
		{
			file: 'Carthage, gold half shekel, 241-238 BC.jpg',
			shape: 'coin',
			alt: 'Gold half shekel of the Libyan revolt, 241–238 BCE'
		}
	],
	'X-RUA': [
		{
			file: 'Государственная ассигнация 10 рублей, 1812. № 4575440--museum-cbr-ru.webp',
			shape: 'note',
			alt: 'State assignat for 10 rubles, 1812 (Bank of Russia museum)'
		},
		{
			file: 'RUS-A11b-Russian State Assignat-50 Rubles (1807).jpg',
			shape: 'note',
			alt: 'State assignat for 50 rubles, 1807 (National Museum of American History)'
		}
	],
	'X-RUG': [
		{
			file: 'Various grivnas (GIM) 01 by shakko.jpg',
			shape: 'object',
			alt: 'Silver grivnas of Novgorod, Chernigov and Kyiv, State Historical Museum, Moscow'
		},
		{
			file: 'Grivna.jpg',
			shape: 'object',
			alt: 'Novgorod silver grivnas, found near Koporye'
		},
		{
			file: "Ancient silver Hryvnia of Kievan Rus'.jpg",
			shape: 'object',
			alt: 'Kievan silver grivna, of the hexagonal kind used from the 1000s until the Mongol invasion of 1240'
		},
		{
			file: 'Money - 13-15c - Novgorod Kremlin Museum.jpg',
			shape: 'object',
			alt: 'Novgorod grivnas of the 1200s and 1300s, Kievan grivnas and crucibles (Novgorod Kremlin Museum)'
		}
	],
	'X-AOM': [
		{
			file: 'Portuguese Angola, 1 makuta 1814.jpg',
			shape: 'coin',
			alt: 'Copper makuta of Portuguese Angola, 1814'
		},
		{
			file: 'Angola 1,000 reis note, 1909 (ANS 1987.88.11)',
			shape: 'note',
			alt: '1,000 réis note of the Luanda branch of the Banco Nacional Ultramarino, 1 March 1909 (American Numismatic Society)'
		}
	],
	'X-ESM': [
		{
			file: 'Maravedís de los Reyes Católicos acuñada en Cuenca.jpg',
			shape: 'coin',
			alt: '4 maravedís of the Catholic Monarchs, Cuenca mint, about 1474–1504'
		},
		{
			file: 'Monnaie - Espagne, Castille et Leon, Alphonse XI, noven - btv1b11335300h (1 of 2).jpg',
			shape: 'coin',
			alt: 'Billon noven of Alfonso XI of Castile, 1312–1350 (Bibliothèque nationale de France)'
		}
	],
	'X-AOP': [
		{
			file: 'Banco Nacional Ultramarino, Angola (1921) - 2.50 Escudos, Front (Proof).jpg',
			shape: 'note',
			alt: '2.50 escudos specimen note of the Banco Nacional Ultramarino for Angola, 1921'
		},
		{
			file: 'Angola 50 centavos note, 1921 (HVB Stiftung AGO-62)',
			shape: 'note',
			alt: '50 centavos note of the government of Angola, 1921'
		}
	],
	'X-INE': [
		{
			file: '1 Escudo (1959).jpg',
			shape: 'coin',
			alt: '1 escudo coin of Portuguese India, 1959'
		}
	],
	'X-INP': [
		{
			file: 'IPT001.JPG',
			shape: 'coin',
			alt: '1 rupia coin of Portuguese India with King Carlos I, about 1900'
		},
		{
			file: 'Portuguese India, 0.5 tanga 1903, Carlos I.jpg',
			shape: 'object',
			alt: 'Half tanga of Portuguese India with King Carlos I, 1903 (both sides)'
		},
		{
			file: 'Portuguese India rupia, 1881 (ANS 1956.163.1586)',
			shape: 'coin',
			alt: 'Silver rupia of Portuguese India with King Luís I, 1881 (American Numismatic Society)'
		}
	],
	'X-STE': [
		{
			file: '50 escudo São Tome - 1970.png',
			shape: 'coin',
			alt: '50 escudos coin of São Tomé and Príncipe, 1970'
		}
	],
	'X-DZF': [
		{
			file: 'F ALG 10 NF E.jpg',
			shape: 'note',
			alt: "10 nouveaux francs note of the Banque de l'Algérie, 1961"
		}
	],
	TPE: [
		{
			file: 'Escudo Timor vorn 1970.tif',
			shape: 'object',
			alt: 'Escudo coins of Portuguese Timor, 1970'
		}
	],
	'X-AHK': [
		{
			file: '20 kronen 1900 obverse.jpg',
			shape: 'note',
			alt: '20 kronen note of the Austro-Hungarian Bank, 1900'
		},
		{
			file: 'AHK 10000 1918 obverse.jpg',
			shape: 'note',
			alt: '10,000 kronen note of the Austro-Hungarian Bank, 1918'
		}
	],
	'X-CSO': [
		{
			file: 'One Czechoslovak Crown.png',
			shape: 'coin',
			alt: '1 koruna coin, 1929'
		},
		{
			file: 'CZE-1-Republika Ceskoslovenska-10 Korun (1919, Provisional issue).jpg',
			shape: 'note',
			alt: '10 korun provisional note: an Austro-Hungarian note of 1915 stamped for Czechoslovakia, 1919'
		}
	],
	'X-CSR': [
		{
			file: 'Czechoslovak Republic 5 korun 1944 liberation banknote reverse - Klichau Museum.jpg',
			shape: 'note',
			alt: '5 korun liberation note, 1944'
		}
	],
	'X-DKR': [
		{
			file: '1868 Danish 2 rigsdaler obverse.png',
			shape: 'coin',
			alt: 'Silver 2 rigsdaler with Christian IX, 1868'
		}
	],
	'X-GTP': [
		{
			file: '1 peso Rafael Carrera - 1864 R.png',
			shape: 'coin',
			alt: 'Silver peso with Rafael Carrera, 1864'
		}
	],
	'X-ICP': [
		{
			file: '20 Piastres 1898 face.jpg',
			shape: 'note',
			alt: "20 piastres note of the Banque de l'Indo-Chine, Saigon, 1898"
		},
		{
			file: 'French Indochina Piastre 1885 without background.png',
			shape: 'coin',
			alt: 'Silver trade piastre of French Indochina, 1885'
		}
	],
	'X-KRY': [
		{
			file: '1 Yen in Gold - Bank of Chosen (1911) 01.jpg',
			shape: 'note',
			alt: '1 yen note of the Bank of Chosen, 1911'
		},
		{
			file: '100 Yen - Bank of Chosen (1938) 01.jpg',
			shape: 'note',
			alt: '100 yen note of the Bank of Chosen, 1938'
		}
	],
	'X-LRK': [
		{
			file: '100 Kip (Laos, 1957).jpg',
			shape: 'note',
			alt: '100 kip note of the Kingdom of Laos, 1957'
		}
	],
	'X-MYD': [
		{
			file: 'Malayan Dollar note, 50 cent, Obverse.jpg',
			shape: 'note',
			alt: '50 cents note of the Board of Commissioners of Currency, Malaya, 1941'
		},
		{
			file: 'One Cent Straits Settlements Malay States 1st July 1941.png',
			shape: 'note',
			alt: '1 cent note of the Board of Commissioners of Currency, Malaya, 1941'
		}
	],
	'X-PAP': [
		{
			file: 'Pound 10 1939.jpg',
			shape: 'note',
			alt: '10 pounds note of the Palestine Currency Board, 1939'
		}
	],
	'X-SSD': [
		{
			file: 'Straits Settlements - 1935 - $1 banknote (obverse).jpg',
			shape: 'note',
			alt: '1 dollar note of the Straits Settlements with George V, 1935'
		},
		{
			file: '1 dollar Eo Biển Edward VII 1903.png',
			shape: 'coin',
			alt: 'Silver dollar of the Straits Settlements with Edward VII, 1903'
		}
	],
	'X-SVP': [
		{
			file: '100 Đồng - South Vietnam (1966) 03.png',
			shape: 'note',
			alt: '100 đồng note of the National Bank of Vietnam, 1966'
		},
		{
			file: 'South Vietnam 1 Dong Coin 1964 (correction).jpg',
			shape: 'coin',
			alt: '1 đồng coin, 1964'
		}
	],
	'X-XTF': [
		{
			file: 'Fiorino 1856.jpg',
			shape: 'coin',
			alt: 'Silver fiorino of Leopold II of Tuscany, 1856'
		}
	],
	'X-XWP': [
		{
			file: 'Two shilling coin from British West Africa.jpg',
			shape: 'coin',
			alt: '2 shillings coin of British West Africa, 1949'
		}
	],
	'X-EGF': [
		{
			file: 'Egitto, califfo al mustansir, dinar fatimide, 1035-1094.JPG',
			shape: 'coin',
			alt: 'Gold dinar of al-Mustansir, 1036–1094'
		},
		{
			file: "Dinar of al-Mu'izz li-Din Allah, AH 343.jpg",
			shape: 'coin',
			alt: "Gold dinar of al-Mu'izz, al-Mansuriya, 954–955 (AH 343)"
		},
		{
			file: 'Gold dinar of al-Hafiz li-Din Allah, AH 544.jpg',
			shape: 'coin',
			alt: 'Gold dinar of al-Hafiz, struck at Alexandria, 1149 (AH 544)'
		}
	],
	'X-USW': [
		{
			file: "Ensign of New England (St George's Cross).svg",
			shape: 'object',
			alt: "The Red Flag of New England, St George's cross with a pine tree, first recorded in 1686 (modern drawing)"
		},
		{
			file: 'Wampum belt, Iroquois and Algonkian, commemorating peace treaty in 17th century - Native American collection - Peabody Museum, Harvard University - DSC05418.JPG',
			shape: 'object',
			alt: 'Wampum belt commemorating a peace treaty, Iroquois and Algonquian, 1600s (Peabody Museum, Harvard)'
		},
		{
			file: 'Wampum shell.jpg',
			shape: 'object',
			alt: 'Quahog shell from Long Island, the shell purple wampum was cut from (Pointe-à-Callière, Montreal)'
		},
		{
			file: 'Wampum peek bead girdle (detail).jpg',
			shape: 'object',
			alt: 'Girdle of dark and white wampum beads, 1656 (detail)'
		},
		{
			file: 'Wampum at Seneca Iroquois National Museum.jpg',
			shape: 'object',
			alt: 'Strands of white wampum said to have belonged to Red Jacket, Seneca Iroquois National Museum'
		}
	],
	'X-RUM': [
		{
			file: 'Denga moskovskaya coins (1480s, Kremlin museums) by shakko.jpg',
			shape: 'object',
			alt: 'Silver dengas of Moscow, 1480s, Kremlin Museums'
		},
		{
			file: 'Post-Medieval Coin, Kopeck of Ivan IV (the Terrible) of Russia (FindID 870027).jpg',
			shape: 'coin',
			alt: 'Silver denga of Ivan IV as grand prince, 1533–1547'
		}
	],
	'X-GUR': [
		{
			file: 'India Gulf Rupee 1957.jpg',
			shape: 'note',
			alt: '1 rupee Gulf note of the Government of India, 1957 series'
		},
		{
			file: 'Gulf rupee 10 rupees note (German Wikipedia)',
			shape: 'note',
			alt: '10 rupees Gulf note of the Reserve Bank of India, 1959'
		}
	],
	'X-NHF': [
		{
			file: '100 Francs of New Hebrides 1966.png',
			shape: 'coin',
			alt: 'Silver 100 francs coin of the New Hebrides, 1966'
		},
		{
			file: 'New Hebrides franc 2 francs coin of 1979 (German Wikipedia)',
			shape: 'coin',
			alt: '2 francs coin of the New Hebrides, 1979'
		}
	],
	'X-XMB': [
		{
			file: 'Banknote (AM 786991-1).jpg',
			shape: 'note',
			alt: '1 dollar note of the Board of Commissioners of Currency, Malaya and British Borneo, 1959'
		},
		{
			file: 'Malaya&BritishBorneo 5Dollars front.jpg',
			shape: 'note',
			alt: '5 dollars note of the Board of Commissioners of Currency, Malaya and British Borneo, 1953'
		}
	],
	MVP: [
		{
			file: "Male' National Museum Innen Geld 3.jpg",
			shape: 'note',
			alt: 'Maldivian rupee notes in the National Museum, Malé'
		},
		{
			file: "Male' National Museum Innen Geld 1.jpg",
			shape: 'note',
			alt: 'Maldivian rupee notes in the National Museum, Malé'
		},
		{
			file: "Male' National Museum Innen Geld 2.jpg",
			shape: 'note',
			alt: 'Maldivian rupee notes in the National Museum, Malé'
		}
	],
	'X-MZR': [
		{
			file: 'Mozambi.jpg',
			shape: 'coin',
			alt: 'Spanish 8 reales of 1740, countermarked for Mozambique'
		},
		{
			file: 'Mozambique 2,500 réis note of 1906 (Caixa Geral de Depósitos)',
			shape: 'note',
			alt: '2,500 réis note of the Banco Nacional Ultramarino, payable at Lourenço Marques, 1906 (cancelled)'
		}
	],
	'X-MLC': [
		{
			file: 'Monetaria moneta.JPG',
			shape: 'object',
			alt: 'Money cowries on a beach in the Maldives, where the cowries used as money in West Africa were gathered'
		},
		{
			file: 'Naturalis Biodiversity Center - ZMA.MOLL.46738 - Monetaria moneta (Linnaeus, 1758) - Cypraeidae - Mollusc shell.jpeg',
			shape: 'object',
			alt: 'Money cowries from the Maldives (Naturalis Biodiversity Center)'
		},
		{
			file: 'Comptage des Kawris dans un poste-Boucle du Niger.jpg',
			shape: 'object',
			alt: 'Counting cowries at a post in the Niger bend, about 1905 (photograph by Edmond Fortier)'
		},
		{
			file: 'Lister Nigritarum moneta.png',
			shape: 'object',
			alt: "The money cowry as “Nigritarum moneta”, money of West Africa, in Martin Lister's Historia conchyliorum, 1688"
		}
	],
	'X-HUD': [
		{
			file: 'Ungarn- Rudolf II. - Münzkabinett, Berlin - 5478920.jpg',
			shape: 'coin',
			alt: 'Gold ducat of Rudolf II with St Ladislaus and the Madonna, 1588'
		},
		{
			file: 'Matthias Corvinus florint 755272.jpg',
			shape: 'coin',
			alt: 'Gold florin of Matthias Corvinus with the Madonna and St Ladislaus, about 1470–1490'
		},
		{
			file: 'FlorenKarlaRobertazAnjou.jpg',
			shape: 'coin',
			alt: 'Gold florin of Charles I with the lily, about 1325–1342'
		},
		{
			file: 'Hungary 1629 100 Ducats.jpg',
			shape: 'coin',
			alt: 'Gold 100 ducats of Hungary, 1629 (Smithsonian)'
		}
	],
	BAD: [
		{
			file: 'Bosnia and Herzegovina dinar 100 dinara note of 1992 (Bosnian Wikipedia)',
			shape: 'note',
			alt: '100 dinara note of the National Bank of Bosnia and Herzegovina, 1992'
		},
		{
			file: 'Bosnia and Herzegovina dinar 1,000 dinara note of 1992 (Bosnian Wikipedia)',
			shape: 'note',
			alt: '1,000 dinara note of the National Bank of Bosnia and Herzegovina, 1992'
		}
	],
	BAN: [
		{
			file: 'Bosnia and Herzegovina new dinar 100 dinara note of 1994 (Bosnian Wikipedia)',
			shape: 'note',
			alt: '100 new dinara note of the National Bank of Bosnia and Herzegovina, 1994'
		},
		{
			file: 'Bosnia and Herzegovina new dinar 500 dinara note of 1994 (Bosnian Wikipedia)',
			shape: 'note',
			alt: '500 new dinara note of the National Bank of Bosnia and Herzegovina, 1994'
		}
	],
	HRD: [
		{
			file: 'Croatian dinar 100,000 dinara note of 1993 (Bosnian Wikipedia)',
			shape: 'note',
			alt: '100,000 dinara note with Ruđer Bošković, 1993'
		},
		{
			file: 'Croatian dinar 1,000 dinara note of 1991 (Bosnian Wikipedia)',
			shape: 'note',
			alt: '1,000 dinara note with Ruđer Bošković, 1991'
		}
	],
	MLF: [
		{
			file: 'Malian franc 1,000 francs note (German Wikipedia)',
			shape: 'note',
			alt: '1,000 francs note of the Banque centrale du Mali, both sides, 1970s'
		}
	],
	MZE: [
		{
			file: 'Mozambican escudo 1,000 escudos note of 1972 (Russian Wikipedia)',
			shape: 'note',
			alt: '1,000 escudos note of the Banco Nacional Ultramarino for Mozambique, 1972'
		},
		{
			file: 'Mozambican escudo 2.50 escudos coin of 1955 (German Wikipedia)',
			shape: 'coin',
			alt: '2.50 escudos coin of Mozambique, 1955'
		}
	],
	VNN: [
		{
			file: 'Vietnamese dong 1 dong note of 1976 (Italian Wikipedia)',
			shape: 'note',
			alt: '1 đồng note of the State Bank of Vietnam, 1976 series, both sides'
		}
	],
	'X-AOE': [
		{
			file: 'Angolan escudo 10 escudos coin of 1952 (German Wikipedia)',
			shape: 'coin',
			alt: '10 escudos coin of Angola, 1952'
		}
	],
	'X-STR': [
		{
			file: 'São Tomé 5,000 réis note of the Banco Nacional Ultramarino (Caixa Geral de Depósitos)',
			shape: 'note',
			alt: "5,000 réis note of the Banco Nacional Ultramarino's Luanda branch, stamped payable at its São Tomé agency, printed in 1868"
		}
	],
	'X-GWR': [
		{
			file: 'Portuguese Guinea 5,000 réis specimen note of 1909 (Caixa Geral de Depósitos)',
			shape: 'note',
			alt: "5,000 réis specimen note of the Banco Nacional Ultramarino's Bolama agency, 1909"
		}
	],
	'X-TON': [
		{
			file: 'Tongan pound £1 note of 1921–1935, both sides (National Reserve Bank of Tonga)',
			shape: 'note',
			alt: '£1 treasury note of the Government of Tonga, both sides, 1921–1935 series'
		},
		{
			file: 'Tongan pound 4 shillings note of 1936–1941, both sides (National Reserve Bank of Tonga)',
			shape: 'note',
			alt: '4 shillings treasury note of the Government of Tonga, both sides, 1936–1941 series'
		}
	],
	// A unit of account only: the Official Journal's pages that defined and used it (legislation.gov.uk's
	// scans, OGL 3.0). The icon is the basket of nine currencies in Article 1 of the first.
	'X-EUA': [
		{
			file: '75-250-EEC- Council Decision of 21 April 1975 on the definition and conversion of the European unit of account used for expressing the amounts of aid mentioned in Article 42 of the ACP-EEC convention of Lomé (repealed) (EUD 1975-250).pdf',
			shape: 'object',
			crop: { x: 0.505, y: 0.435, width: 0.32, height: 0.125 },
			trim: false,
			alt: 'Council Decision 75/250/EEC of 21 April 1975, defining the European unit of account as 0.828 German marks, 0.0885 pounds sterling and seven other amounts (Official Journal L 104)'
		},
		{
			file: '77-250-EEC- Council Decision of 22 March 1977 on the allocation of 7 438 500 European units of account to the European Development Fund (1975) (EUD 1977-250).pdf',
			shape: 'object',
			alt: 'Council Decision 77/250/EEC of 22 March 1977, allocating 7,438,500 European units of account to the European Development Fund'
		}
	],
	// Portuguese coins, as Cape Verde used them: it had notes of its own but no coins (Wikipedia, Cape Verdean real).
	'X-CVR': [
		{
			file: 'Portugal 40 Reis 1847 - Obverse.JPG',
			shape: 'coin',
			alt: "Portuguese 40 réis of the Prince Regent João, 1814: Cape Verde used Portugal's coins"
		},
		{
			file: 'Cape Verde 10,000 réis note, 1909 (HVB Stiftung CPV-7a)',
			shape: 'note',
			alt: "10,000 réis note of the Banco Nacional Ultramarino's Cape Verde agency, 1909: Vasco da Gama"
		}
	],
	// New Zealand's coins, as Western Samoa used them from 1934 (before then, the United Kingdom's); it had no coins of its own.
	'X-WSP': [
		{
			file: '1940 New Zealand Penny, Reverse, Proof (edit1).png',
			shape: 'coin',
			alt: "New Zealand penny, 1940: Western Samoa used New Zealand's coins from 1934"
		},
		{
			file: '1933 New Zealand Florin, Reverse, Proof.png',
			shape: 'coin',
			alt: "New Zealand florin, 1933: Western Samoa used New Zealand's coins from 1934"
		}
	],
	'X-IRT': [
		{
			file: 'Gold coin of Fath-Ali Shah Qajar, struck at the Shiraz mint.jpg',
			shape: 'coin',
			alt: 'Gold tūmān of Fath-Ali Shah, Shiraz, 1818/19 (AH 1234)'
		},
		{
			file: 'Gold coin of Karim Khan Zand, minted in Shiraz.jpg',
			shape: 'coin',
			alt: 'Gold quarter mohur of Karim Khan Zand, Shiraz, 1768/69 (AH 1182)'
		},
		{
			file: 'Coin of Shah Abbas the Great, minted in Mashhad.jpg',
			shape: 'coin',
			alt: 'Gold heavy ašrafī of Abbas I, Mashhad, 1605/06 (AH 1014)'
		},
		{
			file: 'Coin of Shah Ismail I, minted in Tabriz.jpg',
			shape: 'coin',
			alt: 'Gold ašrafī of Ismail I, Tabriz, 1519/20 (AH 926)'
		}
	],
	'X-EGA': [
		{
			file: 'Gold ashrafi LACMA M.2002.1.438 (2 of 2).jpg',
			shape: 'coin',
			alt: 'Gold ashrafi struck in Egypt, 1450–1500 (Los Angeles County Museum of Art)'
		},
		{
			file: 'Barsbay gold ashrafi 1422 1438.jpg',
			shape: 'coin',
			alt: 'Gold ashrafi of al-Ashraf Barsbay, 1422–1438 (British Museum)'
		}
	],
	'X-ATT': [
		{
			file: 'AUSTRIA-HUNGARY MARIA THERESA 1780 -THALER a - Flickr - woody1778a.jpg',
			shape: 'coin',
			alt: 'Reverse of a thaler dated 1780: every one struck since has carried that date'
		}
	],
	'X-MAC': [
		{
			file: "Ensign of New England (St George's Cross).svg",
			shape: 'object',
			alt: "The Red Flag of New England, St George's cross with a pine tree, first recorded in 1686 (modern drawing)"
		},
		{
			file: 'Seal of the Massachusetts Bay Colony.svg',
			shape: 'object',
			alt: 'Seal of the Massachusetts Bay Colony, 1629–1686 (modern drawing)'
		},
		{
			file: 'Massachusetts seal of 1775 Ense petit placidam sub libertate quietem.png',
			shape: 'object',
			alt: 'Seal of Massachusetts of 1775, engraved by Paul Revere'
		},
		{
			file: 'An Appeal to Heaven Flag.svg',
			shape: 'object',
			alt: "Pine Tree Flag, “An Appeal to Heaven”, the Massachusetts navy's flag from 1776"
		},
		{
			file: 'US-Colonial (MA-258)-Massachusetts-16 Oct 1778 (OBV).jpg',
			shape: 'note',
			alt: 'Eightpence bill of the State of Massachusetts Bay, 16 October 1778, engraved and printed by Paul Revere'
		},
		{
			// Not the Province's, as Commons says: "We jointly and severally, for our selves and partners", "Dated at Ipswich".
			file: 'US-Colonial (MA-87.15)-Massachusetts-1 May 1741 OBV.jpg',
			shape: 'note',
			alt: 'Two shillings bill of a private bank at Ipswich, Massachusetts Bay, 1 May 1741, payable in produce or manufactures'
		},
		{
			file: 'Robert Sanderson - Shilling - 1940.438 - Cleveland Museum of Art.jpg',
			shape: 'coin',
			alt: 'Pine Tree shilling of Massachusetts, dated 1652 (struck 1667–1674)'
		}
	],
	'X-NYC': [
		{
			file: 'New York Union Flag (1775).svg',
			shape: 'object',
			alt: '“George Rex” flag flown in New York in 1775 (reconstruction)'
		},
		{
			file: 'Naval ensign of New York (1775).svg',
			shape: 'object',
			alt: "Beaver ensign of New York's navy, 1775 (reconstruction)"
		},
		{
			file: 'US-Colonial (NY-173)-New York-2 Aug 1775 OBV.jpg',
			shape: 'note',
			alt: 'Two shillings note of the New York City Water Works, in current money of the colony, 2 August 1775'
		},
		{
			file: 'US-Colonial (NY-2)-New York-31 May 1709.jpg',
			shape: 'note',
			alt: 'Ten shillings bill of the Colony of New York, 31 May 1709'
		}
	],
	'X-PAC': [
		{
			file: '1747 Pennsylvania Associators Flag (reconstruction).png',
			shape: 'object',
			alt: 'Flag of the Pennsylvania Associators, designed by Benjamin Franklin, 1747 (reconstruction)'
		},
		{
			file: 'US-Colonial (PA-149)-Pennsylvania-20 Mar 1771 OBV.jpg',
			shape: 'note',
			alt: 'Twenty shillings bill of the Province of Pennsylvania, 20 March 1771'
		},
		{
			file: 'US-Colonial (PA-115)-Pennsylvania-18 Jun 1764.jpg',
			shape: 'note',
			alt: 'Threepence bill of the Province of Pennsylvania, 18 June 1764, printed by Benjamin Franklin and David Hall (both sides)'
		}
	],
	'X-VAC': [
		{
			file: 'Seal of the Colony of Virginia MET 148299.jpg',
			shape: 'object',
			alt: 'Wax impression of the seal of the Colony of Virginia, 1767–1776 (Metropolitan Museum of Art)'
		},
		{
			file: 'Seal of Virginia (1714).png',
			shape: 'object',
			alt: 'Seal of the Colony of Virginia of 1714'
		},
		{
			file: 'US-Colonial (VA-69)-Virginia-4 Mar 1773 OBV.jpg',
			shape: 'note',
			alt: 'Three pounds note of the Colony of Virginia, 4 March 1773'
		}
	],
	'X-CTC': [
		{
			file: "Ensign of New England (St George's Cross).svg",
			shape: 'object',
			alt: "The Red Flag of New England, St George's cross with a pine tree, first recorded in 1686 (modern drawing)"
		},
		{
			file: 'US-Colonial (CT-178)-Connecticut -2 Jan 1775 OBV.jpg',
			shape: 'note',
			alt: 'Forty shillings bill of the Colony of Connecticut, 2 January 1775'
		}
	],
	'X-DEC': [
		{
			file: 'A map of Maryland with the Delaware counties and the southern part of New Jersey &c (NYPL b14946021-1258620).jpg',
			shape: 'object',
			alt: "Thomas Kitchin's map of Maryland with the Delaware counties, 1757 (New York Public Library)"
		},
		{
			file: 'US-Colonial (DE-76)-Delaware-1 Jan 1776 OBV.jpg',
			shape: 'note',
			alt: 'Four shillings bill of Delaware, 1 January 1776'
		}
	],
	'X-GAC': [
		{
			file: 'SavannahColony.JPG',
			shape: 'object',
			alt: 'Savannah, the first town of the colony of Georgia, in 1734'
		},
		{
			file: 'US-Colonial (GA-124)-Georgia-4 May 1778 OBV.jpg',
			shape: 'note',
			alt: 'Forty dollars bill of Georgia, 4 May 1778, issued in dollars'
		}
	],
	'X-NHC': [
		{
			file: "Ensign of New England (St George's Cross).svg",
			shape: 'object',
			alt: "The Red Flag of New England, St George's cross with a pine tree, first recorded in 1686 (modern drawing)"
		},
		{
			file: '1 Shilling - New Hampshire (1776).jpg',
			shape: 'note',
			alt: 'One shilling bill of New Hampshire, 1776 (both sides)'
		}
	],
	'X-NJC': [
		{
			file: 'A new mapp of East and West New Jarsey (sic) - being an exact survey LOC 97683601 (cropped).jpg',
			shape: 'object',
			alt: 'Map of East and West New Jersey, 1706 (Library of Congress)'
		},
		{
			file: 'US-Colonial (NJ-179)-New Jersey-25 Mar 1776 OBV.jpg',
			shape: 'note',
			alt: 'Twelve shillings bill of the Colony of New Jersey, 25 March 1776'
		}
	],
	'X-NCC': [
		{
			file: 'Seal of the Colony of North Carolina (1730–1767, obverse).jpg',
			shape: 'object',
			alt: 'Seal of the Province of North Carolina, 1730–1767'
		},
		{
			file: 'Seal of the Colony of North Carolina (obverse).jpg',
			shape: 'object',
			alt: 'Seal of the Province of North Carolina, from 1767'
		},
		{
			file: '10 Shillings, North Carolina, 1754 - National Museum of American History - DSC00185.jpg',
			shape: 'note',
			alt: 'Ten shillings proclamation-money bill of North Carolina, 1754'
		},
		{
			file: 'US-Colonial (NC-33)-North Carolina-27 Nov 1729 OBV.jpg',
			shape: 'note',
			alt: 'Handwritten three pounds bill of the Province of North Carolina, 27 November 1729'
		}
	],
	'X-RIC': [
		{
			file: "Ensign of New England (St George's Cross).svg",
			shape: 'object',
			alt: "The Red Flag of New England, St George's cross with a pine tree, first recorded in 1686 (modern drawing)"
		},
		{
			file: 'Seal of the Colony of Rhode Island and Providence Plantations.svg',
			shape: 'object',
			alt: "Rhode Island's anchor seal, “Hope”, as printed on its 9 pence note of 1787 (modern drawing)"
		},
		{
			file: 'US-Colonial (RI-26b)-Rhode Island-15 Aug 1737-8.jpg',
			shape: 'note',
			alt: 'Two pounds bill of the Colony of Rhode Island, 1737–1738 (both sides)'
		}
	],
	'X-SCC': [
		{
			file: 'Moultrie Flag (no text).svg',
			shape: 'object',
			alt: "Moultrie flag, South Carolina's flag in the Revolution, designed in 1775"
		},
		{
			file: 'US-Colonial (SC-149)-South Carolina-10 April 1778.jpg',
			shape: 'note',
			alt: 'Ten shillings bill of South Carolina, 10 April 1778'
		},
		{
			file: 'Recto South Carolina 10 pounds 1775 urn-3 HBS.Baker.AC 1104434.jpeg',
			shape: 'note',
			alt: "Ten pounds certificate of South Carolina's Provincial Congress, 1 June 1775"
		}
	],
	'X-MDC': [
		{
			file: 'Calvert family banner.svg',
			shape: 'object',
			alt: 'Banner of the Calverts, Lords Baltimore, proprietors of Maryland from 1632'
		},
		{
			file: 'Laws of Maryland at large, with proper indexes Fleuron W007025-3.png',
			shape: 'object',
			alt: 'Arms of Maryland in its Laws, printed in 1765'
		},
		{
			file: 'US-Colonial (MD-55)-Maryland-1 Mar 1770 OBV.jpg',
			shape: 'note',
			alt: 'One dollar bill of the Province of Maryland, 1 March 1770, issued in dollars'
		}
	],
	'X-EGB': [
		{
			file: 'Weight of 3 Deben in the Shape of a Gazelle MET DT226230.jpg',
			shape: 'object',
			alt: 'Bronze weight of three deben (262 g, a deben of 87 g) in the shape of a gazelle, about 1390–1352 BCE (Metropolitan Museum of Art)'
		},
		{
			file: "Bull's-Head Weight of 2 Deben MET 68.139.2 01.jpg",
			shape: 'object',
			alt: "Bronze weight of two deben (181 g, a deben of 91 g) in the shape of a bull's head, about 1550–1391 BCE (Metropolitan Museum of Art)"
		}
	],
	'X-EGG': [
		{
			file: 'Seventy deben weight MET DP157550.jpg',
			shape: 'object',
			alt: 'Inscribed stone weight of seventy deben (1 kg, a deben of about 14 g), about 1850–1640 BCE (Metropolitan Museum of Art)'
		}
	],
	'X-ITG': [
		{
			file: "3 scudi d'argento, genova 1713.JPG",
			shape: 'coin',
			alt: 'Silver 3 scudi of the Republic of Genoa, 1713'
		},
		{
			file: "Genova, 3 scudi d'argento, 1693.JPG",
			shape: 'coin',
			alt: 'Silver 3 scudi of the Republic of Genoa, 1693 (Palazzo Doria-Tursi)'
		},
		{
			file: "Due scudi d'argento, genova 1610.JPG",
			shape: 'coin',
			alt: 'Silver 2 scudi of the Republic of Genoa, 1610'
		},
		{
			file: "Genova, repubblica (dogi biennali), scudo d'oro, 1541.JPG",
			shape: 'coin',
			alt: 'Gold scudo of the Republic of Genoa, 1541 (Palazzo Blu, Pisa)'
		},
		{
			file: 'Genova, tommaso di campofregoso, genovino in oro, con castello entro cornice polilobata, 1436-1442 ca.jpg',
			shape: 'coin',
			alt: 'Gold genovino of the doge Tommaso di Campofregoso, about 1436–1442'
		},
		{
			file: 'Genova, grosso, 1337-1344.jpg',
			shape: 'coin',
			alt: 'Silver grosso of Genoa, 1337–1344'
		},
		{
			file: 'Genovino di III tipo in oro, dal 1280.JPG',
			shape: 'coin',
			alt: 'Gold genovino of the third type, struck from 1280 (Palazzo Doria-Tursi)'
		}
	],
	'X-GPF': [
		{
			file: 'Monnaie - Guadeloupe, colonie française, 1 franc, Paris, 1903 - btv1b113372732 (1 of 2).jpg',
			shape: 'coin',
			alt: '1 franc of Guadeloupe and its dependencies, 1903 (Bibliothèque nationale de France)'
		},
		{
			file: 'GUA-A15-Guadaloupe Tresor Colonial Bons de Caisse-1 franc (1863).jpg',
			shape: 'note',
			alt: '1 franc note (bon de caisse) of the Colonial Treasury of Guadeloupe, 15 November 1863 (National Museum of American History)'
		}
	],
	'X-MQF': [
		{
			file: 'Martinique 1 franc, 1922 (ANS 1950.122.281)',
			shape: 'coin',
			alt: '1 franc of the colony of Martinique, 1922 (American Numismatic Society)'
		},
		{
			file: 'Monnaie - Martinique, colonie française, 1 franc, 1897 - btv1b113373364 (2 of 2).jpg',
			shape: 'coin',
			alt: '1 franc of the colony of Martinique, 1897: “bon pour 1 franc” (Bibliothèque nationale de France)'
		}
	],
	'X-REF': [
		{
			file: '5F Reunion.jpg',
			shape: 'coin',
			alt: 'Aluminium 5 francs of Réunion with sugar cane, a type struck from 1955'
		},
		{
			file: 'Bon pour 25 centimes de franc de la colonie de la Réunion, 1920, NM4205.jpg',
			shape: 'object',
			crop: { x: 0.32, y: 0.19, width: 0.44, height: 0.61 },
			alt: 'Aluminium 25 centimes token of the colony of Réunion, 1920 (Musée Carnavalet)'
		}
	],
	ECS: [
		{
			file: 'Monnaie - Equateur, République, 1 sucre, 1937 - btv1b11346813t (1 of 2).jpg',
			shape: 'coin',
			alt: '1 sucre coin, 1937 (Bibliothèque nationale de France)'
		},
		{
			file: 'Monnaie - Equateur, République, 10 sucres, 1899 - btv1b113468093 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Gold 10 sucres coin with Sucre, 1899 (Bibliothèque nationale de France)'
		}
	],
	'X-NFD': [
		{
			file: 'Monnaie - Terre neuve, colonie anglaise, Victoria, 1 cent, 1865 - btv1b11337459p (2 of 2).jpg',
			shape: 'coin',
			alt: '1 cent of Newfoundland, 1865 (Bibliothèque nationale de France)'
		},
		{
			file: 'NFLD 2 dollar bill.jpg',
			shape: 'note',
			alt: '2 dollars note of the Union Bank of Newfoundland, 1 May 1882'
		}
	],
	'X-BCF': [
		{
			file: 'Belgian Congo 5 francs, 1947 (ANS 1950.122.509)',
			shape: 'coin',
			alt: 'Brass 5 francs of the Belgian Congo with an elephant, 1947 (American Numismatic Society)'
		},
		{
			file: 'Pièce Congo 1887.jpg',
			shape: 'object',
			alt: 'Copper 5 centimes of the Congo Free State, 1887 (both sides)'
		}
	],
	'X-PYP': [
		{
			file: 'Paraguay, 4 centesimo, 1870.jpg',
			shape: 'object',
			alt: 'Copper 4 centésimos of Paraguay, 1870 (both sides)'
		}
	],
	ISJ: [
		{
			file: 'Coins of Iceland Island 25 aurar 1925 10 aurar 1922.jpg',
			shape: 'object',
			alt: '10 aurar coins of 1922 and a 25 aurar coin of 1925 (both sides)'
		}
	],
	'X-SYL': [
		{
			file: '1 сирийский фунт 1994 (аверс).jpg',
			shape: 'coin',
			crop: { x: 0.12, y: 0.035, width: 0.63, height: 0.54 },
			alt: '1 pound coin of Syria, 1994'
		}
	],
	'X-GMP': [
		{
			file: 'Gambian 1 pound note, about 1965, front (NMAH NU.79.112)',
			shape: 'note',
			alt: '1 pound note of the Gambia Currency Board, about 1965, with a sailing boat'
		},
		{
			file: 'Gambian 4 shillings coin, 1966 (NMAH 1941423)',
			shape: 'coin',
			round: false,
			trim: false,
			alt: '4 shillings coin of The Gambia, 1966, both sides: Elizabeth II; a crocodile'
		},
		{
			file: 'Gambian 2 shillings coin, 1966 (NMAH 1935369)',
			shape: 'coin',
			round: false,
			trim: false,
			alt: '2 shillings coin of The Gambia, 1966, both sides: Elizabeth II; the head of an ox'
		},
		{
			file: 'Gambian 1 shilling coin, 1966 (NMAH 1935371)',
			shape: 'coin',
			round: false,
			trim: false,
			alt: '1 shilling coin of The Gambia, 1966, both sides: Elizabeth II; a palm'
		},
		{
			file: 'Gambian 6 pence coin, 1966 (NMAH 1935373)',
			shape: 'coin',
			round: false,
			trim: false,
			alt: '6 pence coin of The Gambia, 1966, both sides: Elizabeth II; groundnuts'
		},
		{
			file: 'Gambian 3 pence coin, 1966 (NMAH 1935377)',
			shape: 'coin',
			round: false,
			trim: false,
			alt: '3 pence coin of The Gambia, 1966, both sides: Elizabeth II; a francolin'
		},
		{
			file: 'Gambian 1 penny coin, 1966 (NMAH 1935379)',
			shape: 'coin',
			round: false,
			trim: false,
			alt: '1 penny coin of The Gambia, 1966, both sides: Elizabeth II; a sailing boat'
		}
	],
	'X-ZAR': [
		{
			file: 'Cape 1 rix-dollar note, 1822 (Cory 1910)',
			shape: 'note',
			alt: '1 rix-dollar note of the Cape of Good Hope, 8 June 1822 (Cory, The Rise of South Africa, 1910)'
		},
		{
			file: 'Cape 20 rix-dollars note, 1814 (Cory 1910)',
			shape: 'note',
			alt: '20 rix-dollars note of the Cape of Good Hope, 1814 (Cory, The Rise of South Africa, 1910)'
		}
	],
	'X-DOT': [
		{
			file: 'Dominican 2 pesos note, 1867 (Banco Central, Museo Numismático)',
			shape: 'note',
			alt: '2 pesos note of the Dominican Republic, 1867'
		},
		{
			file: 'Dominican 5 centavos fuertes note, 1866 (Banco Central, Museo Numismático)',
			shape: 'note',
			alt: '5 centavos fuertes note of the Dominican Republic, by the decree of 29 July 1866'
		}
	],
	'X-HTB': [
		{
			file: 'Haitian 20 gourdes note, 1871 (Schaaf, Paper Money of Haïti, p. 33)',
			shape: 'note',
			alt: '20 gourdes note of the Republic of Haiti, under the law of 22 July 1871'
		},
		{
			file: 'Haitian 10 gourdes note, 1871 (Schaaf, Paper Money of Haïti, p. 33)',
			shape: 'note',
			alt: '10 gourdes note of the Republic of Haiti, under the law of 22 July 1871, on green paper'
		}
	],

	'X-TTB': [
		{
			file: 'Tobago moco, 1798 (ANS 1969.222.3399)',
			shape: 'coin',
			alt: 'Centre of a Spanish dollar, cut and stamped for Tobago: a moco, 1798'
		}
	],
	'X-TTS': [
		{
			file: 'Trinidad holed dollar, 1811 (ANS 1969.222.3429)',
			shape: 'coin',
			alt: 'Mexican dollar of 1795 with its centre cut out in Trinidad, 1811'
		},
		{
			file: 'Trinidad shilling, 1811 (ANS 1969.118.152)',
			shape: 'coin',
			alt: 'Centre cut from a Spanish dollar and stamped T: a Trinidad shilling, 1811'
		}
	],
	'X-CRR': [
		{
			file: 'Costa Rica countermarked 8 reales, 1846 (ANS 1932.999.372)',
			shape: 'coin',
			alt: 'Guatemalan 8 reales countermarked in Costa Rica, 1846'
		}
	],
	'X-HNR': [
		{
			file: 'Honduras 1 real, Tegucigalpa, 1832 (ANS 1916.100.31)',
			shape: 'coin',
			alt: '1 real of Honduras, Tegucigalpa, 1832'
		}
	],
	'X-COR': [
		{
			file: 'Colombia 2 reales, Bogotá, 1823 (ANS 1950.190.184)',
			shape: 'coin',
			alt: '2 reales of the Republic of Colombia, Bogotá, 1823'
		},
		{
			file: 'Colombia 8 reales, Bogotá, 1821 (ANS 1942.92.2)',
			shape: 'coin',
			alt: '8 reales of the Republic of Colombia, Bogotá, 1821'
		}
	],
	'X-RUK': [
		{
			file: 'Чернігівська гривня ХІ ст.jpg',
			shape: 'object',
			crop: { x: 0.02, y: 0.02, width: 0.96, height: 0.64 },
			alt: 'Silver grivna ingot of the 1000s, from Chernihiv'
		},
		{
			file: 'Гривна (древнерусская).jpg',
			shape: 'object',
			alt: 'Silver grivna ingot of Rus'
		}
	],
	'X-XLP': [
		{
			file: 'Monnaie - France, Philippe IV, denier parisis - btv1b11294550k (1 of 2).jpg',
			shape: 'coin',
			alt: 'Denier parisis of Philip IV, 1285–1314: 240 made a livre'
		},
		{
			file: 'Monnaie - France, Charles V, denier parisis - btv1b112948767 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Denier parisis of Charles V, 1364–1380: 240 made a livre'
		}
	],
	'X-XOP': [
		{
			file: 'OCE-4a-Oceania-Japanese Occupation-One Pound ND (1942).jpg',
			shape: 'note',
			crop: 'top',
			alt: '1 pound note of the Japanese government for Oceania, 1942'
		},
		{
			file: 'Image-Japanese 1sｈ note- Occupation currency Oceania.jpg',
			shape: 'note',
			alt: '1 shilling note of the Japanese government for Oceania, 1942'
		}
	],
	'X-DEP': [
		{
			file: 'GER-76-Reichsbanknote-1000 Mark (1922).jpg',
			shape: 'note',
			crop: 'top',
			alt: '1,000 mark Reichsbank note, 1922'
		},
		{
			file: 'Zwanzig Millionen Mark 1923.jpg',
			shape: 'note',
			crop: 'top',
			alt: '20 million mark Reichsbank note, 1923'
		}
	],
	'X-PGP': [
		{
			file: '1 penny 1936 new guinea.jpg',
			shape: 'coin',
			alt: 'Holed penny of the Territory of New Guinea, 1936'
		},
		{
			file: 'New Guinea penny 1936 Edward VIII.jpg',
			shape: 'coin',
			alt: 'Penny of New Guinea in the name of Edward VIII, 1936'
		}
	],
	'X-BZH': [
		{
			file: 'British Honduras, 1 cent 1889.jpg',
			shape: 'coin',
			alt: '1 cent of British Honduras, 1889'
		}
	],
	'X-SAH': [
		{
			file: 'Hejaz.jpg',
			shape: 'coin',
			alt: 'Spanish 8 reales of 1820 countermarked “al-Hijaz”'
		}
	],
	'X-BZC': [
		{
			file: 'British Honduras countermarked dollar, 1817 (ANS 1913.130.43)',
			shape: 'coin',
			alt: 'Mexican dollar of 1817 stamped with a crowned GR for British Honduras'
		},
		{
			file: 'British Honduras countermarked dollar, 1807 (ANS 1913.129.12)',
			shape: 'coin',
			alt: 'Mexican dollar of 1807 stamped with a crowned GR for British Honduras'
		}
	],
	'X-INQ': [
		{
			file: 'Madras half Arcot rupee (ANS 1920.999.380)',
			shape: 'coin',
			alt: 'Half Arcot rupee of the East India Company, Madras, in the name of Alamgir II, 1759–1809'
		}
	],
	'X-CNH': [
		{
			file: '20251026 Bronze Plate for Printing Huizi.jpg',
			shape: 'object',
			crop: { x: 0.1, y: 0.2, width: 0.8, height: 0.7 },
			alt: 'Bronze plate for printing huizi (National Museum of China)'
		}
	],
	'X-CNK': [
		{
			file: 'Diagram showing the average annual equivalent of the Haikwan tael of silver in English Gold currency and in Chinese copper cash 1870-1904.tif',
			shape: 'object',
			alt: 'The Haikwan tael in gold and in copper cash, 1870–1904: a diagram in Morse, The International Relations of the Chinese Empire (1918)'
		}
	],
	'X-SAN': [
		{
			file: 'Nedj.jpg',
			shape: 'coin',
			alt: 'Spanish 8 reales of 1778 countermarked “Nejd”'
		}
	],
	'X-SBP': [
		{
			file: 'Solomon Islands 5 shillings, 1926 (Solomon Islands Historical Encyclopaedia)',
			shape: 'note',
			alt: '5 shillings note of the Government of the British Solomon Islands, 1926'
		},
		{
			file: 'Proof Coin - 1 Penny, Australia, 1945.jpg',
			shape: 'coin',
			crop: { x: 0, y: 0, width: 1, height: 0.8 },
			alt: 'Australian penny, 1945: the Solomon Islands used Australian money from 1920'
		}
	],
	'X-SOL': [
		{
			file: "20 Centesimi del Regno d'Italia - 1940.png",
			shape: 'coin',
			alt: 'Italian 20 centesimi, 1940: Italy’s coins were legal tender in Italian Somaliland from 1 July 1925'
		},
		{
			file: 'Italian Somaliland 10 lire, 1925 (Museo della Zecca di Roma, moneta 735)',
			shape: 'coin',
			round: false,
			trim: false,
			alt: '10 lire coin of Italian Somaliland, 1925, both sides: Victor Emmanuel III; the arms of the colony'
		},
		{
			file: 'Italian Somaliland 5 lire, 1925 (Museo della Zecca di Roma, moneta 738)',
			shape: 'coin',
			round: false,
			trim: false,
			alt: '5 lire coin of Italian Somaliland, 1925, both sides: Victor Emmanuel III; the arms of the colony'
		}
	],
	'X-PMF': [
		{
			file: 'Caisse Centrale de la France d’Outre-Mer 5 francs for Saint-Pierre-et-Miquelon, 1950–1960, front (British Museum 2005,1212.1)',
			shape: 'note',
			alt: '5 francs note of the Caisse Centrale de la France d’Outre-Mer for Saint-Pierre-et-Miquelon, with Bougainville, 1950s'
		},
		{
			file: 'Caisse Centrale de la France d’Outre-Mer 10 francs for Saint-Pierre-et-Miquelon, 1950–1960, front (British Museum 2005,1212.2)',
			shape: 'note',
			alt: '10 francs note of the Caisse Centrale de la France d’Outre-Mer for Saint-Pierre-et-Miquelon, with Colbert, 1950s'
		},
		{
			file: 'Caisse Centrale de la France d’Outre-Mer 20 francs for Saint-Pierre-et-Miquelon, 1950–1960, front (British Museum 2005,1212.3)',
			shape: 'note',
			alt: '20 francs note of the Caisse Centrale de la France d’Outre-Mer for Saint-Pierre-et-Miquelon, with Émile Gentil, 1950s'
		},
		{
			file: 'France 5 Francs-1922.jpg',
			shape: 'note',
			alt: 'French 5 francs note, 1922: Saint Pierre and Miquelon used the French franc'
		}
	],
	'X-BCD': [
		{
			file: 'Government of British Columbia 10 dollars, 1862, gold trial issue (British Museum 1864,1203.2)',
			shape: 'coin',
			alt: 'Gold 10 dollars of the Government of British Columbia, 1862, a trial issue'
		},
		{
			file: 'Monnaie - Canada, Victoria, 5 cents, Heaton, 1858 - btv1b11337504r (1 of 2).jpg',
			shape: 'coin',
			alt: 'Canadian 5 cents, 1858: British Columbia used Canada’s coins'
		}
	],
	'X-ITM': [
		{
			file: 'Monnaie - Italie, Duché de Milan, Joseph II de Lorraine, Lire, 1781, Milan - btv1b113121952 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver lira of Joseph II, Milan, 1781'
		},
		{
			file: 'Milano, doppio ducatone di filippo IV, 1643.jpg',
			shape: 'coin',
			alt: 'Silver double ducatone of Philip IV as Duke of Milan, 1643 (Bargello)'
		},
		{
			file: 'Milano, ducatone da soldi 100 di carlo V, 1535-1556.JPG',
			shape: 'coin',
			alt: 'Silver ducatone of 100 soldi of Charles V as Duke of Milan, 1535–1556'
		},
		{
			file: 'Milano, testone di galeazzo maria sforza, 1466-1476.JPG',
			shape: 'coin',
			alt: 'Silver testone of Galeazzo Maria Sforza, 1466–1476, worth a lira of 20 soldi'
		},
		{
			file: 'Milano, grosso pegione di giovanni maria visconti, 1402-12.JPG',
			shape: 'coin',
			alt: 'Silver grosso pegione of Giovanni Maria Visconti, 1402–1412 (Palazzo Blu, Pisa)'
		},
		{
			file: 'Monnaie - Italie, Commune de Milan, Ambrosino, 1310-1313, Milan - btv1b113118387 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver ambrosino of the commune of Milan, 1310–1313'
		},
		{
			file: 'Monnaie - Italie, Première république Milanaise, Ambrosino, 1250-1310, Milan - btv1b11311839p (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver ambrosino of the first Milanese republic, 1250–1310 (Bibliothèque nationale de France)'
		}
	],
	'X-ATP': [
		{
			file: 'Thaler, Karl VI, Holy Roman Empire, Vienna, 1716 - Bode-Museum - DSC02700.JPG',
			shape: 'coin',
			alt: 'Thaler of Charles VI struck in Vienna, 1716 (Bode-Museum)'
		},
		{
			file: 'Kreuzer-15-1664-Wien-av.jpg',
			shape: 'coin',
			alt: '15 kreuzer of Leopold I, Vienna mint, 1664'
		},
		{
			file: 'Taler-Österreich-1620-av.jpg',
			shape: 'coin',
			alt: 'Thaler of Ferdinand II, Vienna mint, 1620'
		},
		{
			file: 'Zwitterprägung, Kaiser Maximilian II. 1½ Schautaler 1565, Wien Museum.jpg',
			shape: 'coin',
			alt: '1½ thaler show piece of Maximilian II, 1565 (Wien Museum)'
		},
		{
			file: 'Wiener Pfennig Lamm Gottes.JPG',
			shape: 'coin',
			alt: 'Viennese pfennig with a lion and shield, 1300s'
		},
		{
			file: 'Vienna pfennig of Frederick V, about 1460–1462 (Kunsthistorisches Museum MA 13158)',
			shape: 'coin',
			alt: 'Silver pfennig of Frederick V (Emperor Frederick III), about 1460–1462, with the cross shield of Vienna (Kunsthistorisches Museum)'
		},
		{
			file: 'Vienna pfennig of Albert V, about 1427 (Kunsthistorisches Museum MK 4298a)',
			shape: 'coin',
			alt: 'Silver pfennig of Albert V, Vienna, about 1427: the Austrian shield in a trefoil (Kunsthistorisches Museum)'
		}
	],
	'X-DKM': [
		{
			file: 'Danimarca, cristiano IV, corona, in argento legato a rame, 1588-1648 ca. 01.jpg',
			shape: 'coin',
			alt: 'Silver krone of Christian IV, 1588–1648 (National Museum of Denmark)'
		},
		{
			file: 'Silvermynt, 1 mark, 1563 - Skoklosters slott - 109673.tif',
			shape: 'coin',
			alt: 'Silver mark of Frederick II, 1563 (Skokloster Castle)'
		}
	],
	'X-ESB': [
		{
			file: 'Monnaie - Espagne, Catalogne, Ferdinand VI, 1 ardit, 1754, Barcelone - btv1b11336074d (1 of 2).jpg',
			shape: 'coin',
			alt: 'Copper ardit of Ferdinand VI, Barcelona, 1754'
		},
		{
			file: 'Monnaie - Espagne, Catalogne, Charles II, 1 réal, 1675, Barcelone - btv1b11335548h (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver real of Charles II, Barcelona, 1675'
		},
		{
			file: 'MAN Hispalois cincotrentines Barcelona FelipeIII.jpg',
			shape: 'coin',
			alt: 'Gold five trentins of Philip III, Barcelona, about 1609–1618 (Museo Arqueológico Nacional)'
		},
		{
			file: 'Monnaie - Espagne, Catalogne, Jeanne et Charles, double principat, Barcelone - btv1b11335472p (1 of 2).jpg',
			shape: 'coin',
			alt: 'Gold double principat of Joanna and Charles I, Barcelona, 1520–1540 (Bibliothèque nationale de France)'
		},
		{
			file: 'Monnaie - Espagne, Catalogne, Ferdinand II, double principat, Barcelone - btv1b11335442f (1 of 2).jpg',
			shape: 'coin',
			alt: 'Gold double principat of Ferdinand II, Barcelona, 1493 (Bibliothèque nationale de France)'
		},
		{
			file: 'Monnaie - Espagne, Catalogne, Alphonse III, gros, Barcelone - btv1b11335431k (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver croat of Alfonso III, Barcelona, 1327–1336 (Bibliothèque nationale de France)'
		},
		{
			file: 'Monnaie - Espagne, Catalogne, Jaime II, denier, Barcelone - btv1b113354304 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Denier of James II, Barcelona, 1291–1327 (Bibliothèque nationale de France)'
		}
	],
	'X-ESV': [
		{
			file: 'Monnaie - Espagne, Philippe V, 2 réaux, 1708, Valence - btv1b113360015 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver 2 reals of Philip V, Valencia, 1708'
		},
		{
			file: "Monnaie - Espagne, Charles III d'Autriche, dieciocheno, 1707, Valence - btv1b11335985b (1 of 2).jpg",
			shape: 'coin',
			alt: 'Dieciocheno of the Archduke Charles, Valencia, 1707: 18 diners, of which 240 made a lliura'
		},
		{
			file: 'MAN Hispalois dobleducado Valencia FernandoII.jpg',
			shape: 'coin',
			alt: 'Gold double ducat of Ferdinand II, Valencia, 1505–1516 (Museo Arqueológico Nacional)'
		},
		{
			file: 'Dihuité de Felipe III de España. Ceca de Valencia. Museo de Prehistoria de Valencia.jpg',
			shape: 'coin',
			alt: 'Silver dihuité of Philip III, Valencia, 1598–1621: 18 diners, of which 240 made a lliura (Museu de Prehistòria de València)'
		},
		{
			file: 'Real of Martin I, Valencia, 1396–1410 (KENOM 429195)',
			shape: 'coin',
			alt: 'Silver real of Martin I, Valencia, 1396–1410'
		}
	],
	'X-ESY': [
		{
			file: 'Monnaie - Espagne, royaume de Majorque, Charles Ier, ducat, Majorque - btv1b11335769j (1 of 2).jpg',
			shape: 'coin',
			alt: 'Gold ducat of Charles I, Majorca, 1516–1556, worth 32 to 34 sous: more than a lliura and a half'
		},
		{
			file: 'Monnaie - Majorque, Ferdinand VII, Palma de Majorque, 30 sous, 1808 - btv1b11354989d (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver 30 sous of Ferdinand VII, Palma, 1808: a lliura and a half (Bibliothèque nationale de France)'
		},
		{
			file: 'Monnaie - Espagne, Aragon, Philippe V, treseta, Majorque - btv1b11336034r (2 of 2).jpg',
			shape: 'coin',
			alt: 'Copper treseta of Philip V, Majorca, 1722–1724, worth 6 diners, of which 240 made a lliura: the arms side (Bibliothèque nationale de France)'
		},
		{
			file: 'Monnaie - Espagne, Aragon, Charles II, denier, Majorque - btv1b11335979q (1 of 2).jpg',
			shape: 'coin',
			alt: 'Copper denier (diner) of Charles II, Majorca, 1665–1700: 240 made a lliura (Bibliothèque nationale de France)'
		},
		{
			file: "Monnaie - Espagne, royaume de Majorque, Alphonse V d'Aragon, réal, Majorque - btv1b11335149f (1 of 2).jpg",
			shape: 'coin',
			alt: 'Silver real of Alfonso V of Aragon, Majorca, 1416–1458, worth 2 sous: a tenth of a lliura (Bibliothèque nationale de France)'
		},
		{
			file: 'Monnaie - Espagne, royaume de Majorque, Jaime II, 1 réal, Majorque - btv1b113355779 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver real of James II of Majorca, about 1300, worth 16 diners: a fifteenth of a lliura (Bibliothèque nationale de France)'
		}
	],
	'X-ROW': [
		{
			file: 'Kurushturkishottoman (FindID 442839).jpg',
			shape: 'coin',
			alt: 'Ottoman 6 kuruş of Mahmud II, dated 1808 (AH 1223): Wallachia struck no leu, and Ottoman silver circulated there (Portable Antiquities Scheme)'
		},
		{
			file: 'Impero ottomano, monete, in argento, 07 selim III, 1789-1807 ca.jpg',
			shape: 'coin',
			alt: 'Ottoman silver coin of Selim III, 1789–1807, of the coinage that circulated in Wallachia (Kars Museum)'
		}
	],
	'X-BEG': [
		{
			file: 'Double patard of Charles the Bold, Duke of Burgundy and Count of Flanders (1467-1477). (FindID 237020).jpg',
			shape: 'coin',
			alt: 'Silver double patard of Charles the Bold as Count of Flanders, 1467–1477 (Portable Antiquities Scheme)'
		},
		{
			file: 'Monnaie - Pays-Bas, Flandre, Philippe III le Bon, 2 gros - btv1b113414052 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver double groat of Philip the Good, Flanders, 1419–1467'
		},
		{
			file: 'Monnaie - Pays-Bas, Flandre, Jean Ier sans Peur, 2 gros - btv1b113414018 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver double groat of John the Fearless, Flanders, 1404–1419'
		},
		{
			file: 'Monnaie - Pays-Bas, Flandre, Philippe II le Hardi, gros - btv1b11341369z (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver groat of Philip the Bold, Flanders, 1384–1404: 240 made a pound'
		},
		{
			file: 'Double gros Botdraeger Louis II comte de Flandre (25053169292).jpg',
			shape: 'coin',
			alt: 'Silver double groat (botdrager) of Louis of Male, 1366–1384'
		},
		{
			file: 'Monnaie - Pays-Bas méridionaux, Flandre, Louis Ier, Gros "au lion" - btv1b11354955c (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver groat with the lion of Louis of Nevers, Count of Flanders, 1322–1346: 240 made a pound'
		}
	],
	'X-BEB': [
		{
			file: "Monnaie - Pays-Bas, Brabant, Philippe II d'Espagne, 1-2 daldre philippe - btv1b113419606 (1 of 2).jpg",
			shape: 'coin',
			alt: 'Silver half philipsdaalder of Philip II, Brabant, 1563'
		},
		{
			file: 'Monnaie - Pays-Bas, Brabant, Charles Quint, réal - btv1b113419339 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Gold real of Charles V, Brabant, 1506–1555'
		},
		{
			file: 'Monnaie - Pays-Bas, Brabant, Philippe III le Bon, gros - btv1b11341891h (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver groat of Philip the Good, Brabant, 1430–1467'
		},
		{
			file: 'Monnaie - Pays-Bas, Brabant, Jeanne de Brabant, gros - btv1b11341862q (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver groat of Joanna, Duchess of Brabant, 1384–1389'
		}
	],
	'X-DES': [
		{
			file: '1-Gulden-Vorderseite.jpg',
			shape: 'coin',
			alt: 'Silver gulden of Württemberg, 1841'
		},
		{
			file: '1828 Ludwig I. Bayern Kronentaler.JPG',
			shape: 'coin',
			alt: 'Silver Kronentaler of Ludwig I of Bavaria, 1828'
		},
		{
			file: '1 Konventionsthaler of Bayern, Karl Theodor 1778.png',
			shape: 'coin',
			alt: 'Silver Konventionstaler of Karl Theodor of Bavaria, 1778, worth 2 gulden'
		}
	],
	'X-ITN': [
		{
			file: '120 Grana Ferdinan 1853.png',
			shape: 'coin',
			alt: 'Silver piastra of 120 grana of Ferdinand II, 1853'
		},
		{
			file: 'Kingdom of the Two Sicilies - 1847 - Ten Tornesi - Obverse.JPG',
			shape: 'coin',
			alt: 'Copper 10 tornesi of Ferdinand II, 1847'
		},
		{
			file: '120 grana Ferdinando II of Two Sicilia - 1834.png',
			shape: 'coin',
			alt: 'Silver piastra of 120 grana of Ferdinand II, 1834'
		},
		{
			file: 'Napoli, 15 ducati di ferdinando I borbone, 1818.JPG',
			shape: 'coin',
			alt: 'Gold 15 ducati of Ferdinand I, Naples, 1818'
		},
		{
			file: 'Regno delle due sicilie, 1 grano da 12 cavalli di ferdinando IV, zecca di napoli, 1791.jpg',
			shape: 'coin',
			alt: 'Copper grano of 12 cavalli of Ferdinand IV, Naples, 1791'
		}
	],
	'X-SED': [
		{
			file: '1 daler silvermynt 1719.jpg',
			shape: 'coin',
			alt: 'Copper emergency coin of 1 daler silvermynt, 1719'
		},
		{
			file: 'Plate coin, value of 1 daler silver coin, 0.75 kg, 1700s, on loan from the Royal Coin Cabinet - Tekniska museet - Stockholm, Sweden - DSC01541.JPG',
			shape: 'object',
			alt: 'Copper plate money worth 1 daler silvermynt, 0.75 kg, 1700s (Tekniska museet, Stockholm)'
		},
		{
			file: 'Swedish plate money in the British Museum.jpg',
			shape: 'object',
			alt: 'Copper plate money of 8 daler, 1658 (British Museum)'
		},
		{
			file: 'Gustavo II adolfo di svezia, 3 daler del 1618 (pezzo unico) e un daler (rovescio).JPG',
			shape: 'coin',
			alt: 'Silver 3 daler of Gustav II Adolf, 1618, and a daler (National Museum of Finland)'
		},
		{
			file: 'Enrico XIV di svezia, 2 daler del 1561 (pezzo unico) e 1 daler (rovescio).JPG',
			shape: 'coin',
			alt: 'Silver 2 daler of Eric XIV, 1561, and a daler (National Museum of Finland)'
		}
	],
	'X-XAD': [
		{
			file: 'Abbasids Baghdad Iraq 1244.JPG',
			shape: 'coin',
			alt: 'Gold dinar of the Abbasids, Baghdad, 1244 (British Museum)'
		},
		{
			file: 'Dinar of Al-Qahir 321H.jpg',
			shape: 'coin',
			alt: 'Gold dinar of al-Qahir, AH 321 (933)'
		},
		{
			file: 'Dinar LACMA M.2006.143.9 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Gold dinar struck in Egypt, AH 248 (862) (Los Angeles County Museum of Art)'
		},
		{
			file: "Abbasid Dinar - al-Ma'mun - 208 AH (823 AD).jpg",
			shape: 'coin',
			alt: "Gold dinar of al-Ma'mun, AH 208 (823)"
		},
		{
			file: 'Abbasid Dinar - Al Mahdi - 167 AH (783 AD).jpg',
			shape: 'coin',
			alt: 'Gold dinar of al-Mahdi, AH 167 (783)'
		},
		{
			file: 'Abbasids Baghdad Iraq 765.jpg',
			shape: 'coin',
			alt: 'Gold dinar of the Abbasids, Baghdad, 765 (British Museum)'
		}
	],
	'X-XAH': [
		{
			file: 'Dirham of al Al-Mustakfi 334h.jpg',
			shape: 'coin',
			alt: 'Silver dirham of al-Mustakfi, AH 334 (945)'
		},
		{
			file: 'M66 Abbassides AlMuqtakir MWI248 1ar (11586903983).jpg',
			shape: 'coin',
			alt: 'Silver dirham of al-Muqtadir, Shiraz, AH 304 (917)'
		},
		{
			file: 'M10 Abassides AH190 (8011579793).jpg',
			shape: 'coin',
			alt: "Silver dirham of Harun al-Rashid's reign, Tashkent, AH 190 (805)"
		},
		{
			file: 'Dirham of Harun al-Rashid, Madinat al-Salam, 170AH.jpg',
			shape: 'coin',
			alt: 'Silver dirham of Harun al-Rashid, Madinat al-Salam (Baghdad), AH 170 (786)'
		},
		{
			file: 'Abbasid silver dirham in the name of abu Muslim struck at Marv in AH 132 (749-50), The David Collection, Copenhagen (36241672762).jpg',
			shape: 'coin',
			alt: 'Silver dirham in the name of Abu Muslim, Marv, AH 132 (750) (David Collection)'
		}
	],
	'X-EGM': [
		{
			file: 'Gold dinar of an-Nasir Faraj.jpg',
			shape: 'coin',
			alt: 'Gold dinar of the Mamluk sultan an-Nasir Faraj, Cairo, 1405 (American Numismatic Society)'
		},
		{
			file: 'Dinar LACMA M.2006.143.8 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Mamluk gold dinar, Egypt, 1361–1363 (Los Angeles County Museum of Art)'
		},
		{
			file: 'Dinar LACMA M.2006.143.10 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Mamluk gold dinar, Egypt, AH 662 (1263) (Los Angeles County Museum of Art)'
		},
		{
			file: 'Silver Dirham LACMA M.2002.1.427 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Ayyubid silver dirham, Syria, later 1100s (Los Angeles County Museum of Art)'
		}
	],
	'X-INV': [
		{
			file: 'Silver Coin, Gurjara pratihara period, 8th-11th Century, National Museum Delhi.jpg',
			shape: 'coin',
			alt: 'Silver coin of the Gurjara-Pratihara period, 700s–1000s (National Museum, New Delhi)'
		},
		{
			file: 'VarahaVishnuAvatarPratiharaKings850-900CE.jpg',
			shape: 'coin',
			round: false,
			alt: "Pratihara silver coin with Varaha, Vishnu's boar avatar, 850–900 (British Museum)"
		}
	],
	'X-AFS': [
		{
			file: 'Bull & Horseman 2.jpg',
			shape: 'coin',
			alt: 'Silver jital of the Kabul Shahis with a bull and a horseman, in the name of Samanta Deva, 850–1000'
		},
		{
			file: 'Billon jital coin of Samanta Dev, from the Kabul Shahi dynasty.jpg',
			shape: 'coin',
			alt: 'Billon jital in the name of Samanta Deva, the bull side'
		}
	],
	'X-IND': [
		{
			file: 'Prithviraj III Jital.jpg',
			shape: 'coin',
			alt: 'Billon jital of Prithviraj III Chauhan with a bull and a horseman, 1179–1192'
		},
		{
			file: 'Madana Pala Jital.png',
			shape: 'coin',
			alt: 'Billon jital of Madanapala of the Tomaras of Delhi, 1144–1166'
		}
	],
	'X-INC': [
		{
			file: 'I54 Chalukya paisa 1 (8097360693).jpg',
			shape: 'coin',
			alt: 'Billon drachm (gadhaiya) of the Chaulukyas of Gujarat, about 1050–1150'
		},
		{
			file: 'Silver drachm (gadhaiya paisa) coin in Indo-Sasanian style bust right, sun and moon above, stylized fire altar, sun (consisting of rosette of dots) above left, crescent moon above right, photographed from a personal collection.jpg',
			shape: 'coin',
			alt: 'Silver gadhaiya paisa in the Indo-Sasanian style, 1100s'
		}
	],
	'X-BMC': [
		{
			file: 'Bermuda Penny 1793 - George III.jpg',
			shape: 'coin',
			alt: 'Copper penny of Bermuda, 1793'
		}
	],
	'X-BBC': [
		{
			file: 'Anchor money quarter dollar, British West Indies, 1822 (Museums Victoria 77233)',
			shape: 'coin',
			alt: 'Silver quarter dollar of the British "anchor money", 1822, struck primarily for Barbados'
		},
		{
			file: 'Penny token of Sir Philip Gibbes, Barbados, 1792 (Museums Victoria 77236)',
			shape: 'coin',
			alt: 'Copper penny token of Sir Philip Gibbes for Barbados, 1792'
		},
		{
			file: 'Barbados pineapple penny, 1788 (NMAAHC 2018.17.13)',
			shape: 'coin',
			alt: 'Copper pineapple penny of Barbados, 1788'
		}
	],
	'X-JMC': [
		{
			file: 'Penny token of William Smith, Kingston, Jamaica, before 1840 (Museums Victoria 78991)',
			shape: 'coin',
			alt: 'Copper penny token of William Smith, Kingston, Jamaica, before 1840'
		},
		{
			file: 'Three halfpence, Jamaica, 1834 (Museums Victoria 1408145)',
			shape: 'coin',
			alt: 'Silver three halfpence of 1834, the British coin imported into Jamaica that year'
		}
	],
	'X-AGC': [
		{
			file: 'Anchor money quarter dollar, British West Indies, 1822 (Museums Victoria 51533)',
			shape: 'coin',
			alt: 'Silver quarter dollar of the British "anchor money" sent to the Leeward Islands, 1822'
		},
		{
			file: 'Antigua farthing token, 1836 (ANS 1969.222.3407)',
			shape: 'coin',
			alt: 'Copper farthing token of Hannay and Coltart, Antigua, 1836 (American Numismatic Society)'
		}
	],
	'X-MSC': [
		{
			file: 'Anchor money quarter dollar, British West Indies, 1822 (Museums Victoria 51532)',
			shape: 'coin',
			alt: 'Silver quarter dollar of the British "anchor money" sent to the Leeward Islands, 1822'
		},
		{
			file: 'Montserrat cut half bitt, before 1801 (ANS 1913.130.104)',
			shape: 'object',
			alt: 'Silver half bitt of Montserrat, before 1801: a quarter of a Spanish pistareen stamped M'
		},
		{
			file: 'Montserrat countermarked dollar, 1777 (ANS 1969.222.3408)',
			shape: 'coin',
			alt: 'Spanish dollar of Mexico, 1777, stamped three times with a cross for Montserrat (American Numismatic Society)'
		}
	],
	'X-KNC': [
		{
			file: 'Anchor money sixteenth dollar, British West Indies, 1822 (Museums Victoria 58756)',
			shape: 'coin',
			alt: 'Silver sixteenth of a dollar of the British "anchor money" sent to the Leeward Islands, 1822'
		},
		{
			file: 'St Kitts black dog, 1801 (ANS 1965.267.9)',
			shape: 'coin',
			alt: 'Copper black dog of St Kitts, 1801: a French colonial sou of Cayenne stamped SK'
		}
	],
	'X-KNN': [
		{
			file: 'Anchor money sixteenth dollar, British West Indies, 1822 (Museums Victoria 51537)',
			shape: 'coin',
			alt: 'Silver sixteenth of a dollar of the British "anchor money" sent to the Leeward Islands, 1822'
		},
		{
			file: 'Nevis dog, 1801 (ANS 1969.222.3405)',
			shape: 'coin',
			alt: 'Copper dog of Nevis, 1801: a French colonial sou of Cayenne stamped NEVIS'
		}
	],
	'X-DMC': [
		{
			file: 'Anchor money sixteenth dollar, British West Indies, 1822, reverse (Museums Victoria 51536)',
			shape: 'coin',
			alt: 'Silver sixteenth of a dollar of the British "anchor money" sent to the Leeward Islands, 1822: the arms side'
		},
		{
			file: 'Dominica moco, 1798 (ANS 1996.31.1)',
			shape: 'coin',
			alt: 'Silver moco of Dominica, 1798, stamped with a D and a star'
		}
	],
	'X-VGC': [
		{
			file: 'Anchor money quarter dollar, British West Indies, 1822, reverse (Museums Victoria 77233)',
			shape: 'coin',
			alt: 'Silver quarter dollar of the British "anchor money" sent to the Leeward Islands, 1822: the arms side'
		},
		{
			file: 'Tortola cut half dollar, 1801 (ANS 1969.222.3382)',
			shape: 'object',
			alt: 'Half of a Spanish dollar cut and stamped TORTOLA, 1801'
		}
	],
	'X-VCC': [
		{
			file: 'St Vincent six bits, 1811–1814 (ANS 1969.118.107)',
			shape: 'coin',
			alt: 'Centre of a Spanish dollar stamped S and VI for St Vincent: six bits, 1811–1814'
		},
		{
			file: 'St Vincent cut half dollar, 1797 (ANS 1930.62.7)',
			shape: 'object',
			alt: 'Segment of a Spanish dollar cut for St Vincent as half a dollar, 1797, with two of its stamps plugged'
		},
		{
			file: 'Anchor money quarter dollar, British West Indies, 1822, reverse (Museums Victoria 77233)',
			shape: 'coin',
			alt: 'Silver quarter dollar of the British "anchor money", 1822, current in St Vincent in 1831: the arms side'
		}
	],
	'X-LCC': [
		{
			file: 'St Lucia cut dollar segment, 1813 (ANS 1969.222.3393)',
			shape: 'object',
			alt: 'Side segment of a Spanish dollar stamped S. Lucie, 1813: 2 livres 5 sols'
		},
		{
			file: 'Anchor money quarter dollar, British West Indies, 1822, reverse (Museums Victoria 77233)',
			shape: 'coin',
			alt: 'Silver quarter dollar of the British "anchor money", 1822, made current in St Lucia in 1823: the arms side'
		}
	],
	'X-BSC': [
		{
			file: 'Bahamas penny, 1806, reverse (Museums Victoria 82759)',
			shape: 'coin',
			alt: 'Copper penny of the Bahamas, 1806: a ship, and “Expulsis piratis restituta commercia” (pirates expelled, commerce restored)'
		},
		{
			file: '8 Reales Carlos III 1763 MM.png',
			shape: 'coin',
			crop: 'left',
			alt: 'Spanish dollar (8 reales) struck at Mexico City, 1763; the Bahamas rated the dollar at 8 shillings by an Act of 1788'
		},
		{
			file: 'SPANISH PIECE OF EIGHT, CARLOS IV MEXICO MINT 1805 -8 REALES b - Flickr - woody1778a.jpg',
			shape: 'coin',
			alt: 'Spanish dollar (8 reales) of Charles IV struck at Mexico City, 1805, of the kind rated at 8 shillings in the Bahamas'
		}
	],
	'X-TTC': [
		{
			file: 'Trinidad shilling, 1811 (ANS 1969.222.3431)',
			shape: 'object',
			alt: 'Eight-sided centre of a Spanish dollar stamped T for Trinidad: a shilling, 1811'
		},
		{
			file: 'Anchor money eighth dollar, British West Indies, 1822 (Museums Victoria 51534)',
			shape: 'coin',
			alt: 'Silver eighth of a dollar of the British "anchor money", 1822, made current in Trinidad in 1823'
		}
	],
	'X-GDC': [
		{
			file: 'Anchor money eighth dollar, British West Indies, 1822 (Museums Victoria 51534)',
			shape: 'coin',
			alt: 'Silver eighth of a dollar of the British "anchor money", 1822, made current in Grenada in 1823'
		},
		{
			file: 'Grenada cut four bitts, 1814 (ANS 1969.118.109)',
			shape: 'object',
			alt: 'Silver four bitts of Grenada, 1814: a third of a Spanish dollar, cut and stamped (American Numismatic Society)'
		},
		{
			file: 'Grenada cut bitt, 1787 (ANS 1969.222.3396)',
			shape: 'object',
			alt: 'Silver bitt of Grenada, 1787: an eleventh of a Spanish dollar, cut and stamped G (American Numismatic Society)'
		}
	],
	'X-NGC': [
		{
			file: 'Monetaria moneta.JPG',
			shape: 'object',
			alt: 'Money cowries on a beach in the Maldives, where the cowries used as money in West Africa were gathered'
		},
		{
			file: 'Naturalis Biodiversity Center - ZMA.MOLL.46738 - Monetaria moneta (Linnaeus, 1758) - Cypraeidae - Mollusc shell.jpeg',
			shape: 'object',
			alt: 'Money cowries from the Maldives (Naturalis Biodiversity Center)'
		},
		{
			file: 'String of cowrie shells, West Africa (NMAAHC 2014.182.59)',
			shape: 'object',
			alt: 'String of sixty cowries used as money in West Africa, 1800s–1900s'
		}
	],
	'X-INW': [
		{
			file: 'Cowries - Nalanda Museum (1).jpg',
			shape: 'object',
			alt: 'A hoard of 242 cowries of the Pala period, 8th–12th century CE, found at Nalanda in 2023 (Nalanda Museum)'
		},
		{
			file: 'Monetaria moneta.JPG',
			shape: 'object',
			alt: 'Money cowries on a beach in the Maldives, from where cowries were shipped to Bengal'
		},
		{
			file: 'Monetaria moneta - Money cowrie (কড়ি) 02.jpg',
			shape: 'object',
			alt: 'A money cowrie (Institute of Marine Sciences Museum, University of Chittagong)'
		},
		{
			file: 'Money Changer and a Customer (note the usage of Cowrie Shells as small change) - 1875-1876.jpg',
			shape: 'object',
			alt: 'A money changer and a customer in northern India, with cowries as small change, photographed by Shepherd and Robertson before 1876'
		}
	],
	'X-TNR': [
		{
			file: '50 Tunisian Rial - 1847 - obverse.jpg',
			shape: 'note',
			alt: '50 rials note of 1847, the first Tunisian banknote'
		},
		{
			file: 'Rial Tunisien - Sultan Abdul Mejid - 1267 AH - 1850 AD.jpg',
			shape: 'coin',
			alt: 'Silver rial of Tunis in the name of Sultan Abdulmejid, 1850/51 (AH 1267)'
		},
		{
			file: '50 Tunisian Rial - 1272 AH.jpg',
			shape: 'coin',
			alt: 'Gold 50 rials of Muhammad II Bey, 1855/56 (AH 1272)'
		},
		{
			file: '100 Tunisian Rial - 1276 AH.jpg',
			shape: 'coin',
			alt: 'Gold 100 rials of Muhammad III as-Sadiq Bey, 1859/60 (AH 1276)'
		}
	],
	'X-KPA': [
		{
			file: '1947-1won-1.jpg',
			shape: 'note',
			alt: '1 won note of the Central Bank of North Korea, 1947'
		},
		{
			file: '1947-5won-1-a.jpg',
			shape: 'note',
			alt: '5 won note of the Central Bank of North Korea, 1947'
		},
		{
			file: '1947-10won-1-a.jpg',
			shape: 'note',
			alt: '10 won note of the Central Bank of North Korea, 1947'
		},
		{
			file: '1947-100won-1.jpg',
			shape: 'note',
			alt: '100 won note of the Central Bank of North Korea, 1947'
		}
	],
	'X-BOS': [
		{
			file: 'Monnaie - Bolivie, République, 8 soles, 1832 - btv1b113469566 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver 8 soles of Bolivia with the head of Bolívar, 1832 (Bibliothèque nationale de France)'
		},
		{
			file: 'Monnaie - Bolivie, République, 8 soles, 1844 - btv1b11346959j (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver 8 soles of Bolivia, 1844 (Bibliothèque nationale de France)'
		},
		{
			file: 'Sol (Bolivia) de 1858 (anverso).jpg',
			shape: 'coin',
			alt: 'Silver 1 sol of Bolivia, 1858'
		},
		{
			file: 'Monnaie - Bolivie, République, 8 soles, 1863 - btv1b11346960x (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver 8 soles of Bolivia, 1863 (Bibliothèque nationale de France)'
		}
	],
	'X-MUD': [
		{
			file: 'Anchor money quarter dollar, British West Indies, 1822 (Museums Victoria 51533)',
			shape: 'coin',
			alt: 'Silver quarter dollar of the British "anchor money", 1822, of the type first struck, dated 1820, for Mauritius'
		},
		{
			file: 'Mauritius Commercial Bank 50 dollars, 1840 (KENOM 340855)',
			shape: 'note',
			alt: '50 dollars note of the Mauritius Commercial Bank, 1840'
		},
		{
			file: 'Mauritius Government 1 dollar, 1842 (KENOM 383259)',
			shape: 'note',
			alt: '1 dollar note of the Government of Mauritius, 1842'
		}
	],
	'X-LTA': [
		{
			file: 'Ostmark.jpg',
			shape: 'note',
			alt: '1 mark note of the Darlehnskasse Ost, Kaunas, 1918, current in Lithuania as the auksinas until 1922'
		},
		{
			file: 'GER-R134-Darlehnskassenschein-1000 Mark (1918).jpg',
			shape: 'note',
			alt: '1000 mark note of the Darlehnskasse Ost, Kaunas, 1918, with its back in Lithuanian and Latvian'
		}
	],
	'X-MGC': [
		{
			file: '100 Francs Comores.jpg',
			shape: 'note',
			alt: '100 francs note of the Banque de Madagascar et des Comores, overprinted COMORES for the Comoros'
		},
		{
			file: '5 Malagasy franc (1953).jpg',
			shape: 'coin',
			alt: 'Aluminium 5 francs of Madagascar, 1953'
		}
	],
	'X-ESE': [
		{
			file: '10E1868.png',
			shape: 'coin',
			alt: 'Gold 10 escudos of Isabel II, 1868'
		},
		{
			file: '1 2 Centimo de Escudo, 1867 of 1868, Sevilla, Isabella II, Spanje 1867 barcode 800000092258.jpg',
			shape: 'coin',
			alt: 'Copper half céntimo de escudo of Isabel II, Seville, 1867 (Ghent University Library)'
		}
	],
	'X-NIP': [
		{
			file: 'Monnaie - Nicaragua, République, 5 centavos, 1899 - btv1b11346786p (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver 5 centavos of Nicaragua, 1899 (Bibliothèque nationale de France)'
		},
		{
			file: 'Monnaie - Nicaragua, République, 20 cents, H, 1887 - btv1b11346779m (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver 20 centavos of Nicaragua, 1887 (Bibliothèque nationale de France)'
		},
		{
			file: 'Monnaie - Nicaragua, République, 10 cents, 1880 - btv1b11346782w (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver 10 centavos of Nicaragua, 1880 (Bibliothèque nationale de France)'
		}
	],
	'X-GRP': [
		{
			file: 'Foinikes 5 Early Greek paper bill around 1830.jpg',
			shape: 'note',
			alt: '5 phoenixes note of the Greek state, about 1830, as reproduced in Paparrigopoulos’s History of the Greek Nation'
		}
	],
	'X-HTA': [
		{
			file: 'Monnaie - Haïti, Président Geffrard, 20 centimes, 1863 - btv1b11337058q (1 of 2).jpg',
			shape: 'coin',
			alt: 'Bronze 20 centimes of President Geffrard, 1863, struck by Heaton (Bibliothèque nationale de France)'
		},
		{
			file: 'Monnaie - Haïti, Faustin Ier, 6 centimes 1-4, 1850 - btv1b113370504 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Copper 6¼ centimes of the Emperor Faustin I, 1850 (Bibliothèque nationale de France)'
		},
		{
			file: 'Monnaie - Haïti, Président Boyer, 100 centimes, An 26 - btv1b113370165 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver 100 centimes (a gourde) of President Boyer, year 26 of independence (1829) (Bibliothèque nationale de France)'
		},
		{
			file: "HAI-4-Republique d'Haiti-10 Gourdes (1827).jpg",
			shape: 'note',
			alt: '10 gourdes note of the Republic of Haiti under the law of 16 April 1827 (National Numismatic Collection)'
		},
		{
			file: 'Monnaie - Haïti, Président Pétion, 25 centimes, An 14 - btv1b11337011x (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver 25 centimes of President Pétion, year 14 of independence (1817) (Bibliothèque nationale de France)'
		},
		{
			file: 'Haiti 2 gourdes note of President Geffrard (Norrbottens museum 025944)',
			shape: 'note',
			crop: { x: 0.1, y: 0.11, width: 0.795, height: 0.735 },
			alt: '2 gourdes note with President Geffrard, 1859–1867, under the law of 16 April 1827 (Norrbottens museum)'
		}
	],
	'X-GYB': [
		{
			file: 'BRITISH GUIANA, GEORGE V, 1936 -FOUR PENCE a - Flickr - woody1778a.jpg',
			shape: 'coin',
			alt: 'Silver four pence of British Guiana, 1936'
		},
		{
			file: '4 pence 1891, British Guiana and the West Indies.jpg',
			shape: 'coin',
			alt: 'Silver four pence of British Guiana and the West Indies, 1891'
		}
	],
	'X-PRP': [
		{
			file: 'Monnaie - Porto-Rico, colonie espagnole, 5 centavos, 1896 - btv1b113370934 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver 5 centavos of Puerto Rico, 1896 (Bibliothèque nationale de France)'
		},
		{
			file: '1 peso = 5 pesetas.jpg',
			shape: 'coin',
			alt: 'Silver peso of Alfonso XIII for Puerto Rico, 1895'
		}
	],
	'X-VID': [
		{
			file: 'Christian IX Dänemark Westindien 1905.JPG',
			shape: 'coin',
			alt: 'Gold 20 francs (4 daler) of Christian IX for the Danish West Indies, 1905'
		},
		{
			file: 'DANISH WEST INDIES, VIRGIN ISLANDS CHRISTIAN IX 1878 -10 CENTS a - Flickr - woody1778a.jpg',
			shape: 'coin',
			alt: 'Silver 10 cents of the Danish West Indies, 1878'
		},
		{
			file: 'Danish West Indies 10 cents, 1859 (KENOM 422050)',
			shape: 'coin',
			alt: 'Silver 10 cents of Frederik VII for the Danish West Indies, 1859 (Leipzig University Library)'
		}
	],
	'X-HIP': [
		{
			file: 'Hawaii 1883 One Dollar.jpg',
			shape: 'coin',
			alt: 'Silver dollar of King Kalākaua, 1883 (National Numismatic Collection)'
		},
		{
			file: 'Hawaii half dollar seal.jpg',
			shape: 'coin',
			alt: 'Hawaiian half dollar of 1883, used as the seal of the Hawaiian consul in Fiji (Fiji Museum)'
		}
	],
	'X-TZR': [
		{
			file: 'GEA-9Ab-Deutsch Ostafrikanische Bank-1 Rupie (1915).jpg',
			shape: 'note',
			alt: '1 rupie emergency note of the Deutsch-Ostafrikanische Bank, 1915 (National Numismatic Collection)'
		},
		{
			file: 'German East Africa, 5 Heller, 1908 Obverse.jpg',
			shape: 'coin',
			alt: 'Bronze 5 heller of German East Africa, 1908'
		},
		{
			file: 'Ostafrika rupie 1890 obverse.jpg',
			shape: 'coin',
			alt: 'Silver rupie of the German East Africa Company, 1890, with Wilhelm II'
		}
	],
	'X-SKD': [
		{
			file: 'Sarawak 24.jpg',
			shape: 'note',
			alt: '1 dollar note of the Government of Sarawak, 1935'
		},
		{
			file: 'Sarawak Dollar 1cent.png',
			shape: 'coin',
			alt: 'Copper-nickel 1 cent of Sarawak, 1930'
		},
		{
			file: 'Government of Sarawak 10 dollars, 1929 (KENOM 383273)',
			shape: 'note',
			alt: '10 dollars note of the Government of Sarawak, 1929'
		}
	],
	'X-ERT': [
		{
			file: '1 Tallero, 1891. Eritrea.JPG',
			shape: 'coin',
			alt: 'Silver tallero of Umberto I for the colony of Eritrea, 1891'
		},
		{
			file: 'Eritrea 5 lire (tallero), 1891 (KENOM 391589)',
			shape: 'coin',
			alt: 'Silver tallero (5 lire) of Umberto I for the colony of Eritrea, 1891 (Leipzig University Library)'
		}
	],
	'X-SOM': [
		{
			file: 'Cassa per la Circolazione Monetaria della Somalia 10 somali, 1950, front (British Museum 1984,0605.1699)',
			shape: 'note',
			alt: '10 somali note of the Cassa per la Circolazione Monetaria della Somalia, 1950'
		},
		{
			file: 'Somalia 100 somali note, 1950 (La Cassa 1966, plate 13)',
			shape: 'note',
			alt: '100 somali note of the Cassa per la Circolazione Monetaria della Somalia, 1950'
		},
		{
			file: 'Somalia 20 somali note, 1950 (La Cassa 1966, plate 12)',
			shape: 'note',
			alt: '20 somali note of the Cassa per la Circolazione Monetaria della Somalia, 1950'
		},
		{
			file: 'Somalia 5 somali note, 1950 (La Cassa 1966, plate 9)',
			shape: 'note',
			alt: '5 somali note of the Cassa per la Circolazione Monetaria della Somalia, first type, 1950'
		},
		{
			file: 'Somalia 5 somali note, 1951 (La Cassa 1966, plate 10)',
			shape: 'note',
			alt: '5 somali note of the Cassa per la Circolazione Monetaria della Somalia, second type, 1951, with a leopard'
		},
		{
			file: 'Somalia 1 somalo note, 1950 (La Cassa 1966, plate 8)',
			shape: 'note',
			alt: '1 somalo note of the Cassa per la Circolazione Monetaria della Somalia, 1950, with a leopard'
		},
		{
			file: 'Somalia 1 somalo coin, 1950, proof (Museo della Zecca di Roma, moneta 743)',
			shape: 'coin',
			round: false,
			trim: false,
			alt: 'Silver coin of 1 somalo, 1950, both sides, with a leopard (a proof)'
		},
		{
			file: 'Somalia 50 centesimi coin, 1950, proof (Museo della Zecca di Roma, moneta 746)',
			shape: 'coin',
			round: false,
			trim: false,
			alt: 'Silver coin of 50 centesimi of a somalo, 1950, both sides, with a leopard (a proof)'
		},
		{
			file: 'Somalia 10 centesimi coin, 1950, proof (Museo della Zecca di Roma, moneta 748)',
			shape: 'coin',
			round: false,
			trim: false,
			alt: 'Bronze coin of 10 centesimi of a somalo, 1950, both sides, with an elephant (a proof)'
		},
		{
			file: 'Somalia 5 centesimi coin, 1950, proof (Museo della Zecca di Roma, moneta 749)',
			shape: 'coin',
			round: false,
			trim: false,
			alt: 'Bronze coin of 5 centesimi of a somalo, 1950, both sides, with an elephant (a proof)'
		},
		{
			file: 'Somalia 1 centesimo coin, 1950, proof (Museo della Zecca di Roma, moneta 751)',
			shape: 'coin',
			round: false,
			trim: false,
			alt: 'Bronze coin of 1 centesimo of a somalo, 1950, both sides, with an elephant (a proof)'
		}
	],
	'X-SOR': [
		{
			file: "Banca d'Italia 1 rupia for Italian Somaliland, 1920 (KENOM 383249)",
			shape: 'note',
			alt: "1 rupia note of the Banca d'Italia for Italian Somaliland, 1920"
		},
		{
			file: '1 rupia somala, 1912.jpg',
			shape: 'coin',
			alt: '1 rupia coin of Italian Somaliland, 1912, both sides: Victor Emmanuel III'
		}
	],
	'X-VEV': [
		{
			file: 'Venezuela- 1879 - Münzkabinett, Berlin - 5497461.jpg',
			shape: 'coin',
			alt: 'Silver venezolano of Venezuela, 1879 (Münzkabinett Berlin)'
		},
		{
			file: 'Venezuela- 1876 - Münzkabinett, Berlin - 5497458.jpg',
			shape: 'coin',
			alt: 'Silver venezolano of Venezuela, 1876 (Münzkabinett Berlin)'
		}
	],
	'X-NPM': [
		{
			file: 'Nepalese mohar 816.jpg',
			shape: 'coin',
			alt: 'Silver mohar of Bhupatindra Malla of Bhaktapur, 1696'
		},
		{
			file: 'Mohar Nepal 842 MiNIS2300b 1ar3085 (8523538777).jpg',
			shape: 'coin',
			alt: 'Silver mohar of Ranajit Malla of Bhaktapur, 1722'
		},
		{
			file: 'Nepal30006a.JPG',
			shape: 'coin',
			alt: 'Silver mohar of Prithvi Narayan Shah as king of Patan, 1763'
		},
		{
			file: 'Mohar Nepal KM454 2 1774 1ar3085 (8524637988).jpg',
			shape: 'coin',
			alt: 'Silver mohar of Prithvi Narayan Shah, 1774'
		},
		{
			file: 'Half Mohar Rana Bahadur Shah.jpg',
			shape: 'coin',
			alt: 'Silver half mohar of Rana Bahadur Shah, king 1777–1799'
		},
		{
			file: 'Mohar Nepal KM529 1814 1ar85 (8520785769).jpg',
			shape: 'coin',
			alt: 'Silver mohar of Girvan Yuddha Bikram Shah, 1814'
		},
		{
			file: 'Mohar Rajendra Vikram.jpg',
			shape: 'coin',
			alt: 'Silver mohar of Rajendra Bikram Shah, king 1816–1847'
		}
	],
	'X-MMR': [
		{
			file: '1 Indian rupee (1862).jpg',
			shape: 'coin',
			alt: 'Silver rupee of British India, 1862, the coin Burma used from 1852'
		},
		{
			file: 'Burma 1926 Promissory Note.jpg',
			shape: 'note',
			alt: 'Promissory note of the Imperial Bank of India, Rangoon, for 20,000 rupees, 1926'
		},
		{
			file: 'Military Administration of Burma WW2 Rupee.jpg',
			shape: 'note',
			alt: '1 rupee note of the Government of India overprinted for the Military Administration of Burma, 1945'
		}
	],
	'X-LVU': [
		{
			file: 'Latvia 1rublis.jpg',
			shape: 'note',
			alt: '1 rublis treasury note of Latvia, 1919'
		}
	],
	'X-IEB': [
		{
			file: 'Fair day at Cahirciveen, County Kerry (National Library of Ireland, L_CAB_03872)',
			shape: 'object',
			alt: 'Cattle for sale on a fair day at Cahirciveen, County Kerry, about 1900–1910'
		},
		{
			file: 'Fair day at Glenties, County Donegal (National Library of Ireland, L_ROY_09763)',
			shape: 'object',
			alt: 'Cattle and sheep for sale on a fair day at Glenties, County Donegal, about 1900 (photograph by Robert French)'
		},
		{
			file: 'Kerry = 世界の牛 ケリー（雌） (36311141450).jpg',
			shape: 'object',
			alt: 'A Kerry cow led by a halter (JIRCAS photo archive)'
		},
		{
			file: 'The Image of Irelande - plate02.jpg',
			shape: 'object',
			alt: "Irish raiders burning a farm and driving off its cattle, from John Derricke's The Image of Irelande, 1581"
		},
		{
			file: 'Kerry cow and calf in Killarney National Park.jpg',
			shape: 'object',
			alt: 'A Kerry cow and calf at Killarney National Park; the Kerry is an old Irish breed of small dairy cattle'
		},
		{
			file: 'EB1911 Cattle - KERRY COW.jpg',
			shape: 'object',
			alt: 'A Kerry cow (Encyclopædia Britannica, 1911)'
		}
	],
	'X-DEF': [
		{
			file: 'Frankfurt Schüsselpfennig, early 1600s (KENOM 316657)',
			shape: 'coin',
			alt: 'Silver Schüsselpfennig of Frankfurt, early 1600s'
		},
		{
			file: 'HMF Heller 15Jhd.jpg',
			shape: 'coin',
			alt: 'Hellers of the 1400s at the Historisches Museum Frankfurt'
		},
		{
			file: 'Frankfurt bracteate of Rudolf I, 1273–1291 (KENOM 41915)',
			shape: 'coin',
			alt: 'Silver bracteate of Rudolf I struck at Frankfurt, 1273–1291'
		},
		{
			file: 'HMF Brakteat 12Jhd.jpg',
			shape: 'coin',
			alt: 'Silver bracteates of the 1100s at the Historisches Museum Frankfurt'
		},
		{
			file: '1170 Münze Deutsches Reich Friedrich I..jpg',
			shape: 'coin',
			alt: 'Silver bracteate of Frederick Barbarossa struck at Frankfurt, about 1170 (Münzkabinett Berlin)'
		}
	],
	'X-DEA': [
		{
			file: 'Cologne 4 albus of Clemens August, 1739 (KENOM 351529)',
			shape: 'coin',
			alt: 'Silver 4 albus of Clemens August, Archbishop-Elector of Cologne, 1739 (struck 1741)'
		},
		{
			file: 'Cologne 2 albus of Joseph Clemens, 1718 (KENOM 351477)',
			shape: 'coin',
			alt: 'Silver 2 albus of Joseph Clemens, Archbishop-Elector of Cologne, 1718'
		},
		{
			file: 'Cologne 2 albus of Max Heinrich, 1660 (KENOM 351343)',
			shape: 'coin',
			alt: 'Silver 2 albus of Max Heinrich, Archbishop-Elector of Cologne, 1660'
		},
		{
			file: 'Cologne 8 albus of Gebhard, 1583 (KENOM 351287)',
			shape: 'coin',
			alt: 'Silver 8 albus of Gebhard Truchsess, Archbishop of Cologne, 1583'
		},
		{
			file: 'Cologne albus of Philipp II, 1509 (KENOM 351089)',
			shape: 'coin',
			alt: 'Silver albus of Philipp II, Archbishop of Cologne, 1509'
		},
		{
			file: 'Köln- Dietrich von Moers - Münzkabinett, Berlin - 5558454.jpg',
			shape: 'coin',
			alt: 'Silver Weißpfennig (albus) of Dietrich von Moers, Archbishop of Cologne, 1444'
		},
		{
			file: 'Köln- Friedrich von Saarwerden - Münzkabinett, Berlin - 5557773.jpg',
			shape: 'coin',
			alt: 'Silver Weißpfennig (albus) of Friedrich von Saarwerden, Archbishop of Cologne, 1386–1414'
		}
	],
	'X-ESN': [
		{
			file: 'Monnaie - Béarn et Navarre, Royaume de Navarre, Jean Ier, gros, 1441-1479 - btv1b11382746w (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver gros of John II of Navarre, 1441–1479'
		},
		{
			file: 'Monnaie - Béarn et Navarre, Royaume de Navarre, Blanche, denier, 1425-1441 - btv1b11382738c (1 of 2).jpg',
			shape: 'coin',
			alt: 'Billon penny (dinero) of Blanche of Navarre, 1425–1441'
		},
		{
			file: 'Monnaie - Béarn et Navarre, Royaume de Navarre, Blanche, blanc, 1425-1441 - btv1b113827406 (1 of 2).jpg',
			shape: 'coin',
			alt: 'Billon blanca of Blanche of Navarre, 1425–1441'
		},
		{
			file: 'Monnaie - Navare, Charles le Mauvais, gros, 1149-1187 - btv1b11334651t (1 of 2).jpg',
			shape: 'coin',
			alt: 'Silver gros of Charles II of Navarre, 1349–1387'
		}
	],
	'X-ITP': [
		{
			file: 'Pisa, fiorino a nome di federico II, 1370-80 ca.jpg',
			shape: 'coin',
			alt: 'Gold florin of Pisa in the name of Frederick II, about 1370–1380'
		},
		{
			file: 'Monnaie - Italie, République de Pise, Picciolo, 1325-1350, Pise - btv1b11313090s (1 of 2).jpg',
			shape: 'coin',
			alt: 'Billon picciolo (penny) of Pisa, 1325–1350'
		},
		{
			file: 'Pisa, grosso, ante 1312.jpg',
			shape: 'coin',
			alt: 'Silver grosso of Pisa, before 1312'
		},
		{
			file: 'Pisa, repubblica, grosso da 1 soldo, 1295-1311.JPG',
			shape: 'coin',
			alt: 'Silver grosso of 1 soldo of Pisa, 1295–1311'
		},
		{
			file: 'Pisa, repubblica, grosso da 2 soldi, 1264-69.JPG',
			shape: 'coin',
			alt: 'Silver grosso of 2 soldi of Pisa, 1264–1269'
		}
	],
	'X-XCD': [
		{
			file: 'CSA-T64-$500-1864.jpg',
			shape: 'note',
			alt: 'Confederate States 500 dollars of the 1864 issue, Richmond, 17 February 1864 (National Numismatic Collection)'
		}
	],
	'X-USC': [
		{
			file: 'Recto The United Colonies 1 dollar 1776 urn-3 HBS.Baker.AC 1083818.jpeg',
			shape: 'note',
			alt: 'The United Colonies 1 dollar, “one Spanish milled dollar”, by the resolution of Congress of 9 May 1776 (Baker Library, Harvard Business School)'
		}
	],
	// R-121: a second picture for currencies that had only one (2026-12-18).
	FRF: [
		{
			file: 'Recto billet de cinq francs français 1967.jpg',
			shape: 'note',
			alt: '5 francs note, 1967: Louis Pasteur'
		}
	],
	GRD: [
		{
			file: '10 Drachmen (1968) - Vorderseite.jpg',
			shape: 'coin',
			alt: '10 drachmas coin, 1968'
		}
	],
	NIO: [
		{
			file: 'Nicaraguan córdoba.png',
			shape: 'coin',
			alt: '1 córdoba coin, 2002, both sides'
		}
	],
	TRY: [
		{
			file: '100 Türk Lirası front.jpg',
			shape: 'note',
			alt: "100 Turkish lira note, the central bank's specimen"
		}
	],
	IEP: [
		{
			file: '½ Crown - 2 Shillings 6 Pence of Ireland 1940.png',
			shape: 'coin',
			alt: 'Half crown, 1940: the harp and the horse'
		}
	],
	SRG: [
		{
			file: 'Suriname 25 gulden1.JPG',
			shape: 'note',
			alt: '25 gulden note of the Centrale Bank van Suriname'
		}
	],
	SLL: [
		{
			file: 'SLE001.JPG',
			shape: 'coin',
			alt: '1 leone coin, 1987: President Joseph Momoh'
		}
	],
	UGS: [
		{
			file: '2ChelinesUganda.PNG',
			shape: 'coin',
			alt: '2 shillings coin, 1966'
		}
	],
	'X-NOR': [
		{
			file: 'Banknote (AM 792624).jpg',
			shape: 'note',
			alt: '1 speciedaler note of Norges Bank, payable at Trondhjem, 1800s (Auckland Museum)'
		}
	],
	BDT: [
		{
			file: '50 and 25 paise coins from Bangladesh.jpg',
			shape: 'coin',
			alt: '50 poisha coin, 1984, and 25 poisha coin, 1980'
		}
	],
	BBD: [
		{
			file: 'Barbados 25 cents Windmill.jpg',
			shape: 'coin',
			alt: '25 cents coin with a windmill'
		}
	],
	SZL: [
		{
			file: 'Banknote of Eswatini (ex-Swaziland).jpg',
			shape: 'note',
			alt: '10 emalangeni note, 2015: King Mswati III'
		}
	],
	'X-TWY': [
		{
			file: 'CHI-TAI-1911-Bank of Taiwan-1 Gold Yen (1904).jpg',
			shape: 'note',
			alt: '1 gold yen note of the Bank of Taiwan, 1904, both sides (National Museum of American History)'
		}
	],
	SBD: [
		{
			file: 'Solomon Islands 10 Cents.jpg',
			shape: 'coin',
			alt: '10 cents coin, 1977: a sea spirit'
		}
	],
	MGF: [
		{
			file: 'Madagascar-500ariary-2500fmg-banknote07.JPG',
			shape: 'note',
			alt: '2,500 francs (500 ariary) note, 1993'
		}
	],
	SDP: [
		{
			file: 'فئه العمله 322.jpg',
			shape: 'note',
			alt: '50 piastres note, 1981: President Nimeiry'
		}
	],
	SDD: [
		{
			file: 'فئه العمله 311.jpg',
			shape: 'note',
			alt: '1,000 dinars note of the Bank of Sudan'
		}
	],
	STD: [
		{
			file: 'Amador Vieira.jpg',
			shape: 'note',
			alt: '50,000 dobras note of the Banco Central de São Tomé e Príncipe: Rei Amador'
		}
	],
	'X-NZP': [
		{
			file: '1934 New Zealand Sixpence, Reverse.png',
			shape: 'coin',
			alt: 'Sixpence, 1934: a huia (Museums Victoria)'
		}
	],
	NAD: [
		{
			file: 'Namibia-Money01.jpg',
			shape: 'note',
			alt: '10 Namibia dollars note, with coins'
		}
	],
	YDD: [
		{
			file: '10 PDRY fils - obverse.jpg',
			shape: 'coin',
			round: false,
			alt: '10 fils coin of the Bank of Yemen'
		}
	],
	ZRZ: [
		{
			file: 'COD003.JPG',
			shape: 'coin',
			alt: '1 likuta coin of the Banque Nationale du Congo, 1967, both sides'
		}
	],
	ZWD: [
		{
			file: 'Monnaie Zimbabwe.jpg',
			shape: 'coin',
			alt: '1 dollar coin, 2002: the Zimbabwe Bird'
		}
	],
	YUD: [
		{
			file: '100 Yugoslav Dinar Front.jpg',
			shape: 'note',
			alt: '100 dinara note'
		}
	],
	BOP: [
		{
			file: 'Bolivia1974fiftycentavosobv.jpg',
			shape: 'coin',
			alt: '50 centavos coin, 1974'
		}
	],
	'X-SUB': [
		{
			file: 'Soviet Union-1925-Coin-0.15.jpg',
			shape: 'coin',
			alt: '15 kopecks coin, 1925, both sides'
		}
	],
	GWP: [
		{
			file: 'Banknote of Guinea-Bissau 1993 issue 1000 pesos.jpg',
			shape: 'note',
			alt: '1,000 pesos note, 1993: Amílcar Cabral'
		}
	],
	'X-YUA': [
		{
			file: '50 Dinara - Petar II of Yugoslavia 1938.png',
			shape: 'coin',
			alt: '50 dinara coin, 1938: Peter II'
		}
	],
	'X-LYP': [
		{
			file: 'One hundred Milliemes.png',
			shape: 'coin',
			alt: '100 milliemes (a tenth of a pound) coin, 1965, both sides'
		}
	],
	'X-YUF': [
		{
			file: 'Jugoslavia 50 dinari.JPG',
			shape: 'coin',
			alt: '50 dinara coin, 1955, both sides'
		}
	],
	'X-HUT': [
		{
			file: 'HAP 100M obverse.jpg',
			shape: 'note',
			alt: '100 million tax pengő note, 1946, the largest'
		}
	],
	'X-HUP': [
		{
			file: '5 Pengő 1945.png',
			shape: 'coin',
			alt: '5 pengő coin in aluminium, 1945'
		}
	],
	SKK: [
		{
			file: '2Sk 1995 revers.jpg',
			shape: 'coin',
			alt: '2 korún coin, 1995: a prehistoric Venus figure'
		}
	],
	'X-SRP': [
		{
			file: '1 Crown Elizabeth II of Southern Rhodesia British colony 1953.png',
			shape: 'coin',
			alt: 'Crown of Southern Rhodesia, 1953: Elizabeth II, and Cecil Rhodes above the arms'
		}
	],
	ARL: [
		{
			file: '76942a.png',
			shape: 'note',
			alt: '1,000,000 pesos note of the Banco Central: José de San Martín'
		}
	],
	'X-SUL': [
		{
			file: '3Kopek1956.PNG',
			shape: 'coin',
			alt: '3 kopecks coin, 1956, both sides'
		}
	],
	RHD: [
		{
			file: 'Rhodesia $10 1976 Obverse.png',
			shape: 'note',
			alt: '10 dollars note of the Reserve Bank of Rhodesia, 1976'
		}
	],
	'X-NGP': [
		{
			file: 'One Pound Used in Nigeria during colonial rule.jpg',
			shape: 'note',
			alt: '1 pound note of the Central Bank of Nigeria, in a display case'
		}
	],
	'X-KHL': [
		{
			file: 'Cambodia 10 sen, 1959 (Moritzburg MOMK62348)',
			shape: 'coin',
			alt: '10 sen coin, 1959: a cockerel'
		}
	],
	'X-GBP-NZ': [
		{
			file: 'New Zealand penny token, 1881 (Landesmuseum Hannover 2014:000:0982)',
			shape: 'coin',
			alt: "Penny token of Milner and Thompson's music depot, Christchurch, 1881: New Zealand side"
		}
	],
	'X-GBP-ZA': [
		{
			file: 'South African Republic 2 shillings, 1897 (Landesmuseum Hannover 06:083:031)',
			shape: 'coin',
			alt: '2 shillings coin of the South African Republic (Transvaal), 1897'
		}
	],
	'X-EGQ': [
		{
			file: 'Egypt 20 para, 1867–1868 (ANS 1940.160.160)',
			shape: 'coin',
			alt: '20 para (half a qirsh) copper coin, Egypt, 1867–1868: the tughra of Abdulaziz'
		}
	],
	CUC: [
		{
			file: 'Cuba 25 centavos convertibles, 2000 (ANS 2004.33.6)',
			shape: 'coin',
			alt: '25 centavos coin, 2000: Trinidad, Cuba'
		}
	],
	AOK: [
		{
			file: 'Angola 100 kwanzas, 1976 (ANS 1980.70.1)',
			shape: 'note',
			alt: '100 kwanzas note of the Banco Nacional de Angola, dated 11 November 1976: Agostinho Neto'
		}
	],
	UYP: [
		{
			file: 'Uruguay 5 nuevos pesos, 1976 (ANS 1987.81.232)',
			shape: 'coin',
			alt: "5 nuevos pesos coin, 1976, for Montevideo's 250th anniversary: its founder, Bruno Mauricio de Zabala"
		}
	],
	MXN: [
		{
			file: 'Mexico 10 pesos, 2015 (Flickr, THE Holy Hand Grenade!)',
			shape: 'coin',
			alt: '10 pesos coin, 2015: the Aztec sun stone'
		}
	],
	CLE: [
		{
			file: 'Chile 5 escudos, 1971 (Flickr, gotencool)',
			shape: 'coin',
			alt: '5 escudos coin, 1971'
		}
	],
	'X-XWD': [
		{
			file: 'Proof coin, 10 cents, British Caribbean Territories, 1955 (Museums Victoria 74389)',
			shape: 'coin',
			alt: '10 cents proof coin of the British Caribbean Territories, Eastern Group, 1955: a sailing ship'
		}
	],
	'X-GNR': [
		{
			file: 'Guinea 25 francs, 1962 (Šiauliai Aušros Museum)',
			shape: 'coin',
			alt: '25 francs coin, 1962: President Sékou Touré'
		}
	],
	GQE: [
		{
			file: 'Equatorial Guinea 1,000 ekuele, 1975 (Flickr, Vintage Printery)',
			shape: 'note',
			alt: '1,000 ekuele note of the Banco Popular, 1975, both sides: President Macías Nguema'
		}
	],
	GNS: [
		{
			file: 'Guinee-25Sylis.jpg',
			shape: 'note',
			alt: '25 sylis note of the Banque centrale de la République de Guinée, 1980'
		}
	],
	// R-171
	'X-VNT': [
		{
			file: 'Piece deux dong avers.jpg',
			shape: 'coin',
			alt: '2 đồng coin of the Democratic Republic of Vietnam, 1946: Hồ Chí Minh'
		}
	],
	'X-CNC': [
		{
			file: '10 Custom Gold Units 1930.JPG',
			shape: 'note',
			alt: '10 customs gold units note of the Central Bank of China, dated 1930, both sides'
		}
	],
	'X-XTU': [
		{
			file: '1 Akşa - Tannu Tuva (1940) 01.jpg',
			shape: 'note',
			alt: '1 akşa note of the Tuvan People’s Republic, 1940'
		},
		{
			file: '20kopeek(Tuva 1934).jpg',
			shape: 'coin',
			alt: '20 köpejek coin of the Tuvan People’s Republic, 1934, both sides'
		}
	],
	'X-IDB': [
		{
			file: 'Indonesia (Irian Barat) 1960 5r o.jpg',
			shape: 'note',
			alt: '5 rupiah note of Bank Indonesia marked “Irian Barat”, dated 1960'
		}
	],
	'X-IDK': [
		{
			file: 'Indonesia (Riau) 1960 10r o.jpg',
			shape: 'note',
			alt: '10 rupiah note of Bank Indonesia marked “Riau”, dated 1960'
		}
	],
	'X-AZR': [
		{
			file: 'Azerbaijanp2-50rubles-1919-donatedos f.jpg',
			shape: 'note',
			alt: '50 roubles note of the Azerbaijan Republic, 1919'
		},
		{
			file: '100 000 рублей 1922 года. Азербайджанская ССР. Аверс.jpg',
			shape: 'note',
			alt: '100,000 roubles note of the Azerbaijan Soviet Socialist Republic, 1922'
		}
	],
	'X-AMR': [
		{
			file: 'ArmeniaP30-50Rubles-1919-donatedoy f.jpg',
			shape: 'note',
			alt: '50 roubles note of the Republic of Armenia, dated 1919'
		}
	]
};

/**
 * Flags never used as icons, whatever Wikidata dates them to: the Nazi flag (a symbol banned in
 * Germany, StGB §86a). A currency whose era flag this would be gets no flag.
 */
export const EXCLUDED_FLAG_FILES = new Set(['Flag of Germany (1935–1945).svg']);

/**
 * Currencies whose flag is in their gallery, with its years, but isn't their icon: Soviet emblems are
 * restricted in some countries unless they are explained, and an icon can't be (R-163; the user, 2026-12-25).
 */
export const FLAG_NOT_ICON = new Set(['SUR', 'X-SUB', 'X-SUL']);

/**
 * Currencies shown without their country's flag, though still written its way (CLDR): issued by an
 * occupation authority or another power's colony, not the state whose flag the code finds, and with
 * no flag of their own that can be shown. Unlike FILED_UNDER, which also drops the country's notation.
 */
export const NO_FLAG: Record<string, string> = {
	'X-GBV': 'what prisoners use among themselves, not the state’s money', // R-191
	'X-USR': 'what prisoners use among themselves, not the state’s money', // R-191
	'X-USP': 'what prisoners use among themselves, not the state’s money', // R-191
	'X-AUC': 'the British colony of New South Wales, not the Commonwealth of Australia',
	'X-CWP': 'the Dutch colony, not the Curaçao of 2010', // R-136
	'X-PEC': 'Prince Edward Island, which joined Canada in 1873',
	'X-CAL': 'New France, then a British province, not today’s Canada', // R-129
	'X-SRC': 'the Dutch colony, not independent Suriname',
	'X-TXD': 'the Republic of Texas, not the United States',
	'X-VNQ': 'the Nguyễn empire, not the Socialist Republic', // R-124
	'X-UZB': 'the Emirate of Bukhara, not Uzbekistan',
	'X-UZV': 'the Khanate of Khiva, not Uzbekistan',
	'X-UZQ': 'the Khanate of Kokand, not Uzbekistan',
	'X-INO': 'Hyderabad State, not the Republic of India', // R-119
	'X-LYM': 'British-occupied Tripolitania, not Libya', // R-155
	// R-171
	'X-YEM': 'the Mutawakkilite Kingdom, not the Republic of Yemen',
	'X-DZB': 'the Regency of Algiers, then the French army’s Algeria, not today’s',
	'X-SDM': 'the Mahdist state, not today’s Sudan',
	'X-CNE': 'the Republic of China’s north-east, not the People’s Republic',
	'X-CNC': 'the Republic of China’s customs, not the People’s Republic',
	'X-JPB': 'the American military government of the Ryukyu Islands, not Japan',
	'X-MUL': 'the French colonies of the Isles of France and Bourbon, not Mauritius',
	'X-XTU': 'the Tuvan People’s Republic, not Russia',
	'X-AZR': 'the republics of 1918–23, not today’s Azerbaijan',
	'X-AMR': 'the republic of 1918–20 and its Soviet successor, not today’s Armenia',
	'X-AMS': 'the Armenian Soviet Socialist Republic, not today’s Armenia',
	'X-CDK': 'the State of Katanga, not the Congo', // R-024
	'X-NGB': 'the Republic of Biafra, not Nigeria', // R-097
	'X-INB': 'Kutch State, not the Republic of India',
	'X-INL': 'the kingdom of Travancore, not the Republic of India',
	'X-INS': 'Baroda State, not the Republic of India',
	'X-INJ': 'the State of Jammu and Kashmir, not the Republic of India',
	'X-CRM': 'the Spanish province of Costa Rica, not the Republic', // R-136
	'X-MXQ': 'the Aztec Empire and its lands under Spain, not today’s Mexico',
	'X-MXH': 'Oaxaca and Guerrero before and just after the conquest, not today’s Mexico',
	'X-BOC': 'Spanish Potosí, not the Republic of Bolivia',
	'X-PYH': 'the Spanish province of Paraguay, with Corrientes, not the Republic',
	'X-COT': 'the Muisca country under Spain, not the Republic of Colombia',
	'X-VER': 'Spanish Caracas and Margarita, not the Republic of Venezuela',
	'X-ECQ': 'the Quijos’ country under Spain, not the Republic of Ecuador',
	'X-COQ': 'the Pasto country under Spain, not the Republic of Colombia',
	'X-BRA': 'Rio de Janeiro and Bahia under Portugal, not the Republic of Brazil',
	'X-BRP': 'the Portuguese State of Maranhão, not all of Brazil',
	'X-BRK': 'the captaincy of Pará under Portugal, not the Republic of Brazil',
	'X-USS': 'a trade between a British colony and Indigenous nations, before the United States',
	'X-USM':
		'the country of the Chumash, colonised by Spain and later held by Mexico, not the State of California',
	'X-USH': 'the country of the Creek (Muscogee) towns, not the States of Georgia or Alabama',
	'X-USF': 'the State of Franklin, never admitted to the Union, not Tennessee',
	'X-USK': 'the country of the Lenape, Shawnee and their neighbours, not the State of Ohio',
	'X-USL': 'the Illinois Country under Spain and just after, not today’s Louisiana',
	'X-YUL': 'the Yugoslav zone of Trieste and Istria, not all of Yugoslavia',
	'X-XRP': 'the Republic of Ragusa, not Croatia',
	'X-ITA': 'the Duchy of Parma, not Italy',
	'X-ITC': 'the Duchy of Modena, not Italy',
	'X-ITJ': 'the city of Fiume, neither Croatia nor Italy',
	'X-TZS': 'the Sultanate of Zanzibar, not Tanzania',
	'X-TZZ': 'the Sultanate of Zanzibar, not Tanzania',
	// The General Government's bank of issue under German occupation; Poland's flag was the
	// government in exile's. (The Protectorate koruna has its own era flag, FLAG_ERAS.)
	'X-PLG': 'the General Government, 1940–1945',
	'X-PHJ': 'the Japanese army’s notes, not the Philippines’', // R-163
	// The flag of 1933–35 was the icon for the money of 1924–48; it stays in the gallery (R-163).
	'X-DER': 'the only flag of its own is that of 1933–1935',
	'X-TWY': 'Taiwan under Japanese rule, not the Republic of China', // R-163
	// Its own flag is in FLAG_ERAS (R-122).
	'X-MEP': 'the principality and kingdom, not the Montenegro of 2006',
	// Colonies filed under the country they later joined, whose flag was never theirs.
	'X-INF': 'French India, not British India',
	'X-VIR': 'the Danish West Indies, not the United States Virgin Islands (1917)'
};

/**
 * R-163, a proposal: who issued a currency, where that was not the country it is filed under. The
 * details say so on a line of its own. Occupation money is named alike: the issuer, then whose
 * occupation. It says who issued it, not whether they had the right to.
 */
export const ISSUED_BY: Record<string, { text: string; cites: Citation[] }> = {
	// R-191: a company's money and a society's.
	'X-MBV': {
		text: 'Hudson’s Bay Company, as the unit of its trade and accounts',
		cites: [wiki('Made beaver', "was a unit of account used in the Hudson's Bay Company")]
	},
	'X-LBN': {
		text: 'Equitable labour exchanges set up by Robert Owen and his followers',
		cites: [
			doc(
				'eb1911-labour-exchange',
				'equitable labour exchanges established in England between 1832 and 1834 by Robert Owen and his followers'
			)
		]
	},
	'X-GBV': {
		text: 'No one: sold by prison shops as a vape refill, and used as money by prisoners',
		cites: [CAPSULE_MONEY]
	},
	'X-USR': {
		text: 'No one: sold by prison shops as food, and used as money by prisoners',
		cites: [MORGANTOWN('The shadow economy of FPC Morgantown runs on pouches of mackerel.')]
	},
	'X-USP': {
		text: 'No one, as money: the Postal Service sells them for letters, and prisoners pay each other with them',
		cites: [STAMPS_2024('We can’t get dollars easily here, so we use stamps.')]
	},
	'X-UST': {
		text: 'Coal companies, each its own, for use at its own store',
		cites: [
			IMMIGRATION_1911([
				'trading scrip, which is good only at the company stores',
				'It is issued by the company pay-roll clerk'
			])
		]
	},
	// R-171
	'X-CNC': {
		text: 'Central Bank of China, for the Chinese Maritime Customs',
		cites: [CGU_TWENTY]
	},
	'X-CNE': {
		text: 'Central Bank of China, for the north-eastern provinces only',
		cites: [cigManchuria(1, 'The NEC is backed by the Central Bank of China')]
	},
	'X-JPB': {
		text: 'United States military government, then the US Civil Administration, in the American-ruled Ryukyu Islands',
		cites: [B_YEN_SOLE, B_YEN_END]
	},
	'X-XTU': {
		text: 'Tuvan People’s Republic',
		cites: [
			wiki(
				'Tuvan akşa',
				"was the currency of the Tuvan People's Republic (Tannu-Tuva) between 1934 and 1944"
			)
		]
	},
	'X-AZR': {
		text: 'Baku’s city council and the Azerbaijan Democratic Republic, then the Azerbaijan SSR',
		cites: [
			wiki('Azerbaijani ruble', [
				'the Baku City Council began issuing the so-called "Baku money"',
				'the government of the Azerbaijan Democratic Republic began issuing',
				'The issue of paper money of the Azerbaijan Socialist Soviet Republic began in April 1920'
			])
		]
	},
	'X-AMR': {
		text: 'Republic of Armenia, then the Armenian SSR',
		cites: [
			wiki(
				'Armenian ruble',
				'was the independent currency of the First Republic of Armenia and the Armenian Soviet Socialist Republic'
			)
		]
	},
	'X-AMS': {
		text: 'Armenian SSR',
		cites: [wiki('Armenian ruble', 'The Armenian SSR issued denominations between 5,000')]
	},
	'X-VNT': {
		text: 'Ministry of Finance of the Democratic Republic of Vietnam',
		cites: [DONG_TEN]
	},
	'X-IDB': {
		text: 'Indonesia, for the territory of West New Guinea, which it administered from 1 May 1963',
		cites: [biPapua(267, 'IBRp3,62 untuk setiap 1 US$')]
	},
	'X-SDM': {
		text: 'The Mahdist state, at Omdurman',
		cites: [slatin(541, 'the first dollar coined by the Mahdi')]
	},
	'X-PLF': {
		text: 'City of Danzig, then the Free City of Danzig',
		cites: [wiki('Papiermark', 'The Papiermark was issued by Danzig from 1914 to 1923.')]
	},
	'X-PLD': {
		text: 'Free City of Danzig',
		cites: [wiki('Danzig gulden', 'was the currency of the Free City of Danzig from 1923 to 1939')]
	},
	'X-XRU': {
		text: 'Ruanda-Urundi under Belgian administration, then Rwanda and Burundi (1962)',
		cites: [
			wiki('Ruanda-Urundi franc', [
				'issued for the Belgian mandate territory of Ruanda-Urundi in 1960–62',
				'With the independence of Rwanda and Burundi in 1962'
			])
		]
	},
	'X-CDK': {
		text: 'State of Katanga, which was not recognised',
		cites: [
			wiki(
				'Katangese franc',
				'was the currency of the unrecognized State of Katanga between 1960 and 1963'
			)
		]
	},
	'X-NGB': {
		text: 'Bank of Biafra, for the Republic of Biafra, which five states recognised',
		cites: [
			doc('symes-biafra', [
				'Only several countries recognised Biafra during its secession',
				'Tanzania, Zambia, Gabon, the Ivory Coast, and Haiti'
			])
		]
	},
	'X-RUC': {
		text: 'State Bank, Chita branch, for Ataman Semenov’s government',
		cites: [
			read(
				'Погребецкий, М. И. (1924). Денежное обращение и денежные знаки Дальнего Востока за период войны и революции (1914–1924). Харбин, p. 255',
				'https://archive.org/details/denezhnoeobraschenieidenezhnyeznakidaln24',
				'Выпуск этих бон производился Читинск. Отд. Госбанка с 18-го февраля по 17-ое августа 1920 года.'
			)
		]
	},
	'X-RUF': {
		text: 'Far Eastern Republic, independent in name but largely controlled by Soviet Russia',
		cites: [
			wiki(
				'Far Eastern Republic',
				'Although nominally independent, it largely came under the control of the Russian Soviet Federative Socialist Republic'
			)
		]
	},
	'X-INJ': {
		text: 'State of Jammu and Kashmir',
		cites: [
			read(
				'Imperial Gazetteer of India, Provincial Series: Kashmir and Jammu (1909). Calcutta: Superintendent of Government Printing, p. 75',
				'https://archive.org/details/dli.pahar.1837',
				'The British rupee is now the only rupee used in the State'
			)
		]
	},
	'X-RHP': {
		text: 'Southern Rhodesia, then Rhodesia',
		cites: [
			wiki(
				'Rhodesian pound',
				'The pound was the currency of Southern Rhodesia from 1964 to 1965 and Rhodesia from 1965 until 1970.'
			)
		]
	},
	RHD: {
		text: 'Rhodesia',
		cites: [doc('enwiki-rhodesian-dollar', 'was the currency of Rhodesia between 1970 and 1980')]
	},
	// The occupations, named alike.
	'X-CNM': {
		text: 'Central Bank of Manchou, during the Japanese occupation of Manchuria',
		cites: [
			wiki(
				'Central Reserve Bank of China',
				'one of the "puppet" banks of issue established by the Japanese occupation forces, together with the Central Bank of Manchou (1932–1945), Mengjiang Bank (1937–1945), United Reserve Bank (1938–1945)'
			),
			wiki(
				'Manchukuo',
				"Historians generally consider Manchukuo a puppet state of the Empire of Japan due to the Japanese military's continued occupation of the country"
			)
		]
	},
	'X-CNF': {
		text: 'Federal (or United) Reserve Bank of China, during the Japanese occupation of north China',
		cites: [
			wiki(
				'Central Reserve Bank of China',
				'one of the "puppet" banks of issue established by the Japanese occupation forces, together with the Central Bank of Manchou (1932–1945), Mengjiang Bank (1937–1945), United Reserve Bank (1938–1945)'
			),
			wiki(
				'United Reserve Bank',
				'was the central bank of the Japan-supported Provisional Government of the Republic of China (1937–1940) that governed North China'
			)
		]
	},
	'X-CNJ': {
		text: 'Mengjiang Bank, during the Japanese occupation of Inner Mongolia',
		cites: [
			wiki(
				'Central Reserve Bank of China',
				'one of the "puppet" banks of issue established by the Japanese occupation forces, together with the Central Bank of Manchou (1932–1945), Mengjiang Bank (1937–1945), United Reserve Bank (1938–1945)'
			),
			wiki(
				'Mengjiang Bank',
				'was a central bank of the Japan-supported government of Mengjiang that governed Inner Mongolia'
			)
		]
	},
	'X-CNN': {
		text: 'Central Reserve Bank of China at Nanjing, during the Japanese occupation',
		cites: [
			wiki('Central Reserve Bank of China', [
				'one of the "puppet" banks of issue established by the Japanese occupation forces',
				'Based in Nanjing and Shanghai'
			])
		]
	},
	'X-HKJ': {
		text: 'Japanese authorities, during the occupation of Hong Kong',
		cites: [
			wiki(
				'Japanese military currency (1937–1945)',
				'the Japanese authorities decreed the military yen to be the legal tender of Hong Kong'
			)
		]
	},
	'X-IDJ': {
		text: 'Japanese authorities, during the occupation of the Dutch East Indies',
		cites: [
			wiki(
				'Japanese government–issued currency in the Dutch East Indies',
				'was the currency issued by the Japanese occupiers in the Dutch East Indies between 1942 and 1945'
			)
		]
	},
	'X-MMJ': {
		text: 'Japanese authorities, during the occupation of Burma',
		cites: [
			wiki(
				'Burmese rupee',
				'When the Japanese invaded Burma in 1942, they introduced a new currency'
			)
		]
	},
	'X-MYJ': {
		text: 'Japanese authorities, during the occupation of Malaya and Borneo',
		cites: [
			wiki(
				'Japanese government–issued dollar in Malaya and Borneo',
				'issued for use within the Imperial Japan-occupied territories of Singapore, Malaya, North Borneo, Sarawak and Brunei between 1942 and 1945'
			)
		]
	},
	'X-PHJ': {
		text: 'Japanese authorities, during the occupation of the Philippines',
		cites: [
			wiki(
				'Japanese government–issued Philippine peso',
				'the occupying Japanese government issued a fiat currency in several denominations'
			)
		]
	},
	'X-XOP': {
		text: 'Japanese authorities, during the occupation of New Guinea, the Solomon Islands, the Gilbert Islands and Nauru',
		cites: [
			doc('schuler-australia-2005', [
				'Japanese forces conquered New Guinea during the Second World War.',
				'Japanese forces conquered part of Solomon Islands during the Second World War and introduced occupation currency there',
				'Oceanic shillings were substituted for Australian pounds at 20 Oceanic shillings = 20 Australian shillings'
			])
		]
	},
	'X-CZB': {
		text: 'National Bank of Bohemia and Moravia, during the German occupation of the Czech lands',
		cites: [
			wiki(
				'Protectorate of Bohemia and Moravia',
				'was established on 16 March 1939 after the German occupation of the Czech lands'
			),
			book('lon-money-banking-1945', 107, 'its name changed to "National Bank of Bohemia')
		]
	},
	'X-PLG': {
		text: 'Bank of Issue in Poland (Bank Emisyjny), during the German occupation of Poland',
		cites: [
			wiki(
				'Bank Emisyjny w Polsce',
				'was a bank of issue created in 1940 by Nazi Germany in the General Government within occupied Poland'
			)
		]
	},
	'X-RSO': {
		text: 'Serbian National Bank, during the German occupation of Serbia',
		cites: [
			wiki(
				'Territory of the Military Commander in Serbia',
				'a decree was issued by the Military Commander in Serbia creating the Serbian National Bank'
			)
		]
	},
	'X-UAO': {
		text: 'Central Bank of Ukraine (Zentralnotenbank), during the German occupation of Ukraine',
		cites: [
			doc(
				'dewiki-karbowanez',
				'Zur Zeit der deutschen Besatzung 1942 bis 1945 wurden von der Zentralnotenbank der Ukraine mit Sitz in Rowno'
			)
		]
	},
	'X-LYM': {
		text: 'British Military Authority, during the British occupation of Tripolitania',
		cites: [
			read(
				'Rennell of Rodd, Lord (1948). British Military Administration of Occupied Territories in Africa during the Years 1941–1947. London: HMSO, pp. 282–283',
				'https://archive.org/details/brit-mil-admin-africa',
				'it was decided to introduce, as sole legal currency in Tripolitania, Military Authority Lire notes'
			)
		]
	},
	'X-HRN': {
		text: 'Independent State of Croatia, a puppet state of Nazi Germany',
		cites: [
			wiki('Independent State of Croatia', 'a puppet state of Nazi Germany from 1941 to 1945')
		]
	},
	'X-SKS': {
		text: 'Slovak Republic, a client state of Nazi Germany',
		cites: [
			wiki(
				'Slovak Republic (1939–1945)',
				'was a partially recognized client state of Nazi Germany which existed between 14 March 1939 and 4 April 1945'
			)
		]
	},
	'X-TWY': {
		text: 'Bank of Taiwan, under Japanese rule',
		cites: [
			wiki('Taiwanese yen', [
				'was the currency of Japanese Taiwan from 1895 to 1946',
				'with distinct banknotes denominated in yen issued by the Bank of Taiwan from 1898'
			])
		]
	}
};

/**
 * R-163, a proposal: other currencies of a colony, an empire or a former state, which are not in
 * FILED_UNDER, NO_FLAG or ISSUED_BY. With those, the browser labels their one country “Place
 * today”, not “Issuer”.
 */
const EARLIER_STATES = [
	'X-AOE',
	'X-AOG',
	'X-AOM',
	'X-AOP',
	'GWE',
	'X-GWR',
	'MZE',
	'X-MZR',
	'X-CVR',
	'X-STE',
	'X-STR',
	'X-INE',
	'X-INP',
	'X-INH',
	'X-INM',
	'X-INQ',
	'X-BCF',
	'X-DZF',
	'X-DZR',
	'X-TNF',
	'X-NHF',
	'X-HTL',
	'X-BSP',
	'X-BZC',
	'X-BZH',
	'X-FJP',
	'X-GHA',
	'X-GYG',
	'X-LKR',
	'X-MYN',
	'X-SBP',
	'X-TTB',
	'X-TTS',
	'X-TTD',
	'X-ZAR',
	'X-SOL',
	'X-SOM',
	'X-NIG',
	'X-PHF',
	'X-PGM',
	'X-CAP',
	'X-BCD',
	'X-NFD',
	'X-NFP',
	'X-NSC',
	'X-NSD',
	'X-OTA',
	'X-OTK',
	'X-OTL',
	'X-SVP',
	'X-SAH',
	'X-SAN',
	'X-DEH',
	'X-DEN',
	'X-DET',
	'X-GBS',
	'X-ITB',
	'X-ITF',
	'X-ITQ',
	'X-ITU',
	'X-RUC',
	'X-RUF',
	'X-RUN',
	'X-RUP',
	'X-RUS'
];

/**
 * In FILED_UNDER or NO_FLAG for another reason: the country itself issued them, under an earlier
 * government (France, the United States, Portugal, Morocco, Liberia, the Netherlands, Germany).
 */
const OWN_COUNTRY = [
	'X-FRA',
	'X-FRM',
	'X-XLT',
	'X-USC',
	'X-USN',
	'X-PTL',
	'X-MAM',
	'X-MAF',
	'X-LRL',
	'X-NLL',
	'X-DER'
];

/** Whether a currency's one country is only where it was used, by today's map. */
export const placeToday = (id: string, issuers: string[]): boolean =>
	issuers.length === 1 &&
	// The states that have ended, under their own names (the Soviet Union, Yugoslavia, Tibet).
	!issuers[0]!.startsWith('X-') &&
	!WITHDRAWN_TERRITORIES[issuers[0]!] &&
	!OWN_COUNTRY.includes(id) &&
	(!!FILED_UNDER[id] || !!NO_FLAG[id] || !!ISSUED_BY[id] || EARLIER_STATES.includes(id));

/** Names for countries that differ from CLDR's, which the visitor's browser would give (R-163). */
export const TERRITORY_NAMES: Record<string, { name: string; cite: Citation }> = {
	// CLDR: “Palestinian Territories”, still found by the search.
	PS: {
		name: 'Palestine',
		cite: read(
			'United Nations Statistics Division, Standard country or area codes for statistical use (M49)',
			'https://unstats.un.org/unsd/methodology/m49/',
			'State of Palestine'
		)
	}
};

/**
 * Pictures in a currency's Wikipedia infobox that are left out (spec D15): photographs taken from a
 * dealer's or collector's site.
 * - Phoenix coin.jpg: the Greek phoenix (X-GRP), a Classical Numismatic Group photograph.
 * - Cinco pesos moneda corriente.jpg: X-ARC's own curated picture, a note, which its infobox lists as a coin.
 */
export const EXCLUDED_INFOBOX_FILES = new Set([
	'Phoenix coin.jpg',
	'Cinco pesos moneda corriente.jpg'
]);

/**
 * The Commons file of a current flag (flag-icons code) where Wikidata doesn't give a usable one,
 * for builds that can't load flag-icons (the single-file build):
 * - eu: no item with an ISO 3166 code carries the EU's flag. The same file is the ECU's flag of
 *   the time (FLAG_ERAS.XEU); the European unit of account (1975–78) predates any EC flag.
 * - om: Wikidata's "Flag of Oman.svg" is under the Open Government Licence – Oman, which excludes
 *   official government emblems; this drawing, made independently, is {{PD-flag}}.
 */
export const FLAG_FILES: Record<string, string> = {
	eu: 'Flag of Europe.svg',
	om: 'Flag of Oman (2-1).svg'
};

/**
 * Symbols of older codes that kept their currency's name (AFA → AFN), where CLDR has none and the
 * shared Wikipedia article gives the current code's symbol (₺ dates from 2012, ₼ from 2013): the
 * symbol the article quotes for the earlier currency.
 */
/**
 * Symbols in daily use before a currency's current one (docs/spec.md: symbols by era), oldest first:
 * each until its last year. A side pinned to such a year shows that one: the Turkish lira was
 * YTL in 2005–2008 and TL in 2009–2011 before ₺. `symbol` absent: none was in common use. Where
 * the article doesn't give the earlier form, it is CLDR's for the issuer's language (грн, сом).
 */
export const SYMBOLS_BEFORE: Record<
	string,
	{ until: Year; symbol?: string; cite: Citation; spacing?: { space: boolean; cite: Citation } }[]
> = {
	PES: [
		{
			until: 1930,
			symbol: 'S/.',
			cite: wiki(
				'Peruvian sol (1863–1985)',
				'pegged to the French franc at a rate of 1 sol = 5 francs (S/. 5'
			)
		}
	],
	INR: [
		{
			until: 2010,
			symbol: 'Rs',
			cite: wiki('Indian rupee sign', [
				'Until the new sign came fully into use, the Indian rupee was commonly signified using the abbreviation Rs',
				'The symbol was adopted and released on 12 October 2010'
			])
		}
	],
	// The old ouguiya (MRO) was written UM. Since 2018 UM still often means old ouguiyas ("le pain
	// passe de 100 à 120 UM", for 12 MRU), so the new one keeps its code.
	MRU: [
		{
			until: 2017,
			symbol: 'UM',
			cite: read(
				'Mauritania, Finance Law 2011-009 for 2011',
				'https://www.finances.gov.mr/Recueil_des_textes_relatifs_a_la_mission_du_Ministere/LF/TEXTES/LFI/Loi%202011-009%20LFI%20pour%202011.pdf',
				'trois cents millions d’ouguiyas (300.000.000 UM)'
			)
		}
	],
	TRY: [
		{
			until: 2008,
			symbol: 'YTL',
			cite: wiki('Turkish lira', [
				'In the transition period between January 2005 and December 2008',
				'It was officially abbreviated "YTL"'
			])
		},
		{
			until: 2011,
			symbol: 'TL',
			cite: wiki('Turkish lira', [
				'Starting in January 2009, the "new" marking was removed from the second Turkish lira',
				'Prime Minister Recep Tayyip Erdoğan announced the new symbol on 1 March 2012.'
			])
		}
	],
	RUB: [
		{
			until: 2013,
			symbol: 'руб.',
			cite: wiki('Ruble sign', [
				'abbreviations such as the Latin letter ⟨R⟩ and "руб." remained in use',
				'The design was approved by the Central Bank of Russia on 11 December 2013.'
			])
		}
	],
	UAH: [
		{
			until: 2003,
			// CLDR uk: symbol-alt-variant "грн".
			symbol: 'грн',
			cite: wiki('Hryvnia sign', 'used for the Ukrainian hryvnia currency since 2004')
		}
	],
	KGS: [
		{
			until: 2016,
			// CLDR ky: symbol "сом".
			symbol: 'сом',
			cite: wiki(
				'Kyrgyz som',
				'approved an underlined С (es) as the official currency symbol for the som in February 2017'
			)
		}
	],
	GEL: [
		{
			// Unveiled in July 2014, so in use from 2015; CLDR gives no earlier symbol.
			until: 2014,
			cite: wiki(
				'Georgian lari',
				'On 8 July 2014, Giorgi Kadagidze, Governor of the National Bank of Georgia (NBG), unveiled the winning proposal for the sign of the national currency to the public.'
			)
		}
	]
};

const CIFRAO = 'the cifrão, a dollar sign with two strokes (Unicode has one character for both)';
/** An escudo's cifrão, from a page of the currency's own years that prints the two strokes (R-081). */
const escudoRead = (title: string, url: string, quote: string): CuratedNotation => ({
	decimal: '$',
	drawn: CIFRAO,
	cite: read(title, url, quote)
});

/**
 * Exceptions to the notation CLDR gives a currency's home, the rules central banks set for their
 * signs, and signs the app draws itself.
 */
export interface CuratedNotation extends Notation {
	/** See Currency.drawn. */
	drawn?: string;
	cite: Citation;
}
// R-057: the deben's dbn stacked, as Berlin ÄM 8032 writes it.
const DEBEN_NOTATION: CuratedNotation = {
	drawn:
		'dbn as one group, the intestine over water, as the Old Kingdom weight Berlin ÄM 8032 writes it; the app stacks Noto Sans Egyptian Hieroglyphs’ two signs, which Unicode joins with U+13430 (the text is 𓄲, the joiner and 𓈖)',
	cite: read(
		'Ägyptisches Museum und Papyrussammlung, Berlin, ÄM 8032: a calcite weight labelled 50 deben, Old Kingdom (2504–2347 BCE); photograph by Sandra Steiß (CC BY-NC-SA), the second view, on museum-digital',
		'https://smb.museum-digital.de/object/246',
		'𓄲𓐰𓈖'
	)
};
export const NOTATIONS: Record<string, CuratedNotation> = {
	// R-191
	'X-GBV': {
		position: 'after',
		space: true,
		cite: CAPSULE_DIARY('An innocent transaction would be a box (three vape caps) for a haircut.')
	},
	'X-USR': { position: 'after', space: true, cite: WSJ_2008('"A haircut is two macks,"') },
	'X-USP': {
		position: 'after',
		space: true,
		cite: STAMPS_2024('which converts into 25 stamps (traded in books of five)')
	},
	'X-UST': {
		position: 'before',
		space: false,
		cite: IMMIGRATION_1911('in $1, $2, $3, $5, $8, and $10 denominations')
	},
	// R-057
	'X-CNB': {
		position: 'after',
		space: false,
		cite: read(
			'宋濂 and others, 元史 (Yuan History, 1370), vol. 125, the life of 賽典赤贍思丁 (Sayyid Ajall), governor of Yunnan; text on Wikisource',
			'https://zh.wikisource.org/wiki/元史_(維基文庫點校本)/卷125',
			'雲南民以貝代錢'
		)
	},
	// R-057
	'X-INW': {
		position: 'after',
		space: false,
		cite: read(
			'費信 (Fei Xin), 星槎勝覽 (1436), vol. 1, on Bengal (榜葛剌), which he visited with the Ming fleets; text on Wikisource',
			'https://zh.wikisource.org/wiki/星槎勝覽/卷1',
			['通使海𧴩，準錢市用', '貨用金銀、布緞、色絹、青白花磁器']
		)
	},
	// R-057
	'X-CNO': {
		position: 'after',
		space: true,
		cite: read(
			'Western Han ban liang, cast bronze, both sides; photograph on Wikimedia Commons (CC BY-SA 3.0)',
			'https://commons.wikimedia.org/wiki/File:Western_Han_Ban_Liang,_no_rim,_M-type_Liang.jpg',
			'半兩'
		)
	},
	// R-057
	'X-CNH': {
		position: 'after',
		space: false,
		cite: read(
			'Bronze plate for printing huizi, Southern Song (National Museum of China); photograph on Wikimedia Commons (CC BY-SA 4.0)',
			'https://commons.wikimedia.org/wiki/File:20251026_Bronze_Plate_for_Printing_Huizi.jpg',
			'大壹貫文省'
		)
	},
	// R-057
	'X-INU': {
		position: 'before',
		space: true,
		cite: read(
			'Epigraphia Carnatica V: Inscriptions in the Hassan District (1902), Belur 107, Saka 1195 (1273), p. 168; the text in Roman letters',
			'https://archive.org/details/epigraphia_carnatica_vol5_mysouoft/page/n253',
			'gadyâṇa êḷu-nûṟa-mûvatt-eṇṭu ga 738'
		)
	},
	// R-057
	'X-INY': {
		position: 'before',
		space: true,
		cite: read(
			'Epigraphia Carnatica V: Inscriptions in the Hassan District (1902), Belur 28, Saka 1478 (1556), p. 121; the text in Roman letters',
			'https://archive.org/details/epigraphia_carnatica_vol5_mysouoft/page/n200',
			'ghaṭi ga 5 ayidu-varaha'
		)
	},
	// R-057
	'X-INV': {
		position: 'before',
		space: true,
		cite: read(
			'Epigraphia Indica I (1892), the Siyadoni stone inscription, p. 175, line 19, an entry of Samvat 969 (912–913)',
			'https://archive.org/details/in.ernet.dli.2015.56636/page/n203',
			'वराहद्र १३५०'
		)
	},
	// R-057
	'X-INC': {
		position: 'before',
		space: true,
		cite: read(
			'Epigraphia Indica XI (1911–12), the Sanchor stone inscription of Samvat 1345 (1288), p. 59, line 8',
			'https://archive.org/details/in.ernet.dli.2015.56660/page/n79',
			'वीस॰ द्र ८ अष्ट'
		)
	},
	// R-057
	'X-XMA': {
		position: 'before',
		space: true,
		cite: read(
			'Sarkar, Corpus of the Inscriptions of Java II (Calcutta, 1972), the copper-plates of Mantyasih I, Saka 829 (907), p. 67, line 19; the text in Roman letters',
			'https://archive.org/details/sarkar-1972-inscriptions-java-ii/page/n38',
			'pirak mā 5'
		)
	},
	// R-057
	'X-PLK': {
		position: 'after',
		space: true,
		cite: read(
			'Najstarsze księgi i rachunki miasta Krakowa (Kraków, 1878), the city’s accounts for 1390, p. 228',
			'https://archive.org/details/najstarszeksiegi12piek/page/n571',
			'Item XX gr. pro X ollis vini datis duci Rathborensi'
		)
	},
	// R-057
	'X-DEF': {
		position: 'after',
		space: true,
		cite: read(
			'Reformation oder Ernewerte Ordnung deß Heyl. Reichs Statt Franckfurt am Mayn (Frankfurt: Götz, 1656), the apothecaries’ prices, p. 91, the heads of the money columns',
			'https://archive.org/details/b33479641/page/n110',
			'Güld. | Kr. | pf.'
		)
	},
	// R-057
	'X-XLP': {
		position: 'after',
		space: true,
		cite: read(
			'Douët d’Arcq, Comptes de l’hôtel des rois de France aux XIVe et XVe siècles (Paris, 1865), the account of 1381, p. 18',
			'https://archive.org/details/comptesdelhtel00douuoft/page/n71',
			'Argent, 144 l. p.'
		)
	},
	// R-057
	'X-ATP': {
		position: 'after',
		space: true,
		cite: read(
			'Urkundenbuch des Stiftes Klosterneuburg II (Fontes rerum Austriacarum, 2nd section, 28; Vienna, 1868), the abbey’s rent-roll of 1258, p. 143',
			'https://archive.org/details/fontesrerumaustr28stuoft/page/n156',
			'quodlibet servit j tal. michah. et j tal. denar. Georii'
		)
	},
	// R-057
	'X-CZG': {
		position: 'after',
		space: true,
		cite: read(
			'Archiv český V (Prague, 1862), the land ordinance of 1500 with its Latin version, p. 95',
			'https://archive.org/details/archivesk16nugoog/page/n98',
			'Notarius minorum tabularum XV gr.'
		)
	},
	// R-057
	'X-HUD': {
		position: 'after',
		space: true,
		cite: read(
			'Fejérpataky, Magyarországi városok régi számadáskönyvei (Budapest, 1885), the accounts of Besztercebánya for 1386–1399, p. 82',
			'https://archive.org/details/FEJRPATAKYLLszlz.MagyarorszrgiVgrosokRsgiSzmadSsknyvei/page/n97',
			'Peter Capper 10 flor. aur. dedit 5 fl.'
		)
	},
	// R-057
	'X-XRP': {
		position: 'before',
		space: true,
		cite: read(
			'Vojnović, Bratovštine i obrtne korporacije u republici Dubrovačkoj I (Zagreb, 1899), the register of St George’s confraternity at Gruž, 1491, p. 84',
			'https://archive.org/details/bratovtineiobrtn01dubr/page/n127',
			'cum tota sua domo et familia ypp. I'
		)
	},
	// R-057
	'X-ITP': {
		position: 'before',
		space: true,
		cite: read(
			'Bonaini, Statuti inediti della città di Pisa I (Florence, 1854), p. 137, note, from a Pisan will of 31 October 1273',
			'https://archive.org/details/statutiineditid00tusgoog/page/n181',
			'lib. tres den. pis.'
		)
	},
	// R-057
	'X-BEG': {
		position: 'after',
		space: true,
		cite: read(
			'De rekeningen der stad Gent: tijdvak van Philips van Artevelde, 1376–1389 (Ghent, 1893), the city’s accounts for 1380, p. 181',
			'https://archive.org/details/derekeningenders00ghen/page/n200',
			'14 ℔. gro.'
		)
	},
	// R-057
	'X-XFF': {
		position: 'before',
		space: true,
		cite: read(
			'Ricordanze di Bartolomeo Masi, calderaio fiorentino, dal 1478 al 1526 (Florence, 1906), p. 132, an entry of 1513',
			'https://archive.org/details/ricordanzedibart00masi/page/n167',
			'portò lei detta f. 1 d’oro, l. 2, s. 15 piccioli'
		)
	},
	// R-057
	'X-IDG': {
		position: 'before',
		space: true,
		cite: read(
			'Dagh-register gehouden int Casteel Batavia … anno 1677 (Batavia, 1904), 13 January, p. 13',
			'https://archive.org/details/in.gov.ignca.14768/page/n16',
			'samen f 132058:17:11'
		)
	},
	// R-057
	'X-BZC': {
		position: 'before',
		space: false,
		cite: read(
			'The Honduras Almanack for 1829, published by authority of the Legislative Assembly (Belize), p. 113, the costs of a lawsuit',
			'https://archive.org/details/ldpd_8627122_000/page/n122',
			'Venditioni has been issued - - £3 10 10'
		)
	},
	// R-057
	'X-ITA': {
		position: 'before',
		space: true,
		cite: read(
			'Raccolta generale delle leggi per lo Stato di Parma, 1848, first half, vol. III (Parma: Tipografia del Governo, 1849), p. 81',
			'https://archive.org/details/bub_gb_XzXDTCmTc14C/page/n82',
			'In somma L. 8000'
		)
	},
	// R-057
	'X-ITC': {
		position: 'before',
		space: true,
		cite: read(
			'Collezione generale delle leggi … per gli Stati Estensi XXXVI (Modena: Soliani, 1857), the customs tariff, p. 12',
			'https://archive.org/details/bub_gb_bYjDgT0VTEYC/page/n13',
			'una multa da Italiane L. 100 alle L. 10000'
		)
	},
	// R-057
	'X-SEM': {
		position: 'after',
		space: true,
		cite: read(
			'Svenskt Diplomatarium II (Stockholm, 1837), no. 1032, the debts owed to Uppsala cathedral in 1291, p. 105',
			'https://archive.org/details/svensktdiplomat01swegoog/page/n118',
			'Jtem Rangnualdus in pusetrum .IIII. Marc. den. pro annona'
		)
	},
	// R-057
	'X-BRA': {
		position: 'after',
		space: true,
		cite: read(
			'Documentos para a História do Açúcar II: Engenho Sergipe do Conde, Livro de contas (1622–1653) (Rio de Janeiro: Instituto do Açúcar e do Álcool, 1956), sales of white sugar in 1622–23, p. 13',
			'https://archive.org/details/histacucarvol2eng/page/n38',
			'It. por quinze cx.as com 250 @ de Br.co a fran.co dias Vianna a 720 rs'
		)
	},
	// R-057
	'X-DEO': {
		position: 'after',
		space: true,
		cite: read(
			'Laurent, Aachener Stadtrechnungen aus dem XIV. Jahrhundert (Aachen, 1866), p. 15, note, from the city’s accounts for 1344',
			'https://archive.org/details/bub_gb_y1kOAQAAIAAJ/page/n24',
			'33 s. 3 d.'
		)
	},
	// R-057
	'X-NFC': {
		position: 'after',
		space: true,
		cite: read(
			'The Newfoundland Almanac for 1891 (St. John’s: W. J. Herder), the tariff of 1890, p. 96',
			'https://archive.org/details/cihm_37045/page/n101',
			'Fish, namely: codfish and haddock (save as hereinafter exempt)—the qtl. of 112 lb'
		)
	},
	// R-057
	'X-XIS': {
		position: 'before',
		space: true,
		cite: read(
			'Marshall, Taxila I (reprint, Varanasi: Bhartiya, 1975), p. 188: a silver saucer from Sirkap with the name of Aśpavarma, commander under Azes II and Gondophares',
			'https://archive.org/details/dli.ministry.27295/page/n206',
			'Aśpavarmasa strategasa sa 10. 1. dra 2. o. 2'
		)
	},
	// R-057
	'X-ESN': {
		position: 'after',
		space: true,
		cite: read(
			'Brutails, Documents des archives de la Chambre des comptes de Navarre (Paris: Bouillon, 1890), p. 100: the king’s receipts in Lower Navarre, 1365',
			'https://archive.org/details/documentsdesarch00brut/page/n145',
			'Summa parcium: XV d. carlines blancos, que valen a morlanes XII d. ob.'
		)
	},
	// R-057
	'X-RUK': {
		position: 'after',
		space: true,
		cite: read(
			'Янин, Зализняк, Гиппиус, Новгородские грамоты на бересте (из раскопок 1997–2000 гг.), XI (Moscow: Русские словари, 2004), pp. 142–143: wooden seal no. 19, from a sack of tribute, Novgorod, about 1075–1125',
			'https://archive.org/details/novgorod-letters-on-birch-bark/NGB-11/page/n143',
			'Оустье Вагы. Мецьниць мѣхъ – 3 гр(и)в(ь)н(ы).'
		)
	},
	// R-057
	'X-RUG': {
		position: 'after',
		space: true,
		cite: read(
			'Янин, Зализняк, Гиппиус, Новгородские грамоты на бересте (из раскопок 1997–2000 гг.), XI (Moscow: Русские словари, 2004), pp. 142–143: wooden seal no. 19, from a sack of tribute, Novgorod, about 1075–1125',
			'https://archive.org/details/novgorod-letters-on-birch-bark/NGB-11/page/n143',
			'Оустье Вагы. Мецьниць мѣхъ – 3 гр(и)в(ь)н(ы).'
		)
	},
	// R-057
	'X-INJ': {
		position: 'before',
		space: true,
		cite: read(
			'Logan, Report on the Financial Condition of the Kashmir State (Government Central Press, 1891), p. 59: the money in the Riasi treasury',
			'https://archive.org/details/reportonfinancia00loga/page/n68',
			'Old Chilki Rs. 17,95,626-8-0 equal to British'
		)
	},
	// R-057
	'X-ITU': {
		position: 'before',
		space: true,
		cite: read(
			'Mazzarosa, Le pratiche della campagna lucchese (Lucca: Giusti, 1841), p. 43',
			'https://archive.org/details/bub_gb_PmwRehC5DTUC/page/n45',
			'la perdita fatta in istabili per L. 693,900'
		)
	},
	// R-057
	'X-IDV': {
		position: 'before',
		space: true,
		cite: read(
			'Java Government Gazette (Batavia), 3 June 1815, p. 1: hymn books for sale',
			'https://archive.org/details/ddd_011023212_mpeg21',
			'Een klein Exemplaar, .. Rop. 5'
		)
	},
	// R-057
	'X-XTB': {
		position: 'before',
		space: true,
		cite: read(
			'Government of Tibet, 50-tam note, 1659 of the Tibetan era (1913), front; photograph on Wikimedia Commons (CC BY-SA 3.0)',
			'https://commons.wikimedia.org/wiki/File:50_tam_face.jpg',
			'ཊམ ལྔ་བཅུ'
		)
	},
	// R-057
	'X-XTS': {
		position: 'before',
		space: true,
		cite: read(
			'Government of Tibet, 100-srang note, undated, front; photograph on Wikimedia Commons (CC BY-SA 3.0)',
			'https://commons.wikimedia.org/wiki/File:100_tam_srang_face.jpg',
			'ཤོག་དངུལ་སྲང་བརྒྱ་ཐམ་པ'
		)
	},
	// R-057
	MVP: {
		position: 'after',
		space: true,
		cite: read(
			'Maldivian State, 2-rupee note, 1379 AH (1960), in the National Museum, Malé; photograph on Wikimedia Commons (CC BY-SA 4.0)',
			'https://commons.wikimedia.org/wiki/File:Male%27_National_Museum_Innen_Geld_3.jpg',
			'ދެ ރުފިޔާ'
		)
	},
	// R-057
	'X-RUN': {
		position: 'after',
		space: true,
		cite: read(
			'Northern Russia, 10-rouble note, 1918, front (British Museum, CIB.17566)',
			'https://www.britishmuseum.org/collection/object/C_CIB-17566',
			'ПО КУРСУ 40 РУБ. = 1 ФУНТУ СТЕРЛИНГОВЪ'
		)
	},
	// R-057
	'X-SOL': {
		position: 'before',
		space: true,
		cite: read(
			'Italian Somaliland, 10-lire coin, 1925, reverse (Museo della Zecca di Roma)',
			'https://www.museozecca.ipzs.it/collezione/monete/dettaglio.html?monetaId=735&vetrinaId=14',
			'L. 10'
		)
	},
	// R-057
	'X-ZAT': {
		position: 'before',
		space: false,
		cite: read(
			'Zuid-Afrikaansche Republiek, one-pound note, Pretoria, 1872 (Scott Balson, tokencoins.com)',
			'https://www.tokencoins.com/zar01.htm',
			'£1'
		)
	},
	// R-057
	'X-YUL': {
		position: 'after',
		space: true,
		cite: read(
			'Yugoslav Military Government, Free Territory of Trieste, 100-lira stamp for 1 May 1948; picture on Wikimedia Commons',
			'https://commons.wikimedia.org/wiki/File:StampTrieste_B1948Michel1I.JPG',
			'100 L.'
		)
	},
	// R-057
	'X-CHR': {
		position: 'after',
		space: true,
		cite: read(
			'Notice sur le Jardin botanique de Genève (Geneva: Ch. Gruaz, 1845), p. 24',
			'https://archive.org/details/noticesurlejard00candgoog/page/n28',
			'55,000 florins (25,384 fr. 60 c.)'
		)
	},
	// R-057
	'X-MNZ': {
		position: 'before',
		space: false,
		cite: read(
			'Mongolia, 1-dollar postage stamp, 1924; picture on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:Mongolia_1924_1$.jpg',
			'$1 ONE DOLLAR'
		)
	},
	// R-057
	'X-CDK': {
		position: 'after',
		space: true,
		cite: read(
			'Livre blanc du Gouvernement katangais sur les événements de septembre et décembre 1961 (Elisabethville, 1962)',
			'https://archive.org/details/LivreBlancDuGouvernementKatangaisSurLesEvenementsDeSeptembreEt/page/n27',
			'50.000 fr.'
		)
	},
	// R-057
	'X-VNO': {
		position: 'after',
		space: false,
		cite: read(
			'Học tập (Hanoi), no. 9, September 1958, back cover: the journal’s prices',
			'https://archive.org/details/hoctap-9.1958/page/n83',
			['200đ.', '700 đ']
		)
	},
	// R-057
	'X-VNH': {
		position: 'after',
		space: false,
		cite: read(
			'Văn Như Cương, Lịch sử hình học (Hanoi: Khoa học và Kỹ thuật, 1977): the book’s price',
			'https://archive.org/details/lich-su-hinh-hoc-van-nhu-cuong-b-5/page/n161',
			'Giá tiền Bắc : 0đ45'
		)
	},
	// R-057
	'X-ITE': {
		position: 'before',
		space: true,
		cite: read(
			'Asmodeo il diavolo zoppo (Venice), 3 May 1849, front page: the paper’s subscription',
			'https://archive.org/details/asmodeo-il-diavolo-zoppo-1849-05/page/n0',
			'mensilmente con L. c. 1:75'
		)
	},
	// R-057
	'X-GEA': {
		position: 'after',
		space: true,
		cite: read(
			'Republic of Georgia, 2-rouble postage stamp, 1920; picture on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:Stamp_Georgia_1920_2r.jpg',
			'მან'
		)
	},
	// R-057
	'X-LYM': {
		position: 'after',
		space: true,
		cite: read(
			'British stamp overprinted for Tripolitania, 10 lire, 1950; picture on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:Stamp_UK_Tripolitania_1950_10mal.jpg',
			'10 M.A.L.'
		)
	},
	// R-057
	TMM: {
		position: 'after',
		space: true,
		cite: read(
			'Turkmenistan, 3-manat postage stamp, 1994; picture on Wikimedia Commons',
			'https://commons.wikimedia.org/wiki/File:Stamps_of_Turkmenistan,_1994_-_Repetek_institute.jpg',
			'3 m'
		)
	},
	// R-057
	'X-AMR': {
		position: 'after',
		space: true,
		cite: read(
			'Republic of Armenia, 25-rouble postage stamp, 1920; picture on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:Stamp_of_Armenia_-_1920_-_Colnect_620406_-_Mount_Ararat.jpeg',
			'ՐԲ'
		)
	},
	// R-057
	'X-DEL': {
		position: 'after',
		space: true,
		drawn:
			'Lübeck’s own sign for its mark, as the city’s printers set it: a bar along the line, and one stroke that runs up from its end, round a small loop, down a heavy stem and up again; fitted to a Lübeck book of 1859. Unicode has no character for it, so the text underneath is “Mk.”, as they wrote it in letters; the Medieval Unicode Font Initiative calls it the “old flourish mark sign”',
		cite: read(
			'Geschichte der lübeckischen Gesellschaft zur Beförderung gemeinnütziger Thätigkeit (Lübeck: v. Rohden, 1859), pp. 80–81',
			'https://archive.org/details/geschichtederlbe00hell/page/n51',
			'die Summe von 19,240 [mark sign] 13 ß'
		)
	},
	// R-057
	'X-CNQ': {
		position: 'after',
		space: false,
		cite: read(
			'李攸 (Li You), 宋朝事實, vol. 15, on the first government notes of Yizhou (Sichuan), 1023; text on Wikisource',
			'https://zh.wikisource.org/wiki/宋朝事實/卷15',
			'逐道交子，上書出錢數，自一貫至十貫文'
		)
	},
	// R-057
	'X-XBA': {
		position: 'after',
		space: false,
		cite: read(
			'陶宗儀 (Tao Zongyi), 輟耕錄 (1366), vol. 30, on silver ingots; text on Wikisource',
			'https://zh.wikisource.org/wiki/輟耕錄/卷30',
			'銷鑄作錠，每重五十兩'
		)
	},
	// R-057
	'X-JPK': {
		position: 'after',
		space: false,
		cite: read(
			'続日本紀 (Shoku Nihongi, 797), vol. 5, year 711; text on Wikisource',
			'https://zh.wikisource.org/wiki/續日本紀/卷第五',
			'以穀六升當錢一文'
		)
	},
	// R-057
	'X-CNS': {
		position: 'before',
		space: false,
		drawn:
			'the character 貝 as bronze vessels of the Western Zhou write it (after the public-domain drawing “貝-bronze.svg” on Wikimedia Commons, from the Geng Ying you, early Western Zhou)',
		cite: read(
			'寧鎮疆 (Ning Zhenjiang), 西周金文中的“出入事人”研究, part 1, quoting the Kang ding (亢鼎), a bronze vessel of the early Western Zhou (copy on Sohu)',
			'https://m.sohu.com/a/816905714_121124388/',
			'亞貝五十朋'
		)
	},
	'X-THC': {
		position: 'after',
		space: false,
		cite: read(
			'費信 (Fei Xin), 星槎勝覽 (1436), vol. 1, on Siam (暹羅國); text on Wikisource',
			'https://zh.wikisource.org/wiki/星槎勝覽/卷1',
			['俗以海𧴩代錢通行於市', '貨用青白花磁器']
		)
	},
	// R-057
	'X-JPS': {
		position: 'after',
		space: false,
		cite: read(
			'寛政武鑑 (Kansei Bukan), a directory of the daimyo, Edo, Kansei era (1789–1801), National Diet Library, image 20, the lord of Tsuyama; on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:NDL2539466_%E5%AF%9B%E6%94%BF%E6%AD%A6%E9%91%91.pdf',
			'五万石'
		)
	},
	// R-057
	'X-KRC': {
		position: 'after',
		space: false,
		cite: read(
			'高麗史 (Goryeosa), vol. 79, 食貨二, 貨幣, a proposal of 1356; text on Wikisource',
			'https://zh.wikisource.org/wiki/高麗史/卷七十九',
			'今銀一兩，其直八匹'
		)
	},
	// R-057
	'X-XSK': {
		position: 'after',
		space: false,
		cite: read(
			'韓愈 (Han Yu), 論變鹽法事宜狀 (822), a memorial on the salt laws; text on Wikisource',
			'https://zh.wikisource.org/wiki/論變鹽法事宜狀',
			'今絹一匹，直錢八百'
		)
	},
	// R-057
	'X-BBS': {
		position: 'after',
		space: true,
		cite: read(
			'Acts of Assembly, passed in the Island of Barbadoes, from 1648, to 1718 (1732), abridgment, p. 452',
			'https://archive.org/details/bim_eighteenth-century_acts-of-assembly-passed_barbados_1732/page/n467',
			'on Penalty of 1000 lb. of Sugar'
		)
	},
	// R-057
	'X-AGS': {
		position: 'after',
		space: true,
		cite: read(
			'Acts of Assembly, passed in the Charibbee Leeward Islands, from 1690, to 1730 (1734), table of the general acts, under “Ministers”',
			'https://archive.org/details/bim_eighteenth-century_acts-of-assembly-passed_leeward-islands_1734/page/n42',
			'16,000 lb. of Sugar Annually'
		)
	},
	// R-056
	'X-GRC': {
		position: 'before',
		space: true,
		cite: read(
			'Γρηγόριος ὁ Παλαμᾶς (Thessaloniki), no. 395, March 1951, p. 93',
			'https://archive.org/details/gregorios-o-palamas_1951-03_34_395/page/n48',
			'Νὰ δωρηθῶσι ἀντὶ στεφάνου δρχ. 500.000 εἰς τὴν Σχολὴν τυφλῶν'
		)
	},
	// R-162
	'X-MDK': {
		position: 'after',
		space: true,
		cite: book('prb-vestnik-20-2001', 24, 'с 5,35 млн. руб. до 5,4 млн. руб. за доллар США')
	},
	'X-MDR': {
		position: 'after',
		space: true,
		cite: book('prb-vestnik-32-2002', 8, 'с 5,8237 руб. до 5,8125 руб.')
	},
	// R-057
	'X-CHG': {
		position: 'before',
		space: true,
		cite: read(
			'Téron aîné, Changes et arbitrages de l’Helvétie et Genève, vol. I (Geneva, 1806)',
			'https://archive.org/details/changesetarbitr00trgoog/page/n62',
			['au change de fl. 51 de Genève', 'fl. 17 de Genève']
		)
	},
	// R-057
	'X-CHZ': {
		position: 'before',
		space: true,
		cite: read(
			'City of Zürich, Bericht über die Verrichtungen der Armenpflege for 1849 (1850), p. 8',
			'https://archive.org/details/bub_gb_qzFCAAAAcAAJ/page/n7',
			'Im Jahre 1848 hatten 287 Personen fl. 12,949. 22 ß. 5 hlr. empfangen'
		)
	},
	// R-057
	'X-TWL': {
		position: 'after',
		space: false,
		cite: read(
			'臺灣省農業試驗所農報 (Journal of the Taiwan Agricultural Research Institute, Taipei), vol. 1, no. 4, 1947, p. 2',
			'https://archive.org/details/tari-scholars-123456789-15458/page/n3',
			'預約價：臺幣五百元'
		)
	},
	// R-057
	'X-MDT': {
		position: 'after',
		space: true,
		cite: read(
			'A Compleat Collection of the Laws of Maryland (Annapolis: William Parks, 1727), p. 26, margin',
			'https://archive.org/details/bim_eighteenth-century_a-compleat-collection-of_maryland_1727/page/n29',
			'On pain of 1000 l. Tobacco.'
		)
	},
	// R-057
	'X-VAT': {
		position: 'after',
		space: true,
		cite: read(
			'George Webb, The Office and Authority of a Justice of Peace (Williamsburg: William Parks, 1736), pp. 11 and 18',
			'https://archive.org/details/officeauthorityo00webb/page/n24',
			['or 500 lb. Tobacco, and Costs', 'on Penalty of 1000 lb. Tobacco']
		)
	},
	// R-057
	'X-ITD': {
		position: 'before',
		space: true,
		cite: read(
			'Compendio di aritmetica ad uso delle regie scuole militari d’artiglieria (Turin: Barberis, 1814), p. 110',
			'https://archive.org/details/TO0E041810_TO0324_PNI-2788_000000/page/n117',
			'moltiplicato il secondo ll. 25. 13. 4. nel terzo 27'
		)
	},
	// R-057
	'X-SVR': {
		position: 'after',
		space: true,
		cite: read(
			'Lecciones de Geografía (San Salvador: Imprenta Nacional, 1878)',
			'https://archive.org/details/leccionesdegeogr00gonguat/page/n198',
			'año económico de 1877 ascendieron $ 3,245-4 4 rs.'
		)
	},
	// R-057
	'X-COR': {
		position: 'after',
		space: true,
		cite: read(
			'8 reales, Cundinamarca, Bogotá, 1821 (American Numismatic Society, 1942.92.2)',
			'https://numismatics.org/collection/1942.92.2',
			['8', 'R']
		)
	},
	// R-057
	'X-BOS': {
		position: 'after',
		space: false,
		cite: read(
			'8 soles, Potosí, 1844, reverse (Bibliothèque nationale de France, photograph on Wikimedia Commons)',
			'https://commons.wikimedia.org/wiki/File:Monnaie_-_Bolivie,_République,_8_soles,_1844_-_btv1b11346959j_(2_of_2).jpg',
			'8S'
		)
	},
	// R-123
	'X-BCF': {
		position: 'after',
		space: true,
		cite: read(
			'Bulletin officiel du Congo belge, 1950, p. 480',
			'https://www.kaowarsom.be/documents/BOC/BOC1950.pdf',
			'trois mille sept cent cinquante francs (3.750 fr.) pour la première année'
		)
	},
	// R-123
	'X-FRR': {
		position: 'after',
		space: true,
		cite: read(
			'Vilmorin-Andrieux (Paris), plant catalogue, 1939',
			'https://archive.org/details/Vilmorin1939P/page/n3',
			['12 fr.', '24 fr.', '45 fr.', '90 fr.']
		)
	},
	// R-123
	'X-EEM': {
		position: 'before',
		space: true,
		cite: read(
			'Eesti Pank (Tallinn), annual report for 1922, p. 3',
			'https://archive.org/details/annualreportofee1922eest/page/n4',
			'Loans to the amount of Emk. 3053 millions'
		)
	},
	// R-123
	'X-OTL': {
		position: 'before',
		space: true,
		cite: read(
			'Annuaire oriental (Constantinople), 1907, p. 309',
			'https://archive.org/details/annuaireoriental1907/page/n146',
			'la proportion de l’annuité accordée aux Lots Turcs correspondant à cet intérêt, soit Ltq. 243,000'
		)
	},
	// R-123
	'X-ATC': {
		position: 'before',
		space: true,
		cite: read(
			'Dahlienbauer (Vienna), catalogue, spring 1931, p. 2',
			'https://archive.org/details/CAT109917020378207426/page/n3',
			['Jungpflanze S 3.–', 'Knolle S 6.–']
		)
	},
	// R-123
	ADP: {
		position: 'after',
		space: true,
		cite: read(
			'Consell General d’Andorra, customs-fraud law, 1996, p. 1',
			'https://www.consellgeneral.ad/fitxers/documents/lleis-1989-2002/llei-contra-el-frau-en-materia-duanera.pdf',
			'donen lloc a la imposició d’una sanció de 10.000 PTA'
		)
	},
	// R-123
	ARL: {
		position: 'before',
		space: true,
		cite: read(
			'Ley 21.845 (Buenos Aires, 3 August 1978), fines',
			'https://servicios.infoleg.gob.ar/infolegInternet/anexos/70000-74999/72990/norma.htm',
			'Multa de $ 60.000 a $ 600.000.000'
		)
	},
	// R-123
	CUC: {
		position: 'after',
		space: true,
		cite: read(
			'Juventud Rebelde (Havana), 15 June 2015, the price of turkey mince',
			'https://www.juventudrebelde.cu/cuba/2015-06-15/fijan-valor-del-picadillo-de-pavo-segun-su-calidad',
			'tendrá un precio de 1,70 CUC'
		)
	},
	// R-123
	ILP: {
		position: 'after',
		space: true,
		cite: read(
			'State Comptroller of Israel, annual report 16 (Jerusalem, 1966), government companies, PDF p. 1',
			'https://library.mevaker.gov.il/sites/DigitalLibrary/Documents/1950-2008/1966-16/1966-16-103-Chashav.pdf',
			'800,000 ל״י'
		)
	},
	// R-123
	SRG: {
		position: 'before',
		space: true,
		cite: read(
			'Finabank N.V., Jaarverslag 2003 (Paramaribo), balance sheets, PDF p. 5',
			'https://finabanknv.com/media/51211/jaarverslag2003.pdf',
			'BALANSEN PER 31 DECEMBER (x Sf 1.000)'
		)
	},
	// R-123
	SOS: {
		position: 'before',
		space: true,
		cite: read(
			'Bollettino ufficiale della Repubblica Democratica Somala (Mogadishu), 3 November 1970, suppl. 1 bis to no. 11, its price, p. 1',
			'https://arcadia.sba.uniroma3.it/bitstream/2307/7321/1/74b.%20ANNO%20II.%20Mogadiscio_%203%20Novembre%201970_%20Suppl.%20N.1%20bis%20al%20N.%2011.pdf',
			'PREZZO: Sh. So. 5 per numero'
		)
	},
	// R-123
	'X-VEL': {
		position: 'before',
		space: true,
		cite: read(
			'Gaceta Oficial de la República Bolivariana de Venezuela, no. 41.472, 31 August 2018, p. 1',
			'https://faolex.fao.org/docs/pdf/ven192652.pdf',
			'(Bs.S 1.800,00) mensuales'
		)
	},
	// R-123
	MZM: {
		position: 'after',
		space: true,
		cite: read(
			'Boletim da República (Maputo), series I no. 8, 3 March 1998, 2nd supplement, fines, PDF p. 3',
			'https://faolex.fao.org/docs/pdf/moz21233.pdf',
			'5 000 000,00 MT a 50 000 000,00 MT'
		)
	},
	// R-123
	'X-ITQ': {
		position: 'before',
		space: true,
		cite: read(
			'Royal decree of Joachim Napoleon on the new coins, in Ragguaglio della vecchia colla nuova moneta (Naples, 1812), image 2',
			'https://archive.org/details/bub_gb_4qHIInLOLJgC/page/n2',
			'in ragione di lire 4 40/100 per ogni ducato'
		)
	},
	// R-123
	TZS: {
		position: 'before',
		space: false,
		cite: read(
			'Mwananchi (Dar es Salaam), December 2026',
			'https://www.mwananchi.co.tz/mw',
			'wamekuwa wakipoteza hadi Sh3,500 katika kila Sh10,000'
		)
	},
	// R-123
	'X-ITK': {
		position: 'before',
		space: true,
		cite: read(
			'Corriere milanese (Milan), 2 August 1813, the paper’s price for a year, image 0',
			'https://archive.org/details/il-corriere-milanese-1813-08-images/page/n0',
			'Il prezzo annuale in tutto il regno d’Italia è di lir. 20 italiane'
		)
	},
	// R-056
	KPW: {
		position: 'after',
		space: false,
		cite: read(
			'근로자 (Kulloja, Pyongyang), March 1961, farmers’ shares of cash, p. 50',
			'https://archive.org/details/kulloja-1961.03/page/n26',
			'700원의 현금'
		)
	},
	'X-KPL': {
		position: 'after',
		space: false,
		cite: read(
			'근로자 (Kulloja, Pyongyang), March 1961, farmers’ shares of cash, p. 50',
			'https://archive.org/details/kulloja-1961.03/page/n26',
			'700원의 현금'
		)
	},
	// R-056
	'X-KRY': {
		position: 'after',
		space: false,
		cite: read(
			'東亞日報 (Dong-A Ilbo, Seoul), 1 May 1925, p. 1, the paper’s price for six months',
			'https://archive.org/details/tongailbo-1925.05.01/page/n0',
			'五圓四拾五錢'
		)
	},
	// R-056, 2026-12-24, second round
	'X-XMB': {
		position: 'before',
		space: false,
		cite: read(
			'Annual report of the Medical Department, 1953 (Singapore, Government Printing Office, 1954), image 224',
			'https://archive.org/details/b31833792/page/n224',
			'The cost of maintenance of the laboratory at $3,493 is extremely low'
		)
	},
	'X-XCD': {
		position: 'before',
		space: false,
		cite: read(
			'The Record of News, History and Literature (Richmond, West & Johnston, 1863), a railway’s accounts, image 245',
			'https://archive.org/details/recordofnews118101863unse/page/n245',
			'of the receipts over the previous year was $300,000'
		)
	},
	'X-CRM': {
		position: 'after',
		space: true,
		cite: read(
			'A receipt of 1760, in Chacón Hidalgo, M. (2008). “El cacao como moneda en Costa Rica en el siglo XVIII”. Diálogos, special number, p. 739',
			'https://revistas.ucr.ac.cr/index.php/dialogos/article/view/31194',
			'con mas quatro ps de Cacao'
		)
	},
	'X-XCA': {
		position: 'after',
		space: true,
		cite: read(
			'La Revista (Sociedad Económica, Guatemala), 18 February 1847, a schoolteacher’s pay; image 29',
			'https://archive.org/details/larevistaperiodi651unguat/page/n29',
			'tiene de dotacion 25 ps. mensuales'
		)
	},
	'X-LRL': {
		position: 'before',
		space: false,
		cite: read(
			'Benjamin Anderson’s report of 1874 to the Liberian government, Narrative of the Expedition Despatched to Musahdu, first printed at Monrovia by the College of West Africa Press, 1912, image 42',
			'https://archive.org/details/narrativeofexped00anderich/page/n42',
			'horses at $30, $40 and $50 apiece'
		)
	},
	'X-GYB': {
		position: 'before',
		space: false,
		cite: read(
			'A Digest of Cases Decided in the Review Court of British Guiana (Demerara, Argosy Press, 1892), p. 29',
			'https://archive.org/details/cu31924024832614/page/n66',
			'to pay a fine of $24 or 2 months’ hard labour'
		)
	},
	'X-ICP': {
		position: 'after',
		space: true,
		cite: read(
			'H. Brenier, Essai d’atlas statistique de l’Indochine française (Hanoi, Imprimerie d’Extrême-Orient, 1914), image 76',
			'https://archive.org/details/sc_0000867365_00000000679696/page/n76',
			'115.617 $ (y compris Saigon) en 1913'
		)
	},
	// R-123
	'X-CNU': {
		position: 'after',
		cite: read(
			'華北日報 (Huabei Ribao, Beiping), 1 January 1935, p. 1, the paper’s price for a year',
			'https://archive.org/details/huabei-ribao-1935.01.01/page/n0',
			'全年八元五角'
		)
	},
	// R-123
	FIM: {
		position: 'after',
		space: true,
		cite: read(
			'Finland in figures 1982 (Helsinki: Central Statistical Office), p. 20',
			'https://archive.org/details/finlandinfigures00unse_0/page/n21',
			'Average income: 1970 8857 mk; 1979 26 554 mk.'
		)
	},
	// R-123
	BEF: {
		position: 'after',
		space: true,
		cite: read(
			'Exposition universelle d’Anvers 1894, Catalogue officiel général (Brussels: A. Mertens, 1894), image 51',
			'https://archive.org/details/catalogueofficie02expo/page/n51',
			'une couverture en bois pour serre, 10 fr.'
		)
	},
	// R-123
	'X-DEB': {
		position: 'after',
		space: true,
		cite: read(
			'Abhandlungen herausgegeben vom Naturwissenschaftlichen Vereine zu Bremen, vol. 1 (Bremen, 1866–68), the price of a catalogue, image 127',
			'https://archive.org/details/abhandlungenhera01natu/page/n127',
			'welcher für das Publikum 1 Thlr. kostet'
		)
	},
	// R-123
	'X-CWG': {
		position: 'before',
		space: true,
		cite: read(
			'De Curaçaosche Courant (Willemstad), 6 March 1869, image 1',
			'https://archive.org/details/KB-DIG-CURACAOSCHE-COURANT-1869-03-06/page/n1',
			'twaalfduizend realen (ƒ 1500)'
		)
	},
	// R-123
	'X-DEG': {
		position: 'before',
		space: true,
		cite: read(
			'Anthropologie in pragmatischer Hinsicht (Leipzig: F. Meiner, 1912), the publisher’s new books of 1911/12, image 363',
			'https://archive.org/details/b24885046/page/n363',
			'Preis M. 7.—, geb. in Hfz. M. 9.50'
		)
	},
	// R-123
	'X-DEP': {
		position: 'before',
		space: true,
		cite: read(
			'O. Spengler, Der Untergang des Abendlandes (Munich: C. H. Beck, 1920), the publisher’s list, image 647',
			'https://archive.org/details/deruntergangdesa01spen/page/n647',
			'Geheftet M 22.50, gebunden M 30.—'
		)
	},
	// R-123
	CHF: {
		position: 'before',
		space: true,
		cite: read(
			'Die Arve in der Schweiz (Basel: Georg, 1909), prices of seedlings, image 395',
			'https://archive.org/details/diearveinderschw12rikl/page/n395',
			'Preis Fr. 65‰'
		)
	},
	// R-123
	TND: {
		position: 'after',
		space: true,
		cite: read(
			'Business News (Tunis), December 2026',
			'https://www.businessnews.com.tn/',
			'1 € = 3,322 DT'
		)
	},
	// R-056
	HTG: {
		position: 'before',
		space: true,
		cite: read(
			'Haïti, Code d’hygiène, d’assistance publique et sociale (Port-au-Prince: Impr. de l’État, 1954), image 59',
			'https://archive.org/details/codedhyginedas00hait/page/n59',
			'la somme de G. 1.500.000 (somme qui au taux d’échange de 5 Gourdes'
		)
	},
	// R-056
	CYP: {
		position: 'before',
		space: false,
		cite: read(
			'Cyprus, Annual medical and sanitary report for 1936 (Nicosia: Government Printing Office), image 10',
			'https://archive.org/details/b31481188/page/n10',
			'resulted in £1,933. 16s. 6p. being paid into revenue'
		)
	},
	// R-056
	'X-TNF': {
		position: 'after',
		space: true,
		cite: read(
			'L’évolution économique de la Tunisie (Tunis: Imprimerie Rapide, 1921), image 35',
			'https://archive.org/details/IA41546425_0051/page/n35',
			'la somme de 851.827 fr. contre 22.896 fr.'
		)
	},
	// R-059: beside the pence of an exchequer account.
	'X-XEP': {
		position: 'after',
		space: true,
		cite: read(
			'The Great Roll of the Pipe for the Seventeenth Year of the Reign of King Henry the Second, A.D. 1170–1171 (Pipe Roll Society, vol. 16, 1893), p. 31, Lancaster: a printed edition of the manuscript roll that keeps its abbreviations',
			'https://archive.org/details/piperollsociety16pipeuoft/page/n50',
			'In tħro .lxvi. li. 7 .xiii. s̃. 7 .iiii. đ.'
		)
	},
	// R-122: before the amount in two of the three papers Novaković prints.
	'X-MEP': {
		position: 'before',
		space: true,
		cite: doc('novakovic-perper', 'u nominalnoj vrijednosti od perp. 71.000')
	},
	// R-130
	'X-CNZ': {
		position: 'after',
		cite: read(
			'The Yuan’s Zhiyuan note for two guan (1287), its face, on Wikimedia Commons',
			'https://commons.wikimedia.org/wiki/File:Yuan_dynasty_banknote_with_its_printing_plate_1287.jpg',
			'貳貫'
		)
	},
	'X-PLT': {
		position: 'after',
		space: true,
		cite: doc('foltz-1912', 'so sullen si geben 6 m.')
	},
	'X-ARF': {
		position: 'before',
		space: true,
		cite: read(
			'La Nación (Buenos Aires), 27 June 1874, front page',
			'https://archive.org/details/BNA_S001197445_18740627N1313/page/n0',
			['$f. 28,163,177—cts. 29', '$f. 3.483,185—cts 39']
		)
	},
	'X-GQP': {
		position: 'after',
		space: true,
		cite: read(
			'Equatorial Guinea, 15-peseta airmail stamp, 1972, with two motor cars; picture on Wikimedia Commons',
			'https://commons.wikimedia.org/wiki/File:Guinea_Ecuatorial_Exposicion_de_Coches_de_Epoca_-_27433225352.jpg',
			'15 PTAS. GUINEANAS'
		)
	},
	'X-XRU': {
		position: 'after',
		space: false,
		cite: read(
			'Rwanda, 1-franc postage stamp for independence, 1962; picture on Wikimedia Commons',
			'https://commons.wikimedia.org/wiki/File:Stamp_of_Rwanda_-_1962_-_Colnect_154928_-_Independence.jpeg',
			'1f'
		)
	},
	// R-129
	'X-ARC': {
		position: 'after',
		space: true,
		cite: read(
			'Memoria del Departamento de Escuelas de la Provincia de Buenos Aires, 1873 (Buenos Aires, 1874), decree of 30 October 1873',
			'https://archive.org/details/memoriadeldepar00provgoog/page/n292',
			'contribuyendo con 150,000 $ m|c. para la obra de la Casa Municipal'
		)
	},
	// R-120
	'X-PLD': {
		position: 'after',
		space: true,
		cite: read(
			'Gesetzblatt für die Freie Stadt Danzig 1935, no. 36 (2 May), § 12, a fine',
			'https://archive.org/details/jbc.bj.uj.edu.pl.NDIGCZAS018825_66786565',
			'bis zu 3000 G'
		)
	},
	'X-ITS': {
		position: 'before',
		space: true,
		cite: read(
			'20 lire of Charles Albert, 1849, reverse',
			'https://commons.wikimedia.org/wiki/File:20_Lire_CAlberto_1849.jpg',
			'L. 20'
		)
	},
	// Réis by the thousand: 60,500 réis written 60$500, and Brazil's with "Rs" before (R-075).
	'X-PTR': {
		decimal: '$',
		decimalScale: 1000,
		drawn: CIFRAO,
		cite: read(
			'Relatorio sobre a epidemia de cholera-morbus no Hospital de Sant’Anna em 1856 (Lisbon, Imprensa Nacional, 1858), p. 120',
			'https://archive.org/details/b2234648x/page/n127',
			'o tratamento de cada doente veio a importar em 3$547 réis'
		)
	},
	'X-BRS': {
		decimal: '$',
		decimalScale: 1000,
		lead: 'Rs',
		drawn: CIFRAO,
		cite: read(
			'Relatorio da Directoria Provisoria da Companhia Mogyana (Mogi Mirim, Typographia do Progresso, 1873), p. 4',
			'https://archive.org/details/ciamogiana1873set/page/n3',
			'entrando para o cofre da Companhia a quantia de Rs. 107:910$000'
		)
	},
	// Written after the amount, with no space: “Giá 600,000đ”.
	'X-SVP': {
		position: 'after',
		space: false,
		cite: read(
			'Chính Luận (Saigon), no. 2407, 15 March 1972, classified advertisements (Rao vặt)',
			'https://archive.org/details/ChinhLuan_2407_15MAR1972/page/n3',
			'Giá 600,000đ'
		)
	},
	// Before the amount: “cy. . . g. 100”.
	'X-HTA': {
		position: 'before',
		space: true,
		cite: read(
			'Le Moniteur haïtien, 20 November 1847, fourth page (Digital Library of the Caribbean)',
			'https://dloc.com/AA00098214/00012/images',
			'sur la mise à prix de cent gourdes pour l’emplacement cy. . . g. 100'
		)
	},
	// Before the amount: “cy g. 300”.
	'X-HTB': {
		position: 'before',
		space: true,
		cite: read(
			'Le Moniteur, journal officiel de la République d’Haïti, 15 June 1872, sixth page (Digital Library of the Caribbean)',
			'https://dloc.com/AA00098215/00129/images',
			'estimé à trois cents gourdes nationales par an cy g. 300'
		)
	},
	// Before the amount: “Çmimi: Lek 40”.
	ALK: {
		position: 'before',
		space: true,
		cite: read(
			'Gëte, Poezi, translated by Lasgush Poradeci (Tirana, Botimet “Naim Frashëri”, 1962), back cover',
			'https://archive.org/details/gete-poezi-shq-lasgush-poradeci/page/n98',
			'Çmimi: Lek 40'
		)
	},
	// Before the amount: “Fr. ar 20”.
	'X-ALF': {
		position: 'before',
		space: true,
		cite: read(
			'Ligje, dekret-ligje e rregullore të vjetit 1928 (Këshilli i Shtetit, vol. 5 of its collected laws, Tirana, 1939), p. 417',
			'https://archive.org/details/ligje-dekret-ligje-e-rregullore-te-vjetit-1928.-vol.-5-i-permbledhjes-se-ligjeve/page/n422',
			'kur shuma e detyrës nuk kapërcen Fr. ar 20'
		)
	},
	// After the amount with no space: “10,00đ”.
	VNN: {
		position: 'after',
		space: false,
		cite: read(
			'Từ điển thực vật học (Khoa học và Kỹ thuật, 1982), back cover',
			'https://archive.org/details/tu-dien-thuc-vat-hoc/page/n198',
			'Giá : 10,00đ'
		)
	},
	// After the amount with no space: “4만4,000원”.
	'X-KPA': {
		position: 'after',
		space: false,
		cite: read(
			'조선중앙년감 1958 (Pyongyang, 조선중앙통신사, 1958), p. 119',
			'https://archive.org/details/dprk-yearbook-1958/page/n129',
			'매 조합당 평균 256만원, 호당 평균 4만4,000원에 해당된다'
		)
	},
	// After the amount: “1 fl. 42 kr.”.
	'X-DES': {
		position: 'after',
		space: true,
		cite: read(
			'Münchener Tages-Anzeiger, 1865, no. 58, p. 870, market prices',
			'https://archive.org/details/bub_gb_xH9EAAAAcAAJ/page/n11',
			'Kapaunen 1 fl. 42 kr.'
		)
	},
	// Before the amount: “Rs. 45,326”.
	'X-MMR': {
		position: 'before',
		space: true,
		cite: read(
			'Report on the Administration of Burma for the year 1907–08 (Rangoon, Government Printing, Burma, 1908), p. 15',
			'https://archive.org/details/india.history.resource.108078/page/n44',
			'Akyab Rs. 45,326, Kyaukpyu Rs. 10,927'
		)
	},
	// Before the amount: “D. 7665”.
	'X-ITN': {
		position: 'before',
		space: true,
		cite: read(
			'Felice Abate, Delle acque pubbliche della città di Napoli (Naples, Tipografia Flautina, 1840), p. 43',
			'https://archive.org/details/bub_gb_WsXsddz9yvQC/page/n44',
			'al prezzo medio di ducati 0, 70 il cantajo, ducati 21 al giorno, e per anno D. 7665'
		)
	},
	// Before the amount, with a space: “So. 260”.
	'X-SOM': {
		position: 'before',
		space: true,
		cite: read(
			'Il Corriere della Somalia (Mogadishu), no. 384, 2 April 1952, p. 3',
			'https://archive.org/details/1952.04.1-5/page/n8',
			'si vende tale prodotto a So. 260 al Q.le'
		)
	},
	// Before the amount, with no space: “$226,328”.
	'X-PRP': {
		position: 'before',
		space: false,
		cite: read(
			'Íñigo Abbad y Lasierra, Historia geográfica, civil y natural de la Isla de San Juan Bautista de Puerto-Rico, annotated by José Julián Acosta (Puerto-Rico, Imprenta de Acosta, 1866), p. 230, editor’s note',
			'https://archive.org/details/historiageografi00abba/page/n249',
			'Los productos de sus riquezas ascendieron en 1863 á $226,328 segun declaracion de los propietarios'
		)
	},
	// After the amount: “2 Rp.”.
	'X-TZR': {
		position: 'after',
		space: true,
		cite: read(
			'Fahrplan der Tanganjikabahn, gültig vom 1. Juli 1914 (Daressalam), Bemerkungen, no. 3',
			'https://archive.org/details/tanganyika-railway-timetable-1914/page/n0',
			'auf der Strecke Morogoro - Itigi beim Zugführer Moskitonetze zum Preise von 2 Rp. für das Stück und die Nacht erhältlich'
		)
	},
	// After the amount: “200.000 fr.”.
	MAF: {
		position: 'after',
		space: true,
		cite: read(
			'Empire chérifien, Protectorat de la République française au Maroc, Budget de l’exercice 1925 (Casablanca, Imprimeries réunies de La Vigie marocaine et du Petit Marocain, 1925), p. XI',
			'https://archive.org/details/sc_0001086003_00000001739245/page/n16',
			'il a été prévu un crédit de 200.000 fr. qui permettra de servir à ces établissements un léger intérêt'
		)
	},
	// Before the amount, with no space: “$353.01”.
	'X-SSD': {
		position: 'before',
		space: false,
		cite: read(
			'Annual Departmental Reports of the Straits Settlements for the year 1902 (Singapore, Government Printing Office, 1903), District Office, Christmas Island, p. 1',
			'https://archive.org/details/annualdepartmen1902stra_0/page/n8',
			'The Revenue from Fines and Forfeitures during 1902 was $353.01 and that from Fees of Office and Miscellaneous Items $125.20.'
		)
	},
	// Before the amount, with no space: “$86,000,000”.
	'X-MYD': {
		position: 'before',
		space: false,
		cite: read(
			'W. L. Blythe, Colony of Singapore Annual Report 1951 (Singapore, Government Printing Office, 1952), p. 8',
			'https://archive.org/details/singapore-annual-report-1951/page/n26',
			'a budget with expenditure of $86,000,000, of which $46,000,000 is on revenue account and $40,000,000 on loan account'
		)
	},
	// After the amount: “2 руб. 65 коп.”.
	'X-RUA': {
		position: 'after',
		space: true,
		cite: read(
			'Полное собрание законов Российской империи, собрание первое, т. 38, 1822–1823 (St Petersburg, 1830), p. 237, the rules of 1822 for the liquor farm in the Siberian governorates, § 3',
			'https://archive.org/details/rossijazakonyipostanovlenijapolnoesobr8246/page/n238',
			'а полпиво ведро по 2 руб. 65 коп., а бутылку указной мѣры по 20 коп.'
		)
	},
	// After the amount: “3 руб. 60 коп.”.
	'X-SUL': {
		position: 'after',
		space: true,
		cite: read(
			'Крокодил (Moscow), no. 15, 1949, last page, imprint',
			'https://archive.org/details/1949-15/page/n14',
			'Подписная цена на журнал — 3 руб. 60 коп. в месяц.'
		)
	},
	// After the amount: “25 руб.”.
	'X-SUA': {
		position: 'after',
		space: true,
		cite: read(
			'Крокодил (Moscow), no. 4 (16), 1922, front page',
			'https://archive.org/details/1922-no-04/page/n15',
			'Цена 25 руб. вместе с № „Рабочей Газеты“'
		)
	},
	// Before the amount, with a space: “Rs. 4.450”.
	'X-INP': {
		position: 'before',
		space: true,
		cite: read(
			'Filipe Nery Xavier, Bosquejo histórico das comunidades das aldeias dos concelhos das Ilhas, Salsete e Bardez, vol. 2 (Bastorá, Tipografia Rangel, 1907), p. 54',
			'https://archive.org/details/BosquejoHistorico2/page/n59',
			'Predios rusticos: 70, do rend. collec. de Rs. 4.450.'
		)
	},
	'X-MDC': {
		position: 'before',
		cite: read(
			'The Maryland Gazette (Annapolis), 4 October 1770, an advertisement for a public house at Upper Marlborough',
			'https://archive.org/details/mg10041770/page/n19',
			'There is about £ 70 of Furniture in the House, consisting of Beds, Chairs, Tables, &c.'
		)
	},
	'X-PAC': {
		position: 'before',
		cite: read(
			'The Pennsylvania Gazette (Philadelphia), 18 October 1770, p. 3, James Black’s advertisement',
			'https://archive.org/details/per_pennsylvania-gazette_the-pennsylvania-gazette_1770-10-18_2182/page/n2',
			'now rented by Mrs. Willing, at £ 52 per Annum'
		)
	},
	'X-NYC': {
		position: 'before',
		cite: read(
			'The New-York Journal, or General Advertiser, 5 May 1768, p. 3, James Cebra’s advertisement',
			'https://archive.org/details/per_new-york-journal-patriotic-register_the-new-york-journal-or-general-advert_1768-05-05_1322/page/n2',
			'has two Houses on the Rear, which rent for £ 46 a Year and Taxes'
		)
	},
	'X-VAC': {
		position: 'before',
		cite: read(
			'The Virginia Gazette (Williamsburg), 26 December 1777, p. 2, an advertisement for a schoolmaster in Cumberland',
			'https://archive.org/details/per_virginia-gazette-weekly-advertiser_the-virginia-gazette_1777-12-26_1395/page/n1',
			'will meet with encouragement to the amount of £40 per annum'
		)
	},
	'X-MAC': {
		position: 'before',
		cite: read(
			'The Boston-Gazette, and Country Journal, 26 February 1770, p. 4, notice of the proprietors of Lanesborough',
			'https://archive.org/details/per_boston-gazette_the-boston-gazette-and-country-journal_1770-02-26_3_777/page/n3',
			'said proprietors granted a tax of £.209 towards building the Meeting-House'
		)
	},
	'X-SCC': {
		position: 'before',
		cite: read(
			'The South-Carolina Gazette (Charles-Town), 17 January 1774, p. 2, a merchant’s advertisement',
			'https://archive.org/details/per_south-carolina-state-gazette-and-timothys-dail_the-south-carolina-gazette_1774-01-17_1985/page/n1',
			'Lead at £.7 per 100lb. bottled Porter 3l. 10s. the Dozen'
		)
	},
	'X-CTC': {
		position: 'before',
		cite: read(
			'The New-Haven Gazette, and the Connecticut Magazine, 16 August 1787, Hannah Hall’s notice, Cheshire, 10 August 1787',
			'https://archive.org/details/sim_new-haven-gazette-and-the-connecticut-magazine_1787-08-16_2_26/page/n6',
			'so much of the real estate of Benjamin Hall, Esq. late of Cheshire deceased, as to raise the sum of £259, 9, 1 with charges thereon arising'
		)
	},
	'X-NJC': {
		position: 'before',
		cite: read(
			'A Journal of the Proceedings of the Legislative-Council of the State of New-Jersey (Burlington, Isaac Collins), sitting of 1780–81, p. 14, a message from the House of Assembly of early June 1781',
			'https://archive.org/details/journalofproceed1780newj/page/n87',
			'by which there appears to have been a Balance due the said Accountant of £ 165 5 9 since January 1st, 1777.'
		)
	},
	'X-NHC': {
		position: 'before',
		cite: read(
			'Acts and Laws of His Majesty’s Province of New-Hampshire, in New-England (Portsmouth, Daniel Fowle, 1761), the table of contents, under S',
			'https://archive.org/details/actsandlawshism00britgoog/page/n20',
			'Sale of Goods of the Value of £. 10, void, unless, &c.'
		)
	},
	'X-RIC': {
		position: 'before',
		cite: read(
			'The New-England Almanack, or Lady’s and Gentleman’s Diary, for 1776 (Providence, John Carter), the table of interest',
			'https://archive.org/details/wa_b2f6/page/n25',
			'EXAMPLE. Required the interest of £150 for 250 days, at 6 per cent.'
		)
	},
	'X-NCC': {
		position: 'before',
		cite: read(
			'The laws of North-Carolina, session of 1790 (Edenton, Hodge & Wills), p. 28, report of the committee on finance, 15 December 1790',
			'https://archive.org/details/lawsofnorthcarol1790nort/page/n27',
			'to which may be added the further sums of £.10,000 in money, and £.10,000 in certificates'
		)
	},
	'X-GAC': {
		position: 'before',
		cite: read(
			'The Georgia Gazette (Savannah), 18 August 1763, p. 3, William Wright’s lottery',
			'https://gahistoricnewspapers.galileo.usg.edu/lccn/sn83016182/1763-08-18/ed-1/seq-3/',
			'4 Blanks to a Prize. Total £. 1200 0 0'
		)
	},
	'X-DEC': {
		position: 'before',
		cite: read(
			'Minutes of the Convention of the Delaware State (Wilmington, Brynberg & Andrews, 1792), p. 73, the members’ accounts',
			'https://archive.org/details/MinutesOfTheConventionOfTheDelawareState/page/n70',
			'To Honbl. John Dickinson, President, for 35 days attendance and mileage, £.33 3 4'
		)
	},
	'X-TTD': {
		position: 'before',
		space: false,
		cite: read(
			'The Trinidad and Tobago Year Book 1937 (Port of Spain), p. 20, advertisement of the Trinidad Co-operative Bank',
			'https://archive.org/details/trinidad-year-book-1937/page/n26',
			'Interest 3% per annum on sums below $100.00, 2% per annum on sums above $100.00.'
		)
	},
	'X-ZAR': {
		position: 'before',
		space: true,
		cite: read(
			'The South African Commercial Advertiser, condensed edition of the numbers of 1824 (Cape Town, G. Greig, 1826), p. 49, a subscriber’s letter',
			'https://archive.org/details/condensededition00sout/page/n60',
			'in this Colony, the lime only would cost Rds. 75'
		)
	},
	'X-LKR': {
		position: 'after',
		space: true,
		cite: read(
			'The Ceylon Calendar for 1827 (Colombo, N. Bergman), p. 220, the stamp duties',
			'https://archive.org/details/b28742680/page/n273',
			'On every Amount not exceeding 10 Rds.—no Stamp required'
		)
	},
	'X-HTL': {
		position: 'after',
		space: true,
		cite: read(
			'Courrier national de Saint-Domingue (Port-au-Prince), no. 48, 24 April 1791, p. 6, a notice of lost bills',
			'https://archive.org/details/dimanche24avrilm00unkn/page/n9',
			'un billet à ordre, de M. Pasquet de Layde, de 3300 liv.'
		)
	},
	'X-ITM': {
		position: 'before',
		space: true,
		cite: read(
			'Tariffa per gl’ingegneri, ed architetti collegiati della città, e ducato di Milano (1762), “Autenticazione delle Relazioni”',
			'https://archive.org/details/tariffaperglinge00mila/page/n7',
			'Se Definitive nel merito, di cui si tratti lir. 7.'
		)
	},
	'X-PHF': {
		position: 'before',
		space: true,
		cite: read(
			'Memoria complementaria de la sección 2.ª del programa (Manila, Colegio de Santo Tomás, 1887), p. 33 of the part on the copper mines of Lepanto',
			'https://archive.org/details/aqw2840.0001.001.umich.edu/page/n424',
			'debe quedar un sobrante mayor de $ 50000, como me propongo demostrar'
		)
	},
	'X-AOM': {
		decimal: '$',
		decimalScale: 1000,
		drawn: CIFRAO,
		cite: read(
			'Indice do Boletim official da provincia d’Angola, 1845–1862 (Luanda, Imprensa do Governo, 1864), p. 46',
			'https://archive.org/details/bub_gb_FZ4LAAAAIAAJ/page/n51',
			'de 300$000 réis e não de 200$000 réis'
		)
	},
	'X-CVR': {
		decimal: '$',
		decimalScale: 1000,
		drawn: CIFRAO,
		cite: read(
			'Julio José Maria Feijóo, As arbitrariedades e illegalidades do actual Governo da provincia de Cabo Verde (1901), p. 74, a Cape Verdean court’s judgment',
			'https://archive.org/details/asarbitrariedad00feijgoog/page/n82',
			'20$000 réis cada um como incursos na sancção da ultima parte do mesmo artigo'
		)
	},
	'X-ITG': {
		position: 'before',
		space: true,
		cite: read(
			'Principj di aritmetica e commercio (Genoa, Stamperia Gesiniana, 1790), vol. 1, p. 16, a sum',
			'https://archive.org/details/principjdiaritme01muziuoft/page/n19',
			'Sieno da sommarsi lir. 7384. 10. 8.'
		)
	},
	'X-XVL': {
		position: 'before',
		space: true,
		cite: read(
			'Memoria sopra l’uso, e gli utilissimi effetti del gesso (Venice, B. Milocco, 1780), p. 14, the rent of fields',
			'https://archive.org/details/memoriasopraluso00giac/page/n17',
			'affitti li Campi a L. 100. all’ anno oltre l’ Uva'
		)
	},
	'X-XFL': {
		position: 'before',
		space: true,
		cite: read(
			'Pratica ed economia dell’arte di fabbricare (Florence, Jacopo Grazioli, 1789), p. 71, the prices of roof tiles',
			'https://archive.org/details/praticaedeconomi00delr_0/page/n74',
			'Embrici, Gronde, e Comignoli il cento . . . . lir. 13 | 10'
		)
	},
	'X-FRA': {
		position: 'after',
		space: true,
		cite: read(
			'Opinion de François-de-Paule Chenantais, citoyen d’Amboise (Tours, C. Billault, 1791), p. 3',
			'https://archive.org/details/opiniondefrancoi00chen/page/n2',
			'Les assignats de 50 liv. s’y vendent chers, en échange des gros assignats.'
		)
	},
	'X-GYG': {
		position: 'before',
		space: false,
		cite: read(
			'An ordinance for promoting the religious instruction and bettering the condition of the slaves in Berbice (New Amsterdam, Berbice, W. Schulz and Co., 1826), p. 20',
			'https://archive.org/details/ordinanceforprom00berb/page/n19',
			'under a penalty of ƒ500'
		)
	},
	'X-DKC': {
		position: 'before',
		space: true,
		cite: read(
			'P. L. Oxholm, De danske vestindiske Öers Tilstand (Copenhagen, J. F. Schultz, 1797), p. 25, the planters’ debt to the king in Danish courant (“D. C.”)',
			'https://archive.org/details/dedanskevestind00oxhogoog/page/n30',
			'Giör Kongens hele Fordring imod Planterne - - D. C. Rdlr. 3,553,008 : 2 : 1'
		)
	},
	'X-VIR': {
		position: 'before',
		space: true,
		cite: read(
			'P. L. Oxholm, De danske vestindiske Öers Tilstand (Copenhagen, J. F. Schultz, 1797), p. 34, quoting a report from the islands on loans in West Indian courant (“V. C.”)',
			'https://archive.org/details/dedanskevestind00oxhogoog/page/n39',
			'Belöbet af de aarligen udsatte Kapitaler, til Laan for Aarene 1793, 94, 95, 96, udgiöre tilsammen - - V. C. Rd. 687,800'
		)
	},
	'X-INF': {
		position: 'after',
		space: true,
		cite: read(
			'Arrêts du Conseil supérieur de Pondichéry, vol. 8 (Pondichéry, Imprimerie Sandhanam, 1941), p. 5, a court order of 23 August 1815',
			'https://archive.org/details/in.ernet.dli.2015.81089/page/n12',
			'la somme de 48 Rs. et demie'
		)
	},
	'X-MZR': {
		decimal: '$',
		decimalScale: 1000,
		drawn: CIFRAO,
		cite: read(
			'Projecto de reorganização administrativa da provincia de Moçambique, elaborado na provincia em 1905 (Lisbon, Imprensa Nacional, 1905), p. 6',
			'https://archive.org/details/projectodereorg00ultrgoog/page/n11',
			'A alfandega de Lourenço Marques rendeu em 1904, 999:531$162 réis: rendera em 1867, 2:348$302 réis.'
		)
	},
	'X-GWR': {
		decimal: '$',
		decimalScale: 1000,
		drawn: CIFRAO,
		cite: read(
			'Certificate of the acting director of the Bissau customs house, 19 April 1839, in Documentos relativos á questão dos direitos de Portugal (Lisbon, Imprensa Nacional, 1870), p. 9',
			'https://archive.org/details/documentosrelat00britgoog/page/n26',
			'pagou os direitos dos mesmos, na rasão de 2$400 réis cada um'
		)
	},
	'X-STR': {
		decimal: '$',
		decimalScale: 1000,
		drawn: CIFRAO,
		cite: read(
			'A Agencia do Banco Nacional Ultramarino na Provincia de S. Thomé (Lisbon, Lucas Evangelista Torres, 1889), p. 10, citing a deed of 1881',
			'https://archive.org/details/aagenciadobanco00unkngoog/page/n21',
			'confessam que a referida divida de 24:000$000 réis se achava na quantia de 22:625$676 réis'
		)
	},
	'X-SED': {
		position: 'after',
		space: true,
		cite: read(
			'Carl Linnaeus, Öländska och Gothländska resa (Stockholm and Uppsala, G. Kiesewetter, 1745), p. 134, the fine for cutting oak branches',
			'https://archive.org/details/olandskaochgothl1745linn/page/n157',
			'Ekarna får man intet hugga grenar af wid 2 Dalr. S:mt. plikt, efter lag'
		)
	},
	// R-057
	'X-DEH': {
		position: 'before',
		space: true,
		cite: read(
			'Jürgen Elert Kruse, Allgemeiner und besonders Hamburgischer Contorist, the volume of 1777 on exchange, p. 91, foreign sums turned into Hamburg money',
			'https://archive.org/details/10227417bsb/page/n110',
			'an ₻ Banco? 36 . Fac. ₻ 4844:14: 9'
		)
	},
	GEK: {
		position: 'after',
		space: true,
		cite: read(
			'ნიანგი (Niangi), Tbilisi, 1993, no. 4, p. 8, the magazine’s price',
			'https://archive.org/details/niangi-1993-n-11-12',
			'ფასი 25 კუპ.'
		)
	},
	CSD: {
		position: 'after',
		space: true,
		cite: read(
			'Knjizara.co.yu, a Belgrade bookshop’s order form for a magazine, archived 19 November 2004',
			'https://web.archive.org/web/20041119210215/http://www.knjizara.co.yu:80/casopisi/naruci_casopis.php?idcas=2&oblast=aam',
			'Cena po komadu: 725 din.'
		)
	},
	'X-ROU': {
		position: 'before',
		space: true,
		cite: read(
			'Filatelia (Bucharest), no. 74, 15 January 1948, p. 2, the magazine’s prices',
			'https://archive.org/details/revista-filatelia-1948-49-50/page/n1',
			'Un exemplar vechi lei 20.'
		)
	},
	'X-INH': {
		position: 'before',
		space: true,
		cite: read(
			'Letters for the culture of bastard cedar trees, on the coast of Coromandel (Madras, J. D. Matthews, 1794), p. 3, the rent of a farm',
			'https://archive.org/details/lettersforcultur00andeiala/page/n10',
			'To hold it on the same terms as the present Renter, for the two years unexpired of his lease. Pags. 1675'
		)
	},
	UGS: {
		position: 'before',
		space: true,
		cite: read(
			'Republic of Uganda, Annual Report of the Agriculture Department for 1967, p. 7, the price of cured tobacco',
			'https://archive.org/details/annual-report-of-the-department-of-agriculture-uganda_1967_0/page/n12',
			'The average price per lb. of cured leaf was Shs. 3/21.'
		)
	},
	'X-XVD': {
		position: 'before',
		space: true,
		cite: read(
			'Luca Pacioli, Summa de arithmetica (Venice, Paganino de Paganini, 1494), distinctio nona, tractatus x, a sum on cloth',
			'https://archive.org/details/A335068/page/n409',
			'e poi spese duc̃.20.'
		)
	},
	'X-DEA': {
		position: 'after',
		space: true,
		cite: read(
			'Vollständige Sammlung deren die Verfassung des Hohen Erzstifts Cölln betreffender Stucken, vol. 1 (Cologne, 1772), p. 110, boat fares between Cologne and Bonn',
			'https://archive.org/details/10490453bsb/page/n131',
			'und jede Person, so darin hinunterfahret, gleichfals zahlen 8. Alb.'
		)
	},
	'X-ESB': {
		position: 'after',
		space: true,
		cite: read(
			'Reglas breus de arithmetica (Barcelona, Jaume Cendrat, 1596), fol. 29, the price of a quintal',
			'https://archive.org/details/ARes28706/page/n84',
			'29. ll. 18. ſs. lo quintar.'
		)
	},
	'X-XRG': {
		position: 'after',
		space: true,
		cite: read(
			'Ein newe und wolgegründte Underweisunge aller Kauffmans Rechnung (Frankfurt, Christian Egenolff, 1544), a sum on wax',
			'https://archive.org/details/ldpd_6422765_000/page/n108',
			'Item jr drei kauffen 1. ct. Wachs vmb 14. fl. 6. ß.'
		)
	},
	'X-RUM': {
		position: 'after',
		space: true,
		cite: read(
			'Магницкий, Арифметика (Moscow, 1703), a sum on money lent',
			'https://archive.org/details/01004091683/page/n57',
			'пришло в раздачу 106 рублев'
		)
	},
	'X-CNG': {
		position: 'before',
		cite: read(
			'申報 (Shanghai), November 1948, no. 25411, p. 1, the paper’s price',
			'https://archive.org/details/shenbao-1948.11-401',
			'每份售金圓伍角'
		)
	},
	'X-CNN': {
		position: 'after',
		space: false,
		cite: read(
			'中報 (Zhongbao, Nanjing), 1 May 1943, p. 1, the paper’s price for half a year',
			'https://archive.org/details/zhongbao-nanjing-1943.05.01/page/n0',
			'半年七十五元'
		)
	},
	'X-CNF': {
		position: 'after',
		cite: read(
			'青島新民報 (Qingdao), 20 February 1940, p. 1, the paper’s price',
			'https://archive.org/details/qingdao-xinminbao-1940.02.20',
			'半年 六元五角'
		)
	},
	'X-CNM': {
		position: 'after',
		cite: read(
			'盛京時報 (Fengtian, now Shenyang), 28 April 1936, p. 1, the paper’s price',
			'https://archive.org/details/shengjing-shibao-1936.04.28',
			'每月一圓四角（國幣）'
		)
	},
	'X-TWY': {
		position: 'after',
		cite: read(
			'臺灣日日新報 (Taipei), 4 January 1938, p. 1, the paper’s price',
			'https://archive.org/details/twnnsp-1938.01.04',
			'一ケ月前金壹圓五拾錢'
		)
	},
	'X-CNT': {
		position: 'after',
		cite: read(
			'申報 (Shanghai), 12 June 1872, p. 8, prices of cloth',
			'https://archive.org/details/shenbao-1872.06.12/page/n3',
			'花羽紗 萬花 四兩'
		)
	},
	'X-CNW': {
		position: 'after',
		cite: read(
			'申報 (Shanghai), 12 June 1872, p. 1, the paper’s price',
			'https://archive.org/details/shenbao-1872.06.12',
			'零賣每張八文'
		)
	},
	'X-CNJ': {
		position: 'after',
		cite: read(
			'蒙疆年鑑 (Mengjiang Yearbook), 1944, p. 419, a grant to the women’s association in Zhangjiakou',
			'https://archive.org/details/1944_20260111/page/n420',
			'同會に補助金二百圓を交付し'
		)
	},
	'X-CNL': {
		position: 'after',
		cite: read(
			'欽定戶部軍需則例 (the Board of Revenue’s regulations for army supply, compiled by Agui, Heshen and others), vol. 1, loans to officers',
			'https://archive.org/details/02089766.cn/page/n50',
			'遊擊借銀二百兩'
		)
	},
	'X-JPC': {
		position: 'after',
		cite: read(
			'塵劫記 (Jinkōki), Osaka, Kawachiya Tokubei and others, late Edo period, Tohoku University’s copy, image 13, a sum on changing silver into cash',
			'https://touda.tohoku.ac.jp/collection/en/database/library/public/10020000004727',
			'銀壱匁に銭八拾文にして'
		)
	},
	'X-JPR': {
		position: 'after',
		cite: read(
			'塵劫記 (Jinkōki), Osaka, Kawachiya Tokubei and others, late Edo period, Tohoku University’s copy, image 10, a sum on changing silver into gold',
			'https://touda.tohoku.ac.jp/collection/en/database/library/public/10020000004727',
			'仍て廿五両一歩二朱と銀一匁と知るなり'
		)
	},
	'X-JPM': {
		position: 'after',
		cite: read(
			'塵劫記 (Jinkōki), Osaka, Kawachiya Tokubei and others, late Edo period, Tohoku University’s copy, image 10, a sum on changing silver into gold',
			'https://touda.tohoku.ac.jp/collection/en/database/library/public/10020000004727',
			'仍て廿五両一歩二朱と銀一匁と知るなり'
		)
	},
	AOK: {
		position: 'before',
		space: true,
		cite: read(
			'Diário da República (Angola), series I, no. 217, 13 September 1978, its price',
			'https://faolex.fao.org/docs/pdf/ang51567.pdf',
			'Preço deste número — Kz 4.00'
		)
	},
	GWP: {
		position: 'before',
		space: true,
		cite: read(
			'Boletim Oficial (Guinea-Bissau), no. 3, 15 January 1977, its subscriptions',
			'https://faolex.fao.org/docs/pdf/gbs209812.pdf',
			'Fixada em PG. 600,00 a assinatura anual para os Serviços Públicos.'
		)
	},
	'X-GPF': {
		position: 'after',
		space: true,
		cite: read(
			'Annuaire de la Guadeloupe et dépendances (Basse-Terre, 1860), p. 127, postage within the colony',
			'https://archive.org/details/bub_gb_9jZFAAAAYAAJ/page/n134',
			'sont taxés 80 centimes ou 1 fr. 20 cent. pour chaque 100 grammes'
		)
	},
	'X-VID': {
		position: 'before',
		space: false,
		cite: read(
			'St. Croix Avis (Christiansted), 4 January 1870, report of the St. Croix Savings Bank',
			'https://www.loc.gov/resource/sn84037526/1870-01-04/ed-1/?sp=1',
			'Amount of former deposits.. $325,137 06'
		)
	},
	KRH: {
		position: 'after',
		space: false,
		cite: read(
			'Criminal Code of the Republic of Korea, Act No. 293, 18 September 1953, art. 106 (Korean Law Information Center)',
			'https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=62390&efYd=19531003',
			'1만환 이하의 벌금에 처한다'
		)
	},
	'X-EUA': {
		position: 'after',
		space: true,
		cite: read(
			'Council Decision 78/870/EEC, 16 October 1978, art. 1',
			'https://www.legislation.gov.uk/eudn/1978/870/pdfs/eudn_19780870_adopted_en.pdf',
			'shall not exceed the equivalent of 1 000 million EUA in principal'
		)
	},
	'X-VNL': {
		position: 'after',
		space: false,
		cite: read(
			'Ho Chi Minh City People’s Committee, Decision 387/QĐ-UB, 31 March 1978, retail prices',
			'https://caselaw.vn/van-ban-phap-luat/245996-quyet-dinh-387-qd-ub-nam-1978-ve-viec-binh-on-va-dieu-chinh-gia-ban-le-mot-so-hang-tieu-dung-do-uy-ban-nhan-dan-thanh-pho-ho-chi-minh-ban-hanh',
			['Đơn vị tính: đồng tiền miền Nam', 'kg 12đ 64đ']
		)
	},
	'X-MQF': {
		position: 'after',
		space: true,
		cite: read(
			'Souquet-Basiège, Le préjugé de race aux Antilles françaises (Saint-Pierre, Martinique, 1883), p. 174, a Fort-de-France judgment of 1870',
			'https://archive.org/details/bnf-bpt6k5774170v/page/n186',
			'liquidés à 744 fr. 35'
		)
	},
	'X-PTI': {
		position: 'after',
		space: true,
		cite: read(
			'Revista Michaelense (Ponta Delgada, July 1919), p. 273, English food prices in island money',
			'https://archive.org/details/revistamichaelen0719pont_202508/page/n66',
			['Correspondente em moeda insulana', '1.150 reis']
		)
	},
	'X-PGM': {
		position: 'after',
		space: true,
		cite: read(
			'Police ordinance of the governor at Finschhafen, 18 August 1887, § 5, in Nachrichten über Kaiser-Wilhelms-Land und den Bismarck-Archipel (1888), p. 96',
			'https://www.digitale-sammlungen.de/en/view/bsb11612925?page=104',
			'werden mit Geldstrafe bis zu 50 Mark resp. mit Haft bestraft'
		)
	},
	'X-ROW': {
		position: 'after',
		space: true,
		cite: read(
			'Românul (Bucharest), 18 April 1863, p. 1, subscription prices',
			'https://commons.wikimedia.org/wiki/File:Rom%C3%A2nul_1863-04-18.pdf',
			'Abonarea pentru districte de 152 lei'
		)
	},
	'X-THS': {
		position: 'after',
		space: true,
		cite: read(
			'Bangkok Calendar for 1865 (Bangkok, American Missionary Association), p. 134, rice prices',
			'https://archive.org/details/b24862010/page/n137',
			'figures of 120 to 125 Tls. per Coyan for White No. 1'
		)
	},
	'X-EAF': {
		position: 'before',
		space: true,
		cite: read(
			'Practical coffee planting (Nairobi, Caxton (B.E.A.) Printing and Publishing, 1922), costs of a large estate, first year',
			'https://archive.org/details/practicalcoffeep00spro/page/n23',
			'Purchase of 30,000 coffee plants at Fls. 25/- per 1,000'
		)
	},
	'X-FRM': {
		position: 'after',
		space: true,
		cite: read(
			'Mémoire sur le traité concernant les mandats (Paris, Ant. Bailleul, 6 nivôse an 5, 26 December 1796), p. 24',
			'https://archive.org/details/memoiresurletrai00dijo_0/page/n25',
			'rendre un mandat de 100 liv., ou rendre 20 sols en argent'
		)
	},
	'X-KHL': {
		position: 'after',
		space: true,
		cite: read(
			'Cambodia’s Plan d’équipement biennal, 1956–1957, p. 79, costs of studies for tourism',
			'https://archive.org/details/micro_IA40244302_0131/page/n64',
			'300.000 riels dont'
		)
	},
	'X-ESY': {
		position: 'after',
		space: true,
		cite: read(
			'Diario de Mallorca (Palma), 7 April 1809, p. 392, gifts to the hospitals',
			'https://archive.org/details/DiarioDeMallorca_18090407/page/n3',
			'Dinero ........ 129 lib. 6 s. 8 d.'
		)
	},
	'X-INM': {
		position: 'before',
		space: true,
		cite: read(
			'Journal of the Asiatic Society of Bengal, vol. 2 (Calcutta, 1833), p. 323, the Society’s income',
			'https://archive.org/details/journalofasiatic218asia/page/n82',
			'the present income of the Society is Sa. Rs. 400 per mensem'
		)
	},
	'X-IRQ': {
		position: 'after',
		space: true,
		cite: read(
			'Iran’s law on the municipal tax on vehicles, 5 Rabi I 1328 (March 1910), art. 1',
			'https://mashruteh.org/wiki/index.php?title=%D9%82%D8%A7%D9%86%D9%88%D9%86_%D9%85%D8%A7%D9%84%DB%8C%D8%A7%D8%AA_%D8%A8%D9%84%D8%AF%DB%8C_%D9%86%D9%88%D8%A7%D9%82%D9%84',
			'درشکه مطلقاً دوازده قران'
		)
	},
	'X-OMS': {
		position: 'after',
		space: true,
		cite: read(
			'Omani Nationality Law no. 1/72, published 27 April 1972',
			'https://qanoon.om/p/1972/legacy1972001/',
			'بغرامة لا تزيد عن خمسمائة ريال سعيدي'
		)
	},
	'X-GUR': {
		position: 'after',
		space: true,
		cite: read(
			'Kuwait’s decree no. 34 of 1960 on health checks for returning pilgrims',
			'https://mesferlaw.com/%D9%85%D8%B1%D8%B3%D9%88%D9%85-%D8%A7%D9%85%D9%8A%D8%B1%D9%8A-%D8%B1%D9%82%D9%85-34-%D9%84%D8%B3%D9%86%D8%A9-1960-%D8%A8%D9%82%D8%A7%D9%86%D9%88%D9%86-%D8%A7%D8%AC%D8%B1%D8%A7%D8%A1%D8%A7%D8%AA-%D8%A7/',
			'وبغرامة لا تتجاوز ثلاثمائة روبية'
		)
	},
	'X-TNR': {
		position: 'after',
		space: true,
		cite: read(
			'Tunisia’s constitution of 1861, the ruler’s allowance',
			'https://gnazinews.blogspot.com/2019/10/1861_6.html',
			'وهو مليون ومائتا ألف ريال في السنة الواحدة'
		)
	},
	'X-AFR': {
		position: 'after',
		space: true,
		cite: read(
			'Sirāj al-akhbār (Kabul), no. 1, 15 Shawwal 1329 (October 1911), p. 1, the yearly price; image 9',
			'https://hdl.handle.net/2333.1/rn8pk0wv',
			'در دارالسلطنه کابل ۸ روپیه کابلی'
		)
	},
	'X-ERT': {
		position: 'after',
		space: true,
		cite: read(
			'Royal decree of 10 August 1890 creating the coins of Eritrea, art. 5 (Gazzetta Ufficiale del Regno d’Italia, 4 September 1890)',
			'https://archive.org/details/18900904_208/page/n1',
			'una somma maggiore di dieci talleri eritrei o lire cinquanta'
		)
	},
	'X-REF': {
		position: 'after',
		space: true,
		cite: read(
			'Imhaus, Île de la Réunion: notice sur les principales productions de cette île (Paris, 1862), p. 18, a carpenter’s daily wage',
			'https://archive.org/details/noticesurlespri00imhagoog/page/n26',
			'se payant à la Réunion 2 fr. 50 ou 3 francs'
		)
	},
	'X-DKM': {
		position: 'after',
		space: true,
		drawn:
			'The sign for the mark in Danish print, an “m” joined to a looped swoop like an S, after a Copenhagen arithmetic of 1576, which prints it five times on one page; drawn in pen strokes along the printed lines. Unicode has no character for it, so the text underneath is “Marck”, the word as the same book prints it',
		cite: read(
			'En ny Regnekonstis Bog (Copenhagen: Gutterwitz and Stöckelmann, 1576), on a merchant’s debt; image 112',
			'https://archive.org/details/den-kbd-pil-130018166675-001/page/n112',
			'EN Kiøbmand er en anden Mand 2000 [mark sign] skyldig'
		)
	},
	'X-USC': {
		position: 'after',
		space: true,
		cite: read(
			'Journals of Congress, vol. 2, for 1776 (Philadelphia), image 440, a prisoner’s allowance',
			'https://archive.org/details/journalsofcongre0276unit/page/n440',
			'31 weeks at 2 dollars a week, 62 dol.'
		)
	},
	'X-USN': {
		position: 'after',
		space: true,
		cite: read(
			'Journals of Congress for 1781, vol. 7, image 12, army pay',
			'https://archive.org/details/bim_eighteenth-century_journals-of-congress-an_continental-congress_1781_7/page/n12',
			'in bills of the new emissions: … 90 doll. per mo.'
		)
	},
	'X-XTF': {
		position: 'before',
		space: true,
		cite: read(
			'Tesoro del foro toscano (Florence, 1835), image 251, on a ruling of 5 June 1829',
			'https://archive.org/details/bub_gb_fzzLUbuHJ6EC/page/n251',
			'condannato il Chelini in Fior. 144.'
		)
	},
	'X-SOR': {
		position: 'before',
		space: true,
		cite: read(
			'L’Agricoltura coloniale, vol. 4 (Istituto agricolo coloniale italiano, Florence), p. 414, building costs in rupie and beze',
			'https://archive.org/details/lagricolturacolo04isti/page/n467',
			'travi grossi sbozzati del diametro di cm. 10-12 del costo di R. 2 l’uno'
		)
	},
	'X-ESV': {
		position: 'after',
		space: true,
		cite: read(
			'Breve expression de lo actuado en el año 1726, on the taxes of the city of Valencia (1727), image 22',
			'https://archive.org/details/A11107710/page/n22',
			'y el presente de 1726. solo 13071. lib.'
		)
	},
	'X-MAR': {
		position: 'after',
		space: true,
		cite: read(
			'Villes et tribus du Maroc, vol. 2, Casablanca et les Châouïa (for the Résidence générale of Morocco; Paris, 1915), land prices near Casablanca; image 62',
			'https://archive.org/details/villesettribusdu02missuoft/page/n62',
			'de 100 à 200 douros hassani la charrue'
		)
	},
	'X-AOG': {
		decimal: '$',
		cite: read(
			'Diário de Lisboa, 17 March 1931, on the notes of the Banco de Angola; image 3',
			'https://archive.org/details/cc_dl_05749.013.03513/page/n3',
			'deve andar actualmente por cêrca de 45.000.000$00 angolares'
		)
	},
	'X-QDR': {
		position: 'after',
		space: true,
		cite: read(
			'Qatar’s Decree-Law 9 of 1969 on street vendors, art. 14, the licence fee',
			'https://www.mohamah.net/law/?p=47177',
			'رسم قدره خمسون ريالاً'
		)
	},
	'X-MUD': {
		position: 'before',
		space: true,
		cite: read(
			'Judgments of the Supreme and Other Courts of Mauritius (1869), p. 2, a bankruptcy case',
			'https://archive.org/details/judgmentssuprem00pistgoog/page/n6',
			'his debts and liabilities amounted to $ 88,814.35 c.'
		)
	},
	'X-ESM': {
		position: 'after',
		space: true,
		cite: read(
			'Leyes del quaderno nuevo de las rentas de las alcavalas (the Catholic Monarchs’ sales-tax laws; Salamanca, about 1498–1500), law 42',
			'https://archive.org/details/A3350591/page/n24',
			'so pena de dos mil mr̃s para la nuestra camara'
		)
	},
	KRO: {
		position: 'after',
		cite: read(
			'朝鮮日報 (Chosun Ilbo, Seoul), 2 October 1948, p. 1, the paper’s monthly price',
			'https://archive.org/details/chosun-ilbo-1948.10.02m',
			'月定購讀料 貳百圓'
		)
	},
	MDL: {
		position: 'after',
		space: true,
		cite: read(
			'National Bank of Moldova, inflation report, February 2026',
			'https://bnm.md/files/Caseta_1_RI_februarie_2026.pdf',
			'3,62 lei/litru'
		)
	},
	TJS: {
		position: 'after',
		space: true,
		cite: read(
			'Alif Shop, Dushanbe, its price list, 22 January 2022 (Internet Archive copy)',
			'https://web.archive.org/web/20220122162633/https://alifshop.tj/',
			'Цена: 2 550 с.'
		)
	},
	MRU: {
		position: 'after',
		space: true,
		cite: read(
			'Le Calame (Nouakchott), 16 June 2024',
			'https://www.lecalame.info/?q=node/16022',
			'le petit mouton qu’il a acquis à 4000 MRU'
		)
	},
	KHR: {
		position: 'after',
		space: false,
		cite: read(
			'Kampong Speu Provincial Department of Information, 4 December 2026',
			'https://kampongspeu.info.gov.kh/km/article/01a23f6c-f340-7681-8b2b-54edd1ef8164',
			'១៤,០០០,០០០៛'
		)
	},
	MZN: {
		position: 'after',
		space: true,
		cite: read(
			'Banco de Moçambique, METIX instant payments',
			'https://www.bancomoc.mz/pt/areas-de-actuacao/sistemas-de-pagamentos/metix/',
			'200.000,00 MT para particulares'
		)
	},
	LBP: {
		position: 'before',
		space: false,
		cite: read(
			"L'Orient Today, Fuel prices climb again in Lebanon",
			'https://today.lorientlejour.com/article/1477101/fuel-prices-climb-again-in-lebanon.html',
			'Diesel shows a similar trend, with an increase of LL38,000'
		)
	},
	SYP: {
		position: 'after',
		space: true,
		cite: read(
			'Syria Today (sp-today.com), fuel prices',
			'https://sp-today.com/ar/',
			'بنزين 95 195 ل.س جديدة / لتر'
		)
	},
	'X-SYL': {
		position: 'after',
		space: true,
		cite: read(
			'Athr Press, on the new Syrian banknotes',
			'https://athrpress.com/%d8%b1%d9%88%d9%8a%d8%aa%d8%b1%d8%b2-%d8%b3%d9%88%d8%b1%d9%8a%d8%a7-%d8%b3%d8%aa%d8%b5%d8%af%d8%b1-%d8%a3%d9%88%d8%b1%d8%a7%d9%82%d8%a7%d9%8b-%d9%86%d9%82%d8%af%d9%8a%d8%a9-%d8%ac%d8%af%d9%8a%d8%af/%d8%a7%d9%82%d8%aa%d8%b5%d8%a7%d8%af/',
			'صورة رئيس النظام السابق حافظ الأسد على فئة 1000 ل.س'
		)
	},
	EGP: {
		position: 'before',
		space: false,
		cite: read(
			'Al-Ahram Weekly, Rising milk prices, 14 September 2023',
			'https://english.ahram.org.eg/NewsContent/50/1201/508267/AlAhram-Weekly/Egypt/Rising-milk-prices.aspx',
			'packaged milk has surged to LE40, rising from LE30'
		)
	},
	LAK: {
		position: 'after',
		space: true,
		cite: read(
			'Lao Telecom, questions and answers',
			'https://www.laotel.com/la/faq.php',
			'ລາຄາຂາຍຊິມ 60,000 ກີບ'
		)
	},
	MAD: {
		position: 'after',
		space: true,
		cite: read(
			'Morocco, Ministry of Finance, tax circular no. 737 (Finance Act 2026)',
			'https://www.finances.gov.ma/Publication/dgi/2026/NC737LF2026.pdf',
			'pour le prix de 7 800 000 DH'
		)
	},
	LKR: {
		position: 'before',
		space: false,
		cite: read(
			'Yatiyantota Pradeshiya Sabha, fees for services',
			'https://yatiyantota.ps.gov.lk/?page_id=114',
			'ගාස්තු රු.10.00'
		)
	},
	XCD: {
		position: 'before',
		space: false,
		cite: read(
			'St Kitts and Nevis Information Service, 6 November 2026',
			'https://www.sknis.gov.kn/2026/11/06/government-subsidies-keep-st-kitts-and-nevis-cooking-gas-prices-lowest-in-the-eccu/',
			'keep the cost of a 20-pound cylinder at EC$30'
		)
	},
	MOP: {
		position: 'before',
		space: false,
		cite: read(
			'Macau Daily Times, diesel subsidy scheme, May 2026',
			'https://macaudailytimes.com.mo/govt-rolls-out-two-month-diesel-subsidy-scheme-with-mop80-million-budget.html',
			'a diesel price subsidy of MOP3.3 per liter'
		)
	},
	GNF: {
		position: 'after',
		space: true,
		cite: read(
			'Government of Guinea, on the supply and prices of staple foods',
			'https://gouvernement.gov.gn/marche-le-gouvernement-garantit-lapprovisionnement-et-la-maitrise-des-prix-en-soutenant-la-production-agricole-locale/',
			'la moyenne sous-régionale du prix d’un sac de 50 kg du riz est de 468 000 FG'
		)
	},
	DJF: {
		position: 'after',
		space: true,
		cite: read(
			'Djibouti, Decree 2005-0101/PRE on a new banknote',
			'https://www.journalofficiel.dj/arabe/textes-juridiques/page/457',
			'portant émission d’un nouveau billet de 1.000 FDJ'
		)
	},
	GHC: {
		position: 'before',
		space: false,
		cite: read(
			'Modern Ghana, 31 December 2006',
			'https://www.modernghana.com/entertainment/3757/2-musicians-for-court-for-breach-of-contract.html',
			'claiming ¢8 million'
		)
	},
	STD: {
		position: 'before',
		space: true,
		cite: read(
			'Téla Nón (São Tomé), on the first national minimum wage, 30 September 2015',
			'https://www.telanon.info/economia/2015/09/30/20197/sao-tome-e-principe-fixa-pela-primeira-vez-o-salario-minimo-nacional/',
			'compra um kilo de arroz por Dbs 20.000,00'
		)
	},
	AZM: {
		position: 'after',
		space: true,
		cite: read(
			'Azerbaijan, postage stamp of 1993 overprinted with a new value; picture on Wikimedia Commons',
			'https://commons.wikimedia.org/wiki/File:Stamp_of_Azerbaijan_-_1994_-_Colnect_287791_-_Government_building.jpeg',
			'5 m.'
		)
	},
	PES: {
		position: 'before',
		space: true,
		cite: read(
			'Peru, Law 23350 (budget for 1982), 29 December 1981',
			'https://www2.congreso.gob.pe/sicr/cendocbib/con4_uibd.nsf/C1EBCAB7002D80B405257C20006DB3C9/$FILE/23350.pdf',
			'millones de soles oro (S/. 428,011’)'
		)
	},
	'X-CNR': {
		position: 'after',
		space: false,
		cite: read(
			'People’s Daily (人民日报), 15 March 1950 (transcription)',
			'https://rmrb.zhouenlai.info/%E4%BA%BA%E6%B0%91%E6%97%A5%E6%8A%A5%EF%BC%881946-2003%EF%BC%89/1950/03/1950-03-15.htm',
			'全月经营总额为人民币一百三十五亿五千五百余万元'
		)
	},
	STN: {
		position: 'before',
		space: true,
		cite: read(
			'Diário da Assembleia Nacional (São Tomé e Príncipe), 17 December 2020',
			'https://www2.camara.leg.br/saotomeeprincipe/diarios-da-an/xi-legislatura-22-11-2018/ii-serie-a/5.a-sessao-legislativa/DAN016-IIS.pdf',
			'Despesas de Funcionamento fixadas no valor de Dbs 2.136.609.000,00'
		)
	},
	MLF: {
		position: 'after',
		space: true,
		cite: read(
			'Journal officiel de la République du Mali, 1 January 1983, p. 5',
			'https://sgg-mali.ml/JO/1983/mali-jo-1983-01.pdf',
			'CENT DOUZE MILLIONS TROIS CENT VINGT CINQ MILLE FRANCS MALIENS (112 325 000 FM)'
		)
	},
	GNS: {
		position: 'after',
		space: true,
		cite: read(
			'Guinea, copyright law of 1980, article 48',
			'https://www.wipo.int/wipolex/fr/text/493832',
			'avec un minimum de 500 sylis'
		)
	},
	TMT: {
		position: 'after',
		space: true,
		cite: read(
			'Turkmenistan’s oil and gas industry portal (oilgas.gov.tm), 26 November 2025, on the 2026 state budget',
			'https://oilgas.gov.tm/tm/posts/habarlar/15702',
			'Döwlet býujetini girdejiler we çykdajylar boýunça 131 845,1 mln. manat möçberinde tassyklady'
		)
	},
	BGL: {
		position: 'after',
		space: true,
		cite: read(
			'National Statistical Institute of Bulgaria, Statistical Yearbook 1991',
			'https://www.nsi.bg/file/17628/God1991.pdf',
			'до 0,49 лв. са включени в долната групировка'
		)
	},
	BGM: {
		position: 'after',
		space: true,
		cite: read(
			'Central Statistical Office of Bulgaria, Statistical Yearbook 1956',
			'https://www.nsi.bg/file/17457/God1956.pdf',
			'До 100 лв.'
		)
	},
	DOP: {
		position: 'before',
		space: false,
		cite: read(
			'Diario Libre (Santo Domingo), 26 September 2025',
			'https://diariolibre.com/economia/energia/2025/09/26/el-precio-de-los-combustibles-queda-sin-variacion/3258710',
			'se destinarán RD$143.8 MM en subsidios'
		)
	},
	NAD: {
		position: 'before',
		space: false,
		cite: read(
			'The Namibian, on fuel prices',
			'https://www.namibian.com.na/fuel-prices-to-remain-unchanged-in-october/',
			'averaging N$17.49 per US dollar in September'
		)
	},
	ZWL: {
		position: 'before',
		space: false,
		cite: read(
			'Commercial Farmers’ Union of Zimbabwe, on the 2019 mid-term budget',
			'https://cfuzim.org/wp-content/uploads/2019/08/budgetmid19.pdf',
			'Total revenues for 2019 are projected at ZWL$14.06 billion'
		)
	},
	ERN: {
		position: 'before',
		space: true,
		cite: read(
			'Gazette of Eritrean Laws, 26 January 2017, its price',
			'https://www.cms.int/dugong/sites/default/files/document/cms_nlp_eri_notice_127_2017.pdf',
			'Price Nakfa 25'
		)
	},
	VND: {
		position: 'after',
		space: false,
		cite: read(
			'VietnamFinance, on a supermarket promotion',
			'https://vietnamfinance.vn/chuong-trinh-quang-ba-hang-viet-lon-nhat-nam-cua-saigon-coop-d131765.html',
			'hóa đơn từ 80.000đ'
		)
	},
	SCR: {
		position: 'before',
		space: false,
		cite: read(
			'Central Bank of Seychelles, Annual Report 2025',
			'https://www.cbs.sc/Downloads/publications/Annual%20Report%202025.pdf',
			'The hourly wage rate rose from R38.27 to R40.95'
		)
	},
	GRD: {
		position: 'after',
		space: true,
		cite: read(
			'Greek Ministry of Finance, circular ΠΟΛ.1060 of 23 February 1998',
			'https://www.taxheaven.gr/circulars/1596',
			'Από 20.000 δρχ. σε 25.000 δρχ. το ποσό της μείωσης'
		)
	},
	MGF: {
		position: 'after',
		space: true,
		cite: read(
			'Madagascar, Law 97-041 on ionising radiation, article 46',
			'https://faolex.fao.org/docs/pdf/mad27015.pdf',
			'une peine d’amende de 5.000.000 FMG à 50.000.000 FMG'
		)
	},
	MRO: {
		position: 'after',
		space: true,
		cite: read(
			'Mauritania, Finance Law 2011-009 for 2011',
			'https://www.finances.gov.mr/Recueil_des_textes_relatifs_a_la_mission_du_Ministere/LF/TEXTES/LFI/Loi%202011-009%20LFI%20pour%202011.pdf',
			'trois cents millions d’ouguiyas (300.000.000 UM)'
		)
	},
	AON: {
		position: 'before',
		space: true,
		cite: read(
			'Diário da República (Angola), 9 June 1995, its price',
			'https://faolex.fao.org/docs/pdf/ang120478.pdf',
			'NKz 18 000.00'
		)
	},
	AOR: {
		position: 'before',
		space: true,
		cite: read(
			'Diário da República (Angola), 29 March 1996, its price',
			'https://faolex.fao.org/docs/pdf/ang65282.pdf',
			'KzR 6 000.00'
		)
	},
	ZRZ: {
		position: 'after',
		space: true,
		cite: read(
			'Supreme Court of Justice of Zaire, judgment of 1984',
			'https://www.droitcongolais.info/EN/files/3.14.-arret-1984.pdf',
			'48.300, 48.400 et 48.600 Z, soit au total 145.300 Z'
		)
	},
	ZRN: {
		position: 'after',
		space: true,
		cite: read(
			'Info-Zaïre no. 111, February 1996',
			'https://www.africa.upenn.edu/Urgent_Action/apic_21296.html',
			'a monthly salary of 3 million NZ ($195 US)'
		)
	},
	// Both CFA francs are written after the amount in the French-speaking states that use them.
	XOF: {
		position: 'after',
		space: true,
		cite: read(
			'Prime Minister’s Office of Senegal, “Baisse des prix des hydrocarbures”',
			'https://primature.sn/publications/communiques-officiels/baisse-des-prix-des-hydrocarbures',
			'Ancien prix : 990 FCFA/litre'
		)
	},
	XAF: {
		position: 'after',
		space: true,
		cite: read(
			'Cameroun24.net (Cameroon), 3 December 2026, on fuel subsidies',
			'https://cameroun24.net/article/77184-carburants-au-cameroun-la-subvention-de-letat-au-super-seffondre-de-75-en-decembre-voici-ce-qui-change.html',
			'Les automobilistes continuent de payer le litre de super à 840 FCFA à Douala.'
		)
	},
	SAR: {
		position: 'before',
		space: true,
		cite: {
			citation: 'Saudi Central Bank, Saudi Riyal Symbol Guidelines, p. 17',
			url: 'https://www.sama.gov.sa/ar-sa/Currency/SRS/Documents/Guidelines.pdf',
			quote: [
				'The symbol should be positioned to the left of the numeral.',
				'A space is required between the symbol and the numeral.'
			]
		}
	},
	OMR: {
		position: 'before',
		space: true,
		cite: {
			citation: 'Central Bank of Oman, Omani Rial Symbol Guidelines, p. 16',
			url: 'https://cbo.gov.om/Style%20Library/CBO/downloads/The%20Omani%20Rial%20symbol%20Guideline.pdf',
			quote: [
				'The symbol should be positioned to the left of the numeral',
				'A space is required between the symbol and the numeral'
			]
		}
	},
	// The press writes Dh3.28; the 2025 sign keeps its own space (SIGNS_SINCE).
	AED: {
		position: 'before',
		space: false,
		cite: read(
			'Gulf News, UAE petrol prices for December 2026',
			'https://gulfnews.com/business/energy/uae-petrol-diesel-prices-for-december-2026-announced-1.500765579',
			'Super 98 petrol will cost Dh3.28 a litre'
		)
	},
	MVR: {
		// The guideline states the side; its examples show the space.
		position: 'before',
		space: true,
		cite: {
			citation: 'Maldives Monetary Authority, Usage Guideline for Maldivian Rufiyaa Symbol, p. 2',
			url: 'https://www.mma.gov.mv/files/currency/Currency%20Symbol%20Guideline.pdf',
			quote: 'the symbol should always be positioned to the left of the numeric figure.'
		}
	},
	TRY: {
		// ₺ goes flush; no `space: false`, as the earlier TL and YTL are letters and take one.
		position: 'before',
		cite: {
			citation:
				'Central Bank of the Republic of Türkiye, “TL Simgesi” (frequently asked questions)',
			url: 'https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Banka+Hakkinda/Sikca+Sorulan+Sorular/TL+Simgesi',
			quote:
				'Uluslararası uygulamalara paralel olarak simge, rakamın (parasal tutarın) solunda ve boşluk bırakılmadan kullanılır.'
		}
	},
	ILS: {
		// CLDR's Hebrew pattern has a space.
		position: 'before',
		space: false,
		cite: wiki(
			'Shekel sign',
			'the sign should be written to the left of the number without a space between them'
		)
	},
	IDR: {
		position: 'before',
		space: false,
		cite: wiki('Indonesian rupiah', [
			'Its symbol, Rp, is placed before the amount.',
			'In Indonesian writing, the symbol has no full stop or intervening space'
		])
	},
	'X-IDP': {
		position: 'before',
		space: false,
		cite: wiki('Indonesian rupiah', [
			'Its symbol, Rp, is placed before the amount.',
			'In Indonesian writing, the symbol has no full stop or intervening space'
		])
	},
	// Written the French way, not as CLDR's Arabic patterns for today's countries have it.
	'X-DZR': {
		position: 'after',
		space: true,
		cite: wiki('Algerian franc', 'It was equivalent to the French franc')
	},
	'X-DZF': {
		position: 'after',
		space: true,
		cite: read(
			'Journal officiel de la République algérienne (Algiers), 16 July 1963, its price, p. 1',
			'https://www.joradp.dz/FTP/Jo-Francais/1963/F1963048.pdf',
			'Tarif des insertions : 2,50 NF. la ligne'
		)
	},
	KMF: {
		position: 'after',
		space: true,
		cite: read(
			'Ministry of Finance of the Comoros, citizens’ budget 2024',
			'https://finances.gouv.km/wp-content/uploads/2024/11/Direction-generale-du-Budjet-2024.pdf',
			'Montant des Dépenses ordinaires : 63 586 000 000 FC'
		)
	},
	// CLDR gives the escudo's "$" separator for Portugal and Cape Verde; their former colonies'
	// escudos were written the same way. Print of the escudo's years has both one stroke and two (R-081).
	// One stroke in its official bulletin and its central bank's documents; its notes have no sign (R-081).
	CVE: {
		decimal: '$',
		cite: read(
			'Boletim Oficial (Cape Verde), series I, no. 4, supplement, 16 February 1995, p. 1',
			'https://archive.org/details/dec-lei-9-a-95-transformacao-estatutos-ctt-1',
			'PREÇO DESTE NÚMERO — 106$00'
		)
	},
	PTE: escudoRead(
		'Raridade Camilliana: A bella portuense (publisher’s notice, Lisbon, 1916), bound in Camilliana: descrição bibliográfica (Porto, Empresa Literária e Tipográfica, 1916)',
		'https://archive.org/details/camillianadescri00santuoft/page/n144',
		'6 exemplares » » Japão, cada . . 4$00'
	),
	// One stroke, so the ordinary "$" (R-081).
	TPE: {
		decimal: '$',
		cite: read(
			'Timor: Pequena Monografia (Lisbon, Agência-Geral do Ultramar, 1970), p. 162',
			'https://archive.org/details/timor-monografia/page/n159',
			[
				'Presentemente os valores nominais e faciais das notas do banco emissor e da moeda divisionária, são os seguintes',
				'500$00 100$00 60$00 30$00'
			]
		)
	},
	MZE: escudoRead(
		'Moçambique, província portuguesa de ontem e de hoje (Vila Nova de Famalicão, Centro Gráfico, 1962), p. 294',
		'https://archive.org/details/dli.ernet.535207/page/n147',
		'nos foi pago ao preço médio de 8.473$33 por tonelada'
	),
	GWE: escudoRead(
		'Boletim Cultural da Guiné Portuguesa, vol. 11, no. 42 (Bolama, Imprensa Nacional da Guiné, 1956), p. 142',
		'https://archive.org/details/dli.ernet.448002/page/n72',
		'Indústrias em regime tributário especial … 257.879$80'
	),
	'X-AOE': {
		decimal: '$',
		cite: read(
			'Angola: Pequena Monografia (Lisbon, Agência-Geral do Ultramar, 1965), p. 171',
			'https://archive.org/details/dli.ernet.535194/page/n99',
			'Citemos agora os valores em contos, relativos apenas a algumas culturas principais, em 1963: Açúcar … 59 999 000$00'
		)
	},
	// R-082; the note is the colony's own money (R-081), read by eye on both sides.
	'X-AOP': escudoRead(
		'Banco Nacional Ultramarino, Angola, 2$50 note, 1 January 1921, on Wikimedia Commons',
		'https://commons.wikimedia.org/wiki/File:Banco_Nacional_Ultramarino,_Angola_(1921)_-_2.50_Escudos,_Front_(Proof).jpg',
		'2$50'
	),
	'X-STE': escudoRead(
		'S. Tomé e Príncipe (Lisbon, Tipografia da Cooperativa Militar, 1918), p. 69',
		'https://archive.org/details/dli.ernet.535202/page/n34',
		'Em 1905, exportaram-se 126.601 k. de quina no valor de 29.320$20'
	),
	// Two strokes on its own coin of 1959. Goa's gazette of February 1962, after the annexation, prints one,
	// and the 1959 note has no sign (R-081).
	'X-INE': escudoRead(
		'Estado da Índia, 1$00 coin, 1959, on Wikimedia Commons',
		'https://commons.wikimedia.org/wiki/File:1_Escudo_(1959).jpg',
		'1$00'
	),
	// Unicode has no Aztec glyphs: the tribute lists' load of cacao, traced for the app (cacao-bale.ts).
	'X-MXC': {
		drawn:
			'a load of cacao as the Aztec tribute list, the Matrícula de Tributos, draws it: a woven bale tied with three ropes, with the sign for cacao beans, a crossed oval, on it. Traced from a line drawing of 1923, without the pennants for the number 80 and the flower its painter added, and with the outline, ropes and bean made heavier (the text is 🫘, beans)',
		cite: read(
			'B. E. Dahlgren, Cacao (Chicago: Field Museum of Natural History, 1923), p. 2, fig. 1, after the “Book of Tributes” (Libro de Tributos, in the Boturini collection)',
			'https://archive.org/details/cacao04dahl/page/n9',
			'The oval figure on the bale is the sign for cacao beans.'
		)
	},
	// The joiner stacks dbn's two signs, which no font in use lays out, so the app draws the group.
	'X-EGB': DEBEN_NOTATION,
	'X-EGG': DEBEN_NOTATION,
	ILR: {
		drawn:
			'the old shekel’s sign, which was never encoded, for the usual “IS” (after the public-domain reconstruction “Old Sheqel sign.svg” on Wikimedia Commons)',
		cite: wiki('Old Israeli shekel', [
			'The shekel sign was used, although it was more commonly denominated as S or IS.',
			'this symbol does not exist in Unicode'
		])
	},
	MMK: {
		position: 'before',
		space: false,
		plural: 'Ks.',
		wholeSuffix: '/-',
		cite: wiki(
			'Myanmar kyat',
			'The typical notation for the kyat is "K" (singular) and "Ks." (plural), placed before the numerals followed by "/-".'
		)
	},
	// R-139
	'X-CNP': {
		position: 'after',
		cite: read(
			'A Ming one-guan note of the Hongwu reign (1368–1398), its face, on Wikimedia Commons',
			'https://commons.wikimedia.org/wiki/File:1_Gu%C3%A0n_(1000_w%C3%A9n)_-_Treasury_of_the_Ming_Dynasty_(1368-1399)_01.jpg',
			'壹貫'
		)
	}
};

/**
 * The first year a sign too new for fonts (Currency.sign) was in use; before it the currency's
 * other symbol shows (ر.س. for the Saudi riyal before 2025).
 */
/** `spacing`: the sign's own space rule, where it differs from the currency's notation. */
export const SIGNS_SINCE: Record<
	string,
	{ since: Year; cite: Citation; spacing?: { space: boolean; cite: Citation } }
> = {
	BYN: {
		since: 2026,
		cite: read(
			'National Legal Internet Portal of Belarus, February 2026',
			'https://pravo.by/novosti/novosti-pravo-by/2026/february/92133/',
			'Постановлением Правления Национального банка от 27 января 2026 г. № 25 установлен графический знак официальной денежной единицы'
		)
	},
	MVR: {
		since: 2022,
		cite: read(
			'The Edition (Malé), 3 July 2022',
			'https://edition.mv/currency/25138',
			'Maldives Monetary Authority (MMA) officially introduces the new currency sign for Maldivian Rufiyaa'
		)
	},
	SAR: {
		since: 2025,
		cite: wiki(
			'Saudi riyal sign',
			'On 20 February 2025, King Salman officially approved the symbol'
		)
	},
	AED: {
		since: 2025,
		spacing: {
			space: true,
			cite: {
				citation: 'Central Bank of the UAE, Dirham Currency Symbol Guideline',
				url: 'https://www.centralbank.ae/media/jlhi41xu/dirham_currency_symbol_guideline_english.pdf',
				quote: [
					'The symbol should be positioned to the left of the numeral.',
					'Sufficient space is required between the symbol and the numeral.'
				]
			}
		},
		cite: wiki(
			'United Arab Emirates dirham',
			'In March 2025, the UAE Central Bank announced the creation of a Dirham currency symbol'
		)
	},
	OMR: {
		// Launched in November 2025: in use from 2026.
		since: 2026,
		cite: wiki(
			'Omani rial',
			'In November 2025, the Central Bank of Oman (CBO) launched an official currency symbol for the Omani rial'
		)
	}
};

const PTAS = {
	symbol: 'ptas.',
	cite: read(
		'Agricultura (Madrid), 1985, no. 640',
		'https://mapa.gob.es/ministerio/pags/Biblioteca/Revistas/pdf%5FAgri%2FAgri%5F1985%5F640%5Fcompleta%2Epdf',
		'cuesta 82 ptas., el litro'
	)
};

/**
 * Goods that were money and have no sign of their own: a pictograph from Noto Emoji, drawn by the app's
 * font (decided by the user, 2026-12-21; R-057). Where Unicode has no picture of the thing, the nearest
 * is used: a spool of thread for cloth, a conch for the nzimbu shell. The sable's paw prints are drawn as a
 * sable skin by the app's own font (sableSkin in derived-glyphs.ts).
 */
export const PICTOGRAPHS: Record<string, string> = {
	'X-AOZ': '🐚',
	'X-BOC': '🌿',
	'X-BRK': '🫘',
	'X-BRP': '🧵',
	'X-CLT': '🪵',
	'X-COQ': '📿',
	'X-COT': '🧵',
	'X-ECQ': '📿',
	'X-ETS': '🧂',
	'X-ISV': '🧵',
	'X-MAI': '🌽',
	'X-MXH': '🪓',
	'X-MXQ': '🧵',
	'X-NGK': '🧵',
	'X-SNG': '🧵',
	'X-TDT': '🧵',
	'X-USB': '📿',
	'X-USH': '🦌', // A chalk was a count of deerskins.
	'X-USK': '🦌',
	'X-USL': '🦌',
	'X-USM': '📿',
	'X-USS': '🦌',
	'X-USY': '📿',
	'X-VER': '🦪',
	'X-XBD': '🐄',
	'X-XDF': '🧵',
	'X-XZD': '🧵',
	'X-XKS': '🐑',
	'X-KGK': '🐑',
	'X-XSB': '🐾'
};

/**
 * `also`: further sources shown beside the first. The aim is three documents of the currency's own
 * time and country from two or more publishers, official and private (R-123). `note`: shown to
 * readers, e.g. why the symbol differs from the one Wikipedia gives.
 */
// The deben as the Old Kingdom wrote it, for copper and gold alike (R-057).
const DEBEN_SIGN = {
	// 𓄲 over 𓈖: Unicode's vertical joiner (U+13430) stacks them, as the weight does.
	symbol: '𓄲𓐰𓈖',
	cite: read(
		'Ägyptisches Museum und Papyrussammlung, Berlin, ÄM 8032: a calcite weight labelled 50 deben, Old Kingdom (2504–2347 BCE); photograph by Sandra Steiß (CC BY-NC-SA), the second view, on museum-digital',
		'https://smb.museum-digital.de/object/246',
		'𓄲𓐰𓈖'
	),
	also: read(
		'Alan H. Gardiner, Egyptian Grammar (Oxford, 1927), sign-list F 46, p. 466, n. 1',
		'https://archive.org/details/bwb_S0-BTW-081/page/n512',
		'dbn ‘deben-weight’, O.K., Berl. ÄI. i. 72 (no. 8032)'
	),
	note: 'The weight writes the coiled intestine (Gardiner F 46) over water (N 35), followed by ∩ and a small ring; Gardiner gives the ring as the early determinative of deben, later replaced by a stone block, and cites this weight for the reading.'
};

export const CITED_SYMBOLS: Record<
	string,
	{ symbol: string; cite: Citation; also?: Citation | Citation[]; note?: string }
> = {
	// R-057
	'X-DEL': {
		symbol: 'Mk.',
		cite: read(
			'Müller, Lübeckisches Münz- und Medaillenkabinet (Lübeck: Donatius, 1790), p. 98, on what a coin was sold for',
			'https://archive.org/details/11928294bsb/page/n103',
			'1777 im Mai für 50 Mk. Lüb. Cour. verkauft'
		),
		also: [
			read(
				'von Melle, Gründliche Nachricht von der Kaiserl. freyen und des H. R. Reichs Stadt Lübeck (Lübeck: Green, 1787), p. 382',
				'https://archive.org/details/10020458bsb/page/n403',
				'eine Summe von 155800 Mk. Lüb. Cour. ausmacht'
			),
			read(
				'Neue Lübeckische Blätter (Lübeck), 1852, p. 28, with the sign',
				'https://archive.org/details/bub_gb_yRstAAAAYAAJ/page/n38',
				'529,063 [mark sign] 1 ß'
			)
		],
		note: 'Lübeck’s printers wrote the mark as “Mk.”, or with a sign of its own before “ß” for the schilling. The sign has no character in Unicode, so the app draws it over the text “Mk.”.'
	},
	// R-057
	'X-CNQ': {
		symbol: '貫',
		cite: read(
			'李攸 (Li You), 宋朝事實, vol. 15, on the first government notes of Yizhou (Sichuan), 1023; text on Wikisource',
			'https://zh.wikisource.org/wiki/宋朝事實/卷15',
			'逐道交子，上書出錢數，自一貫至十貫文'
		),
		note: '“On each note is written its sum, from one guan to ten”: a guan was a string of cash. Read in a modern copy of the text, not on a page of the time.'
	},
	// R-057
	'X-XBA': {
		symbol: '錠',
		cite: read(
			'陶宗儀 (Tao Zongyi), 輟耕錄 (1366), vol. 30, on silver ingots; text on Wikisource',
			'https://zh.wikisource.org/wiki/輟耕錄/卷30',
			'銷鑄作錠，每重五十兩'
		),
		note: 'The Chinese name of the ingot, one of 50 liang of silver, cast at Yangzhou for the Mongol court in 1276. No sign in Mongol or Persian writing was found. Read in a modern copy of the text.'
	},
	// R-057
	'X-JPK': {
		symbol: '文',
		cite: read(
			'続日本紀 (Shoku Nihongi, 797), vol. 5, year 711; text on Wikisource',
			'https://zh.wikisource.org/wiki/續日本紀/卷第五',
			'以穀六升當錢一文'
		),
		note: '“Six shō of grain are to count as one mon of coin”: the court’s own price, three years after its first copper coins. Read in a modern copy of the text.'
	},
	// R-057
	'X-CNS': {
		symbol: '貝',
		cite: read(
			'寧鎮疆 (Ning Zhenjiang), 西周金文中的“出入事人”研究, part 1, quoting the Kang ding (亢鼎), a bronze vessel of the early Western Zhou (copy on Sohu)',
			'https://m.sohu.com/a/816905714_121124388/',
			'亞貝五十朋'
		),
		note: 'The character for a cowrie, in the form used on bronze vessels of the Western Zhou. The inscriptions put it before the number of strings.'
	},
	'X-THC': {
		symbol: '貝',
		cite: read(
			'費信 (Fei Xin), 星槎勝覽 (1436), vol. 1, on Siam (暹羅國); text on Wikisource',
			'https://zh.wikisource.org/wiki/星槎勝覽/卷1',
			['俗以海𧴩代錢通行於市', '貨用青白花磁器']
		),
		note: 'The Chinese character for a cowrie, chosen by this converter, as no Thai sign was found. Fei Xin says cowries (海𧴩, sea shells) passed as money in Siam’s markets, and that blue-and-white porcelain was traded there.'
	},
	// R-057: the cowrie's own character where China used or met the money (the user, 2026-12-31).
	'X-CNB': {
		symbol: '貝',
		cite: read(
			'宋濂 and others, 元史 (Yuan History, 1370), vol. 125, the life of 賽典赤贍思丁 (Sayyid Ajall), governor of Yunnan; text on Wikisource',
			'https://zh.wikisource.org/wiki/元史_(維基文庫點校本)/卷125',
			'雲南民以貝代錢'
		),
		note: 'The character for a cowrie, which began as a picture of one: “the people of Yunnan use cowries in place of coin”. Read in a modern copy of the text, not on a page of the time.'
	},
	'X-INW': {
		symbol: '貝',
		cite: read(
			'費信 (Fei Xin), 星槎勝覽 (1436), vol. 1, on Bengal (榜葛剌), which he visited with the Ming fleets; text on Wikisource',
			'https://zh.wikisource.org/wiki/星槎勝覽/卷1',
			['通使海𧴩，準錢市用', '貨用金銀、布緞、色絹、青白花磁器']
		),
		note: 'The Chinese character for a cowrie, chosen by this converter, as no Bengali sign was found. Fei Xin says cowries (海𧴩, sea shells) passed as money in Bengal, and that silks and blue-and-white porcelain were traded there.'
	},
	// R-057
	'X-CNO': {
		symbol: '半兩',
		cite: read(
			'Western Han ban liang, cast bronze, both sides; photograph on Wikimedia Commons (CC BY-SA 3.0)',
			'https://commons.wikimedia.org/wiki/File:Western_Han_Ban_Liang,_no_rim,_M-type_Liang.jpg',
			'半兩'
		),
		note: 'The coin’s whole inscription: “half a liang”, its nominal weight and its name.'
	},
	// R-057
	'X-CNH': {
		symbol: '貫',
		cite: read(
			'Bronze plate for printing huizi, Southern Song (National Museum of China); photograph on Wikimedia Commons (CC BY-SA 4.0)',
			'https://commons.wikimedia.org/wiki/File:20251026_Bronze_Plate_for_Printing_Huizi.jpg',
			'大壹貫文省'
		),
		note: 'The plate’s own value, one guan (string) of cash. Its characters are cut in reverse, to print the right way round.'
	},
	// R-057
	'X-INU': {
		symbol: 'ಗ',
		cite: read(
			'Epigraphia Carnatica V: Inscriptions in the Hassan District (1902), Belur 107, Saka 1195 (1273), p. 168; the text in Roman letters',
			'https://archive.org/details/epigraphia_carnatica_vol5_mysouoft/page/n253',
			'gadyâṇa êḷu-nûṟa-mûvatt-eṇṭu ga 738'
		),
		note: '“Ga” for gadyāṇa, before the figure: this inscription writes the sum in words, then shortened. The edition prints the Kannada inscriptions in Roman letters; the app writes the syllable in Kannada script.'
	},
	// R-057
	'X-INY': {
		symbol: 'ಗ',
		cite: read(
			'Epigraphia Carnatica V: Inscriptions in the Hassan District (1902), Belur 28, Saka 1478 (1556), p. 121; the text in Roman letters',
			'https://archive.org/details/epigraphia_carnatica_vol5_mysouoft/page/n200',
			'ghaṭi ga 5 ayidu-varaha'
		),
		note: '“Ga”, from gadyāṇa, still stood before sums in varahas: “ga 5, five varahas”. The edition prints the Kannada inscriptions in Roman letters; the app writes the syllable in Kannada script.'
	},
	// R-057
	'X-INV': {
		symbol: 'द्र',
		cite: read(
			'Epigraphia Indica I (1892), the Siyadoni stone inscription, p. 175, line 19, an entry of Samvat 969 (912–913)',
			'https://archive.org/details/in.ernet.dli.2015.56636/page/n203',
			'वराहद्र १३५०'
		),
		note: '“Dra” for dramma, here of the ādivarāha kind, before the figure. The edition prints it in modern Nagari letters.'
	},
	// R-057
	'X-INC': {
		symbol: 'द्र',
		cite: read(
			'Epigraphia Indica XI (1911–12), the Sanchor stone inscription of Samvat 1345 (1288), p. 59, line 8',
			'https://archive.org/details/in.ernet.dli.2015.56660/page/n79',
			'वीस॰ द्र ८ अष्ट'
		),
		note: '“Dra” for dramma, before the figure. The inscription is from Sanchor in Marwar, just north of Gujarat, and counts in Vīsalapriya drammas; no Gujarat inscription with the short form has been read yet.'
	},
	// R-057
	'X-XMA': {
		symbol: '𑼪𑼴',
		cite: read(
			'Sarkar, Corpus of the Inscriptions of Java II (Calcutta, 1972), the copper-plates of Mantyasih I, Saka 829 (907), p. 67, line 19; the text in Roman letters',
			'https://archive.org/details/sarkar-1972-inscriptions-java-ii/page/n38',
			'pirak mā 5'
		),
		note: '“Mā” for māṣa (massa), before the figure: “silver, mā 5”. The plates are in Old Javanese script (Kawi), in which the app writes the syllable; the edition prints it in Roman letters.'
	},
	// R-057
	'X-PLK': {
		symbol: 'gr.',
		cite: read(
			'Najstarsze księgi i rachunki miasta Krakowa (Kraków, 1878), the city’s accounts for 1390, p. 228',
			'https://archive.org/details/najstarszeksiegi12piek/page/n571',
			'Item XX gr. pro X ollis vini datis duci Rathborensi'
		),
		note: 'From grossus, as the city’s accounts wrote it after the figure.'
	},
	// R-057
	'X-DEF': {
		symbol: 'pf.',
		cite: read(
			'Reformation oder Ernewerte Ordnung deß Heyl. Reichs Statt Franckfurt am Mayn (Frankfurt: Götz, 1656), the apothecaries’ prices, p. 91, the heads of the money columns',
			'https://archive.org/details/b33479641/page/n110',
			'Güld. | Kr. | pf.'
		),
		note: 'The city’s price list for its apothecaries gives gulden, kreuzer and pfennigs in columns with these heads: a Loth of linseed cost 2 pf.'
	},
	// R-057
	'X-XLP': {
		symbol: 'l. p.',
		cite: read(
			'Douët d’Arcq, Comptes de l’hôtel des rois de France aux XIVe et XVe siècles (Paris, 1865), the account of 1381, p. 18',
			'https://archive.org/details/comptesdelhtel00douuoft/page/n71',
			'Argent, 144 l. p.'
		),
		note: 'Livre parisis, as the royal household’s clerks wrote it after the figure. “l.” alone could be the livre tournois.'
	},
	// R-057
	'X-ATP': {
		symbol: 'tal.',
		cite: read(
			'Urkundenbuch des Stiftes Klosterneuburg II (Fontes rerum Austriacarum, 2nd section, 28; Vienna, 1868), the abbey’s rent-roll of 1258, p. 143',
			'https://archive.org/details/fontesrerumaustr28stuoft/page/n156',
			'quodlibet servit j tal. michah. et j tal. denar. Georii'
		),
		note: 'From talentum, the Latin for the pound of 240 pfennigs; “tal. denar.” is a pound of pfennigs. Klosterneuburg is just outside Vienna.'
	},
	// R-057
	'X-CZG': {
		symbol: 'gr.',
		cite: read(
			'Archiv český V (Prague, 1862), the land ordinance of 1500 with its Latin version, p. 95',
			'https://archive.org/details/archivesk16nugoog/page/n98',
			'Notarius minorum tabularum XV gr.'
		),
		note: 'From grossus; the Czech text has “gr. č.”, Bohemian groschen, in the same place.'
	},
	// R-057
	'X-HUD': {
		symbol: 'fl.',
		cite: read(
			'Fejérpataky, Magyarországi városok régi számadáskönyvei (Budapest, 1885), the accounts of Besztercebánya for 1386–1399, p. 82',
			'https://archive.org/details/FEJRPATAKYLLszlz.MagyarorszrgiVgrosokRsgiSzmadSsknyvei/page/n97',
			'Peter Capper 10 flor. aur. dedit 5 fl.'
		),
		note: 'From florenus. The town’s clerk wrote “fl.” and “flor.” side by side.'
	},
	// R-057
	'X-XRP': {
		symbol: 'ypp.',
		cite: read(
			'Vojnović, Bratovštine i obrtne korporacije u republici Dubrovačkoj I (Zagreb, 1899), the register of St George’s confraternity at Gruž, 1491, p. 84',
			'https://archive.org/details/bratovtineiobrtn01dubr/page/n127',
			'cum tota sua domo et familia ypp. I'
		),
		note: 'From ypperperus, the perpera’s name in Ragusa’s Latin, before the figure.'
	},
	// R-057
	'X-ITP': {
		symbol: 'lib.',
		cite: read(
			'Bonaini, Statuti inediti della città di Pisa I (Florence, 1854), p. 137, note, from a Pisan will of 31 October 1273',
			'https://archive.org/details/statutiineditid00tusgoog/page/n181',
			'lib. tres den. pis.'
		),
		note: 'From libra: “three lib. of Pisan denari”.'
	},
	// R-057
	'X-BEG': {
		symbol: '℔',
		cite: read(
			'De rekeningen der stad Gent: tijdvak van Philips van Artevelde, 1376–1389 (Ghent, 1893), the city’s accounts for 1380, p. 181',
			'https://archive.org/details/derekeningenders00ghen/page/n200',
			'14 ℔. gro.'
		),
		note: 'The crossed “lb” for the pound, followed in the accounts by “gro.”, for groats, which tells it from the other pounds used in Flanders.'
	},
	// R-057
	'X-XFF': {
		symbol: 'f.',
		cite: read(
			'Ricordanze di Bartolomeo Masi, calderaio fiorentino, dal 1478 al 1526 (Florence, 1906), p. 132, an entry of 1513',
			'https://archive.org/details/ricordanzedibart00masi/page/n167',
			'portò lei detta f. 1 d’oro, l. 2, s. 15 piccioli'
		),
		note: 'A Florentine coppersmith’s own book: florins, then lire and soldi.'
	},
	// R-057
	'X-IDG': {
		symbol: 'ƒ',
		cite: read(
			'Dagh-register gehouden int Casteel Batavia … anno 1677 (Batavia, 1904), 13 January, p. 13',
			'https://archive.org/details/in.gov.ignca.14768/page/n16',
			'samen f 132058:17:11'
		),
		note: 'The florin sign, as the Company’s clerks in Batavia kept their register; the edition prints it as an italic f.'
	},
	// R-057
	'X-BZC': {
		symbol: '£',
		cite: read(
			'The Honduras Almanack for 1829, published by authority of the Legislative Assembly (Belize), p. 113, the costs of a lawsuit',
			'https://archive.org/details/ldpd_8627122_000/page/n122',
			'Venditioni has been issued - - £3 10 10'
		),
		note: 'The settlement counted its currency in pounds, and marked sterling as such: the same almanack has “£1000 Sterling”.'
	},
	// R-057
	'X-ITA': {
		symbol: 'L.',
		cite: read(
			'Raccolta generale delle leggi per lo Stato di Parma, 1848, first half, vol. III (Parma: Tipografia del Governo, 1849), p. 81',
			'https://archive.org/details/bub_gb_XzXDTCmTc14C/page/n82',
			'In somma L. 8000'
		)
	},
	// R-057
	'X-ITC': {
		symbol: 'L.',
		cite: read(
			'Collezione generale delle leggi … per gli Stati Estensi XXXVI (Modena: Soliani, 1857), the customs tariff, p. 12',
			'https://archive.org/details/bub_gb_bYjDgT0VTEYC/page/n13',
			'una multa da Italiane L. 100 alle L. 10000'
		),
		note: 'The duchy’s lira was the Italian lira of Napoleon’s day, at par with the franc.'
	},
	// R-057
	'X-SEM': {
		symbol: 'marc.',
		cite: read(
			'Svenskt Diplomatarium II (Stockholm, 1837), no. 1032, the debts owed to Uppsala cathedral in 1291, p. 105',
			'https://archive.org/details/svensktdiplomat01swegoog/page/n118',
			'Jtem Rangnualdus in pusetrum .IIII. Marc. den. pro annona'
		),
		note: 'From marca; “marc. den.”, marks of pennies, is the mark penningar.'
	},
	// R-057
	'X-BRA': {
		symbol: '@',
		cite: read(
			'Documentos para a História do Açúcar II: Engenho Sergipe do Conde, Livro de contas (1622–1653) (Rio de Janeiro: Instituto do Açúcar e do Álcool, 1956), sales of white sugar in 1622–23, p. 13',
			'https://archive.org/details/histacucarvol2eng/page/n38',
			'It. por quinze cx.as com 250 @ de Br.co a fran.co dias Vianna a 720 rs'
		),
		note: 'The sign of the arroba, in the account books of a sugar mill in Bahia: “fifteen chests with 250 arrobas of white … at 720 réis”, which the margin counts as 180,000 réis. Read in a printed transcription; the manuscript’s own shape wasn’t seen.'
	},
	// R-057
	'X-DEO': {
		symbol: 'd.',
		cite: read(
			'Laurent, Aachener Stadtrechnungen aus dem XIV. Jahrhundert (Aachen, 1866), p. 15, note, from the city’s accounts for 1344',
			'https://archive.org/details/bub_gb_y1kOAQAAIAAJ/page/n24',
			'33 s. 3 d.'
		),
		note: 'From denarius, the pfennig’s name in Latin accounts.'
	},
	// R-057
	'X-NFC': {
		symbol: 'qtl.',
		cite: read(
			'The Newfoundland Almanac for 1891 (St. John’s: W. J. Herder), the tariff of 1890, p. 96',
			'https://archive.org/details/cihm_37045/page/n101',
			'Fish, namely: codfish and haddock (save as hereinafter exempt)—the qtl. of 112 lb'
		),
		note: 'Short for quintal, the weight by which the colony counted dried fish.'
	},
	// R-057
	'X-XIS': {
		symbol: '𐨯',
		cite: read(
			'Marshall, Taxila I (reprint, Varanasi: Bhartiya, 1975), p. 188: a silver saucer from Sirkap with the name of Aśpavarma, commander under Azes II and Gondophares',
			'https://archive.org/details/dli.ministry.27295/page/n206',
			'Aśpavarmasa strategasa sa 10. 1. dra 2. o. 2'
		),
		also: read(
			'Konow, Kharoshthī Inscriptions (Corpus Inscriptionum Indicarum II.1, 1929), p. 98 and plate XIX, no. 3: a silver plate from Sirkap, photographed',
			'https://archive.org/details/jine_corpus-inscriptionum-indicarum-vol-2-part-1-kharoshthi-inscriptions-excludi/page/n267',
			'Then follows sya 20 dra 1. There can hardly be any doubt that sya and dra are abbreviations of satera, drakhma'
		),
		note: 'The Kharosthi letter sa, for satera, the Greek stater: “11 staters, 2 drachms, 2 obols”. Marshall takes the stater as “the current silverpiece containing about 148 grains” (p. 157), the tetradrachm; John Allan thought the figures were weights, in Parthian tetradrachms. The photograph of the second plate shows the letter, with a small curl at its foot that the font’s lacks.'
	},
	// R-057
	'X-ESN': {
		symbol: 'd.',
		cite: read(
			'Brutails, Documents des archives de la Chambre des comptes de Navarre (Paris: Bouillon, 1890), p. 100: the king’s receipts in Lower Navarre, 1365',
			'https://archive.org/details/documentsdesarch00brut/page/n145',
			'Summa parcium: XV d. carlines blancos, que valen a morlanes XII d. ob.'
		),
		note: 'Short for dineros, in the kingdom’s own accounts: 15 pennies of white carlines, Navarre’s coin, worth 12½ of Morlaàs.'
	},
	// R-057
	'X-RUK': {
		symbol: 'грⷡн',
		cite: read(
			'Янин, Зализняк, Гиппиус, Новгородские грамоты на бересте (из раскопок 1997–2000 гг.), XI (Moscow: Русские словари, 2004), pp. 142–143: wooden seal no. 19, from a sack of tribute, Novgorod, about 1075–1125',
			'https://archive.org/details/novgorod-letters-on-birch-bark/NGB-11/page/n143',
			'Оустье Вагы. Мецьниць мѣхъ – 3 гр(и)в(ь)н(ы).'
		),
		also: read(
			'Янин, Зализняк, Новгородские грамоты на бересте (из раскопок 1990–1996 гг.), X (Moscow: Русские словари, 2000), pp. 10–11: birch-bark letter no. 710, about 1160–1200',
			'https://archive.org/details/novgorod-letters-on-birch-bark/NGB-10/page/n11',
			'гр(и)в(ь)нѣ серебра а 10 гр(и)в(ь)нъ кꙋнами'
		),
		note: 'Short for гривна, with its в written above the line and the rest left out. The seal reads “Mouth of the Vaga. The collector’s sack: 3 grivnas”; brackets mark the letters left out. The letter shortens both moneys alike, the grivna of silver and the grivna of kuna.'
	},
	// R-057
	'X-RUG': {
		symbol: 'грⷡн',
		cite: read(
			'Янин, Зализняк, Гиппиус, Новгородские грамоты на бересте (из раскопок 1997–2000 гг.), XI (Moscow: Русские словари, 2004), pp. 142–143: wooden seal no. 19, from a sack of tribute, Novgorod, about 1075–1125',
			'https://archive.org/details/novgorod-letters-on-birch-bark/NGB-11/page/n143',
			'Оустье Вагы. Мецьниць мѣхъ – 3 гр(и)в(ь)н(ы).'
		),
		also: read(
			'Янин, Зализняк, Новгородские грамоты на бересте (из раскопок 1990–1996 гг.), X (Moscow: Русские словари, 2000), pp. 10–11: birch-bark letter no. 710, about 1160–1200',
			'https://archive.org/details/novgorod-letters-on-birch-bark/NGB-10/page/n11',
			'гр(и)в(ь)нѣ серебра а 10 гр(и)в(ь)нъ кꙋнами'
		),
		note: 'Short for гривна, with its в written above the line and the rest left out. The seal doesn’t say which grivna it counts, but the letter shortens both alike, the grivna of silver and the grivna of kuna.'
	},
	// R-057
	'X-INJ': {
		symbol: 'Rs.',
		cite: read(
			'Logan, Report on the Financial Condition of the Kashmir State (Government Central Press, 1891), p. 59: the money in the Riasi treasury',
			'https://archive.org/details/reportonfinancia00loga/page/n68',
			'Old Chilki Rs. 17,95,626-8-0 equal to British'
		),
		note: 'From the count of the state’s own treasuries, six years before the coin was called in. The report was written at Srinagar by an official of British India.'
	},
	// R-057
	'X-ITU': {
		symbol: 'L.',
		cite: read(
			'Mazzarosa, Le pratiche della campagna lucchese (Lucca: Giusti, 1841), p. 43',
			'https://archive.org/details/bub_gb_PmwRehC5DTUC/page/n45',
			'la perdita fatta in istabili per L. 693,900'
		),
		note: 'In Luccan lire: the author’s note says he uses Lucca’s own money, 100 lire being 75 francs.'
	},
	// R-057
	'X-IDV': {
		symbol: 'Rop.',
		cite: read(
			'Java Government Gazette (Batavia), 3 June 1815, p. 1: hymn books for sale',
			'https://archive.org/details/ddd_011023212_mpeg21',
			'Een klein Exemplaar, .. Rop. 5'
		),
		note: 'Short for ropyen, rupees; the same page has “Java Rupees” in English. The books were to be paid for in paper money. In English the Gazette also prints “Rs.” (21 January 1815), and the Bataviasche Courant of 7 September 1816 has the word in full, “2½ Ropy”.'
	},
	// R-057
	'X-XTB': {
		symbol: 'ཊམ',
		cite: read(
			'Government of Tibet, 50-tam note, 1659 of the Tibetan era (1913), front; photograph on Wikimedia Commons (CC BY-SA 3.0)',
			'https://commons.wikimedia.org/wiki/File:50_tam_face.jpg',
			'ཊམ ལྔ་བཅུ'
		),
		note: '“Tam”, the short name of the tangka, from the note’s corners: tam above, fifty below.'
	},
	// R-057
	'X-XTS': {
		symbol: 'སྲང',
		cite: read(
			'Government of Tibet, 100-srang note, undated, front; photograph on Wikimedia Commons (CC BY-SA 3.0)',
			'https://commons.wikimedia.org/wiki/File:100_tam_srang_face.jpg',
			'ཤོག་དངུལ་སྲང་བརྒྱ་ཐམ་པ'
		),
		note: 'The unit’s name on its note, “paper money, one hundred srang”. No shorter sign was found.'
	},
	// R-057
	MVP: {
		symbol: 'ރުފިޔާ',
		cite: read(
			'Maldivian State, 2-rupee note, 1379 AH (1960), in the National Museum, Malé; photograph on Wikimedia Commons (CC BY-SA 4.0)',
			'https://commons.wikimedia.org/wiki/File:Male%27_National_Museum_Innen_Geld_3.jpg',
			'ދެ ރުފިޔާ'
		),
		note: 'The unit’s name in Dhivehi, “rufiyaa”, from the note. It names the rupee and today’s rufiyaa alike. No shorter sign was found.'
	},
	// R-057
	'X-RUN': {
		symbol: 'руб.',
		cite: read(
			'Northern Russia, 10-rouble note, 1918, front (British Museum, CIB.17566)',
			'https://www.britishmuseum.org/collection/object/C_CIB-17566',
			'ПО КУРСУ 40 РУБ. = 1 ФУНТУ СТЕРЛИНГОВЪ'
		),
		note: 'From the note’s own promise to change it at 40 roubles to the pound, printed in capitals.'
	},
	// R-057
	'X-SOL': {
		symbol: 'L.',
		cite: read(
			'Italian Somaliland, 10-lire coin, 1925, reverse (Museo della Zecca di Roma)',
			'https://www.museozecca.ipzs.it/collezione/monete/dettaglio.html?monetaId=735&vetrinaId=14',
			'L. 10'
		)
	},
	// R-057
	'X-ZAT': {
		symbol: '£',
		cite: read(
			'Zuid-Afrikaansche Republiek, one-pound note, Pretoria, 1872 (Scott Balson, tokencoins.com)',
			'https://www.tokencoins.com/zar01.htm',
			'£1'
		)
	},
	// R-057
	'X-YUL': {
		symbol: 'L.',
		cite: read(
			'Yugoslav Military Government, Free Territory of Trieste, 100-lira stamp for 1 May 1948; picture on Wikimedia Commons',
			'https://commons.wikimedia.org/wiki/File:StampTrieste_B1948Michel1I.JPG',
			'100 L.'
		),
		note: 'From the zone’s own stamp. Its notes write “LIRE”.'
	},
	// R-057
	'X-CHR': {
		symbol: 'fr.',
		cite: read(
			'Notice sur le Jardin botanique de Genève (Geneva: Ch. Gruaz, 1845), p. 24',
			'https://archive.org/details/noticesurlejard00candgoog/page/n28',
			'55,000 florins (25,384 fr. 60 c.)'
		),
		note: 'Printed in Geneva in the franc’s own years. The coin itself says “5 FRANCS”.'
	},
	// R-057
	'X-MNZ': {
		symbol: '$',
		cite: read(
			'Mongolia, 1-dollar postage stamp, 1924; picture on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:Mongolia_1924_1$.jpg',
			'$1 ONE DOLLAR'
		),
		note: 'The sign on Mongolia’s own first stamps. Its dollar notes of 1921 write only the word, and were printed but never issued.'
	},
	// R-057
	'X-JPS': {
		symbol: '石',
		cite: read(
			'寛政武鑑 (Kansei Bukan), a directory of the daimyo, Edo, Kansei era (1789–1801), National Diet Library, image 20, the lord of Tsuyama; on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:NDL2539466_%E5%AF%9B%E6%94%BF%E6%AD%A6%E9%91%91.pdf',
			'五万石'
		),
		note: 'The koku, a measure of rice. Here it counts the rated yield of a lord’s domain; stipends were counted in the same unit.'
	},
	// R-057
	'X-KRC': {
		symbol: '匹',
		cite: read(
			'高麗史 (Goryeosa), vol. 79, 食貨二, 貨幣, a proposal of 1356; text on Wikisource',
			'https://zh.wikisource.org/wiki/高麗史/卷七十九',
			'今銀一兩，其直八匹'
		),
		note: 'The bolt, as the proposal prices silver in it: “one liang of silver is now worth eight bolts”. Read in a modern copy of the text, not on a page of the time.'
	},
	// R-057
	'X-XSK': {
		symbol: '匹',
		cite: read(
			'韓愈 (Han Yu), 論變鹽法事宜狀 (822), a memorial on the salt laws; text on Wikisource',
			'https://zh.wikisource.org/wiki/論變鹽法事宜狀',
			'今絹一匹，直錢八百'
		),
		note: 'The bolt, as the memorial prices it: “a bolt of silk is now worth 800 cash”. Read in a modern copy of the text, not on a page of the time.'
	},
	// R-057
	'X-BBS': {
		symbol: 'lb.',
		cite: read(
			'Acts of Assembly, passed in the Island of Barbadoes, from 1648, to 1718 (1732), abridgment, p. 452',
			'https://archive.org/details/bim_eighteenth-century_acts-of-assembly-passed_barbados_1732/page/n467',
			'on Penalty of 1000 lb. of Sugar'
		),
		note: 'Pounds of sugar. The converter’s unit is 100 of them.'
	},
	// R-057
	'X-AGS': {
		symbol: 'lb.',
		cite: read(
			'Acts of Assembly, passed in the Charibbee Leeward Islands, from 1690, to 1730 (1734), table of the general acts, under “Ministers”',
			'https://archive.org/details/bim_eighteenth-century_acts-of-assembly-passed_leeward-islands_1734/page/n42',
			'16,000 lb. of Sugar Annually'
		),
		note: 'Pounds of sugar. The converter’s unit is 100 of them.'
	},
	'X-AZR': {
		symbol: 'р.',
		cite: read(
			'Азербайджанъ (Baku), no. 65, 28 March 1919, p. 1 (National Parliamentary Library of Georgia)',
			'https://dspace.nplg.gov.ge/handle/1234/618680',
			'55 р.'
		),
		note: 'From the newspaper’s own prices, in Russian. The notes write рублей in full, and منات (manat) in Azerbaijani.'
	},
	'X-AMS': {
		symbol: 'ռուբլի',
		cite: read(
			'Armenian Soviet Socialist Republic, 5,000-rouble note, 1921; photograph on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:1921_Soviet_Armenia_5000_Rubles_a.jpg',
			'ՀԻՆԳ ՀԱԶԱՐ ՌՈՒԲԼԻ'
		),
		note: 'The unit’s name in Armenian, from the note. No shorter sign was found.'
	},
	'X-AMR': {
		symbol: 'ՐԲ',
		cite: read(
			'Republic of Armenia, 25-rouble postage stamp, 1920; picture on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:Stamp_of_Armenia_-_1920_-_Colnect_620406_-_Mount_Ararat.jpeg',
			'ՐԲ'
		),
		note: 'Short for the Armenian word for rouble. The stamp has it in a circle, with “25R” below. The notes write the word in full.'
	},
	'X-XTU': {
		symbol: 'akşa',
		cite: tuva(216, 'ON AKŞA'),
		note: 'The word on the note of 10 akşa of 1940 (“ON AKŞA”), as photographed in the article. No shorter sign was found.'
	},
	'X-VNT': {
		symbol: 'đ',
		cite: nguyenHuy(21, 'Hai trăm đồng (200đ)'),
		note: 'From decree 37/SL of 15 March 1950, as a historian quotes it.'
	},
	// R-171
	'X-CNC': {
		symbol: 'G.U.',
		cite: cyb1939(30, 'Import duty G.U.'),
		note: 'As the customs’ revenue is printed in English. “C.G.U.” is as common. The notes themselves say 關金.'
	},
	'X-CNE': {
		symbol: '圓',
		cite: read(
			'金圓券發行辦法 (regulations for the issue of gold yuan notes), article 5, Presidential Gazette no. 80, 20 August 1948, as shown by the National Archives Administration (Taiwan)',
			'https://www.archives.gov.tw/tw/arctw/69-2018.html',
			'東北流通券以叁拾萬圓折合金圓壹圓'
		)
	},
	'X-JPB': {
		symbol: '¥',
		cite: RYUKYU_MISSION(
			"There existed a sizeable black market for MPC's which was paying around ¥140 for each $1 military certificate."
		),
		note: 'As the American administration wrote it. Its laws say “Type ‘B’ yen” in full.'
	},
	'X-MUL': {
		symbol: 'livres',
		cite: unienville(357, 'que pour 3 livres 12 sous'),
		note: 'The word, as the colony’s archivist wrote it. No shorter sign has been found in the islands’ own writing.'
	},
	'X-IDB': {
		symbol: 'IB Rp.',
		cite: IRIAN_1970,
		note: 'As the decree of 1970 writes it; that of 1971 has “IBRp”.'
	},
	'X-IDK': {
		symbol: 'KR Rp.',
		cite: gelora(227, 'disingkat KR Rp.')
	},
	// R-162
	'X-MDK': {
		symbol: 'руб.',
		cite: book('prb-vestnik-20-2001', 24, 'с 5,35 млн. руб. до 5,4 млн. руб. за доллар США')
	},
	'X-MDR': {
		symbol: 'руб.',
		cite: book('prb-vestnik-32-2002', 8, 'с 5,8237 руб. до 5,8125 руб.'),
		note: 'Short for roubles. The Transnistrian Republican Bank approved a sign of its own on 31 May 2012, a П and a Р joined with a double stroke, which Unicode doesn’t have.'
	},
	// R-165
	'X-SOH': {
		symbol: 'Sl.Sh',
		cite: book('sl-figures-2010', 18, 'Sl.Sh Revenue and Expenditure'),
		note: 'Short for Somaliland shillings. The same ministry also writes Sh.Sl.'
	},
	// R-059
	'X-XEP': {
		symbol: 'đ.',
		cite: read(
			'The Great Roll of the Pipe for the Seventeenth Year of the Reign of King Henry the Second, A.D. 1170–1171 (Pipe Roll Society, vol. 16, 1893), p. 31, Lancaster: a printed edition of the manuscript roll that keeps its abbreviations',
			'https://archive.org/details/piperollsociety16pipeuoft/page/n50',
			'In tħro .lxvi. li. 7 .xiii. s̃. 7 .iiii. đ.'
		),
		note: 'Short for denarii, with a stroke through the d for the letters left out. Read in a printed edition of the exchequer’s roll of 1170–71, not in the manuscript; this one roll stands for the whole period, 765–1208.'
	},
	// R-057
	ECV: {
		symbol: 'UVC',
		cite: read(
			'Leonardo Suárez Giordano, “La unidad de valor constante (UVC)”, Ecuador Debate 31 (Quito: Centro Andino de Acción Popular, 1994), p. 166',
			'https://repositorio.flacsoandes.edu.ec/bitstream/10469/6613/1/RFLACSO-ED31-11-Suarez.pdf',
			'el monto mínimo de capacitación en UVC es de 100 UVC, o sea, cerca de S/.1.100.000 en la actualidad (octubre de 1993)'
		)
	},
	// R-057
	'X-TZS': {
		symbol: 'ريال',
		cite: read(
			'Sultan Barghash of Zanzibar, one-ryal coin, 1299 AH (1882), reverse; photograph by Leopold.verbist on Wikimedia Commons (CC BY-SA 4.0)',
			'https://commons.wikimedia.org/wiki/File:1ryal1299Zanzibar.jpg',
			'ريال سكة سعيدية عام ١٢٩٩'
		),
		note: 'The coin names itself: “ryal, Saʿīdī coinage, year 1299”.'
	},
	'X-UAO': {
		symbol: 'KARBOWANEZ',
		cite: read(
			'Zentralnotenbank Ukraine, 100-karbovanets note, Rowno, 10 March 1942, front; photograph on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:100Karbowanez-1942_a.jpg',
			'HUNDERT KARBOWANEZ'
		),
		note: 'The occupation bank’s own spelling, in capitals as printed.'
	},
	GQE: {
		symbol: 'EKUELE',
		cite: read(
			'República de Guinea Ecuatorial, 1, 5 and 10 ekuele coins, 1975; photograph by Faerie ixi on Wikimedia Commons (CC BY-SA 4.0)',
			'https://commons.wikimedia.org/wiki/File:Coins_of_the_Equatorial_Guinean_Ekwele.jpg',
			'10 EKUELE'
		),
		note: 'The coins’ own spelling, in capitals as struck.'
	},
	// R-057
	'X-PLF': {
		symbol: 'M',
		cite: read(
			'Senat der Freien Stadt Danzig, Notgeldschein der Stadtgemeinde Danzig, 100 Mark, 31 October 1922, front; National Museum of American History photograph on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:DAN-13-Danzig-100_Mark_(1922).jpg',
			'100 M'
		),
		note: 'The corner numerals set the letter M under the amount; the text says “hundert Mark”.'
	},
	'X-MMJ': {
		symbol: 'RUPEE',
		cite: read(
			'The Japanese Government, one-rupee note for Burma, 1942, front; National Museum of American History photograph on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:BUR-14-Burma-Japanese_Occupation-One_Rupee_ND_(1942).jpg',
			'ONE RUPEE'
		),
		note: 'The note’s own name for the unit, in capitals as printed; the notes carry no shorter sign.'
	},
	// R-057
	MDC: {
		symbol: 'CUPON',
		cite: read(
			'Banca Naţională a Moldovei, 200-cupon note, 1992, front; photograph on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:200_cupon._Moldova,_1992_a.jpg',
			'CUPON 200'
		),
		note: 'The note’s own name for the unit, in capitals as printed.'
	},
	TMM: {
		symbol: 'm',
		cite: read(
			'Turkmenistan, 3-manat postage stamp, 1994; picture on Wikimedia Commons',
			'https://commons.wikimedia.org/wiki/File:Stamps_of_Turkmenistan,_1994_-_Repetek_institute.jpg',
			'3 m'
		),
		also: read(
			'Turkmenistan, 5,000-manat postage stamp, 2001; picture on Wikimedia Commons',
			'https://commons.wikimedia.org/wiki/File:Turkmenistan_miniature_sheet_2001.jpg',
			'5000m'
		),
		note: 'The post’s short form. The notes write “manat” in full.'
	},
	TJR: {
		symbol: 'рубл',
		cite: read(
			'Бонки миллии Ҷумҳурии Тоҷикистон, 100-ruble note, 1994, front; photograph on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:TajikistanP6-100Rubl-1994_f-donated.jpg',
			'Сад рубл'
		),
		note: 'The Tajik form of the word, as the note writes it: “sad rubl”, a hundred rubles.'
	},
	// R-057
	'X-CNK': {
		symbol: '關平',
		cite: read(
			'China, Maritime Customs, Returns of Trade and Trade Reports, 1915, vol. 5 (Shanghai), Tatungkow, articles imported, the classifier column',
			'https://archive.org/details/returnsoftrade1915chin/page/n268',
			'值關平 Value, Hk.Tls.'
		),
		note: 'Guanping, the customs tael, in the Chinese column; the English beside it abbreviates “Hk.Tls.”'
	},
	'X-CWG': {
		symbol: 'ƒ',
		cite: read(
			'Rekenboek pa muchanan di Curacao (Curaçao: Imprenta de la Libreria, 1882), a school sum, image 15',
			'https://archive.org/details/UNIVERSITEITLEIDEN-DIG-386113/page/n15',
			'na carpinter f 158, na verfdoor f 98, na smid f 28'
		),
		also: [
			read(
				'De Curaçaosche Courant (Willemstad), 6 March 1869, image 1',
				'https://archive.org/details/KB-DIG-CURACAOSCHE-COURANT-1869-03-06/page/n1',
				'twaalfduizend realen (ƒ 1500)'
			),
			read(
				'Amigoe di Curaçao, no. 353, Willemstad, 4 October 1890, the subscription price in the masthead',
				'https://archive.org/details/AMIGOE-1890-10-04/page/n0',
				'Abonnementsprijs voor Curaçao, Bonaire en Aruba per drie maanden fl. 2.— met vooruitbetaling.'
			),
			read(
				'Amigoe di Curaçao (Willemstad), 22 November 1884, p. 4',
				'https://archive.org/details/AMIGOE-1884-11-22/page/n3',
				'HOOI frescoe di mihoor kwalidad na ƒ 4.— pa baal di 50 k. g.'
			)
		],
		note: 'The Amigoe wrote “fl.” from 1890 to 1908.'
	},
	// R-057
	MXV: {
		symbol: 'UDI',
		cite: read(
			'Banco de México, “Procedimiento para el cálculo y publicación del valor en moneda nacional de la Unidad de Inversión”, Diario Oficial de la Federación, 4 April 1995; with the decree of 1 April 1995, in the federal legal order’s copy',
			'https://www.ordenjuridico.gob.mx/Federal/OA/BM/Decretos/DECRETO%20POR%20EL%20QUE%20SE%20ESTABLECEN%20LAS%20OBLIGACIONES.pdf',
			'las variaciones de valor de la Unidad de Inversión (UDI) deben corresponder a las del Indice Nacional de Precios al Consumidor (INPC)'
		),
		also: read(
			'Comisión Nacional Bancaria, Circular 1234, 24 April 1995, on restructuring loans; the bankers’ association’s copy',
			'https://www.abm.org.mx/legislacion-y-regulacion/juridico/cnbv/circulares/Circular1234.pdf',
			'Disposiciones aplicables a las reestructuraciones de créditos en Unidades de Inversión (UDIS)'
		),
		note: 'The law writes the acronym after the name; plural “UDIS”.'
	},
	UYI: {
		symbol: 'UI',
		cite: read(
			'Ley N° 17.761, “Creación de la Unidad Indexada (UI)”, 12 May 2004, article 1, in IMPO, the official printer’s register of laws',
			'https://www.impo.com.uy/bases/leyes/17761-2004',
			'Créase la Unidad Indexada (UI) la que tendrá un valor de $ 1,2841'
		)
	},
	UYW: {
		symbol: 'UP',
		cite: read(
			'Ley N° 19.608, “Creación de la Unidad Previsional (UP)”, 13 April 2018, article 1, in IMPO, the official printer’s register of laws',
			'https://www.impo.com.uy/bases/leyes/19608-2018',
			'Créase la Unidad Previsional (UP) la que tendrá un valor inicial de $ 1,00'
		)
	},
	'X-BRU': {
		symbol: 'URV',
		cite: read(
			'Lei nº 8.880, 27 May 1994, article 1, as first published (Diário Oficial da União, 28 May 1994), in the Chamber of Deputies’ legislation database',
			'https://www2.camara.leg.br/legin/fed/lei/1994/lei-8880-27-maio-1994-372593-publicacaooriginal-1-pl.html',
			'Fica instituída a Unidade Real de Valor (URV), dotada de curso legal para servir exclusivamente como padrão de valor monetário'
		)
	},
	'X-COA': {
		symbol: 'UPAC',
		cite: read(
			'Decreto 1222 of 16 June 1976, article 18, printed in the Revista del Banco de la República 49, no. 584 (June 1976), p. 719',
			'https://publicaciones.banrepcultural.org/index.php/banrep/article/view/17118',
			'La cuantía de los contratos y títulos en unidades de poder adquisitivo constante (UPAC)'
		),
		also: read(
			'Revista del Banco de la República 47, no. 558 (April 1974), the heading over Decreto 120 of 28 January 1974',
			'https://publicaciones.banrepcultural.org/index.php/banrep/article/view/17211',
			'UPAC: Es deducible el mayor valor pagado por concepto del reajuste'
		)
	},
	// R-057
	'X-SAH': {
		symbol: 'ريال',
		cite: read(
			'القبلة (al-Qibla), the Hashemite government’s newspaper, no. 51, Mecca, 15 Rabīʿ II 1335 (7 February 1917), printed at the Amīriyya press, Shiʿb Jiyād; the subscription price in the masthead',
			'https://archive.org/details/AlqiblaNewspaper_051/page/n0',
			'قيمة الاشتراك ريال مجيدي ونصف في الحجاز'
		),
		note: 'The word itself, “riyal”; here the majidi riyal, the Hejaz’s coin before the kingdom struck its own.'
	},
	'X-XWA': {
		symbol: '$',
		cite: read(
			'Annual Report of the Public Health Department of the City of Port-of-Spain for 1937 (Port of Spain: Government Printing Office), on the Gonzales Place workers’ homes',
			'https://archive.org/details/b31487427/page/n21',
			'at a cost of $64,531.67'
		)
	},
	// R-057
	'X-SBP': {
		symbol: '£',
		cite: read(
			'Colonial Reports—Annual: British Solomon Islands Protectorate, report for 1938 (London: HMSO, 1939), p. 9, the import and export table',
			'https://archive.org/details/colonial-reports-1938-1908/page/n17',
			'Imports. £ 150,163'
		),
		note: 'The sign heads the column of amounts.'
	},
	'X-PMF': {
		symbol: 'fr.',
		cite: read(
			'Exposition coloniale internationale de Paris, Guadeloupe, Guyane, Martinique, Saint-Pierre et Miquelon (Paris, 1931); the part on Saint-Pierre et Miquelon “par l’Administration locale”, the harbour tariffs',
			'https://archive.org/details/ExpositionColoniale1831/page/n263',
			'appliqué avec un maximum de 1 000 fr. quelle que soit la jauge'
		),
		note: 'After the amount; the same part also writes “francs” in full.'
	},
	// R-057
	'X-EGM': {
		symbol: 'دينار',
		cite: read(
			'Cambridge University Library, T-S Ar.42.171 recto: a record for the Ayyubid emir Bahāʾ al-Dīn Qarāqūsh of gold handed over at Manūf al-ʿUlyā, Egypt, Rabīʿ II 595 AH (February 1199), line 9, read on the image with Geoffrey Khan’s transcription (Princeton Geniza Project, document 8293)',
			'https://cudl.lib.cam.ac.uk/view/MS-TS-AR-00042-00171/1',
			'واخرجت منها ذهبا عدده مائة وسبعين دينارا'
		),
		note: 'The word itself, after the number: “a hundred and seventy dinars”. No shorter sign was found.'
	},
	// R-057
	'X-EGF': {
		symbol: 'دينار',
		cite: read(
			'Cambridge University Library, T-S Misc.22.280 verso: a receipt for land tax (kharāj), Egypt, 4 Shaʿbān 438 AH (3 February 1047), line 5, read on the image with Geoffrey Khan’s transcription (Princeton Geniza Project, document 35282)',
			'https://cudl.lib.cam.ac.uk/view/MS-TS-MISC-00022-00280/2',
			'ومبلغه من العين اثنا عشر دينارا'
		),
		note: 'The word itself, after the number: “twelve dinars”. No shorter sign was found.'
	},
	// R-057
	'X-EGD': {
		symbol: '𐅂',
		cite: read(
			'SB XIV 11965 (Inv. Sorb. 2393), an account for rearing five calves, Ghoran in the Arsinoite nome, about 232 BCE; photograph by the Institut de papyrologie, Sorbonne Université, on Nakala (CC BY 4.0), line 11',
			'https://nakala.fr/10.34847/nkl.ff9f57xu#54c53ec947717bc5165bd9db9bf5f14d5d177a06',
			'ΧΡΟΝΟΝ 𐅂 ΚΔ'
		),
		also: read(
			'The Unicode Standard, code chart “Ancient Greek Numbers” (U+10140–1018F)',
			'https://www.unicode.org/charts/PDF/U10140.pdf',
			'10142 𐅂 GREEK ACROPHONIC ATTIC ONE DRACHMA'
		),
		note: 'The papyrus writes the sign as ⊢ before the number: ΚΔ, 24 drachmas. The quote gives the letters as written, in capitals, without accents; the edition prints “(δραχμαὶ) κδ”.'
	},
	// R-057
	'X-KRJ': {
		symbol: '兩',
		cite: read(
			'官報 (Kwanbo), the Korean government gazette, a court judgment of 建陽元年 (1896); in Asea Munhwasa’s photographic facsimile, vol. 5, image 24',
			'https://archive.org/details/aseamunhwasa_kwanbo_v_5_1910/page/n24',
			'僧錢八千五百兩을計索'
		),
		note: 'The character itself, after the amount.'
	},
	// R-057
	'X-ETM': {
		symbol: 'ብር',
		cite: read(
			'ኅሩይ ወልደ ሥላሴ (Heruy Wolde Selassie), ማኅደረ ብርሃን ሀገረ ጃፓን (Addis Ababa: Goha Tsibah press, 1924 in the Ethiopian calendar, 1931–32), the yen’s value; image 58',
			'https://archive.org/details/haile-selassie-visit-to-japan/page/n58',
			'አንዱ ፡ ዬን ፡ በዛሬው ፡ ምንዛሬ ፡ ፪ ብር ፡ ተኩል'
		),
		note: 'The word itself, after the amount: no shorter sign was found.'
	},
	// R-057
	'X-VNQ': {
		symbol: 'q.',
		cite: read(
			'Bổn dạy phép toán (Éléments d’arithmétique), second edition (Tân Định: Imprimerie de la Mission, 1885), exercise 15; image 36',
			'https://archive.org/details/bon-day-phep-toan_202509/page/n36',
			'2 người ăn 168 quan tiền công; còn 3 người kia ăn hết 223 q.'
		),
		note: 'For “quan”, after the amount.'
	},
	// R-057
	'X-OTK': {
		symbol: 'غروش',
		cite: read(
			'تقویم وقایع (Takvim-i Vekayi), the Ottoman official gazette, no. 1 (Istanbul, 1247 AH, 1831), introduction, the yearly subscription; image 0',
			'https://archive.org/details/Takvim-i-Vekayi48-56/01-1247/page/n0',
			'ییلده بردفعه یوز یکرمی غروش'
		),
		note: 'The word itself, “guruş”: no shorter sign was found.'
	},
	// R-057
	'X-KRW': {
		symbol: '圓',
		cite: read(
			'少年 (Seoul: 新文館), vol. 1 no. 1, November 1908, inside cover, the price list; image 1',
			'https://archive.org/details/sonyeon-1-1-1908.11.01/page/n1',
			'一圓五十錢'
		)
	},
	// R-057
	'X-TXD': {
		symbol: '$',
		cite: read(
			'The Treasurer of the Republic of Texas, a draft signed by the Auditor (Houston, 27 May 1837), front',
			'https://commons.wikimedia.org/wiki/File:Republic_of_Texas_$20.00_(twenty_dollars)_audited_draft_(8518746941).jpg',
			'$ 20,00'
		)
	},
	'X-CAL': {
		symbol: 'liv.',
		cite: read(
			'Edits, Ordonnances Royaux, Déclarations et Arrêts du Conseil d’Etat du Roi, concernant le Bas-Canada, vol. 1 (Quebec, 1803), a gift of the King; image 24',
			'https://archive.org/details/McGillLibrary-rbsc_lc_concernant-le-bas-canada_lande00250-v1-16538/page/n24',
			'la somme de 3000 liv. par an, à prendre sur son Domaine de la Nouvelle France'
		)
	},
	'X-RUS': {
		symbol: 'руб.',
		cite: read(
			'Труды 1-го съезда бухгалтеров Сибирских кооперативных союзов (Novonikolaevsk, 1919), members’ shares; image 87',
			'https://archive.org/details/trudy1gosezdabuhgalterovsibirskihkoope97/page/n87',
			'около 14 руб.'
		)
	},
	'X-IRT': {
		symbol: 'تومان',
		cite: read(
			'Laws passed by the National Consultative Assembly of Iran in its first four terms, 1906–1923, a penalty; image 396',
			'https://archive.org/details/ldpd_in00033985292_002/page/n396',
			'از ده تومان الی هزار تومان'
		),
		note: 'The word itself: no shorter sign was found.'
	},
	// R-057
	'X-ITH': {
		symbol: 'L.',
		cite: read(
			'Giornale di Roma, July 1868, a legal notice; image 7',
			'https://archive.org/details/giornale-di-roma-1868-07-images/page/n7',
			'pari a L. 439 03 8'
		)
	},
	'X-ITR': {
		symbol: 'sc.',
		cite: read(
			'Raccolta delle leggi e disposizioni di pubblica amministrazione nello Stato Pontificio (Rome, 1840), a prize; image 42',
			'https://archive.org/details/bub_gb_hk_yh7bxcXoC/page/n42',
			'un premio di sc.3 per ogni cantajo'
		)
	},
	'X-ITV': {
		symbol: 'A. L.',
		cite: read(
			'Gazzetta Uffiziale di Venezia, November 1857, a gift to charity; image 5',
			'https://archive.org/details/GUV1857-11/page/n5',
			'sulla Cassa di risparmio in Pavia, A. L. 8000.'
		),
		note: 'For “austriache lire”. The same gazette more often prints “austr. L.”, and an engineer’s reply of 1841 has “L. A.”.'
	},
	'X-MTS': {
		symbol: 'Sc.',
		cite: read(
			'Malta’s salaries on 1 January 1816, in the Malta papers printed for Parliament, 1802–1854; image 193',
			'https://archive.org/details/gibraltar-and-malta-miscellaneous-papers_1802-1854/page/n193',
			'2 Clerks, at Sc. 1,080 each'
		),
		also: read(
			'George Mitrovich, The Cause of the People of Malta (London, 1836), a merchants’ letter; image 56',
			'https://archive.org/details/causepeoplemalt00mitrgoog/page/n56',
			'duty of Sc. 3. 7. 4. to Sc. 3. 10. 16. of Malta'
		),
		note: 'Both were printed in London after the scudo had given way to sterling; the first copies a return from Malta.'
	},
	'X-ESR': {
		symbol: 'rs.',
		cite: read(
			'Gaceta de Madrid, 12 January 1828, a sum turned into reales; image 24',
			'https://archive.org/details/bub_gb_88CcexDIPxkC/page/n24',
			'esto es, unos 46.545,600 rs.'
		),
		also: [
			read(
				'Boletín Oficial de la provincia de Soria, 16 January 1843, its subscription price; front page',
				'https://archive.org/details/BoletinOficialProvinciaSoria_18430116/page/n0',
				'Precio de suscripcion, 5 rs. al mes'
			),
			read(
				'Vocabulario de todas las voces que faltan a los diccionarios de la lengua castellana (Madrid: A. Santa Coloma, 1857), image 11',
				'https://archive.org/details/vocabulariodeto00cabagoog/page/n11',
				'cuya adquisicion supone un desembolso de 550 rs.'
			)
		]
	},
	'X-DEI': {
		symbol: 'Rthlr.',
		cite: read(
			'Paul Jacob Marperger, Das in Natur- und Kunst-Sachen neu-eröffnete Kauffmanns-Magazin (Hamburg, 1708), a worked sum; image 1382',
			'https://archive.org/details/bub_gb__2M7AAAAcAAJ/page/n1382',
			'1500. Rthlr. bleiben 1185. Rthlr.'
		),
		also: [
			read(
				'Anweisung zur Rechen-Kunst (Halle, 1746), the money of Saxony, image 26',
				'https://archive.org/details/anweisungzurrec00crusgoog/page/n26',
				'Ein Ducaten 2 Rthl. 18. ggr.'
			),
			read(
				'Die gute Hand Gottes (Berlin, 1737), the cost of a church and school, p. 24',
				'https://archive.org/details/diegutehandgotte00walt/page/n39',
				'Die Summa aller Bau-Kosten belief sich an 9000. Rthlr.'
			),
			read(
				'Ausführliche Historie derer Emigranten oder vertriebenen Lutheraner (Leipzig: Teubner, 1733), p. 232',
				'https://archive.org/details/ausfhrlichehisto00unse_1/page/n261',
				'allein 50. Rthlr. gegeben hat'
			)
		],
		note: 'The same page also prints “Rthl.”, “Rtlr.” and “Rtl.”.'
	},
	'X-SRC': {
		symbol: 'ƒ',
		cite: read(
			'Geprivilegeerde Surinaamsche Courant, 17 February 1825, notes issued; front page',
			'https://archive.org/details/ddd_010941788_mpeg21/page/n0',
			'Stuks á ƒ 10:—'
		)
	},
	'X-CWP': {
		symbol: 'Ps.',
		cite: read(
			'De Curaçaosche Courant, 15 August 1818, the price of gin; image 1',
			'https://archive.org/details/KB-DIG-CURACAOSCHE-COURANT-1818-08-15/page/n1',
			'Jenever in pypen . . . . . Ps. 12 0 0'
		),
		also: [
			read(
				'Journal of the government of Curaçao, 14 October 1823, in manuscript; image 17',
				'https://archive.org/details/NL-HaNA_2.10.01_3640/page/n17',
				'Ps. 10,124.7.2'
			),
			read(
				'Publicatieblad van Curaçao, 1816–1851 (Willemstad), a regulation on the courts, Art. 13, image 47',
				'https://archive.org/details/BNA-DIG-PB-1816-1851/page/n47',
				'indien de geëischte somma minder is dan f 300 of Ps. 150 kapitaal'
			)
		]
	},
	'X-VEP': {
		symbol: '$',
		cite: read(
			'Libro amarillo de la República de Venezuela (Ministry of Foreign Affairs, 1861), merchants’ losses; image 78',
			'https://archive.org/details/libroamarillode05extegoog/page/n78',
			'una pérdida de $ 10.000'
		),
		also: [
			read(
				'Informe dado al gobierno sobre los actos de la Comisión mixta (Caracas, La Concordia, 1868), p. 10',
				'https://archive.org/details/informedadoalgob00vill/page/n19',
				'Se le anticiparon $ 12.000'
			),
			read(
				'Libro amarillo de la República de Venezuela (1858), money for the national colleges, 6 February 1858, p. 150',
				'https://archive.org/details/libroamarillode09extegoog/page/n154',
				['Al colegio de Barcelona', '$ 2.290']
			)
		]
	},
	'X-PEP': {
		symbol: 'ps.',
		cite: read(
			'Rejistro oficial: Coleccion diplomatica (Lima, 1858), Peru’s debt to Colombia; image 31',
			'https://archive.org/details/rejistrooficial00perugoog/page/n31',
			'(633,694 ps. 15/100.)'
		)
	},
	'X-CRM': {
		symbol: 'ps',
		cite: read(
			'A receipt of 1760, in Chacón Hidalgo, M. (2008). “El cacao como moneda en Costa Rica en el siglo XVIII”. Diálogos, special number, p. 739',
			'https://revistas.ucr.ac.cr/index.php/dialogos/article/view/31194',
			'con mas quatro ps de Cacao'
		)
	},
	'X-XCA': {
		symbol: 'ps.',
		cite: read(
			'La Revista (Sociedad Económica, Guatemala), 18 February 1847, a schoolteacher’s pay; image 29',
			'https://archive.org/details/larevistaperiodi651unguat/page/n29',
			'tiene de dotacion 25 ps. mensuales'
		),
		also: [
			read(
				'Gaceta de Guatemala, August 1854, food prices; image 8',
				'https://archive.org/details/gac17unseguat/page/n8',
				'Harina, á 8 ps. 4 rs.'
			),
			read(
				'Gaceta de Guatemala, 1855, the sale of an estate; image 9',
				'https://archive.org/details/gacetad53unseguat/page/n9',
				'Esta valuada en 4,280 ps. 2 rs'
			)
		],
		note: 'After the amount. Costa Rica’s accounts for 1851, printed in New York, have “$”, as does Central American print of the 1860s.'
	},
	'X-DOS': {
		symbol: '$',
		cite: read(
			'La República Dominicana en la Exposición Internacional de Bruselas (Santo Domingo, 1897), a charge on ore; image 78',
			'https://archive.org/details/larepublicadomi00goog/page/n78',
			'con $ 5 oro y $ 1.25 plata, por tonelada de mineral'
		),
		also: [
			read(
				'José Gabriel García, Compendio de la historia de Santo Domingo, vol. 3 (Santo Domingo: García hermanos, 1893), image 239',
				'https://archive.org/details/compendiodelahis03garc/page/n239',
				'importado en mercancías $ 1.097,332 en 246 buques'
			),
			read(
				'A punto largo (Santo Domingo: La Cuna de América, 1901), image 186',
				'https://archive.org/details/ahm5480.0001.001.umich.edu/page/n186',
				'un ingreso anual de $1.615,775.34 oro'
			)
		]
	},
	'X-KER': {
		symbol: 'Rs.',
		cite: read(
			'Department of Agriculture, British East Africa, Annual Report 1917–1918, the price of potatoes; image 11',
			'https://archive.org/details/annual-report-colony-protectorate-kenya_1917-1918/page/n11',
			'prices as high as Rs. 15/- per load of 60 lbs.'
		),
		also: read(
			'T. J. O’Shea, Farming and Planting in British East Africa (Nairobi, 1917), an estate’s accounts; image 86',
			'https://archive.org/details/farmingplantingi00osherich/page/n86',
			'3,000 acres @ Rs. 30 per acre'
		)
	},
	// R-122
	'X-ITO': {
		symbol: 'onʒ',
		cite: read(
			'Gaetano Russo, Sulle leggi fondamentali annonarie che alla Sicilia convengono (Palermo, 1813), the price of grain; image 49',
			'https://archive.org/details/bub_gb_9Kxj1judSfMC/page/n49',
			'popolazioni ad on7 sedici , e on7 diciotto la Salma'
		),
		also: [
			read(
				'Istruzione per lo Real Ospedale di Baida (Palermo, 1833), a clerk’s pay; image 37',
				'https://archive.org/details/bub_gb_0mqUAi08jb0C/page/n37',
				'soldo di on7 due al mese'
			),
			read(
				'Indice generale alfabetico delle leggi e decreti riguardanti la Sicilia (1840), the land tax; image 122',
				'https://archive.org/details/bub_gb_hZapWQGfkgMC/page/n122',
				'è fissata ad annue on7 480,000'
			)
		],
		note: 'An old short z with a tail, which Sicilian printers set with a figure 7: “on7”. Shown here as onʒ, so that it isn’t read as part of the amount. The index of 1840 gives laws of earlier years.'
	},
	'X-MEP': {
		symbol: 'perp.',
		cite: doc('novakovic-perper', [
			'u nominalnoj vrijednosti od perp. 71.000',
			'u iznosu od P 70.999,67'
		]),
		note: 'From Montenegrin finance papers of January 1914, as Novaković prints them in Latin letters; the originals, probably in Cyrillic, were not seen. One of them has “P”.'
	},
	// R-130
	'X-CNZ': {
		symbol: '貫',
		cite: read(
			'The Yuan’s Zhiyuan note for two guan (1287), its face, on Wikimedia Commons',
			'https://commons.wikimedia.org/wiki/File:Yuan_dynasty_banknote_with_its_printing_plate_1287.jpg',
			'貳貫'
		)
	},
	'X-PLT': {
		symbol: 'm.',
		cite: doc('foltz-1912', 'so sullen si geben 6 m.'),
		note: 'From Danzig’s records of 1419, as a history of 1912 prints them; the manuscript was not seen.'
	},
	// R-129
	'X-NSC': {
		symbol: '£',
		cite: read(
			'The Revised Statutes of Nova Scotia, second series (Halifax, 1859), the tariff',
			'https://archive.org/details/cu31924016981395',
			'For every £100 of the value'
		),
		also: [
			read(
				'The Perpetual Acts of the General Assemblies of His Majesty’s Province of Nova Scotia (Halifax, 1784), image 106',
				'https://archive.org/details/cihm_63427/page/n106',
				'on Penalty of £10.'
			),
			read(
				'Letters and Papers on Agriculture, extracted from the correspondence of a society instituted at Halifax (Halifax, J. Howe, 1791), image 63',
				'https://archive.org/details/cihm_90156/page/n63',
				'at 35s. per Cwt. — — £. 17 10 0'
			)
		]
	},
	'X-NSD': {
		symbol: '$',
		cite: novaScotia1864(20, 'Apples, fresh or dried, per barrel, … $1 00'),
		also: [
			read(
				'Belcher’s Farmer’s Almanack for 1866 (Halifax, C. H. Belcher), the customs rules, image 62',
				'https://archive.org/details/cihm_28481/page/n62',
				'prohibited to be imported under a penalty of $50 for each offence'
			),
			read(
				'M. B. DesBrisay, History of the County of Lunenburg (Halifax, 1870), image 60',
				'https://archive.org/details/cihm_06874/page/n60',
				'for $6, and $6.50, per cord'
			)
		]
	},
	'X-AUC': {
		symbol: '£',
		cite: butlin1953(216, '£9 5s. currency or $37')
	},
	'X-PEC': {
		symbol: '£',
		cite: read(
			'The Acts of the General Assembly of Prince Edward Island (1868), 31 Vict. c. 2, § 6, p. 26',
			'https://archive.org/details/actsgeneralasse07islagoog',
			'For writing and posting notices, £0 2 6'
		),
		also: [
			read(
				'The Island Scrapbook (Charlottetown, G. Hubbard, 1850), image 13',
				'https://archive.org/details/cihm_94833/page/n13',
				'at the rate of £2000 for each mile'
			),
			read(
				'Abstract of the Proceedings before the Land Commissioners’ Court (Charlottetown, 1862), image 59',
				'https://archive.org/details/cihm_22842/page/n59',
				'signed notes of hand for £10'
			)
		]
	},
	'X-ARC': {
		symbol: '$ m/c',
		cite: read(
			'Memoria del Departamento de Escuelas de la Provincia de Buenos Aires, 1873 (Buenos Aires, 1874), decree of 30 October 1873',
			'https://archive.org/details/memoriadeldepar00provgoog/page/n292',
			'contribuyendo con 150,000 $ m|c. para la obra de la Casa Municipal'
		),
		also: read(
			'Manual de las repúblicas del Plata (Buenos Aires: Imprenta del Standard, 1876), image 33',
			'https://archive.org/details/manualdelasrep00mulh/page/n33',
			'El edificio actual costó 1.400,000 $ m/c.'
		)
	},
	// R-024
	'X-INL': {
		symbol: 'Rs.',
		cite: read(
			'Nagam Aiya, V. (1906). The Travancore State Manual, vol. III. Trivandrum: Government Press, p. 540',
			'https://archive.org/details/india.history.resource.117312',
			'The mint is under the immediate control of a Superintendent on a salary of Rs. 85 per mensem.'
		)
	},
	// R-119
	'X-INO': {
		symbol: 'O.S. Rs.',
		cite: read(
			'The Administration of the Medical and Sanitation Department of H.E.H. the Nizam’s Government for 1346 Fasli (Hyderabad-Deccan, 1937), image 183',
			'https://archive.org/details/b31478128/page/n183',
			'The Budget Grant sanctioned for 1346 Fasli was O.S. Rs. 22,893'
		),
		also: read(
			'The Administration of the Medical and Sanitation Department of H.E.H. the Nizam’s Government for 1351 Fasli (Hyderabad-Deccan, 1943), p. 206',
			'https://archive.org/details/b31478177/page/n217',
			'the Income from various sources during the year 1351 Fasli amounting to O.S. Rs. 65,435-13-3'
		)
	},
	'X-TZZ': {
		symbol: 'Rs.',
		cite: read(
			'Zanzibar Protectorate, Blue Book for the Year 1919, p. R 2',
			'https://archive.org/details/blue-book-zanzibar-1919',
			'Currency notes of the denominations Rs. 5, 10, 20, 50, 100 and 500.'
		),
		also: [
			read(
				'Annual report of the Public Health Department (Zanzibar, Government Printer, 1913), quinine, image 28',
				'https://archive.org/details/b31479601/page/n28',
				'Government spent, during the year, Rs.530 on quinine'
			),
			read(
				'Zanzibar Protectorate Blue Book, 1932 (Zanzibar: Government Printer, 1933), the book’s price, image 1',
				'https://archive.org/details/blue-book-zanzibar-1932/page/n1',
				'PRICE: Rs. 10.'
			)
		]
	},
	// R-120
	'X-PLD': {
		symbol: 'G',
		cite: read(
			'Gesetzblatt für die Freie Stadt Danzig 1923, no. 89 (7 November), p. 1189',
			'https://archive.org/details/jbc.bj.uj.edu.pl.NDIGCZAS018825_66759990',
			'Die amtliche Abkürzung für den Gulden ist G (ein großes lateinisches G ohne Punkt)'
		),
		also: [
			read(
				'Die landwirtschaftliche Produktion im Gebiet der Freien Stadt Danzig (1928), the sugar tax; image 30',
				'https://archive.org/details/IA41556026_0122/page/n30',
				'33 G auf 100 kg Reingewicht Zucker'
			),
			read(
				'Danziger Wirtschaftszeitung (Chamber of Industry and Commerce), 25 October 1935, telephone charges, image 8',
				'https://archive.org/details/jbc.bj.uj.edu.pl.0043_NDIGCZAS047303_111554319/page/n8',
				'um 69,70 auf 134,30 G'
			)
		]
	},
	'X-ITS': {
		symbol: 'L.',
		cite: read(
			'20 lire of Charles Albert, 1849, reverse',
			'https://commons.wikimedia.org/wiki/File:20_Lire_CAlberto_1849.jpg',
			'L. 20'
		),
		also: [
			read(
				'Raccolta degli atti del governo di Sua Maestà il Re di Sardegna, a law on the land survey; image 17',
				'https://archive.org/details/bub_gb_FoMrAQAAMAAJ/page/n17',
				'È approvata la spesa straordinaria di L. 306,947. 25'
			),
			read(
				'L’Opinione (Turin), 1 January 1856, its subscription price; front page',
				'https://archive.org/details/opinione-1856-01-04/page/n0',
				'Un anno L. 12 — Sei mesi L. 7 — Tre mesi L. 4.'
			)
		]
	},
	// Ancient units' own signs, as encoded in Unicode.
	'X-XRD': {
		symbol: '𐆖',
		cite: wiki('Denarius', [
			'symbol: 𐆖',
			'a numeral monogram that appeared on the obverse in the Republican period'
		])
	},
	'X-XLT': { symbol: '₶', cite: wiki('Livre tournois', 'abbreviation: ₶ or £') },
	// Cajori read the account books and letters themselves (R-059): ps or p in Spanish America to
	// about 1820, $ in English-speaking hands from the 1770s. The pillars aren't its origin there.
	'X-XSD': {
		symbol: '$',
		cite: book('cajori-1929-2', 23, [
			'These were the abbreviations used by the Spanish- Americans from the sixteenth century down to about 1820 or 1830.',
			'Both copies of that letter show the $ in the body of the'
		]),
		note: 'Written ps or p (pesos) in Spanish America from the sixteenth century to about 1820; the $ grew out of ps in English-speaking hands, and is in a letter of 1778 from New Orleans.'
	},
	// Older currencies' signs, each from writing of the currency's own years.
	'X-AHK': {
		symbol: 'K',
		cite: read(
			'Statistisches Jahrbuch der Stadt Wien für das Jahr 1906 (Vienna, 1908), p. 36',
			'https://archive.org/details/bub_gb_MwcAAAAAMAAJ/page/n56',
			'Die Einnahmen der Gemeinde aus dem Wohnungsnachweise betrugen im Jahre 1902: 548 K 50 h, 1903: 406 K 50 h, 1904: 278 K'
		),
		also: [
			read(
				'Der liebe Augustin (Vienna), 1904, an advertisement for a book; image 11',
				'https://archive.org/details/derliebeaugustin00unse/page/n11',
				'Novelle von Roda Roda. Broschiert K 2.—.'
			),
			read(
				'A kolozsvári unitárius kollégium értesítője, 1902–1903 (Kolozsvár, 1903), a school fund; image 36',
				'https://archive.org/details/ertesitoje_1902-1903_24/page/n36',
				'a melyre eddig 700 K. meghaladó összeg gyűlt be'
			)
		]
	},
	'X-LVT': {
		symbol: 'Ls',
		cite: read(
			'Latvijas Lauksaimnieks, no. 21, 1 November 1933, p. 1 (masthead)',
			'https://archive.org/details/latvijas-lauksaimnieks_1933-11-01_27_21/page/n2',
			'par pusgadu (12 burtn.) Ls 4,50, par gadu (24 burtn.) Ls 9.—'
		),
		also: [
			read(
				'Riga Address Book 1925, theatre prices; image 119',
				'https://archive.org/details/1925RGasAdresuGrMata19251925/page/n119',
				'Vietu cenas no Ls 0.80 līdz Ls 5.—.'
			),
			read(
				'Address Reference Book of the City of Riga for 1928, a bank’s notice; image 8',
				'https://archive.org/details/RigaAddressReferenceBook1928/page/n8',
				'kapitāls uz 1. janvari, 1928. g. Ls 520.070.24'
			)
		]
	},
	'X-LUR': {
		symbol: 'fr.',
		cite: read(
			'Mémorial du Grand-Duché de Luxembourg, no. 32, 11 May 1935, p. 414',
			'https://data.legilux.public.lu/file/eli-etat-leg-memorial-1935-32-fr-pdf.pdf',
			'La tranche de l’emprunt correspondant à l’exercice 1935 est fixée à 13.000.000 fr.'
		),
		also: [
			read(
				'Mémorial du Grand-Duché de Luxembourg, 1862, prizes; image 37',
				'https://archive.org/details/bub_gb_DVxAAAAAcAAJ/page/n37',
				'les neuf primes à décerner s’élèvent ensemble à 3100 fr.'
			),
			read(
				'Recueil des mémoires et des travaux publiés par la Société botanique du Grand-Duché de Luxembourg (Luxembourg, 1874–75), a state subsidy, image 16',
				'https://archive.org/details/recueildesmmoi1415soci/page/n16',
				'liquidation du subside de 500 fr.'
			),
			read(
				'Recueil général en matière de notariat et de jurisprudence pour le grand-duché de Luxembourg (Luxembourg, V. Buck, 1867), image 256',
				'https://archive.org/details/recueilgnralenm00unkngoog/page/n256',
				'somme de 20,000 fr., soit les 1000 fr. dûs pour la vente'
			)
		]
	},
	'X-AHG': {
		symbol: 'fl.',
		cite: read(
			'Das Armenwesen in Wien und die Armenpflege im Jahrzehnt 1863–1872 (Vienna, 1879), p. 110',
			'https://archive.org/details/dasarmenwesenin00unkngoog/page/n129',
			'mit Ausnahme der schon aus früherer Zeit mit 4 fl. 20 kr. betheilten, nunmehr gleichmässig mit 4 fl. ö. W. monatlich betheilt werden sollen'
		),
		also: [
			read(
				'Militär-Schematismus des österreichischen Kaiserthumes (Vienna: k. k. Hof- und Staatsdruckerei, 1850), p. 626',
				'https://archive.org/details/militrschematis13kriegoog/page/n556',
				'Mit einem Capitale von 2400 fl. in drei Hofkammer-Obligationen, jede zu 800 fl.'
			),
			read(
				'Ethnographie der Oesterreichischen Monarchie, vol. 1 (Vienna: k. k. Hof- und Staatsdruckerei, 1857), image 347',
				'https://archive.org/details/ethnographiedero01czoe/page/n347',
				'zusammen 53,629.334 fl. an die National-Bank abgetragen'
			)
		],
		note: 'fl. for florin (gulden); ö. W., österreichische Währung, marks the gulden of 1858 on.'
	},
	'X-GRR': {
		symbol: 'δρχ.',
		cite: read(
			'Δ. Λ. Δαναλη, Γενική Λογιστική, Βιβλίον Πρώτον (1926), p. 46',
			'https://archive.org/details/1926_20261028/page/n47',
			'«Ἐπληρώσαμεν δι᾿ ἔξοδα μεταφορᾶς δρχ. 455»'
		),
		also: read(
			'Ὁ Εἰκοστὸς Αἰών (Athens), April–May 1942, its price; image 1',
			'https://archive.org/details/eikostos-aion-1942-teuxos-3-4/page/n1',
			'Τιμὴ ἑκάστου τεύχους Δρχ. 100.—'
		)
	},
	BGO: {
		symbol: 'лв.',
		cite: read(
			'Училищен преглед, year XXI (1922), p. 328',
			'https://archive.org/details/uchilishtenpregl2141bulg/page/n227',
			'Сжпрузи и други разкази от Д. Т. Калфов, цена 10 лв.'
		),
		also: read(
			'Никола Станев, Васил Левски (Sofia, 1923), the series’ price list; image 211',
			'https://archive.org/details/vasillevskizhivo0000stan/page/n211',
			'Цена 15 лв.'
		)
	},
	'X-YUA': {
		symbol: 'Din',
		cite: read(
			'Spomenica I. kongresa ekonomista Kraljevine Jugoslavije u Zagrebu (1937), p. 256',
			'https://archive.org/details/spomenica_i_kongresa_ekonomista_kraljevine_jugoslavije_u_zagrebu_1937/page/n264',
			'ulošci kod slovenskih štedionica (29) iznosili su Din 1.031,130.476.—'
		),
		also: [
			read(
				'Vrelo (Zagreb), a children’s magazine, 1929–1930, its subscription price; image 3',
				'https://archive.org/details/vrelo_casopis_za_djecu_1-5_1929-1930/page/n3',
				'Na godinu dana Din 12.—. Na pol godine Din 6.—.'
			),
			read(
				'Nedelja (Maribor), 6 January 1935, its subscription price; image 5',
				'https://archive.org/details/nedelja_tednik_za_versko_zivljenje_1934/page/n5',
				'celoletno 24 Din, polletno 12 Din, mesečno 2 Din'
			)
		],
		note: '“din.”, after the amount, also appears, but less often: the Zagreb review Socijalna misao (1928–31) has it 5 times in the scanned text and “Din” 64.'
	},
	'X-PLO': {
		symbol: 'złp.',
		cite: read(
			'Gazeta Polska, no. 230, 29 August 1829, p. 998',
			'https://archive.org/details/jbc.bj.uj.edu.pl.NDIGCZAS026631_77813033/page/n1',
			'Etatowa pensja téj posady, wynosi 1200 złp.'
		),
		also: read(
			'Dziennik Urzędowy Województwa Mazowieckiego, no. 33, 18 July 1831, a fine; image 6',
			'https://archive.org/details/jbc.bj.uj.edu.pl.NDIGCZAS025392_75579932/page/n6',
			'na karę 10 do 50 złp skazanym zostanie'
		),
		note: 'złp. for złoty polski, the złoty of Congress Poland. zł. is found too, but złp. is the usual form in the Polish press of the 1820s to the 1860s; from the 1860s, zł. and złr. mostly meant the Austrian gulden (złoty reński) in Galicia.'
	},
	'X-PLL': {
		symbol: 'zł',
		cite: read(
			'Gazeta Urzędowa Zarządu Miejskiego w Krakowie, 1937, p. 24',
			'https://archive.org/details/jbc.bj.uj.edu.pl.NDIGCZAS002329_1937/page/n35',
			'cenę budynku ustala się na ryczałtową kwotę 1.800 zł (tysiąc ośmset złotych)'
		),
		also: [
			read(
				'Dziennik Urzędowy Kuratorjum Okręgu Szkolnego Łuckiego, no. 3, March 1936, a fee set by the education ministry; image 3',
				'https://archive.org/details/jbc.bj.uj.edu.pl.NDIGCZAS020036_67934846/page/n3',
				'opłatę w wysokości 5 zł. (pięć złotych) za dyplom'
			),
			read(
				'Dziennik Bydgoski, 1927, no. 222, its subscription price; front page',
				'https://archive.org/details/kpbc.umk.pl.publikacja27222_186127/page/n0',
				'Przedpłata wynosi w ekspedycji i agencjach 2.75 zł. miesięcznie'
			)
		],
		note: 'The old złp. lingered at first: Ziemia Tomaszowska of 10 June 1924 prints both “1 zł. 20 gr.” and “10 złp.” on its front page. zł is the usual form by the 1930s.'
	},
	'X-PLG': {
		symbol: 'zł',
		cite: read(
			'Mitteilungsblatt der Industrie- und Handelskammer in Lublin, 1941, no. 2/3, p. 22',
			'https://archive.org/details/dlibra.kul.pl.43689_V-17448_Mitteilungsblatt-der/page/n21',
			'Grube krupy i kasza . zł 40,— zł —,50 zł —,55'
		),
		also: read(
			'Verordnungsblatt für das Generalgouvernement – Dziennik Rozporządzeń, 28 July 1943, a tax rule; image 15',
			'https://archive.org/details/jbc.bj.uj.edu.pl.0058_NDIGCZAS040179_103451087/page/n15',
			'przekracza kwotę 20 000 zł'
		),
		note: 'The bulletin’s German column writes Zl.'
	},
	'X-HUK': {
		symbol: 'K',
		cite: read(
			'Weinert Győző, Magyarország levélbélyegeinek katalogusa 1850–1925 (1925), p. 11',
			'https://archive.org/details/weinert-gyozo-magyarorszag-levelbelyegeinek-katalogusa-1850-1925/page/n14',
			'E tekintetben az ár 60 és 90 K közt ingadozik.'
		),
		also: [
			read(
				'Révay Mór János, Írók, könyvek, kiadók, vol. 2 (Budapest, 1920), a contract; image 263',
				'https://archive.org/details/irkknyvekkia02rvuoft/page/n263',
				'legalább 30.000 K, azaz Harmincezer korona'
			),
			read(
				'Venetianer, A magyar zsidóság története (Budapest, 1922), school costs; image 309',
				'https://archive.org/details/magyarzsidosagto00vene/page/n309',
				'1904-től kezdve csak 10.000 K'
			)
		]
	},
	'X-YUF': {
		symbol: 'din.',
		cite: read(
			'Statistički godišnjak FNRJ 1955, p. 466',
			'https://archive.org/details/statisticki-godisnjak-srbije-i-crne-gore_1955_2/page/n469',
			'U pretplati 10 brojeva 600 din. Cena po jednom broju 70 din.'
		),
		also: read(
			'Blagovest, a religious monthly, 1952–1955, its subscription price; image 35',
			'https://archive.org/details/blagovest_verski_mesecnik_1952-1955/page/n35',
			'Godišnja pretplata je 150 din.'
		)
	},
	YUD: {
		symbol: 'din.',
		cite: read(
			'MZ Doboj I i II, Mi gradu grad nama: mjesni samodoprinos (Doboj, 1978), p. 48',
			'https://archive.org/details/mjesna-zajednica-doboj-mi-gradu-grad-nama-mjesni-samodoprinos-doboj-1978./page/n43',
			'Izgradnja gradskog groblja 10.000.000 din.'
		),
		also: [
			read(
				'Galaksija (Belgrade), 1973, a publisher’s price list; image 21',
				'https://archive.org/details/GalaksijaCasopis-1973/page/n21',
				'Nikola Milošević: IDEOLOGIJA, PSIHOLOGIJA I STVARALAŠTVO … 40 din'
			),
			read(
				'Hrvatski tjednik (Matica hrvatska, Zagreb), 1971, a gift to a school; image 21',
				'https://archive.org/details/hrvatski_tjednik_br_1-34_1971-matica_hrvatska/page/n21',
				'Prvi prilog iznosi 20.350 din.'
			)
		]
	},
	ISJ: {
		symbol: 'kr.',
		cite: read(
			'Ísland: stutt lýsing á landi og þjóð (Reykjavík, 1922), p. 32',
			'https://archive.org/details/islandstuttlysin00opa/page/n33',
			'Tekjur ríkisins voru 1920: 16 milj. 640 þús. kr., en útgjöld 16 milj. 112 þús. kr.'
		)
	},
	'X-EER': {
		symbol: 'kr.',
		cite: read(
			'Õpetatud Eesti Selts 1838–1938 (1938), p. 56',
			'https://archive.org/details/pbc.gda.pl.Opetatud_eesti_selts_1838_1938/page/n60',
			'liikmemaksusid 2 kr. 50 senti ja protsente 0,42 senti — kokku 3 kr. 3,56 senti'
		),
		also: read(
			'Estonian Address Calendar 1929, a notice of the Tallinna Krediit Pank; image 1',
			'https://archive.org/details/EstonianAddressCalendar1929/page/n1',
			'Aktsiakapital Kr. 1.290.000'
		),
		note: 'The society’s history restates its accounts of 1919 in kroons; the same page writes those of 1933 in full, “13.135.84 krooni”.'
	},
	'X-XCD': {
		symbol: '$',
		cite: read(
			'Instructions for the agents for collecting subscriptions to the produce loan, Confederate States of America, Treasury Department (Richmond, 3 January 1862), p. 3',
			'https://archive.org/details/instructionsfora00conf/page/n3',
			'shall reach $3,000, beyond which, no charge shall be allowed.'
		),
		also: [
			read(
				'The Record of News, History and Literature (Richmond, West & Johnston, 1863), a railway’s accounts, image 245',
				'https://archive.org/details/recordofnews118101863unse/page/n245',
				'of the receipts over the previous year was $300,000'
			),
			read(
				'F. P. Porcher, Resources of the Southern Fields and Forests (Charleston, Evans & Cogswell, 1863), image 282',
				'https://archive.org/details/resourcesofsouthporc/page/n282',
				'bark-mill (from $10 to $18)'
			)
		]
	},
	'X-GYB': {
		symbol: '$',
		cite: read(
			'Timehri, being the journal of the Royal Agricultural and Commercial Society of British Guiana, vol. IV (new series) (Demerara, 1890), p. 8',
			'https://archive.org/details/nstimehri04roya/page/n19',
			'The cost of labour for manufacture in the buildings is usually about $3 per ton of sugar made.'
		),
		also: [
			read(
				'A Digest of Cases Decided in the Review Court of British Guiana (Demerara, Argosy Press, 1892), p. 29',
				'https://archive.org/details/cu31924024832614/page/n66',
				'to pay a fine of $24 or 2 months’ hard labour'
			),
			read(
				'G. D. Bayley, Handbook of British Guiana, 1909 (Georgetown, Argosy, 1909), survey fees, image 439',
				'https://archive.org/details/handbookofbritis00bayl/page/n439',
				'Where the cost of Survey is over $ 20'
			)
		],
		note: 'The same page gives sterling beside the dollar: “an increase of $1.50 or 6/3 per ton of sugar”.'
	},
	'X-UYN': {
		symbol: '$',
		cite: read(
			'Anuario estadístico de la República Oriental del Uruguay, año 1897, libro X (Montevideo, 1898), p. LXV',
			'https://archive.org/details/anuarioestadsti14estagoog/page/n72',
			'una disminución en el total del comercio exterior, importación y exportación reunidas, de $ 7:101.480'
		),
		also: [
			read(
				'Diario Oficial (Montevideo), 4 September 1920, front page',
				'https://archive.org/details/DiarioOficialUruguay_19200904/page/n0',
				'cincuenta mil pesos ($ 50.000.00)'
			),
			read(
				'La Semana (Montevideo), 1909, an insurance advertisement, image 500',
				'https://archive.org/details/lasemanarevistad2549unse/page/n500',
				'La cuota referida de $ 6.85 al mes'
			)
		],
		note: 'One stroke or two: the yearbook for 1886 (p. XLV, archive.org anuarioestadsti13estagoog) prints the $ with two strokes, like the cifrão, but the Diario Oficial of 1916, 1936 and 1956 has one, so the plain $ stands.'
	},
	'X-PLB': {
		symbol: 'zł',
		cite: read(
			'Gazeta Urzędowa Zarządu Miejskiego w Krakowie, 1948, no. 1, p. 2',
			'https://archive.org/details/jbc.bj.uj.edu.pl.NDIGCZAS002329_1948/page/n13',
			'w poz. d/2 »Konserwacja instalacyj« z kwoty zł 150.000 o kwotę zł 70.000 do kwoty zł 80.000'
		),
		also: [
			read(
				'Rachunkowość – Podatki, 30 April 1949, an association’s accounts; image 21',
				'https://archive.org/details/jbc.bj.uj.edu.pl.NDIGCZAS092635_1949_004/page/n21',
				'nadwyżkę za rok 1948 w kwocie zł 346.383,—'
			),
			read(
				'Nasza Myśl, an officers’ monthly, 13 January 1948, the army’s budget; image 13',
				'https://archive.org/details/jbc.bj.uj.edu.pl.NDIGCZAS101067_1948_001/page/n13',
				'po stronie wydatków kwotą 29 000 000 000 zł.'
			)
		]
	},
	'X-SVP': {
		symbol: 'đ',
		cite: read(
			'Chính Luận (Saigon), no. 2407, 15 March 1972, classified advertisements (Rao vặt)',
			'https://archive.org/details/ChinhLuan_2407_15MAR1972/page/n3',
			'Giá 600,000đ'
		)
	},
	'X-NIR': {
		symbol: 'C$',
		cite: read(
			'Monografía de Managua (1964), advertisement of the Instituto Nacional de Seguridad Social',
			'https://archive.org/details/monografiamanagua/page/n315',
			'Cada asegurado es atendido en el Consultorio Externo por enfermedades que no requieren hospitalización, con un promedio de 6 veces por año, a un costo anual de C$230.00.'
		),
		also: [
			read(
				'Silvio Campos Meléndez, Un pueblo y su conductor (1973), on a tax decree; image 93',
				'https://archive.org/details/un-pueblo-y-su-conductor-1973/page/n93',
				'sueldo no mayor de C$ 1,500.00'
			),
			read(
				'Report on the Public School System (Managua, Tip. Alemana de C. Heuberger, 1920), the budget, image 46',
				'https://archive.org/details/reportonpublicsc00nicarich/page/n46',
				['Total', 'C$ 370,440.00']
			)
		]
	},
	// Read from a copy in the user's cache; the site's PDFs are not for automated download.
	MCF: {
		symbol: 'F',
		cite: read(
			'Journal de Monaco, no. 6120, 10 January 1975, p. 1 (masthead)',
			'https://journaldemonaco.gouv.mc/Journaux/1975/Journal-6120',
			'INSERTIONS LÉGALES : 6,00 F la ligne'
		)
	},
	'X-HTA': {
		symbol: 'g.',
		cite: read(
			'Le Moniteur haïtien, 20 November 1847, fourth page (Digital Library of the Caribbean)',
			'https://dloc.com/AA00098214/00012/images',
			'sur la mise à prix de cent gourdes pour l’emplacement cy. . . g. 100'
		),
		note: 'Writing of the 1840s and 1850s has both: the Moniteur of 4 September 1847 writes “g. 93,000”, that of 28 June 1851 the word “gourdes”.'
	},
	'X-HTB': {
		symbol: 'g.',
		cite: read(
			'Le Moniteur, journal officiel de la République d’Haïti, 15 June 1872, sixth page (Digital Library of the Caribbean)',
			'https://dloc.com/AA00098215/00129/images',
			'estimé à trois cents gourdes nationales par an cy g. 300'
		),
		note: 'The same issue’s municipal accounts write a capital G. (“Total G. 51313”).'
	},
	ALK: {
		symbol: 'Lek',
		cite: read(
			'Gëte, Poezi, translated by Lasgush Poradeci (Tirana, Botimet “Naim Frashëri”, 1962), back cover',
			'https://archive.org/details/gete-poezi-shq-lasgush-poradeci/page/n98',
			'Çmimi: Lek 40'
		),
		note: 'The list of the publisher’s other books above it heads its column of prices “Lekë”, the plural.'
	},
	YUN: {
		symbol: 'din',
		cite: read(
			'Dolenjski list (Novo mesto), no. 19 (2177), 9 May 1991, p. 3 (dLib.si)',
			'https://www.dlib.si/details/URN:NBN:SI:DOC-1LCBTVUD',
			'sadike paradižnika in paprike, ki so jih prodajali po 10 din, paprika je bila 5 din cenejša'
		),
		note: 'Without the full stop of the dinars before it; the same report writes “po 20 dinarjev šopek”.'
	},
	'X-ALF': {
		symbol: 'Fr. ar',
		cite: read(
			'Ligje, dekret-ligje e rregullore të vjetit 1928 (Këshilli i Shtetit, vol. 5 of its collected laws, Tirana, 1939), p. 417',
			'https://archive.org/details/ligje-dekret-ligje-e-rregullore-te-vjetit-1928.-vol.-5-i-permbledhjes-se-ligjeve/page/n422',
			'kur shuma e detyrës nuk kapërcen Fr. ar 20'
		),
		note: '“Franga ari”, gold francs; the same volume’s tables write it in lower case, “fr. ar 500”.'
	},
	VNN: {
		symbol: 'đ',
		cite: read(
			'Từ điển thực vật học (Khoa học và Kỹ thuật, 1982), back cover',
			'https://archive.org/details/tu-dien-thuc-vat-hoc/page/n198',
			'Giá : 10,00đ'
		),
		note: 'Other books of the years space it: “Giá: 0 đ.90” (Hanoi, 1979), with the đ between the đồng and the hào, and “Giá : 30,00 đ” (Ho Chi Minh City, 1983).'
	},
	// The word for the won, which writing of the years puts after the amount, as lei stands for MDL.
	'X-KPA': {
		symbol: '원',
		cite: read(
			'조선중앙년감 1958 (Pyongyang, 조선중앙통신사, 1958), p. 119',
			'https://archive.org/details/dprk-yearbook-1958/page/n129',
			'매 조합당 평균 256만원, 호당 평균 4만4,000원에 해당된다'
		),
		also: [
			read(
				'근로자 (Kulloja, Pyongyang), May 1954, the magazine’s price; image 82',
				'https://archive.org/details/kulloja-1954.05/page/n82',
				'값 六〇원'
			),
			read(
				'조선문학 (Choson Munhak, Pyongyang), March 1957, the magazine’s price; image 74',
				'https://archive.org/details/choson-munhak-1957.03/page/n74',
				'값 65 원'
			)
		]
	},
	'X-LSP': {
		symbol: 'L.L.S.',
		cite: read(
			'Gabriel Menassa and Joseph Naggear, Plan de reconstruction de l’économie libanaise et de réforme de l’État (Beirut, Société libanaise d’économie politique, 1948), p. 29',
			'https://archive.org/details/plandereconstruc00menauoft/page/n36',
			'En 1939, la balance commerciale accusait un déficit de L.L.S. 38 millions'
		),
		note: 'Livre libano-syrienne, quoting the issuing bank’s report of 1945; the same book writes the Lebanese pound alone as “L.L.”.'
	},
	'X-MGC': {
		symbol: 'fr. CFA',
		cite: read(
			'Institut de recherches agronomiques de Madagascar, 1959, no. 3, Service de recherches appliquées à la protection des végétaux, p. 189',
			'https://archive.org/details/institut-de-recherches-agronomiques-madagascar_1959_3/page/n204',
			'le prix de revient de ce genre d’intervention est encore trop élevé à Madagascar (800 fr. CFA par ha)'
		)
	},
	'X-DET': {
		symbol: 'Thlr.',
		cite: read(
			'Neue Preußische Zeitung (Berlin), no. 195, 23 August 1851, front page',
			'https://archive.org/details/per_kreuz-zeitung_neue-preuische-zeitung_1851-08-23_195/page/n0',
			'fiel ein Gewinn von 200 Thlr. auf Nr. 38,914'
		),
		also: [
			read(
				'Neue Berliner Musikzeitung, 1862, its subscription price; image 10',
				'https://archive.org/details/bub_gb_MeIsAAAAYAAJ/page/n10',
				'Halbjährlich 3 Thlr.'
			),
			read(
				'Gesetzsammlung für das Herzogthum Anhalt, 1870, tax rates; image 81',
				'https://archive.org/details/bub_gb_cRtGAAAAcAAJ/page/n81',
				'Beträge über 300 Thlr. bis zu 600 Thlr.'
			)
		]
	},
	'X-DES': {
		symbol: 'fl.',
		cite: read(
			'Münchener Tages-Anzeiger, 1865, no. 58, p. 870, market prices',
			'https://archive.org/details/bub_gb_xH9EAAAAcAAJ/page/n11',
			'Kapaunen 1 fl. 42 kr.'
		),
		also: [
			read(
				'Königlich-Bayerisches Kreis-Amtsblatt von Niederbayern, 1860, a gift; image 17',
				'https://archive.org/details/bub_gb_-P5EAAAAcAAJ/page/n17',
				'geschenktes Kapital ad 2000 fl.'
			),
			read(
				'Wochenblatt der Stadt Nördlingen, 1847, a fine; image 7',
				'https://archive.org/details/bub_gb_sO5EAAAAcAAJ/page/n7',
				'die verordnete Strafe von 1 fl. 30 kr. für jedes verkaufte Schaff Getreid'
			)
		]
	},
	'X-DKR': {
		symbol: 'Rbd.',
		cite: read(
			'A. F. Bergsøe, Den danske stats statistik (Copenhagen, 1844), p. 187',
			'https://archive.org/details/dendanskestatss01berggoog/page/n195',
			'for en Karl 24—28 Rbd.'
		),
		also: [
			read(
				'Lovsamling for Island (Copenhagen, 1853), a farm sold by royal resolution in 1848; image 364',
				'https://archive.org/details/lovsamlingforis00denmgoog/page/n364',
				'for 500 Rbd.'
			),
			read(
				'Antiquarisk Tidsskrift, 1849–1851 (Copenhagen), the society’s fund, image 20',
				'https://archive.org/details/antiquarisktids00dengoog/page/n20',
				'49,000 Rbd. til 50,000 Rbdlr. Sølv'
			)
		]
	},
	'X-SER': {
		symbol: 'rdr',
		cite: read(
			'Wermlands-Posten (Carlstad), no. 1, 1853, last page, commercial notices',
			'https://archive.org/details/wermlands-posten-1853/page/n5',
			'Godt Hwete gäller 24 rdr'
		),
		also: [
			read(
				'Ställningar och förhållanden (Stockholm), January 1854, food prices; image 30',
				'https://archive.org/details/s1166id1376051/page/n30',
				'1 rdr 12 sk. å ett lispund Ost'
			),
			read(
				'Historiskt-geografiskt och statistiskt lexikon öfver Sverige, vol. 7 (Stockholm, 1859–70), farm wages, image 696',
				'https://archive.org/details/historisktgeogra07stoc/page/n696',
				'En drängs lön uppgår sammanräknad till 250 rdr'
			)
		],
		note: '“R:dr” was also printed, as in Ställningar och förhållanden of February 1853.'
	},
	'X-RSN': {
		symbol: 'дин.',
		cite: read(
			'Доситеј Обрадовић, Басне (Belgrade, Српска књижевна задруга, 1895), the society’s list of its books',
			'https://archive.org/details/basneobr02obrauoft/page/n5',
			'свеска II. Цена 2 дин.'
		),
		also: [
			read(
				'Српска краљевска академија, Годишњак (Belgrade, State Printing House, 1906), its price; image 5',
				'https://archive.org/details/godinjak00akadgoog/page/n5',
				'Цена 1·50 дин.'
			),
			read(
				'Дело (Belgrade), 1894, on Serbia’s exports; image 60',
				'https://archive.org/details/delolistzanaukuk61beoguoft/page/n60',
				'вредност нашег извоза попела се од 40,300.000 дин.'
			)
		]
	},
	'X-RUE': {
		symbol: 'руб.',
		cite: read(
			'Приморский хозяин (Vladivostok), January–February 1916, advertisements',
			'https://archive.org/details/2.003.1916.001.170/page/n137',
			'въ Петроградѣ на годъ 12 руб.'
		),
		also: [
			read(
				'Законы о печати (1875), the press laws, postal charges; image 296',
				'https://archive.org/details/zakonyopechati83/page/n296',
				'взимать по 2 руб. въ годъ за каждый экземпляръ'
			),
			read(
				'Иезбера, Всероссийский музей (1879), the rent of Cossack fisheries; image 62',
				'https://archive.org/details/vserossijskijmuzejilisobraniepredmetov69/page/n62',
				'отдаются на откупъ за 82,000 руб. въ годъ'
			)
		]
	},
	'X-SUB': {
		symbol: 'руб.',
		cite: read(
			'Огонёк (Moscow), no. 11, 1927, advertisements on the last page',
			'https://archive.org/details/1927-11/page/n17',
			'Цена 2 руб. 50 коп.'
		),
		also: [
			read(
				'Книжная летопись (Moscow), January 1925, no. 2, the price of a book; image 0',
				'https://archive.org/details/knizhnaya-letopis-osnovnoy-vypusk-1978_1925-01_2/page/n0',
				'384 стр. 1 руб.'
			),
			read(
				'Педагогическая энциклопедия, vol. 2, the cost of a nursery place; image 15',
				'https://archive.org/details/pedagogicheskaya_encyclopaedia_vol2/page/n15',
				'в среднем составляет от 30 до 35 руб. в месяц'
			)
		]
	},
	BOL: {
		symbol: 'Bs.',
		cite: read(
			'El Diario (La Paz), no. 16065, 15 July 1951, front page',
			'https://archive.org/details/el-diario-16065/page/n0',
			'Edición de 12 páginas — Precio del ejemplar Bs. 5.—'
		),
		also: [
			read(
				'La Calle (La Paz), no. 279, 15 June 1937, a small advertisement; image 1',
				'https://archive.org/details/la-calle-279/page/n1',
				'Bs. 12,000 SE OFRECE EN anticresis'
			),
			read(
				'Bolivia, Ministerio de Gobierno, Memoria (La Paz, 1906), a payment ordered; image 12',
				'https://archive.org/details/memoria02gobigoog/page/n12',
				'ordene el pago de la suma de Bs. 466 adeudada por gastos de imprenta'
			)
		]
	},
	'X-NOR': {
		symbol: 'Spd.',
		cite: read(
			'Almueskole-Tidende, 8th year (1868), p. 15',
			'https://archive.org/details/almueskoletidende08/page/n20',
			'til Andenlæreren 180 Spd.'
		),
		also: [
			read(
				'Samling af forskjellige Love, Resolutioner, Circulærer m.v. (Norway’s Interior Department, 1861), a customs fine; image 25',
				'https://archive.org/details/samlingafforskj00indrgoog/page/n25',
				'straffes med en Mulct til Statskassen af 5—100 Spd.'
			),
			read(
				'Norsk Retstidende, the price of its volumes; image 21',
				'https://archive.org/details/norskretstidend00sagfgoog/page/n21',
				'Bind koster 6 Spd.'
			)
		]
	},
	'X-LTA': {
		symbol: 'auks.',
		cite: read(
			'Lietuvos ūkis (Kaunas), no. 5 (1922), p. 32, market prices',
			'https://archive.org/details/lietuvos-ukis-nr.-5-1922/page/n35',
			'pūras rugių 450—460 auks., kviečių—600 auks.'
		),
		also: read(
			'Lietuvos įstatymai (Kaunas, A. Merkys and V. Petrulis, 1922), daily allowances, image 302',
			'https://archive.org/details/lietuvos-istatymai/page/n302',
			'Gaunantiems algos mėnesiui ligi 1000 auks.'
		)
	},
	'X-CSO': {
		symbol: 'Kč',
		cite: read(
			'Ministerstvo zahraničních věcí, Československá pomoc ruské a ukrajinské emigraci (Prague, 1924), p. 36',
			'https://archive.org/details/ceskoslovenska_pomoc_ruske_a_ukrajinske_emigraci/page/n35',
			'Na vydržování akademie poskytla vláda 100.000 Kč měsíčně'
		),
		also: [
			read(
				'Československé divadlo (Prague), 1923, the amateur theatres’ accounts; image 31',
				'https://archive.org/details/ceskoslovenskedi8192unse/page/n31',
				'svého jmění 2,141.732 Kč'
			),
			read(
				'Cesty a cíle, 1925–1926, nos. 3–4, a publisher’s book prices; image 19',
				'https://archive.org/details/cesty-a-cile_1925-1926_3-4/page/n19',
				'Stran 144. Cena 12 Kč.'
			)
		]
	},
	'X-CSR': {
		symbol: 'Kčs',
		cite: read(
			'Úřední svaz pro cizinecký ruch, Kam letos na dovolenou? Země Moravskoslezská (1946), p. 31',
			'https://archive.org/details/kam_letos_na_dovolenou-zeme_moravskoslezska/page/n30',
			'denní pense včetně ubytování 100 Kčs, snídaně 18 Kčs, oběd 25 Kčs'
		),
		also: [
			read(
				'Práce výzkumných ústavů lesnických ČSR, 1953, vol. 2, the cost of a power saw; image 22',
				'https://archive.org/details/prace-vyzkumneho-ustavu-lesniho-hospodarstvi-a-myslivosti_1953_2/page/n22',
				'30 Kčs/směnu'
			),
			read(
				'Naše řeč (Prague), vol. 34, 1949, nos. 7–8, its subscription price; image 1',
				'https://archive.org/details/nase-rec_1949_34_7-8/page/n1',
				'Předplatné Kčs 70,— ročně (10 čísel)'
			)
		]
	},
	'X-MMR': {
		symbol: 'Rs.',
		cite: read(
			'Report on the Administration of Burma for the year 1907–08 (Rangoon, Government Printing, Burma, 1908), p. 15',
			'https://archive.org/details/india.history.resource.108078/page/n44',
			'Akyab Rs. 45,326, Kyaukpyu Rs. 10,927'
		),
		also: [
			read(
				'The British Burma Gazetteer, vol. 2 (Rangoon, Government Press, 1879), a hospital fund, image 119',
				'https://archive.org/details/britishburmagaze02spea/page/n119',
				'at the close of the year was Rs.7,785'
			),
			read(
				'Elementary Hand-book of the Burmese Language (Rangoon, 1898), a debt, image 120',
				'https://archive.org/details/cu31924022058931/page/n120',
				'300 baskets of paddy, valued at Rs. 405'
			)
		]
	},
	'X-ROE': {
		symbol: 'lei',
		cite: read(
			'Filatelia (Bucharest), 1945, pp. 8–9, “1944 în filatelia română”',
			'https://archive.org/details/revista-filatelia-1945/page/n5',
			'— 10 lei + 40 lei suprataxă, de culoare violet deschis.'
		),
		also: [
			read(
				'Boeriu, Compendiu de exploatarea telegrafică și telefonică (Cluj, 1921), telegraph charges; image 15',
				'https://archive.org/details/compendiudeexplo00boer/page/n15',
				'un depozit de 300—500 lei'
			),
			read(
				'Gândirea (Cluj), no. 1, 1 May 1921, its price; front page',
				'https://archive.org/details/RevistaGandirea1921-1922/page/n0',
				'Numărul 2 lei 50 b.'
			)
		]
	},
	'X-ITN': {
		symbol: 'D.',
		cite: read(
			'Felice Abate, Delle acque pubbliche della città di Napoli (Naples, Tipografia Flautina, 1840), p. 43',
			'https://archive.org/details/bub_gb_WsXsddz9yvQC/page/n44',
			'al prezzo medio di ducati 0, 70 il cantajo, ducati 21 al giorno, e per anno D. 7665'
		)
	},
	'X-SOM': {
		symbol: 'So.',
		cite: read(
			'Il Corriere della Somalia (Mogadishu), no. 384, 2 April 1952, p. 3',
			'https://archive.org/details/1952.04.1-5/page/n8',
			'si vende tale prodotto a So. 260 al Q.le'
		)
	},
	'X-GTP': {
		symbol: '$',
		cite: read(
			'Guillermo Rodríguez, Guatemala en 1919 (Guatemala, Tip. Sánchez & de Guise, 1920), p. 106',
			'https://archive.org/details/guatemalaen191900rodrrich/page/n107',
			'De los $ 30,000 recibidos paga a los indios $ 2,500'
		),
		also: [
			read(
				'Recopilación de las leyes de la República de Guatemala, vol. 17 (1908), the pay of a military band; image 21',
				'https://archive.org/details/recopilacinde17unseguat/page/n21',
				'Un Director … $100.00'
			),
			read(
				'Directorio de la Ciudad de Guatemala (Guatemala, 1886), a railway’s tariff, image 297',
				'https://archive.org/details/direci1886guat/page/n297',
				'paga $ 3.00 por cada 100 libras de café'
			)
		]
	},
	'X-SVO': {
		symbol: '$',
		cite: read(
			'Dirección General de la Renta de Licores, Informe y cuadros correspondientes al año de 1889 (San Salvador, Imprenta Nacional, 1890), p. 2',
			'https://archive.org/details/informedela1889guat/page/n3',
			'que solo ascendieron á la pequeña suma de $1,811 31'
		),
		also: [
			read(
				'David J. Guzmán, Apuntamientos sobre la topografía física de la República del Salvador (San Salvador, 1883), image 191',
				'https://archive.org/details/apuntamientosso00guzmgoog/page/n191',
				'la utilidad de una manzana sería de $491 6 reales'
			),
			read(
				'Reclamación del ciudadano norteamericano Alfredo W. Burrell (San Salvador, Imprenta Nacional, 1902), a valuation, image 217',
				'https://archive.org/details/reclamaciondelc00extegoog/page/n217',
				['dos mesitas de tomar té', 'valoradas por los peritos en un peso cada una, $2']
			)
		]
	},
	'X-CRP': {
		symbol: '$',
		cite: read(
			'Memoria de Instrucción Pública presentada al Congreso Constitucional (San José, Tipografía Nacional, 1895), p. IX',
			'https://archive.org/details/memoinscj1895guat/page/n14',
			'el Gobierno satisfizo la suma de $ 6,298-20 por Empréstito Escolar'
		)
	},
	'X-HNP': {
		symbol: '$',
		cite: read(
			'Boletín de la Biblioteca y Archivo Nacionales (Tegucigalpa), vol. 8, no. 12, 1930, inside front cover',
			'https://archive.org/details/bolebiarna8121930guat/page/n1',
			'PRECIOS DE SUSCRIPCION — Por un mes $ 0.50'
		),
		also: [
			read(
				'La República de Honduras: breve reseña para la exposición de San Luis (Tegucigalpa, Tipografía Nacional, 1903), the price of public land, image 54',
				'https://archive.org/details/larepblicadehon00censgoog/page/n54',
				'es de $ 4.00 para los terrenos de primera clase'
			),
			read(
				'Guía de Honduras (Tegucigalpa: Tipografía Nacional, 1905), p. 32',
				'https://archive.org/details/guiadehonduras00somo/page/n43',
				'las rentas de la República fueron $ 3.147.940.00 plata'
			)
		]
	},
	'X-NIP': {
		symbol: '$',
		cite: read(
			'Memoria de la municipalidad de 1895 (Managua, Tipografía Nacional, 1896), p. 11',
			'https://archive.org/details/memoriamun1895guat/page/n14',
			'El acordado por la Junta de Regidores para el año de 1895, fué de $ 26,606-00'
		)
	},
	'X-PYP': {
		symbol: '$',
		cite: read(
			'Recopilación de leyes y disposiciones fiscales de la República del Paraguay (Asunción, Tip. de La República, 1891), p. 299',
			'https://archive.org/details/recopilaciondel00unkngoog/page/n307',
			'Corresponde á la primera categoría, las que tengan una venta, sueldo, profesion, negocio ó industria, que pueda proporcionarle $ 100 al mes.'
		),
		also: read(
			'Banco Agrícola del Paraguay, Memoria (Asunción, 1909), its loans; image 20',
			'https://archive.org/details/memoria1909banc_0/page/n20',
			'montan á $ 1.261.259:41 curso legal'
		),
		note: 'Printed with two strokes, like the cifrão.'
	},
	'X-PRP': {
		symbol: '$',
		cite: read(
			'Íñigo Abbad y Lasierra, Historia geográfica, civil y natural de la Isla de San Juan Bautista de Puerto-Rico, annotated by José Julián Acosta (Puerto-Rico, Imprenta de Acosta, 1866), p. 230, editor’s note',
			'https://archive.org/details/historiageografi00abba/page/n249',
			'Los productos de sus riquezas ascendieron en 1863 á $226,328 segun declaracion de los propietarios'
		),
		also: [
			read(
				'El Eco médico-farmacéutico de Puerto Rico (Puerto Rico, 1881), image 309',
				'https://archive.org/details/el_eco_medicofarmaceutico_de_puerto_rico00puer/page/n309',
				'por el exiguo sueldo de $50 mensuales'
			),
			read(
				'Manual del cultivo del tabaco (Ponce, El Vapor, 1876), image 26',
				'https://archive.org/details/manualdelcultivo00agua/page/n26',
				'el que más á $10 millar'
			)
		]
	},
	'X-VEV': {
		symbol: 'V.',
		cite: read(
			'Memoria que la Comisión encargada de erigir e inaugurar las estatuas del general Guzmán Blanco presenta a la legislatura nacional de Venezuela en 1876 (Caracas, Imprenta de El Demócrata, 1876), p. IX',
			'https://archive.org/details/memoriaquelacom01unkngoog/page/n15',
			'Estos techos fueron contratados con el Sr. Augusto Lemoine, por la cantidad de V. 31.500'
		),
		also: [
			read(
				'Ordenanzas, resoluciones y acuerdos sancionados por el concejo municipal (Caracas, 1876), a judge’s salary, image 204',
				'https://archive.org/details/ordenanzasresolu00vene/page/n204',
				'V 80,'
			),
			read(
				'Documentos para la historia. Memorandum del general Guzmán Blanco (Caracas: La Opinión Nacional, 1875), p. 245',
				'https://archive.org/details/documentosparala00guzm/page/n252',
				'La del Clero montante á V. 13,43 c.'
			)
		]
	},
	'X-EGQ': {
		symbol: 'P. T.',
		cite: read(
			'Egyptian State Railways, Report on the Egyptian State Railways & Telegraphs and Light Railways of Egypt (1883), p. 27, chapter VII, Ligne de Hélouan',
			'https://archive.org/details/reportonegyptia00algoog/page/n29',
			'Les recettes ont été de P. T. 808.364 et les dépenses de P. T. 468.927.'
		)
	},
	'X-TZR': {
		symbol: 'Rp.',
		cite: read(
			'Fahrplan der Tanganjikabahn, gültig vom 1. Juli 1914 (Daressalam), Bemerkungen, no. 3',
			'https://archive.org/details/tanganyika-railway-timetable-1914/page/n0',
			'auf der Strecke Morogoro - Itigi beim Zugführer Moskitonetze zum Preise von 2 Rp. für das Stück und die Nacht erhältlich'
		)
	},
	MAF: {
		symbol: 'fr.',
		cite: read(
			'Empire chérifien, Protectorat de la République française au Maroc, Budget de l’exercice 1925 (Casablanca, Imprimeries réunies de La Vigie marocaine et du Petit Marocain, 1925), p. XI',
			'https://archive.org/details/sc_0001086003_00000001739245/page/n16',
			'il a été prévu un crédit de 200.000 fr. qui permettra de servir à ces établissements un léger intérêt'
		),
		also: [
			read(
				'Budget de l’exercice 1951, Empire chérifien (Rabat: Imprimerie officielle), Art. 3, image 4',
				'https://archive.org/details/sc_0001086003_00000001739262/page/n4',
				'(3.715.200.000 fr.) sera prélevée sur le fonds de réserve'
			),
			read(
				'Tézier Frères, Moroccan branch (Casablanca), seed catalogue, 1923, p. 42',
				'https://archive.org/details/CAT109916848735507426/page/n49',
				'Prix : 140 fr. les 100 kil.'
			)
		]
	},
	'X-SSD': {
		symbol: '$',
		cite: read(
			'Annual Departmental Reports of the Straits Settlements for the year 1902 (Singapore, Government Printing Office, 1903), District Office, Christmas Island, p. 1',
			'https://archive.org/details/annualdepartmen1902stra_0/page/n8',
			'The Revenue from Fines and Forfeitures during 1902 was $353.01 and that from Fees of Office and Miscellaneous Items $125.20.'
		),
		also: [
			read(
				'Law-breakers in the Church (letters reprinted from the Singapore Free Press, 1899), a chaplain’s pay; image 6',
				'https://archive.org/details/lawbreakersinchu00unse/page/n6',
				'The Colonial Chaplain of Singapore draws $4,800 per annum'
			),
			read(
				'Minutes of the Malaysia Conference of the Methodist Episcopal Church (Singapore, Methodist Publishing House, 1920), collections; image 9',
				'https://archive.org/details/minutesofsession1910meth/page/n9',
				'$3,685.00'
			)
		]
	},
	'X-MYD': {
		symbol: '$',
		cite: read(
			'W. L. Blythe, Colony of Singapore Annual Report 1951 (Singapore, Government Printing Office, 1952), p. 8',
			'https://archive.org/details/singapore-annual-report-1951/page/n26',
			'a budget with expenditure of $86,000,000, of which $46,000,000 is on revenue account and $40,000,000 on loan account'
		)
	},
	'X-RUA': {
		symbol: 'руб.',
		cite: read(
			'Полное собрание законов Российской империи, собрание первое, т. 38, 1822–1823 (St Petersburg, 1830), p. 237, the rules of 1822 for the liquor farm in the Siberian governorates, § 3',
			'https://archive.org/details/rossijazakonyipostanovlenijapolnoesobr8246/page/n238',
			'а полпиво ведро по 2 руб. 65 коп., а бутылку указной мѣры по 20 коп.'
		),
		also: read(
			'Журнал Министерства народного просвещения (St Petersburg, 1838), a reward to pupils, image 187',
			'https://archive.org/details/jmnp1838/page/n187',
			'выдано въ единовременное награжденіе 1900 руб.'
		)
	},
	'X-SUL': {
		symbol: 'руб.',
		cite: read(
			'Крокодил (Moscow), no. 15, 1949, last page, imprint',
			'https://archive.org/details/1949-15/page/n14',
			'Подписная цена на журнал — 3 руб. 60 коп. в месяц.'
		),
		also: [
			read(
				'Советское фото (Moscow), no. 3, 1957, its price; image 97',
				'https://archive.org/details/sovphoto_v1_1957_03/page/n97',
				'Цена номера 3 руб. 50 коп.'
			),
			read(
				'Пирогов and Стеркин, Товарное производство, закон стоимости и деньги при социализме (1960), social spending; image 40',
				'https://archive.org/details/tovarnoye_proizvodstvo_zakon_stoimosti_i_dengi_pri_sotsializme/page/n40',
				'составят около 3800 руб. на каждого работника'
			)
		],
		note: 'Lists of books and prices often shorten it to “р.”, as in Новый мир of 1949: “Цена 4 р.”.'
	},
	'X-SUA': {
		symbol: 'руб.',
		cite: read(
			'Крокодил (Moscow), no. 4 (16), 1922, front page',
			'https://archive.org/details/1922-no-04/page/n15',
			'Цена 25 руб. вместе с № „Рабочей Газеты“'
		)
	},
	'X-INP': {
		symbol: 'Rs.',
		cite: read(
			'Filipe Nery Xavier, Bosquejo histórico das comunidades das aldeias dos concelhos das Ilhas, Salsete e Bardez, vol. 2 (Bastorá, Tipografia Rangel, 1907), p. 54',
			'https://archive.org/details/BosquejoHistorico2/page/n59',
			'Predios rusticos: 70, do rend. collec. de Rs. 4.450.'
		),
		also: read(
			'India portugueza: estudos economico-sociaes (Bastorá, Typ. Rangel, 1905), p. 181',
			'https://archive.org/details/indiaportugueza00ferngoog/page/n192',
			'os direitos de distillação são Rup.s 1:01:06'
		),
		note: '“Rup.ˢ” before the amount is also printed.'
	},
	'X-MDC': {
		symbol: '£',
		cite: read(
			'The Maryland Gazette (Annapolis), 4 October 1770, an advertisement for a public house at Upper Marlborough',
			'https://archive.org/details/mg10041770/page/n19',
			'There is about £ 70 of Furniture in the House, consisting of Beds, Chairs, Tables, &c.'
		)
	},
	'X-PAC': {
		symbol: '£',
		cite: read(
			'The Pennsylvania Gazette (Philadelphia), 18 October 1770, p. 3, James Black’s advertisement',
			'https://archive.org/details/per_pennsylvania-gazette_the-pennsylvania-gazette_1770-10-18_2182/page/n2',
			'now rented by Mrs. Willing, at £ 52 per Annum'
		),
		also: [
			read(
				'A True and Impartial State of the Province of Pennsylvania (Philadelphia, W. Dunlap, 1759), image 130',
				'https://archive.org/details/trueimpartialsta00unse/page/n130',
				'on the Treasury for £.500, payable to him'
			),
			read(
				'The Speech of Joseph Galloway, Esq. (Philadelphia: W. Dunlap, 1764), p. xvi',
				'https://archive.org/details/speechofjosephga00gall_1/page/n19',
				[
					'The whole of the Proprietary Tax of eighteen Pence in the Pound, amounts to',
					'£. 566 4 10'
				]
			)
		]
	},
	'X-NYC': {
		symbol: '£',
		cite: read(
			'The New-York Journal, or General Advertiser, 5 May 1768, p. 3, James Cebra’s advertisement',
			'https://archive.org/details/per_new-york-journal-patriotic-register_the-new-york-journal-or-general-advert_1768-05-05_1322/page/n2',
			'has two Houses on the Rear, which rent for £ 46 a Year and Taxes'
		),
		also: [
			read(
				'George Fisher, The American Instructor (New York, H. Gaine, 1770), p. 165, a receipt of 1768',
				'https://archive.org/details/2554018R.nlm.nih.gov/page/n180',
				'£.50—00—0'
			),
			read(
				'A Sermon on II Corinth. v. 6, on the death of John Ogilvie (New York: Hugh Gaine, 1774), p. 27',
				'https://archive.org/details/cihm_64785/page/n27',
				'he bequeathed £. 300 to the Charity School in this City'
			)
		]
	},
	'X-VAC': {
		symbol: '£',
		cite: read(
			'The Virginia Gazette (Williamsburg), 26 December 1777, p. 2, an advertisement for a schoolmaster in Cumberland',
			'https://archive.org/details/per_virginia-gazette-weekly-advertiser_the-virginia-gazette_1777-12-26_1395/page/n1',
			'will meet with encouragement to the amount of £40 per annum'
		)
	},
	'X-MAC': {
		symbol: '£',
		cite: read(
			'The Boston-Gazette, and Country Journal, 26 February 1770, p. 4, notice of the proprietors of Lanesborough',
			'https://archive.org/details/per_boston-gazette_the-boston-gazette-and-country-journal_1770-02-26_3_777/page/n3',
			'said proprietors granted a tax of £.209 towards building the Meeting-House'
		),
		also: read(
			'A Collection of Original Papers Relative to the History of the Colony of Massachusets-Bay (Boston, T. and J. Fleet, 1769), image 263, a letter of the 1650s',
			'https://archive.org/details/collectionoforig00hutc/page/n263',
			'you allow him but £. 20 per ann.'
		)
	},
	'X-SCC': {
		symbol: '£',
		cite: read(
			'The South-Carolina Gazette (Charles-Town), 17 January 1774, p. 2, a merchant’s advertisement',
			'https://archive.org/details/per_south-carolina-state-gazette-and-timothys-dail_the-south-carolina-gazette_1774-01-17_1985/page/n1',
			'Lead at £.7 per 100lb. bottled Porter 3l. 10s. the Dozen'
		),
		note: 'The same advertisement writes “3l. 10s.”, the pound after the amount, for another price.'
	},
	'X-CTC': {
		symbol: '£',
		cite: read(
			'The New-Haven Gazette, and the Connecticut Magazine, 16 August 1787, Hannah Hall’s notice, Cheshire, 10 August 1787',
			'https://archive.org/details/sim_new-haven-gazette-and-the-connecticut-magazine_1787-08-16_2_26/page/n6',
			'so much of the real estate of Benjamin Hall, Esq. late of Cheshire deceased, as to raise the sum of £259, 9, 1 with charges thereon arising'
		)
	},
	'X-NJC': {
		symbol: '£',
		cite: read(
			'A Journal of the Proceedings of the Legislative-Council of the State of New-Jersey (Burlington, Isaac Collins), sitting of 1780–81, p. 14, a message from the House of Assembly of early June 1781',
			'https://archive.org/details/journalofproceed1780newj/page/n87',
			'by which there appears to have been a Balance due the said Accountant of £ 165 5 9 since January 1st, 1777.'
		),
		also: [
			read(
				'Votes and Proceedings of the General Assembly of the Province of New-Jersey, 1754, image 320',
				'https://archive.org/details/votesproceedings1754newj/page/n320',
				'Sum of £.1400, for New-Brunswick'
			),
			read(
				'Votes and Proceedings of the General Assembly of the Province of New-Jersey, 1769, image 198',
				'https://archive.org/details/votesproceedings1769newj/page/n198',
				'£.200 to the Agent'
			)
		]
	},
	'X-NHC': {
		symbol: '£',
		cite: read(
			'Acts and Laws of His Majesty’s Province of New-Hampshire, in New-England (Portsmouth, Daniel Fowle, 1761), the table of contents, under S',
			'https://archive.org/details/actsandlawshism00britgoog/page/n20',
			'Sale of Goods of the Value of £. 10, void, unless, &c.'
		)
	},
	'X-RIC': {
		symbol: '£',
		cite: read(
			'The New-England Almanack, or Lady’s and Gentleman’s Diary, for 1776 (Providence, John Carter), the table of interest',
			'https://archive.org/details/wa_b2f6/page/n25',
			'EXAMPLE. Required the interest of £150 for 250 days, at 6 per cent.'
		),
		also: read(
			'The Entertaining History of King Philip’s War (Newport, Rhode-Island, 1772), image 132',
			'https://archive.org/details/cihm_44139/page/n132',
			'obliged to sell half a share of land in Tiverton, for about £. 60, which is now worth £. 300 more'
		)
	},
	'X-NCC': {
		symbol: '£',
		cite: read(
			'The laws of North-Carolina, session of 1790 (Edenton, Hodge & Wills), p. 28, report of the committee on finance, 15 December 1790',
			'https://archive.org/details/lawsofnorthcarol1790nort/page/n27',
			'to which may be added the further sums of £.10,000 in money, and £.10,000 in certificates'
		),
		also: [
			read(
				'The laws of North-Carolina, session of December 1793, p. 30, salaries for 1794',
				'https://archive.org/details/lawsofnorthcarol1793nort/page/n29',
				['TO his Excellency the Governor,', '£.800']
			),
			read(
				'Herman Husband, An impartial relation (North Carolina, 1770), a blacksmith’s account; image 69',
				'https://archive.org/details/impartialrelatio00husb/page/n69',
				'£ 1 14 6'
			)
		],
		note: 'The same page also writes “320l. each”, the pound after the amount.'
	},
	'X-GAC': {
		symbol: '£',
		cite: read(
			'The Georgia Gazette (Savannah), 18 August 1763, p. 3, William Wright’s lottery',
			'https://gahistoricnewspapers.galileo.usg.edu/lccn/sn83016182/1763-08-18/ed-1/seq-3/',
			'4 Blanks to a Prize. Total £. 1200 0 0'
		),
		note: 'The same paper also writes “10 l. each”, the pound after the amount (21 July 1763, p. 2).'
	},
	'X-DEC': {
		symbol: '£',
		cite: read(
			'Minutes of the Convention of the Delaware State (Wilmington, Brynberg & Andrews, 1792), p. 73, the members’ accounts',
			'https://archive.org/details/MinutesOfTheConventionOfTheDelawareState/page/n70',
			'To Honbl. John Dickinson, President, for 35 days attendance and mileage, £.33 3 4'
		)
	},
	'X-TTD': {
		symbol: '$',
		cite: read(
			'The Trinidad and Tobago Year Book 1937 (Port of Spain), p. 20, advertisement of the Trinidad Co-operative Bank',
			'https://archive.org/details/trinidad-year-book-1937/page/n26',
			'Interest 3% per annum on sums below $100.00, 2% per annum on sums above $100.00.'
		),
		also: [
			read(
				'Annual Medical and Sanitary Report of the Director of Medical Services, Trinidad and Tobago, 1938, image 69',
				'https://archive.org/details/b31483276/page/n69',
				'included a sum of $2,480 for the provision of milk'
			),
			read(
				'Annual Report of the Public Health Department of the City of Port-of-Spain for 1937, image 21',
				'https://archive.org/details/b31487427/page/n21',
				'erected here by the City Council in 1936 at a cost of $64,531.67'
			)
		]
	},
	'X-ZAR': {
		symbol: 'Rds.',
		cite: read(
			'The South African Commercial Advertiser, condensed edition of the numbers of 1824 (Cape Town, G. Greig, 1826), p. 49, a subscriber’s letter',
			'https://archive.org/details/condensededition00sout/page/n60',
			'in this Colony, the lime only would cost Rds. 75'
		),
		also: [
			read(
				'African Court Calendar, and Directory for 1820 (Cape Town, 1820), harbour rules, image 83',
				'https://archive.org/details/africancourtcale00aric/page/n83',
				'under a Penalty of 50 Rds.'
			),
			read(
				'Cape of Good Hope Government Proclamations from 1806 to 1825 (Cape Town, A. S. Robertson, 1838), image 185',
				'https://archive.org/details/capeofgoodhopego01capeiala/page/n185',
				'Rds. per diem, including the expense of a horse'
			)
		]
	},
	'X-LKR': {
		symbol: 'Rds.',
		cite: read(
			'The Ceylon Calendar for 1827 (Colombo, N. Bergman), p. 220, the stamp duties',
			'https://archive.org/details/b28742680/page/n273',
			'On every Amount not exceeding 10 Rds.—no Stamp required'
		),
		also: read(
			'B. Clough, A Dictionary of the English and Singhalese, and Singhalese and English Languages (Colombo, Wesleyan Mission Press, 1821), an example, image 635',
			'https://archive.org/details/india.history.resource.17901/page/n635',
			'upwards of 5000 Rds.'
		)
	},
	'X-HTL': {
		symbol: 'liv.',
		cite: read(
			'Courrier national de Saint-Domingue (Port-au-Prince), no. 48, 24 April 1791, p. 6, a notice of lost bills',
			'https://archive.org/details/dimanche24avrilm00unkn/page/n9',
			'un billet à ordre, de M. Pasquet de Layde, de 3300 liv.'
		),
		also: read(
			'Gazette de Saint-Domingue (Port-au-Prince, Mozard, 1791), pay of a tribunal’s judges, image 120',
			'https://archive.org/details/gazettedesaintdo01moza/page/n120',
			'une indemnité sur le pied de 3,600 liv.'
		)
	},
	'X-ITM': {
		symbol: 'lir.',
		cite: read(
			'Tariffa per gl’ingegneri, ed architetti collegiati della città, e ducato di Milano (1762), “Autenticazione delle Relazioni”',
			'https://archive.org/details/tariffaperglinge00mila/page/n7',
			'Se Definitive nel merito, di cui si tratti lir. 7.'
		),
		also: read(
			'La Zecca in consulta di Stato sopra il saggio conio, e valore delle monete (Milan, 1772), image 166',
			'https://archive.org/details/lazeccainconsult02mila/page/n166',
			'detraendo le lir. 1000. dalle lir. 1059. 2.'
		)
	},
	'X-PHF': {
		symbol: '$',
		cite: read(
			'Memoria complementaria de la sección 2.ª del programa (Manila, Colegio de Santo Tomás, 1887), p. 33 of the part on the copper mines of Lepanto',
			'https://archive.org/details/aqw2840.0001.001.umich.edu/page/n424',
			'debe quedar un sobrante mayor de $ 50000, como me propongo demostrar'
		)
	},
	'X-AOM': {
		symbol: '$',
		cite: read(
			'Indice do Boletim official da provincia d’Angola, 1845–1862 (Luanda, Imprensa do Governo, 1864), p. 46',
			'https://archive.org/details/bub_gb_FZ4LAAAAIAAJ/page/n51',
			'de 300$000 réis e não de 200$000 réis'
		),
		note: 'Below a thousand it writes the amount with “r.ˢ”: “200 r.ˢ por libra” (p. 13).'
	},
	'X-CVR': {
		symbol: '$',
		cite: read(
			'Julio José Maria Feijóo, As arbitrariedades e illegalidades do actual Governo da provincia de Cabo Verde (1901), p. 74, a Cape Verdean court’s judgment',
			'https://archive.org/details/asarbitrariedad00feijgoog/page/n82',
			'20$000 réis cada um como incursos na sancção da ultima parte do mesmo artigo'
		),
		note: 'By the mayor of the island of Brava; printed in Porto.'
	},
	'X-ITG': {
		symbol: 'lir.',
		cite: read(
			'Principj di aritmetica e commercio (Genoa, Stamperia Gesiniana, 1790), vol. 1, p. 16, a sum',
			'https://archive.org/details/principjdiaritme01muziuoft/page/n19',
			'Sieno da sommarsi lir. 7384. 10. 8.'
		)
	},
	'X-XVL': {
		symbol: 'L.',
		cite: read(
			'Memoria sopra l’uso, e gli utilissimi effetti del gesso (Venice, B. Milocco, 1780), p. 14, the rent of fields',
			'https://archive.org/details/memoriasopraluso00giac/page/n17',
			'affitti li Campi a L. 100. all’ anno oltre l’ Uva'
		)
	},
	'X-XFL': {
		symbol: 'lir.',
		cite: read(
			'Pratica ed economia dell’arte di fabbricare (Florence, Jacopo Grazioli, 1789), p. 71, the prices of roof tiles',
			'https://archive.org/details/praticaedeconomi00delr_0/page/n74',
			'Embrici, Gronde, e Comignoli il cento . . . . lir. 13 | 10'
		)
	},
	'X-FRA': {
		symbol: 'liv.',
		cite: read(
			'Opinion de François-de-Paule Chenantais, citoyen d’Amboise (Tours, C. Billault, 1791), p. 3',
			'https://archive.org/details/opiniondefrancoi00chen/page/n2',
			'Les assignats de 50 liv. s’y vendent chers, en échange des gros assignats.'
		)
	},
	'X-GYG': {
		symbol: 'ƒ',
		cite: read(
			'An ordinance for promoting the religious instruction and bettering the condition of the slaves in Berbice (New Amsterdam, Berbice, W. Schulz and Co., 1826), p. 20',
			'https://archive.org/details/ordinanceforprom00berb/page/n19',
			'under a penalty of ƒ500'
		)
	},
	'X-DKC': {
		symbol: 'Rdlr.',
		cite: read(
			'P. L. Oxholm, De danske vestindiske Öers Tilstand (Copenhagen, J. F. Schultz, 1797), p. 25, the planters’ debt to the king in Danish courant (“D. C.”)',
			'https://archive.org/details/dedanskevestind00oxhogoog/page/n30',
			'Giör Kongens hele Fordring imod Planterne - - D. C. Rdlr. 3,553,008 : 2 : 1'
		),
		also: [
			read(
				'E. Pontoppidan, Det første Forsøg paa Norges naturlige Historie (Copenhagen, 1752), image 413',
				'https://archive.org/details/detfrsteforsgpaa00pont/page/n413',
				'skatteres for 5000 Rdlr.'
			),
			read(
				'Historie af Danmark, vol. 3 (Copenhagen, 1782), image 437',
				'https://archive.org/details/historieafdanma03nyergoog/page/n437',
				'4000 Mark (det er 640000 Rdlr.)'
			),
			read(
				'Begyndelsesgrunde af Arithmetik (Copenhagen, 1788), a school sum, image 80',
				'https://archive.org/details/begyndelsesgrun00ksgoog/page/n80',
				'Regner man en hollandsk Ducat til 2¾ Rd. dansk'
			)
		]
	},
	'X-VIR': {
		symbol: 'Rd.',
		cite: read(
			'P. L. Oxholm, De danske vestindiske Öers Tilstand (Copenhagen, J. F. Schultz, 1797), p. 34, quoting a report from the islands on loans in West Indian courant (“V. C.”)',
			'https://archive.org/details/dedanskevestind00oxhogoog/page/n39',
			'Belöbet af de aarligen udsatte Kapitaler, til Laan for Aarene 1793, 94, 95, 96, udgiöre tilsammen - - V. C. Rd. 687,800'
		)
	},
	'X-INF': {
		symbol: 'Rs.',
		cite: read(
			'Arrêts du Conseil supérieur de Pondichéry, vol. 8 (Pondichéry, Imprimerie Sandhanam, 1941), p. 5, a court order of 23 August 1815',
			'https://archive.org/details/in.ernet.dli.2015.81089/page/n12',
			'la somme de 48 Rs. et demie'
		)
	},
	'X-MZR': {
		symbol: '$',
		cite: read(
			'Projecto de reorganização administrativa da provincia de Moçambique, elaborado na provincia em 1905 (Lisbon, Imprensa Nacional, 1905), p. 6',
			'https://archive.org/details/projectodereorg00ultrgoog/page/n11',
			'A alfandega de Lourenço Marques rendeu em 1904, 999:531$162 réis: rendera em 1867, 2:348$302 réis.'
		),
		note: 'Written in Mozambique and dated Lourenço Marques, 2 August 1905; printed in Lisbon.'
	},
	'X-GWR': {
		symbol: '$',
		cite: read(
			'Certificate of the acting director of the Bissau customs house, 19 April 1839, in Documentos relativos á questão dos direitos de Portugal (Lisbon, Imprensa Nacional, 1870), p. 9',
			'https://archive.org/details/documentosrelat00britgoog/page/n26',
			'pagou os direitos dos mesmos, na rasão de 2$400 réis cada um'
		),
		note: 'Written in Bissau; printed in Lisbon.'
	},
	'X-STR': {
		symbol: '$',
		cite: read(
			'A Agencia do Banco Nacional Ultramarino na Provincia de S. Thomé (Lisbon, Lucas Evangelista Torres, 1889), p. 10, citing a deed of 1881',
			'https://archive.org/details/aagenciadobanco00unkngoog/page/n21',
			'confessam que a referida divida de 24:000$000 réis se achava na quantia de 22:625$676 réis'
		),
		note: 'About the bank’s loans on the island, from their deeds; printed in Lisbon.'
	},
	'X-SED': {
		symbol: 'Dalr.',
		cite: read(
			'Carl Linnaeus, Öländska och Gothländska resa (Stockholm and Uppsala, G. Kiesewetter, 1745), p. 134, the fine for cutting oak branches',
			'https://archive.org/details/olandskaochgothl1745linn/page/n157',
			'Ekarna får man intet hugga grenar af wid 2 Dalr. S:mt. plikt, efter lag'
		),
		note: '“S:mt” is silver money; copper money is “K:mt” (p. 141).'
	},
	// R-057
	'X-DEH': {
		symbol: '₻',
		cite: read(
			'Jürgen Elert Kruse, Allgemeiner und besonders Hamburgischer Contorist, the volume of 1777 on exchange, p. 91, foreign sums turned into Hamburg money',
			'https://archive.org/details/10227417bsb/page/n110',
			'an ₻ Banco? 36 . Fac. ₻ 4844:14: 9'
		),
		also: [
			read(
				'Jürgen Elert Kruse, Allgemeiner und besonders Hamburgischer Contorist, part 3, new edition by J. G. Wördemann (Hamburg, 1784), p. 125, the Hamburg costs of a shipment',
				'https://archive.org/details/10227419bsb/page/n132',
				'120 Mrk. - 20 Mrk. - 126 Mrk. C. | 21 | 105 Mrk. B.'
			)
		],
		note: 'A flourished “m” for mark. The same sign stood for the courant mark; the words “Banco” and “Courant” told them apart. Later print has “Mrk. B.”. Unicode calls the sign “Nordic mark”.'
	},
	GEK: {
		symbol: 'კუპ.',
		cite: read(
			'ნიანგი (Niangi), Tbilisi, 1993, no. 4, p. 8, the magazine’s price',
			'https://archive.org/details/niangi-1993-n-11-12',
			'ფასი 25 კუპ.'
		),
		note: 'Short for კუპონი, “coupon”; nos. 5 and 10 print the word in full.'
	},
	CSD: {
		symbol: 'din.',
		cite: read(
			'Knjizara.co.yu, a Belgrade bookshop’s order form for a magazine, archived 19 November 2004',
			'https://web.archive.org/web/20041119210215/http://www.knjizara.co.yu:80/casopisi/naruci_casopis.php?idcas=2&oblast=aam',
			'Cena po komadu: 725 din.'
		)
	},
	'X-ROU': {
		symbol: 'lei',
		cite: read(
			'Filatelia (Bucharest), no. 74, 15 January 1948, p. 2, the magazine’s prices',
			'https://archive.org/details/revista-filatelia-1948-49-50/page/n1',
			'Un exemplar vechi lei 20.'
		)
	},
	'X-INH': {
		symbol: 'Pags.',
		cite: read(
			'Letters for the culture of bastard cedar trees, on the coast of Coromandel (Madras, J. D. Matthews, 1794), p. 3, the rent of a farm',
			'https://archive.org/details/lettersforcultur00andeiala/page/n10',
			'To hold it on the same terms as the present Renter, for the two years unexpired of his lease. Pags. 1675'
		)
	},
	UGS: {
		symbol: 'Shs.',
		cite: read(
			'Republic of Uganda, Annual Report of the Agriculture Department for 1967, p. 7, the price of cured tobacco',
			'https://archive.org/details/annual-report-of-the-department-of-agriculture-uganda_1967_0/page/n12',
			'The average price per lb. of cured leaf was Shs. 3/21.'
		)
	},
	'X-XVD': {
		symbol: 'duc.',
		cite: read(
			'Luca Pacioli, Summa de arithmetica (Venice, Paganino de Paganini, 1494), distinctio nona, tractatus x, a sum on cloth',
			'https://archive.org/details/A335068/page/n409',
			'e poi spese duc̃.20.'
		)
	},
	'X-DEA': {
		symbol: 'Alb.',
		cite: read(
			'Vollständige Sammlung deren die Verfassung des Hohen Erzstifts Cölln betreffender Stucken, vol. 1 (Cologne, 1772), p. 110, boat fares between Cologne and Bonn',
			'https://archive.org/details/10490453bsb/page/n131',
			'und jede Person, so darin hinunterfahret, gleichfals zahlen 8. Alb.'
		)
	},
	'X-ESB': {
		symbol: 'll.',
		cite: read(
			'Reglas breus de arithmetica (Barcelona, Jaume Cendrat, 1596), fol. 29, the price of a quintal',
			'https://archive.org/details/ARes28706/page/n84',
			'29. ll. 18. ſs. lo quintar.'
		)
	},
	'X-XRG': {
		symbol: 'fl.',
		cite: read(
			'Ein newe und wolgegründte Underweisunge aller Kauffmans Rechnung (Frankfurt, Christian Egenolff, 1544), a sum on wax',
			'https://archive.org/details/ldpd_6422765_000/page/n108',
			'Item jr drei kauffen 1. ct. Wachs vmb 14. fl. 6. ß.'
		)
	},
	'X-RUM': {
		symbol: 'рублев',
		cite: read(
			'Магницкий, Арифметика (Moscow, 1703), a sum on money lent',
			'https://archive.org/details/01004091683/page/n57',
			'пришло в раздачу 106 рублев'
		),
		note: 'The quotation is in modern letters. The book writes the word in full in its sentences.'
	},
	'X-CNG': {
		symbol: '金圓',
		cite: read(
			'申報 (Shanghai), November 1948, no. 25411, p. 1, the paper’s price',
			'https://archive.org/details/shenbao-1948.11-401',
			'每份售金圓伍角'
		),
		note: 'The price is five jiao, half a gold yuan.'
	},
	'X-CNN': {
		symbol: '元',
		cite: read(
			'中報 (Zhongbao, Nanjing), 1 May 1943, p. 1, the paper’s price for half a year',
			'https://archive.org/details/zhongbao-nanjing-1943.05.01/page/n0',
			'半年七十五元'
		),
		also: [
			read(
				'新聞報 (Xinwenbao, Shanghai), 1 November 1943, p. 1, the paper’s price',
				'https://archive.org/details/xinwenbao-shanghai-1943.11.01/page/n0',
				'每份售一元'
			),
			read(
				'京報 (Jingbao, Nanjing), 1 May 1943, p. 1, the city’s money for small loans',
				'https://archive.org/details/jingbao-nanjing-1943.05.01/page/n0',
				'撥款十萬元'
			),
			read(
				'申報 (Shanghai), November 1944, p. 1, the paper’s price',
				'https://archive.org/details/shenbao-1944.11-319',
				'今日本報壹張售捌圓'
			)
		],
		note: 'Shen Bao’s price in 1944, in the full characters of accounts, has “圓”, as the notes do.'
	},
	'X-CNF': {
		symbol: '元',
		cite: read(
			'青島新民報 (Qingdao), 20 February 1940, p. 1, the paper’s price',
			'https://archive.org/details/qingdao-xinminbao-1940.02.20',
			'半年 六元五角'
		),
		also: [
			read(
				'東亞晨報 (Tung-Ya Morning News, Tianjin), 1 January 1942, p. 1, the paper’s price for half a year',
				'https://archive.org/details/dongya-chenbao-1942.01.01/page/n0',
				'半年七元'
			),
			read(
				'新北京 (Xin Beijing), 1 May 1943, p. 1, a change of money for rail passengers, in notes of the Federal Reserve Bank',
				'https://archive.org/details/xinbeijing-1943.05.01/page/n0',
				'聯銀券一百八十元'
			)
		]
	},
	'X-CNM': {
		symbol: '圓',
		cite: read(
			'盛京時報 (Fengtian, now Shenyang), 28 April 1936, p. 1, the paper’s price',
			'https://archive.org/details/shengjing-shibao-1936.04.28',
			'每月一圓四角（國幣）'
		),
		also: [
			read(
				'濱江日報 (Binjiang Ribao, Harbin), 1 June 1940, p. 1, the paper’s price for a month',
				'https://archive.org/details/bjrb-1940.06.01/page/n0',
				'一月壹圓四角'
			),
			read(
				'大同報 (Datongbao, Xinjing, now Changchun), 1 October 1935, p. 1, the paper’s price for a month',
				'https://archive.org/details/datongbao-1935.10.01/page/n0',
				'一個月國幣壹元壹角'
			),
			read(
				'哈爾濱五日畫報 (The Wuu-Ryh Pictorial News, Harbin), 20 October 1936, p. 1, its price for a year',
				'https://archive.org/details/harbin-wrhb-1936.10.20/page/n0',
				'全年國幣四元'
			)
		],
		note: '“元” is as common: 大同報 (Changchun, 1935) and 五日畫報 (Harbin, 1936) price themselves in it.'
	},
	'X-TWY': {
		symbol: '圓',
		cite: read(
			'臺灣日日新報 (Taipei), 4 January 1938, p. 1, the paper’s price',
			'https://archive.org/details/twnnsp-1938.01.04',
			'一ケ月前金壹圓五拾錢'
		)
	},
	'X-CNT': {
		symbol: '兩',
		cite: read(
			'申報 (Shanghai), 12 June 1872, p. 8, prices of cloth',
			'https://archive.org/details/shenbao-1872.06.12/page/n3',
			'花羽紗 萬花 四兩'
		)
	},
	'X-CNW': {
		symbol: '文',
		cite: read(
			'申報 (Shanghai), 12 June 1872, p. 1, the paper’s price',
			'https://archive.org/details/shenbao-1872.06.12',
			'零賣每張八文'
		)
	},
	'X-CNJ': {
		symbol: '圓',
		cite: read(
			'蒙疆年鑑 (Mengjiang Yearbook), 1944, p. 419, a grant to the women’s association in Zhangjiakou',
			'https://archive.org/details/1944_20260111/page/n420',
			'同會に補助金二百圓を交付し'
		)
	},
	'X-CNL': {
		symbol: '兩',
		cite: read(
			'欽定戶部軍需則例 (the Board of Revenue’s regulations for army supply, compiled by Agui, Heshen and others), vol. 1, loans to officers',
			'https://archive.org/details/02089766.cn/page/n50',
			'遊擊借銀二百兩'
		)
	},
	'X-JPC': {
		symbol: '文',
		cite: read(
			'塵劫記 (Jinkōki), Osaka, Kawachiya Tokubei and others, late Edo period, Tohoku University’s copy, image 13, a sum on changing silver into cash',
			'https://touda.tohoku.ac.jp/collection/en/database/library/public/10020000004727',
			'銀壱匁に銭八拾文にして'
		)
	},
	'X-JPR': {
		symbol: '両',
		cite: read(
			'塵劫記 (Jinkōki), Osaka, Kawachiya Tokubei and others, late Edo period, Tohoku University’s copy, image 10, a sum on changing silver into gold',
			'https://touda.tohoku.ac.jp/collection/en/database/library/public/10020000004727',
			'仍て廿五両一歩二朱と銀一匁と知るなり'
		)
	},
	'X-JPM': {
		symbol: '匁',
		cite: read(
			'塵劫記 (Jinkōki), Osaka, Kawachiya Tokubei and others, late Edo period, Tohoku University’s copy, image 10, a sum on changing silver into gold',
			'https://touda.tohoku.ac.jp/collection/en/database/library/public/10020000004727',
			'仍て廿五両一歩二朱と銀一匁と知るなり'
		)
	},
	AOK: {
		symbol: 'Kz',
		cite: read(
			'Diário da República (Angola), series I, no. 217, 13 September 1978, its price',
			'https://faolex.fao.org/docs/pdf/ang51567.pdf',
			'Preço deste número — Kz 4.00'
		)
	},
	GWP: {
		symbol: 'PG',
		cite: read(
			'Boletim Oficial (Guinea-Bissau), no. 3, 15 January 1977, its subscriptions',
			'https://faolex.fao.org/docs/pdf/gbs209812.pdf',
			'Fixada em PG. 600,00 a assinatura anual para os Serviços Públicos.'
		)
	},
	NIC: {
		symbol: 'C$',
		cite: read(
			'La Gaceta (Nicaragua), 28 March 1990, its price',
			'https://sajurin.enriquebolanos.org/docs/G-1990-03-28.pdf',
			'Valor C$ 15,000.00'
		)
	},
	'X-GPF': {
		symbol: 'fr.',
		cite: read(
			'Annuaire de la Guadeloupe et dépendances (Basse-Terre, 1860), p. 127, postage within the colony',
			'https://archive.org/details/bub_gb_9jZFAAAAYAAJ/page/n134',
			'sont taxés 80 centimes ou 1 fr. 20 cent. pour chaque 100 grammes'
		)
	},
	'X-VID': {
		symbol: '$',
		cite: read(
			'St. Croix Avis (Christiansted), 4 January 1870, report of the St. Croix Savings Bank',
			'https://www.loc.gov/resource/sn84037526/1870-01-04/ed-1/?sp=1',
			'Amount of former deposits.. $325,137 06'
		)
	},
	'X-YUG': {
		symbol: 'дин',
		cite: read(
			'Službeni glasnik Republike Srbije (Belgrade), no. 5, 12 January 1994, p. 1, highest flour prices',
			'https://slgl.pravno-informacioni-sistem.rs/api/Prins/viewAct/600450',
			'брашно Тип „850“ 17.600 дин/кг.'
		)
	},
	'X-YUO': {
		symbol: 'дин.',
		cite: read(
			'Službeni glasnik Republike Srbije (Belgrade), no. 115, 30 December 1993, its price',
			'https://slgl.pravno-informacioni-sistem.rs/api/Prins/viewAct/596100',
			'Цена овог броја 480.000.000 дин. (6 табака)'
		)
	},
	YUM: {
		symbol: 'дин.',
		cite: read(
			'Službeni glasnik Republike Srbije (Belgrade), no. 40, 8 September 1997, its price',
			'https://slgl.pravno-informacioni-sistem.rs/api/Prins/viewAct/597500',
			'Цена овог броја 7 дин.'
		)
	},
	YUR: {
		symbol: 'дин.',
		cite: read(
			'Službeni glasnik Republike Srbije (Belgrade), no. 2, 6 January 1993, its subscription',
			'https://slgl.pravno-informacioni-sistem.rs/api/Prins/viewAct/591000',
			'Годишња претплата 45.000 дин. (аконтација)'
		)
	},
	KRH: {
		symbol: '환',
		cite: read(
			'Criminal Code of the Republic of Korea, Act No. 293, 18 September 1953, art. 106 (Korean Law Information Center)',
			'https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=62390&efYd=19531003',
			'1만환 이하의 벌금에 처한다'
		)
	},
	'X-EUA': {
		symbol: 'EUA',
		cite: read(
			'Council Decision 78/870/EEC, 16 October 1978, art. 1',
			'https://www.legislation.gov.uk/eudn/1978/870/pdfs/eudn_19780870_adopted_en.pdf',
			'shall not exceed the equivalent of 1 000 million EUA in principal'
		)
	},
	'X-VNL': {
		symbol: 'đ',
		cite: read(
			'Ho Chi Minh City People’s Committee, Decision 387/QĐ-UB, 31 March 1978, retail prices',
			'https://caselaw.vn/van-ban-phap-luat/245996-quyet-dinh-387-qd-ub-nam-1978-ve-viec-binh-on-va-dieu-chinh-gia-ban-le-mot-so-hang-tieu-dung-do-uy-ban-nhan-dan-thanh-pho-ho-chi-minh-ban-hanh',
			['Đơn vị tính: đồng tiền miền Nam', 'kg 12đ 64đ']
		)
	},
	'X-ESE': {
		symbol: 'Escs.',
		cite: read(
			'Gaceta de Madrid, 30 January 1867, p. 4, prices at the Imprenta Nacional',
			'https://www.boe.es/gazeta/dias/1867/01/30/pdfs/GMD-1867-30.pdf',
			['á los precios siguientes: Escs. Mils.', 'Idem en tela 4,600']
		)
	},
	'X-MQF': {
		symbol: 'fr.',
		cite: read(
			'Souquet-Basiège, Le préjugé de race aux Antilles françaises (Saint-Pierre, Martinique, 1883), p. 174, a Fort-de-France judgment of 1870',
			'https://archive.org/details/bnf-bpt6k5774170v/page/n186',
			'liquidés à 744 fr. 35'
		)
	},
	'X-PTI': {
		symbol: 'reis',
		cite: read(
			'Revista Michaelense (Ponta Delgada, July 1919), p. 273, English food prices in island money',
			'https://archive.org/details/revistamichaelen0719pont_202508/page/n66',
			['Correspondente em moeda insulana', '1.150 reis']
		)
	},
	'X-PGM': {
		symbol: 'Mark',
		cite: read(
			'Police ordinance of the governor at Finschhafen, 18 August 1887, § 5, in Nachrichten über Kaiser-Wilhelms-Land und den Bismarck-Archipel (1888), p. 96',
			'https://www.digitale-sammlungen.de/en/view/bsb11612925?page=104',
			'werden mit Geldstrafe bis zu 50 Mark resp. mit Haft bestraft'
		)
	},
	'X-ROW': {
		symbol: 'lei',
		cite: read(
			'Românul (Bucharest), 18 April 1863, p. 1, subscription prices',
			'https://commons.wikimedia.org/wiki/File:Rom%C3%A2nul_1863-04-18.pdf',
			'Abonarea pentru districte de 152 lei'
		)
	},
	'X-THS': {
		symbol: 'Tls.',
		cite: read(
			'Bangkok Calendar for 1865 (Bangkok, American Missionary Association), p. 134, rice prices',
			'https://archive.org/details/b24862010/page/n137',
			'figures of 120 to 125 Tls. per Coyan for White No. 1'
		),
		also: read(
			'G. B. McFarland, An English–Siamese Pronouncing Hand-book (Bangkok, American Presbyterian Mission Press, 1900), image 318',
			'https://archive.org/details/anenglishsiames00mcfagoog/page/n318',
			'Ten catties, Sir (800 tcs.)'
		),
		note: '“tcs.” after the amount is also printed.'
	},
	'X-EAF': {
		symbol: 'Fls.',
		cite: read(
			'Practical coffee planting (Nairobi, Caxton (B.E.A.) Printing and Publishing, 1922), costs of a large estate, first year',
			'https://archive.org/details/practicalcoffeep00spro/page/n23',
			'Purchase of 30,000 coffee plants at Fls. 25/- per 1,000'
		),
		note: 'The book is of 1922, the year after the shilling replaced the florin; its costs are still in florins.'
	},
	'X-FRM': {
		symbol: 'liv.',
		cite: read(
			'Mémoire sur le traité concernant les mandats (Paris, Ant. Bailleul, 6 nivôse an 5, 26 December 1796), p. 24',
			'https://archive.org/details/memoiresurletrai00dijo_0/page/n25',
			'rendre un mandat de 100 liv., ou rendre 20 sols en argent'
		)
	},
	'X-KHL': {
		symbol: 'riels',
		cite: read(
			'Cambodia’s Plan d’équipement biennal, 1956–1957, p. 79, costs of studies for tourism',
			'https://archive.org/details/micro_IA40244302_0131/page/n64',
			'300.000 riels dont'
		)
	},
	'X-ESY': {
		symbol: 'lib.',
		cite: read(
			'Diario de Mallorca (Palma), 7 April 1809, p. 392, gifts to the hospitals',
			'https://archive.org/details/DiarioDeMallorca_18090407/page/n3',
			'Dinero ........ 129 lib. 6 s. 8 d.'
		)
	},
	'X-INM': {
		symbol: 'Rs.',
		cite: read(
			'Journal of the Asiatic Society of Bengal, vol. 2 (Calcutta, 1833), p. 323, the Society’s income',
			'https://archive.org/details/journalofasiatic218asia/page/n82',
			'the present income of the Society is Sa. Rs. 400 per mensem'
		),
		note: '“Sa.” is sicca: the rupee the Company struck in Bengal in the Mughal emperor’s name.'
	},
	LTT: {
		symbol: 'tal.',
		cite: read(
			'Kurier Wileński (Vilnius), 17 December 1992, p. 1, the Bank of Lithuania’s rate for the Russian rouble',
			'https://pbc.uw.edu.pl/id/eprint/16053/',
			'a za 1 rubel rosyjski — 0,75 tal.'
		)
	},
	'X-SUC': {
		symbol: 'руб.',
		cite: read(
			'Московские городские железные дороги, the city trams’ guide (Moscow, 1923), p. 7, fine set on 9 June 1923',
			'https://archive.org/details/moskovskiegorodskiezheleznyedorogisprav48/page/n12',
			'50 руб. дензнаками 1923 года'
		)
	},
	'X-SUD': {
		symbol: 'черв.',
		cite: read(
			'Katsenelenbaum, Денежное обращение России 1914–1924 (Moscow, 1924), p. 178, deposits at Prombank',
			'https://archive.org/details/katsenelenbaumzsdenezhnoeobrascheniero54/page/n183',
			'текущие счета в червонцах 2.119 тыс. черв.'
		)
	},
	'X-ECP': {
		symbol: '$',
		cite: read(
			'Mera, Catecismo de geografía de la república del Ecuador (Quito, Imprenta Nacional, 1875), p. 64, the towns’ revenues',
			'https://archive.org/details/catecismodegeog00meragoog/page/n74',
			'Imbabura, $ 14,445'
		)
	},
	'X-IRQ': {
		symbol: 'قران',
		cite: read(
			'Iran’s law on the municipal tax on vehicles, 5 Rabi I 1328 (March 1910), art. 1',
			'https://mashruteh.org/wiki/index.php?title=%D9%82%D8%A7%D9%86%D9%88%D9%86_%D9%85%D8%A7%D9%84%DB%8C%D8%A7%D8%AA_%D8%A8%D9%84%D8%AF%DB%8C_%D9%86%D9%88%D8%A7%D9%82%D9%84',
			'درشکه مطلقاً دوازده قران'
		)
	},
	'X-OMS': {
		symbol: 'ريال',
		cite: read(
			'Omani Nationality Law no. 1/72, published 27 April 1972',
			'https://qanoon.om/p/1972/legacy1972001/',
			'بغرامة لا تزيد عن خمسمائة ريال سعيدي'
		)
	},
	'X-GUR': {
		symbol: 'روبية',
		cite: read(
			'Kuwait’s decree no. 34 of 1960 on health checks for returning pilgrims',
			'https://mesferlaw.com/%D9%85%D8%B1%D8%B3%D9%88%D9%85-%D8%A7%D9%85%D9%8A%D8%B1%D9%8A-%D8%B1%D9%82%D9%85-34-%D9%84%D8%B3%D9%86%D8%A9-1960-%D8%A8%D9%82%D8%A7%D9%86%D9%88%D9%86-%D8%A7%D8%AC%D8%B1%D8%A7%D8%A1%D8%A7%D8%AA-%D8%A7/',
			'وبغرامة لا تتجاوز ثلاثمائة روبية'
		),
		note: 'Kuwait used the Gulf rupee until its own dinar of 1961.'
	},
	'X-TNR': {
		symbol: 'ريال',
		cite: read(
			'Tunisia’s constitution of 1861, the ruler’s allowance',
			'https://gnazinews.blogspot.com/2019/10/1861_6.html',
			'وهو مليون ومائتا ألف ريال في السنة الواحدة'
		)
	},
	'X-AFR': {
		symbol: 'روپیه',
		cite: read(
			'Sirāj al-akhbār (Kabul), no. 1, 15 Shawwal 1329 (October 1911), p. 1, the yearly price; image 9',
			'https://hdl.handle.net/2333.1/rn8pk0wv',
			'در دارالسلطنه کابل ۸ روپیه کابلی'
		)
	},
	'X-GNR': {
		symbol: 'francs',
		cite: read(
			'Guinea’s Plan Septennal 1964–1970 (Ministry of Planning, Conakry, 1965), p. 3',
			'https://archive.org/details/micro_IA40244301_0098/page/n6',
			'une réserve de 159.775.000 francs'
		)
	},
	BAD: {
		symbol: 'BHD',
		cite: read(
			'Službeni list RBiH (Sarajevo), no. 16, 31 July 1993, p. 394, farm prices',
			'https://fmeri.gov.ba/media/2539/pravilnik-o-sadrzini-programa-elaborata-projekata.pdf',
			'173.000 BHD za kg'
		),
		note: 'For “bosanskohercegovački dinar”. The same letters are now the ISO code of Bahrain’s dinar.'
	},
	BAN: {
		symbol: 'BHD',
		cite: read(
			'Službene novine Tuzlansko-podrinjskog kantona (Tuzla), no. 4, 30 December 1995, p. 54',
			'https://vladatk.kim.ba/Vlada/Dokumenti/sl_novine/1995/sl_novine_4-1995.pdf',
			'Ukupan prihod 886.775.000.- BHD'
		),
		note: 'For “bosanskohercegovački dinar”. The same letters are now the ISO code of Bahrain’s dinar.'
	},
	HRD: {
		symbol: 'dinara',
		cite: read(
			'Narodne novine (Zagreb) 14/1992, gas prices',
			'https://narodne-novine.nn.hr/clanci/sluzbeni/1992_03_14_314.html',
			'12,73 hrvatskih dinara/m3'
		)
	},
	'X-RSO': {
		symbol: 'дин.',
		cite: read(
			'Ново време (Belgrade), 16 January 1943, the budget of Niš, reprinted in Ниш у листу „Ново време“ 1941–1944 (Niš archive), p. 282',
			'https://www.arhivnis.rs/Izdavacka%20delatnost/Monografske%20publikacije/Novo%20Vreme/Nis%20u%20listu%20Novo%20vreme%201941-1944.pdf',
			'Буџетски расходи износе 60.014,902 дин.'
		)
	},
	'X-ERT': {
		symbol: 'talleri',
		cite: read(
			'Royal decree of 10 August 1890 creating the coins of Eritrea, art. 5 (Gazzetta Ufficiale del Regno d’Italia, 4 September 1890)',
			'https://archive.org/details/18900904_208/page/n1',
			'una somma maggiore di dieci talleri eritrei o lire cinquanta'
		)
	},
	'X-REF': {
		symbol: 'fr.',
		cite: read(
			'Imhaus, Île de la Réunion: notice sur les principales productions de cette île (Paris, 1862), p. 18, a carpenter’s daily wage',
			'https://archive.org/details/noticesurlespri00imhagoog/page/n26',
			'se payant à la Réunion 2 fr. 50 ou 3 francs'
		)
	},
	'X-DKM': {
		symbol: 'Marck',
		cite: read(
			'Medelby, En liden Børne Forklaring (Copenhagen, 1597), on what a shekel is worth; image 420',
			'https://archive.org/details/den-kbd-pil-130018161193-001/page/n420',
			'som en halff Daler / eller To Marck Danske'
		),
		also: [
			read(
				'En ny Regnekonstis Bog (Copenhagen: Gutterwitz and Stöckelmann, 1576), on the units of the Rule of Three; image 213',
				'https://archive.org/details/den-kbd-pil-130018166675-001/page/n213',
				'Tal / Daler / Marck / Skilling'
			),
			read(
				'En ny Regnekonstis Bog (1576), with the sign; image 112',
				'https://archive.org/details/den-kbd-pil-130018166675-001/page/n112',
				'2000 [mark sign] skyldig'
			),
			read(
				'En ny Regnekonstis Bog (1576), another copy, which the app’s sign is drawn after; image 113',
				'https://archive.org/details/den-kbd-pil-130018149983-001/page/n113',
				'faar du 846 [mark sign]. 5 ß. 5 [penning sign]'
			)
		],
		note: 'Danish print of the time writes the mark as the word “Marck”, or with a sign of its own beside “ß” for the skilling. The sign has no character in Unicode, so the app draws it over the word.'
	},
	'X-USC': {
		symbol: 'dol.',
		cite: read(
			'Journals of Congress, vol. 2, for 1776 (Philadelphia), image 440, a prisoner’s allowance',
			'https://archive.org/details/journalsofcongre0276unit/page/n440',
			'31 weeks at 2 dollars a week, 62 dol.'
		)
	},
	'X-USN': {
		symbol: 'doll.',
		cite: read(
			'Journals of Congress for 1781, vol. 7, image 12, army pay',
			'https://archive.org/details/bim_eighteenth-century_journals-of-congress-an_continental-congress_1781_7/page/n12',
			'in bills of the new emissions: … 90 doll. per mo.'
		)
	},
	'X-XTF': {
		symbol: 'Fior.',
		cite: read(
			'Tesoro del foro toscano (Florence, 1835), image 251, on a ruling of 5 June 1829',
			'https://archive.org/details/bub_gb_fzzLUbuHJ6EC/page/n251',
			'condannato il Chelini in Fior. 144.'
		)
	},
	'X-SOR': {
		symbol: 'R.',
		cite: read(
			'L’Agricoltura coloniale, vol. 4 (Istituto agricolo coloniale italiano, Florence), p. 414, building costs in rupie and beze',
			'https://archive.org/details/lagricolturacolo04isti/page/n467',
			'travi grossi sbozzati del diametro di cm. 10-12 del costo di R. 2 l’uno'
		),
		also: [
			read(
				'Annuario delle Colonie 1926, p. 389, Italian Somalia’s port charges, in rupie (R.) and bese (b.)',
				'https://archive.org/details/annuario-colonie-1926-35/page/n422',
				'Facchini R. b.'
			)
		],
		note: 'The same port charges write Rp. in a sentence: “Rp. 0,25 per ogni collo”.'
	},
	'X-ESV': {
		symbol: 'lib.',
		cite: read(
			'Breve expression de lo actuado en el año 1726, on the taxes of the city of Valencia (1727), image 22',
			'https://archive.org/details/A11107710/page/n22',
			'y el presente de 1726. solo 13071. lib.'
		)
	},
	'X-MAR': {
		symbol: 'douros',
		cite: read(
			'Villes et tribus du Maroc, vol. 2, Casablanca et les Châouïa (for the Résidence générale of Morocco; Paris, 1915), land prices near Casablanca; image 62',
			'https://archive.org/details/villesettribusdu02missuoft/page/n62',
			'de 100 à 200 douros hassani la charrue'
		),
		note: 'A douro was five pesetas hassani. “P. H.”, common in books and budgets of the time, is the peseta hassani, a fifth of it. This book also shortens douros hassani to “D. H.”, but only as a weight, and no other source found does.'
	},
	'X-AOG': {
		symbol: '$',
		cite: read(
			'Diário de Lisboa, 17 March 1931, on the notes of the Banco de Angola; image 3',
			'https://archive.org/details/cc_dl_05749.013.03513/page/n3',
			'deve andar actualmente por cêrca de 45.000.000$00 angolares'
		)
	},
	'X-QDR': {
		symbol: 'ريال',
		cite: read(
			'Qatar’s Decree-Law 9 of 1969 on street vendors, art. 14, the licence fee',
			'https://www.mohamah.net/law/?p=47177',
			'رسم قدره خمسون ريالاً'
		)
	},
	'X-MUD': {
		symbol: '$',
		cite: read(
			'Judgments of the Supreme and Other Courts of Mauritius (1869), p. 2, a bankruptcy case',
			'https://archive.org/details/judgmentssuprem00pistgoog/page/n6',
			'his debts and liabilities amounted to $ 88,814.35 c.'
		),
		also: [
			read(
				'Transactions of the Royal Society of Arts and Sciences of Mauritius (Port Louis, 1873), image 93, with a slanted sign',
				'https://archive.org/details/transactionsofro7818roya/page/n93',
				'près de $115 net à l’arpent'
			),
			read(
				'Transactions of the Royal Society of Arts and Sciences of Mauritius, new series, vol. IX (Mauritius: Commercial Gazette, 1876), p. 9',
				'https://archive.org/details/transactionsofro976roya/page/n12',
				'd’élever le chiffre annuel des quotités à $ 10 au lieu de $ 8'
			)
		],
		note: 'The Royal Society’s printer uses a slanted sign.'
	},
	'X-ESM': {
		symbol: 'mrs.',
		cite: read(
			'Leyes del quaderno nuevo de las rentas de las alcavalas (the Catholic Monarchs’ sales-tax laws; Salamanca, about 1498–1500), law 42',
			'https://archive.org/details/A3350591/page/n24',
			'so pena de dos mil mr̃s para la nuestra camara'
		),
		note: 'The book prints the abbreviation with a stroke over the r.'
	},
	KRO: {
		symbol: '圓',
		cite: read(
			'朝鮮日報 (Chosun Ilbo, Seoul), 2 October 1948, p. 1, the paper’s monthly price',
			'https://archive.org/details/chosun-ilbo-1948.10.02m',
			'月定購讀料 貳百圓'
		),
		also: [
			read(
				'東亞日報 (Dong-A Ilbo, Seoul), 1 June 1948, p. 1, the paper’s price for a month',
				'https://archive.org/details/tongailbo-1948.06.01/page/n0',
				'貳百圓'
			),
			read(
				'白民 (Baekmin, Seoul), no. 21, 1 March 1950, back cover, the magazine’s price',
				'https://archive.org/details/baekmin-21-1950.03.01/page/n171',
				'臨時定價二五〇圓'
			)
		]
	},
	'X-LTS': {
		symbol: 'Lt',
		cite: read(
			'Žemės ūkio ministerijos metraštis XX, 1918–1938 (1940), p. 57',
			'https://archive.org/details/zum.xx/page/n52',
			'1934 m. nuo Lt 19,43 ligi Lt 114,91; 1935 m. nuo Lt. 20,70 ligi Lt 97,43'
		),
		also: [
			read(
				'Bibliografijos žinios (Kaunas), 1928, no. 3, its subscription price; front page',
				'https://archive.org/details/bibliografijos-zinios-1928-nr.-3/page/n0',
				'Prenumerata: metams (6 Nr.Nr.) Lt. 7,50'
			),
			read(
				'Trečias frontas, 1931, no. 4, a list of new books; image 53',
				'https://archive.org/details/tf-4_20201110/page/n53',
				'Vilnius. 1930 m. Kaina 4,50 lt.'
			)
		]
	},
	'X-XAR': {
		symbol: '𐅂',
		cite: read(
			'The first stele of the Athenian tribute lists (IG I³ 259–272, 454/3–440/39 BCE), Epigraphic Museum, Athens; photograph by Marsyas on Wikimedia Commons (CC BY-SA 3.0), lower left fragment',
			'https://commons.wikimedia.org/wiki/File:EPMA-IGI(3)259-272-Tribute_list-3.JPG',
			'ΔΔΔ𐅂𐅂𐅂ΙΙ'
		),
		also: read(
			'The Unicode Standard, code chart “Ancient Greek Numbers” (U+10140–1018F)',
			'https://www.unicode.org/charts/PDF/U10140.pdf',
			'10142 𐅂 GREEK ACROPHONIC ATTIC ONE DRACHMA'
		),
		note: 'The stone writes each drachma as ⊢: here 33 drachmas 2 obols, a sixtieth of a tribute of 2,000 drachmas.'
	},
	// The solidus's Greek name: nomisma.
	'X-XRS': {
		symbol: '𐆎',
		cite: read(
			'The Unicode Standard, code chart “Ancient Greek Numbers” (U+10140–1018F)',
			'https://www.unicode.org/charts/PDF/U10140.pdf',
			'1018E 𐆎 NOMISMA SIGN • currency sign and marker of weight'
		),
		also: wiki('Solidus (coin)', "The solidus (Latin 'solid'; pl.: solidi) or nomisma")
	},
	// The deben as the Old Kingdom wrote it on a weight: dbn, the intestine sign over water.
	'X-EGB': DEBEN_SIGN,
	'X-EGG': DEBEN_SIGN,
	// The logogram Babylonian scribes wrote for the shekel (Sumerian gín, Akkadian šiqlu).
	'X-XBS': {
		symbol: '𒂆',
		cite: read(
			'ePSD2 (electronic Pennsylvania Sumerian Dictionary), “giŋ [unit]”',
			'https://oracc.museum.upenn.edu/epsd2/sux/o0028200',
			['wr. giŋ₄ "a unit of weight, shekel; a unit of area; a unit of volume" [1] 𒂆', 'Akk. šiqlu']
		),
		also: wiki('Shekel', 'a unit of weight equivalent to the Sumerian gin2'),
		note: 'The cuneiform sign for the shekel, read gín (giŋ₄), which Akkadian texts wrote for šiqlu.'
	},
	// The metals' signs since antiquity: the Sun's for gold, the Moon's for silver.
	XAU: { symbol: '☉', cite: wiki('Alchemical symbol', 'Gold, corresponding with the Sun ☉') },
	XAG: { symbol: '☽', cite: wiki('Alchemical symbol', 'Silver, corresponding with the Moon ☽') },
	'X-DEG': {
		symbol: 'M',
		cite: read(
			'Anthropologie in pragmatischer Hinsicht (Leipzig: F. Meiner, 1912), the publisher’s new books of 1911/12, image 363',
			'https://archive.org/details/b24885046/page/n363',
			'Preis M. 7.—, geb. in Hfz. M. 9.50'
		),
		also: [
			read(
				'Wer ist’s? (Leipzig: Degener, 1909), Klinkhardt & Biermann’s advertisement, p. 8, image 1895',
				'https://archive.org/details/weristsserial41908dege/page/n1895',
				'Bd. 1—10 geb. je M. 3.—'
			),
			read(
				'J. A. Barth (Leipzig), catalogue of its books, 1906',
				'https://archive.org/details/bub_gb_747scH_LWtEC/page/n9',
				['Porträt in Heliogravüre auf chinesischem Papier', 'M. 1.50']
			)
		],
		note: '“M.” stands before the amount in publishers’ lists; the script ℳ heads price columns, and “Mk.” is also printed.'
	},
	'X-DEP': {
		symbol: 'M',
		cite: read(
			'Polen: Adressbuch für Industrie, Handel und Landwirtschaft (Berlin and Warsaw: Rudolf Mosse, 1917), p. 186, a newspaper’s price',
			'https://archive.org/details/bc.wbp.lodz.pl.ksiega_adresowa_dla_przemyslu_handlu_i_rolnictwa_1917_Cz3_12271/page/n209',
			'zum Preis v. 4,5 M. vierteljährl.'
		),
		also: [
			read(
				'O. Spengler, Der Untergang des Abendlandes (Munich: C. H. Beck, 1920), the publisher’s list, image 647',
				'https://archive.org/details/deruntergangdesa01spen/page/n647',
				'Geheftet M 22.50, gebunden M 30.—'
			),
			read(
				'P. Kammerer, Das Gesetz der Serie (Stuttgart: Deutsche Verlags-Anstalt, 1919), the publisher’s advertisement, image 508',
				'https://archive.org/details/DasGesetzDerSerie/page/n508',
				'Gebunden M 27.50'
			)
		],
		note: 'The script ℳ, the full stop in “M.” and “Mk.” are also printed.'
	},
	'X-CNR': {
		symbol: '元',
		cite: read(
			'People’s Daily (人民日报), 15 March 1950 (transcription)',
			'https://rmrb.zhouenlai.info/%E4%BA%BA%E6%B0%91%E6%97%A5%E6%8A%A5%EF%BC%881946-2003%EF%BC%89/1950/03/1950-03-15.htm',
			'全月经营总额为人民币一百三十五亿五千五百余万元'
		),
		also: [
			wiki('Renminbi', 'The currency symbol for the yuan unit is ¥'),
			read(
				'進步日報 (Jinbu Ribao, Tianjin), 25 November 1952, p. 1, the paper’s price',
				'https://archive.org/details/jinbu-ribao-1952.11.25/page/n0',
				'售人民幣六百元'
			),
			read(
				'大公報 (Dagongbao, Shanghai), 1 March 1950, p. 1, the price of government bonds',
				'https://archive.org/details/dagongbao-shanghai-1950.03.01/page/n0',
				'本旬公債牌價 三一六二八元'
			)
		],
		note: 'People’s Daily and the 1955 State Council order write 元 (yuan) after the amount, usually in Chinese numerals; ¥ for the renminbi came later.'
	},
	'X-IDP': {
		symbol: 'Rp',
		cite: read(
			'Sedjarah pemerintahan kota Djakarta (Djakarta: Kotapradja Djakarta Raja, 1958), image 201',
			'https://archive.org/details/SedjarahpemerintahankotaDjakarta/page/n201',
			'Tahun 1950 — Rp. 35.583.545,—'
		),
		also: [
			read(
				'Mingguan Djaja (Djakarta), 16 September 1965, image 6',
				'https://archive.org/details/MingguanDjaja/page/n6',
				'sumbangan sedikitnja Rp. 1 miljar'
			),
			read(
				'Tan Thiam H., Ichtiar kearah standardisasi tjara-tjara pemeriksaan laboratorium mengenai Mycobacterium tuberculosis (Djakarta, 1957), image 97',
				'https://archive.org/details/IA40154818_0024/page/n97',
				'kurang dari Rp. 500,— sebulan'
			)
		],
		note: 'Print of its years adds a full stop: “Rp. 500,—”.'
	},
	// Pakistani papers print Rs, not the ligature ₨.
	PKR: {
		symbol: 'Rs',
		cite: read(
			'The Express Tribune (Karachi), 2026',
			'https://tribune.com.pk/story/2595174/petrol-becomes-costlier-by-rs8-per-litre',
			'Petrol becomes costlier by Rs8 per litre'
		)
	},
	TJS: {
		symbol: 'с.',
		cite: read(
			'Alif Shop, Dushanbe, its price list, 22 January 2022 (Internet Archive copy)',
			'https://web.archive.org/web/20220122162633/https://alifshop.tj/',
			'Цена: 2 550 с.'
		),
		also: read(
			'Somon.tj, Tajikistan’s classified advertisements, 4 January 2024 (Internet Archive copy)',
			'https://web.archive.org/web/20240104195806/https://somon.tj/',
			'77 000 c.'
		),
		note: 'The Cyrillic letter с, for сомонӣ (somoni), as shops write it. The National Bank and the newspapers write the word in full. Wikipedia and currency converters give SM, but no Tajik document we found writes it.'
	},
	// Its sign was never encoded; IS was the usual form.
	ILR: {
		symbol: 'IS',
		cite: read(
			'The Jerusalem Post Magazine, a notice, 11 March 1983, image 11',
			'https://archive.org/details/TheJerusalemPost1983IsraelEnglish',
			'IS 90 – non members'
		)
	},
	// CLDR's ₧ is a typewriter's ligature; people wrote "ptas" or "pts" after the amount.
	ESP: PTAS,
	// The Burmese kyat of 1952–1989 shares the article: written K, as the kyat still is.
	BUK: {
		symbol: 'K',
		cite: wiki('Myanmar kyat', 'The typical notation for the kyat is "K" (singular)')
	},
	// The sol de oro: S/o from 1931 (S/. before, SYMBOLS_BEFORE).
	PES: {
		symbol: 'S/.',
		cite: read(
			'Peru, Law 23350 (budget for 1982), 29 December 1981',
			'https://www2.congreso.gob.pe/sicr/cendocbib/con4_uibd.nsf/C1EBCAB7002D80B405257C20006DB3C9/$FILE/23350.pdf',
			'millones de soles oro (S/. 428,011’)'
		),
		also: read(
			'Instituto Peruano del Deporte, resolution 262-AD-83, 1983',
			'https://sistemas.ipd.gob.pe/secgral/resolucionesIPD/1983/201-300-AD-1983%20(3)/262-AD-83.pdf',
			"MONTO : S/. 3'000,000.00"
		),
		note: 'Wikipedia writes S/o, but Peruvian laws and resolutions of the time write S/. before the amount.'
	},
	// The tolar had no symbol of its own: written by its code, in shops too. The 1999 rules on
	// marking consumer prices required "SIT" beside a tolar price shown with another currency, and the
	// 2006 dual-pricing guidance "SIT" beside the euro's "EUR or €". The Bank of Slovenia's history
	// names no other form than SLT, in the early notes' microprint. Wikipedia's infobox gives "T",
	// uncited, and no Slovenian source does.
	SIT: {
		symbol: 'SIT',
		cite: read(
			'Slovenia, regulation on marking the prices of goods and services (Uradni list RS 63/1999), article 3',
			'https://pisrs.si/api/uradni-list/objava/u1999063.pdf',
			[
				'V primeru, da je poleg cene v tolarjih cena za blago ali za storitve označena tudi v drugih valutah',
				'tudi oznaka SIT'
			]
		),
		also: read(
			'Bank of Slovenia, the story of the tolar',
			'https://www.bsi.si/sl/gotovina/zgodba-o-tolarju',
			'V denarnem prometu se je uporabljalo skrajšano ime SIT.'
		)
	},
	// The Factbook tags Uruguayan pesos with "Ur" ("$Ur" for the peso uruguayo, written $): the
	// nuevo peso was N$.
	UYP: {
		symbol: 'N$',
		cite: factbook(1990, 'Uruguay', '1 new Uruguayan peso (N$Ur) = 100 centesimos'),
		also: read(
			'La Hora (Montevideo), its price, 8 October 1985, p. 1',
			'https://sitiosdememoria.uy/sites/default/files/2025-06/05/la-hora_n412_f8-10-1985.pdf',
			'No. 412 Precio N$ 30'
		)
	},
	AFA: {
		symbol: 'Af',
		cite: wiki('Afghan afghani', [
			'sign: ؋ or Af',
			'is the official currency of Afghanistan, a status it has held since the 1920s'
		])
	},
	AZM: {
		symbol: 'm.',
		cite: read(
			'Azerbaijan, postage stamp of 1993 overprinted with a new value; picture on Wikimedia Commons',
			'https://commons.wikimedia.org/wiki/File:Stamp_of_Azerbaijan_-_1994_-_Colnect_287791_-_Government_building.jpeg',
			'5 m.'
		),
		also: read(
			'Azerbaijan, 500-manat postage stamp, 1998; picture on Wikimedia Commons',
			'https://commons.wikimedia.org/wiki/File:Stamp_of_Azerbaijan_512.jpg',
			'500 m.'
		),
		note: 'The post’s short form. The central bank wrote “manat” in full.'
	},
	GHC: {
		symbol: '¢',
		cite: read(
			'Modern Ghana, 31 December 2006',
			'https://www.modernghana.com/entertainment/3757/2-musicians-for-court-for-breach-of-contract.html',
			'claiming ¢8 million'
		),
		also: [
			read(
				'Republic of Ghana, Budget Statement and Economic Policy, 2005 (Accra, 24 February 2005), PDF p. 7',
				'https://www.mofep.gov.gh/sites/default/files/budget-statements/Budget2005.pdf',
				'Revenue has increased from ¢4.4 trillion'
			),
			read(
				'Republic of Ghana, Budget Statement and Economic Policy, 2006 (Accra), PDF p. 31',
				'https://www.mofep.gov.gh/sites/default/files/budget-statements/Budget2006.pdf',
				'¢24,116.2 billion, equivalent to 24.9 of GDP'
			)
		],
		note: 'The ₵ sign came with the new cedi in 2007; old-cedi amounts were written with the cent sign ¢.'
	},
	MKN: {
		symbol: 'ден.',
		cite: read(
			'Sloboden pečat (Skopje), fuel prices, December 2026',
			'https://www.slobodenpecat.mk/fuel-prices/',
			'Дизел 87,5 ден/л'
		),
		note: 'Today’s denar has the same abbreviation; the price of 2026 shows it beside an amount.'
	},
	MZM: {
		symbol: 'MT',
		cite: read(
			'Estudos Moçambicanos, no. 1 (Maputo, Centro de Estudos Africanos, 1980), inside front cover',
			'https://archive.org/details/dli.ernet.535216/page/n0',
			'Preço — Moçambique: 75,00 MT'
		),
		also: [
			read(
				'Boletim da República (Maputo), series I no. 8, 3 March 1998, 2nd supplement, fines, PDF p. 3',
				'https://faolex.fao.org/docs/pdf/moz21233.pdf',
				'5 000 000,00 MT a 50 000 000,00 MT'
			),
			read(
				'Boletim da República (Maputo), series I no. 25, 24 June 2005, supplement, fines, PDF p. 6',
				'https://faolex.fao.org/docs/pdf/moz66142.pdf',
				'a 10 000 000,00 MT aquele que'
			),
			read(
				'Banco de Moçambique, Boletim do mercado monetário e cambial interbancário, April 2005, PDF p. 2',
				'https://bancomoc.mz/media/nyfdxqa1/75_335_tb1_pt_boletim_1trim05.pdf',
				'ao câmbio médio de 19.252,34 MT/USD'
			)
		]
	},
	SLL: {
		symbol: 'Le',
		cite: read(
			'Bank of Sierra Leone, Annual report 2015 (Freetown), p. 5 of the file',
			'https://bsl.gov.sl/BSL%20ANNUAL%20REPORT%20-%202015.pdf',
			'government allocated Le45.9bn to support recovery in this sector'
		)
	},
	STD: {
		symbol: 'Dbs',
		cite: read(
			'Téla Nón (São Tomé), public tender notice, 15 January 2015',
			'https://www.telanon.info/anuncios/2015/01/15/18454/concurso-publico-internacional-2/',
			'Dbs3.000.000,00(Três milhões de dobras)'
		)
	},
	TRL: {
		symbol: 'TL',
		cite: wiki('Turkish lira', 'a peg of TL 2.8 = US$1 was adopted in 1946')
	},
	'X-FIR': {
		symbol: 'mk',
		cite: read(
			'K. Merikoski, Laskuharjoituksia kansakoulun jatko-opetusta varten (Valistus, 1944), p. 42',
			'https://archive.org/details/laskuharjoituksia/page/n45',
			'Kuinka paljon korkoa tuottaa 300 mk 1 vuodessa 7 %:n mukaan?'
		),
		also: [
			read(
				'Förhandlingar och uppsatser (Svenska litteratursällskapet i Finland, Helsinki), a prize, January 1899; image 12',
				'https://archive.org/details/frhandlingaroch02finlgoog/page/n12',
				'pris af 2,000 mk för forskningsarbeten rörande svenska språket'
			),
			read(
				'Terra, the journal of the Geographical Society of Finland (Helsinki, 1913), rails for the Karelian railway; image 116',
				'https://archive.org/details/terrasuomenmaan03helsgoog/page/n116',
				'skenor till ett pris af 1 490 000 mk'
			),
			read(
				'Suomalaisen Kirjallisuuden Seura (Helsinki, 1919), the price of a book',
				'https://archive.org/details/alkusuomengeniti00tunkuoft/page/n1',
				'Hinta: 5 mk.'
			)
		]
	},
	ZMK: {
		symbol: 'K',
		cite: read(
			'Zambia, Budget address for 2008 to the National Assembly (Lusaka, 25 January 2008), p. 2',
			'https://www.parliament.gov.zm/sites/default/files/images/publication_docs/2008%20Budget%20Speech.pdf',
			'domestic borrowing amounted to K437 billion'
		),
		also: read(
			'Zambia, Ministry of Finance and National Planning, Economic report 2008 (Lusaka, February 2009), p. 10 of the file',
			'https://www.istmat.org/files/uploads/63541/2008_zambia_annual_economic_report.pdf',
			'grew by 6.0 percent to K3,777.2 billion in 2008'
		)
	},
	// As written in the countries themselves, where CLDR's English data has another form (₤, RF, USh,
	// ZK, CFPF, ₯) or none. Each was seen in at least two documents
	// (docs/currency-audit-progress.json lists them); one is quoted here.
	// Where documents write only the code (SRD), CLDR's symbol in the home locale is used
	// instead ($); a symbol that is just the ISO code is a last resort (SIT).
	DJF: {
		symbol: 'FDJ',
		cite: read(
			'Djibouti, Decree 2005-0101/PRE on a new banknote',
			'https://www.journalofficiel.dj/arabe/textes-juridiques/page/457',
			'portant émission d’un nouveau billet de 1.000 FDJ'
		)
	},
	STN: {
		symbol: 'Dbs',
		cite: read(
			'Diário da Assembleia Nacional (São Tomé e Príncipe), 17 December 2020',
			'https://www2.camara.leg.br/saotomeeprincipe/diarios-da-an/xi-legislatura-22-11-2018/ii-serie-a/5.a-sessao-legislativa/DAN016-IIS.pdf',
			'Despesas de Funcionamento fixadas no valor de Dbs 2.136.609.000,00'
		)
	},
	MLF: {
		symbol: 'FM',
		cite: read(
			'Journal officiel de la République du Mali, 1 January 1983, p. 5',
			'https://sgg-mali.ml/JO/1983/mali-jo-1983-01.pdf',
			'CENT DOUZE MILLIONS TROIS CENT VINGT CINQ MILLE FRANCS MALIENS (112 325 000 FM)'
		)
	},
	GNS: {
		symbol: 'sylis',
		cite: read(
			'Guinea, copyright law of 1980, article 48',
			'https://www.wipo.int/wipolex/fr/text/493832',
			'avec un minimum de 500 sylis'
		)
	},
	TMT: {
		symbol: 'manat',
		cite: read(
			'Turkmenistan’s oil and gas industry portal (oilgas.gov.tm), 26 November 2025, on the 2026 state budget',
			'https://oilgas.gov.tm/tm/posts/habarlar/15702',
			'Döwlet býujetini girdejiler we çykdajylar boýunça 131 845,1 mln. manat möçberinde tassyklady'
		)
	},
	BGL: {
		symbol: 'лв.',
		cite: read(
			'National Statistical Institute of Bulgaria, Statistical Yearbook 1991',
			'https://www.nsi.bg/file/17628/God1991.pdf',
			'до 0,49 лв. са включени в долната групировка'
		)
	},
	BGM: {
		symbol: 'лв.',
		cite: read(
			'Central Statistical Office of Bulgaria, Statistical Yearbook 1956',
			'https://www.nsi.bg/file/17457/God1956.pdf',
			'До 100 лв.'
		),
		also: [
			read(
				'Каталог на изданията на БАН (Sofia, 1956), the Academy of Sciences’ terms of sale; image 14',
				'https://archive.org/details/bulgaria-016.68-b871k/page/n14',
				'за суми над 400 лв.'
			),
			read(
				'Маньо Стоянов, Българска възрожденска книжнина, vol. 2 (1959), its price; image 2',
				'https://archive.org/details/bulgaria-015.497-so23b/page/n2',
				'Подвързия 3,30 лв. Цена 51,95 лв.'
			)
		]
	},
	DOP: {
		symbol: 'RD$',
		cite: read(
			'Diario Libre (Santo Domingo), 26 September 2025',
			'https://diariolibre.com/economia/energia/2025/09/26/el-precio-de-los-combustibles-queda-sin-variacion/3258710',
			'se destinarán RD$143.8 MM en subsidios'
		)
	},
	NAD: {
		symbol: 'N$',
		cite: read(
			'The Namibian, on fuel prices',
			'https://www.namibian.com.na/fuel-prices-to-remain-unchanged-in-october/',
			'averaging N$17.49 per US dollar in September'
		)
	},
	ZWL: {
		symbol: 'ZWL$',
		cite: read(
			'Commercial Farmers’ Union of Zimbabwe, on the 2019 mid-term budget',
			'https://cfuzim.org/wp-content/uploads/2019/08/budgetmid19.pdf',
			'Total revenues for 2019 are projected at ZWL$14.06 billion'
		)
	},
	ERN: {
		symbol: 'Nakfa',
		cite: read(
			'Gazette of Eritrean Laws, 26 January 2017, its price',
			'https://www.cms.int/dugong/sites/default/files/document/cms_nlp_eri_notice_127_2017.pdf',
			'Price Nakfa 25'
		)
	},
	VND: {
		symbol: 'đ',
		cite: read(
			'VietnamFinance, on a supermarket promotion',
			'https://vietnamfinance.vn/chuong-trinh-quang-ba-hang-viet-lon-nhat-nam-cua-saigon-coop-d131765.html',
			'hóa đơn từ 80.000đ'
		)
	},
	// The Central Bank and the government's daily write R; the financial statements, SCR.
	SCR: {
		symbol: 'R',
		cite: read(
			'Central Bank of Seychelles, Annual Report 2025',
			'https://www.cbs.sc/Downloads/publications/Annual%20Report%202025.pdf',
			'The hourly wage rate rose from R38.27 to R40.95'
		),
		also: read(
			'Seychelles Nation, 2026',
			'https://www.nation.sc/articles/33104/seychelles-nation-cover-price-to-increase-to-r15-from-january-2027',
			'will increase from R10 to R15'
		)
	},
	// The Comoros write FC (franc comorien); CLDR's CF is the narrow form in other languages.
	KMF: {
		symbol: 'FC',
		cite: read(
			'Ministry of Finance of the Comoros, citizens’ budget 2024',
			'https://finances.gouv.km/wp-content/uploads/2024/11/Direction-generale-du-Budjet-2024.pdf',
			'Montant des Dépenses ordinaires : 63 586 000 000 FC'
		)
	},
	// The Estonian kroon, kr after the amount, as in CLDR's Estonian data.
	EEK: {
		symbol: 'kr',
		cite: read(
			'Eesti Konjunktuuriinstituut, Eesti teraviljaturg saagiaastal 2008/2009 (Tallinn, 2009), p. 12',
			'https://digar.ee/arhiiv/en/download/230056',
			'ligi 9000 krooni (eelmisel saagiaastal 8300 kr)'
		),
		also: read(
			'Maamajanduse Infokeskus, Põllumajandustootjate majandusnäitajad 2009 (Jäneda, 2010), p. 6',
			'https://digar.ee/arhiiv/ru/download/211461',
			'peaks olema vähemalt 37 552 kr aastas'
		)
	},
	MDL: {
		symbol: 'lei',
		cite: read(
			'National Bank of Moldova, inflation report, February 2026',
			'https://bnm.md/files/Caseta_1_RI_februarie_2026.pdf',
			'3,62 lei/litru'
		)
	},
	GNF: {
		symbol: 'FG',
		cite: read(
			'Government of Guinea, on the supply and prices of staple foods',
			'https://gouvernement.gov.gn/marche-le-gouvernement-garantit-lapprovisionnement-et-la-maitrise-des-prix-en-soutenant-la-production-agricole-locale/',
			'la moyenne sous-régionale du prix d’un sac de 50 kg du riz est de 468 000 FG'
		)
	},
	// Egyptian English-language press has written LE since at least the 1970s; E£ isn't used.
	MRU: {
		symbol: 'MRU',
		cite: read(
			'Le Calame (Nouakchott), 16 June 2024',
			'https://www.lecalame.info/?q=node/16022',
			'le petit mouton qu’il a acquis à 4000 MRU'
		),
		also: read(
			'Chinguitel, prepaid tariffs',
			'https://www.chinguitel.mr/new_site/View/Individual/prepaid_mauritanian.php',
			'MauriNet 512 Mo 20 MRU'
		),
		note: 'Since the 2018 redenomination (10 old ouguiyas = 1 new), Latin-script prices are written MRU; before it, UM. Arabic writes the word أوقية, often adding جديدة (new) or قديمة (old).'
	},
	KHR: {
		symbol: '៛',
		cite: read(
			'Kampong Speu Provincial Department of Information, 4 December 2026',
			'https://kampongspeu.info.gov.kh/km/article/01a23f6c-f340-7681-8b2b-54edd1ef8164',
			'១៤,០០០,០០០៛'
		),
		also: read(
			'Cambodia, Ministry of Commerce, fuel prices for 11–20 March 2025',
			'https://www.moc.gov.kh/kh/news/2928',
			'ចុះថ្លៃ ១០០៛'
		),
		note: 'Cambodian government documents write ៛ after the amount (the Royal Gazette did so in 2004: ១.១៣៧.៥០០៛); newspapers usually write the word រៀល (riel) instead.'
	},
	MZN: {
		symbol: 'MT',
		cite: read(
			'Banco de Moçambique, METIX instant payments',
			'https://www.bancomoc.mz/pt/areas-de-actuacao/sistemas-de-pagamentos/metix/',
			'200.000,00 MT para particulares'
		),
		also: read(
			'Vodacom Moçambique, prepaid tariffs',
			'https://www.vm.co.mz/artigo/tarifario-pre-pago',
			'5.5 MT/min'
		),
		note: 'MTn marked the new metical only during the 2006 changeover, when old and new notes circulated together; from 1 January 2007 the abbreviation went back to MT.'
	},
	LBP: {
		symbol: 'LL',
		cite: read(
			"L'Orient Today, Fuel prices climb again in Lebanon",
			'https://today.lorientlejour.com/article/1477101/fuel-prices-climb-again-in-lebanon.html',
			'Diesel shows a similar trend, with an increase of LL38,000'
		)
	},
	SYP: {
		symbol: 'ل.س',
		cite: read(
			'Syria Today (sp-today.com), fuel prices',
			'https://sp-today.com/ar/',
			'بنزين 95 195 ل.س جديدة / لتر'
		)
	},
	'X-SYL': {
		symbol: 'ل.س',
		cite: read(
			'Athr Press, on the new Syrian banknotes',
			'https://athrpress.com/%d8%b1%d9%88%d9%8a%d8%aa%d8%b1%d8%b2-%d8%b3%d9%88%d8%b1%d9%8a%d8%a7-%d8%b3%d8%aa%d8%b5%d8%af%d8%b1-%d8%a3%d9%88%d8%b1%d8%a7%d9%82%d8%a7%d9%8b-%d9%86%d9%82%d8%af%d9%8a%d8%a9-%d8%ac%d8%af%d9%8a%d8%af/%d8%a7%d9%82%d8%aa%d8%b5%d8%a7%d8%af/',
			'صورة رئيس النظام السابق حافظ الأسد على فئة 1000 ل.س'
		)
	},
	EGP: {
		symbol: 'LE',
		cite: read(
			'Al-Ahram Weekly, Rising milk prices, 14 September 2023',
			'https://english.ahram.org.eg/NewsContent/50/1201/508267/AlAhram-Weekly/Egypt/Rising-milk-prices.aspx',
			'packaged milk has surged to LE40, rising from LE30'
		),
		also: read(
			'World Bank, Agricultural Price Management in Egypt, 1978',
			'https://documents1.worldbank.org/curated/en/958571468770933593/pdf/multi0page.pdf',
			'direct producer subsidies between 1973 and 1976 is shown as LE 602 millions'
		)
	},
	// Lao documents and notes write the word ກີບ; ₭ is a 1997 computer code-page character.
	LAK: {
		symbol: 'ກີບ',
		cite: read(
			'Lao Telecom, questions and answers',
			'https://www.laotel.com/la/faq.php',
			'ລາຄາຂາຍຊິມ 60,000 ກີບ'
		),
		also: read(
			'Unicode L2/98-061, KIP SIGN proposal, 1998',
			'https://www.unicode.org/L2/L1998/98061.pdf',
			'This character is required per STENO Lao PDR regulation.'
		),
		note: 'Wikipedia gives ₭. That sign comes from a 1997 Lao rule for computer character sets, not from use: the 1998 proposal that added it to Unicode attached no printed examples, and the Lao notes we checked, from 1957 to 2020, write the amount with the word ກີບ (kip), as Lao documents do today: 60,000 ກີບ.'
	},
	// UAE English-language press writes Dh; the 2025 sign replaces it from then (SIGNS_SINCE).
	AED: {
		symbol: 'Dh',
		cite: read(
			'Gulf News, UAE petrol prices for December 2026',
			'https://gulfnews.com/business/energy/uae-petrol-diesel-prices-for-december-2026-announced-1.500765579',
			'Super 98 petrol will cost Dh3.28 a litre'
		),
		also: [
			read(
				'The National (Abu Dhabi), 22 December 2026',
				'https://www.thenationalnews.com/business/property/2026/12/22/aldar-home-sales-dubai-project/',
				'Dh5.5bn in home sales'
			),
			read(
				'Emirates 24/7 (Dubai), on a bus crash, December 2026',
				'https://www.emirates247.com/uae/sharjah-bus-crash-world-star-holding-group-announces-dh1-million-aid-for-injured-workers-and-families-of-the-dead/9161',
				'Dh1 million aid'
			),
			read(
				'Etisalat (UAE), its price list, read in December 2026',
				'https://www.etisalat.ae/',
				'from AED 87/month'
			)
		],
		note: '“AED” is as common in price lists.'
	},
	// Moroccan government and press write DH after the amount, not د.م.
	MAD: {
		symbol: 'DH',
		cite: read(
			'Morocco, Ministry of Finance, tax circular no. 737 (Finance Act 2026)',
			'https://www.finances.gov.ma/Publication/dgi/2026/NC737LF2026.pdf',
			'pour le prix de 7 800 000 DH'
		)
	},
	// Sinhala documents write the rupee's abbreviation with its full stop: රු.10.00.
	LKR: {
		symbol: 'රු.',
		cite: read(
			'Yatiyantota Pradeshiya Sabha, fees for services',
			'https://yatiyantota.ps.gov.lk/?page_id=114',
			'ගාස්තු රු.10.00'
		),
		also: wiki('Sri Lankan rupee', 'symbol: ₨ in English, රු in Sinhala, ௹ in Tamil')
	},
	// The islands' governments and press write EC$, which tells it from other dollars.
	XCD: {
		symbol: 'EC$',
		cite: read(
			'St Kitts and Nevis Information Service, 6 November 2026',
			'https://www.sknis.gov.kn/2026/11/06/government-subsidies-keep-st-kitts-and-nevis-cooking-gas-prices-lowest-in-the-eccu/',
			'keep the cost of a 20-pound cylinder at EC$30'
		),
		also: [
			read(
				'NOW Grenada, 18 December 2026',
				'https://nowgrenada.com/2026/12/ec33-million-in-vat-free-sales/',
				'an estimated EC$33 million in sales'
			),
			read(
				'The St Kitts Nevis Observer, on the budget, December 2026',
				'https://www.thestkittsnevisobserver.com/ec1-093-billion-budget-focuses-on-social-protection-infrastructure-and-diversification/',
				'EC$87.3 million'
			),
			read(
				'iWitness News (St Vincent), 20 December 2026',
				'https://www.iwnsvg.com/2026/12/20/bramble-wants-ulp-govt-probed-over-13-5m-contingencies-fund-gap/',
				['probed over $13.5m Contingencies Fund gap', 'EC$178 million in unpaid bills']
			)
		],
		note: 'Papers at home also write a plain $.'
	},
	AON: {
		symbol: 'NKz',
		cite: read(
			'Diário da República (Angola), 9 June 1995, its price',
			'https://faolex.fao.org/docs/pdf/ang120478.pdf',
			'NKz 18 000.00'
		)
	},
	AOR: {
		symbol: 'KzR',
		cite: read(
			'Diário da República (Angola), 29 March 1996, its price',
			'https://faolex.fao.org/docs/pdf/ang65282.pdf',
			'KzR 6 000.00'
		),
		also: [
			read(
				'Diário da República (Luanda), series I no. 14, 5 April 1996, its price, p. 1',
				'https://faolex.fao.org/docs/pdf/ang202750.pdf',
				'Preço deste número — KzR 12 000.00'
			),
			read(
				'Diário da República (Luanda), series I no. 38, 15 August 1997, its price, p. 1',
				'https://faolex.fao.org/docs/pdf/ang121586.pdf',
				'Preço deste número — KzR: 420 000.00'
			)
		]
	},
	ZRZ: {
		symbol: 'Z',
		cite: read(
			'Supreme Court of Justice of Zaire, judgment of 1984',
			'https://www.droitcongolais.info/EN/files/3.14.-arret-1984.pdf',
			'48.300, 48.400 et 48.600 Z, soit au total 145.300 Z'
		),
		also: read(
			'Arrêté départemental on the price of matches (Kinshasa, 16 February 1980), art. 2',
			'https://www.droitcongolais.info/files/962.02.80-Arrete-du-16-fevrier-1980_Marche-des-allumettes-de-production-locale.pdf',
			'comprend 1,5 Z par carton de 1.500 boîtes'
		)
	},
	ZRN: {
		symbol: 'NZ',
		cite: read(
			'Info-Zaïre no. 111, February 1996',
			'https://www.africa.upenn.edu/Urgent_Action/apic_21296.html',
			'a monthly salary of 3 million NZ ($195 US)'
		)
	},
	GRD: {
		symbol: 'δρχ.',
		cite: read(
			'Greek Ministry of Finance, circular ΠΟΛ.1060 of 23 February 1998',
			'https://www.taxheaven.gr/circulars/1596',
			'Από 20.000 δρχ. σε 25.000 δρχ. το ποσό της μείωσης'
		)
	},
	MGF: {
		symbol: 'FMG',
		cite: read(
			'Madagascar, Law 97-041 on ionising radiation, article 46',
			'https://faolex.fao.org/docs/pdf/mad27015.pdf',
			'une peine d’amende de 5.000.000 FMG à 50.000.000 FMG'
		),
		also: read(
			'Loi no 99-022 portant code minier (Antananarivo, 19 August 1999), fines, PDF p. 38',
			'https://faolex.fao.org/docs/pdf/mad38643.pdf',
			'une amende de 5.000.000 à 50.000.000 FMG'
		)
	},
	MRO: {
		symbol: 'UM',
		cite: read(
			'Mauritania, Finance Law 2011-009 for 2011',
			'https://www.finances.gov.mr/Recueil_des_textes_relatifs_a_la_mission_du_Ministere/LF/TEXTES/LFI/Loi%202011-009%20LFI%20pour%202011.pdf',
			'trois cents millions d’ouguiyas (300.000.000 UM)'
		)
	},
	ITL: {
		symbol: 'L.',
		cite: read(
			'Gazzetta Ufficiale della Repubblica Italiana, 6 April 1999',
			'https://www.gazzettaufficiale.it/eli/gu/1999/04/06/79/sg/pdf',
			'L. 6.479.972.650'
		)
	},
	MXP: {
		symbol: '$',
		cite: read(
			'Diario Oficial de la Federación (Mexico), 1 April 1970',
			'https://sidof.segob.gob.mx/notas/getNewsletter/01-04-1970/Matutina/201227',
			'Valor del Bono $10,000.00'
		)
	},
	ROL: {
		symbol: 'lei',
		cite: read(
			'Romania, Ordinance 41/1998 on industrial property fees',
			'https://www.wipo.int/wipolex/en/text/498080',
			'amenda de la 100.000 la 500.000 lei'
		)
	},
	RWF: {
		symbol: 'Frw',
		cite: read(
			'Ministry of Finance and Economic Planning of Rwanda, 2026/27 budget',
			'https://www.minecofin.gov.rw/news-detail/government-presents-budget-framework-centered-on-resilience-and-inclusion',
			'The Government plans to allocate Frw 7,796.3 billion'
		)
	},
	UGX: {
		symbol: 'Shs',
		cite: read(
			'The Independent (Kampala), 1 December 2026',
			'https://www.independent.co.ug/dfcu-secures-shs141-96bn-afreximbank-facility-to-finance-ugandan-businesses/',
			'dfcu secures Shs141.96bn Afreximbank facility to finance Ugandan businesses'
		)
	},
	XAF: {
		symbol: 'FCFA',
		cite: read(
			'Cameroun24.net (Cameroon), 3 December 2026, on fuel subsidies',
			'https://cameroun24.net/article/77184-carburants-au-cameroun-la-subvention-de-letat-au-super-seffondre-de-75-en-decembre-voici-ce-qui-change.html',
			'Les automobilistes continuent de payer le litre de super à 840 FCFA à Douala.'
		)
	},
	XOF: {
		symbol: 'FCFA',
		cite: read(
			'Prime Minister’s Office of Senegal, “Baisse des prix des hydrocarbures”',
			'https://primature.sn/publications/communiques-officiels/baisse-des-prix-des-hydrocarbures',
			'Ancien prix : 990 FCFA/litre'
		),
		also: [
			read(
				'Lefaso.net (Ouagadougou), December 2026',
				'https://lefaso.net/Faux-Le-president-Ibrahim-Traore-n-offre-pas-30-000-FCFA-a-chaque-Burkinabe',
				"n'offre pas 30 000 FCFA à chaque Burkinabè"
			),
			read(
				'Losoxlo (Dakar), a flat to let, read in December 2026',
				'https://losoxlo.com/annonce/fyeynJvB52/loue-2-chambres-a-ouest-foire',
				'50 000 F /mois'
			)
		]
	},
	XPF: {
		symbol: 'F CFP',
		cite: read(
			'French Polynesia, Arrêté 767 CM of 20 June 2012',
			'https://www.service-public.pf/dpam/wp-content/uploads/sites/20/2025/09/Arrete-n°-767-CM-du-20-juin-2012-consolide-01.07.24.pdf',
			'une amende de 178 997 F CFP'
		),
		also: [
			read(
				'Les Nouvelles Calédoniennes (Nouméa), a car’s price',
				'https://www.lnc.nc/article/partenariats/articles-sponsorises/nissan-magnite-en-nouvelle-caledonie-un-crossover-a-partir-de-2-295-000-f-ttc',
				'à partir de 2 295 000 F TTC'
			),
			read(
				'Tahiti Infos (Papeete), its publisher’s notice, December 2026',
				'https://www.tahiti-infos.com/',
				'20 000 000 Fcfp'
			),
			read(
				'Les Nouvelles Calédoniennes (Nouméa), its subscription, read in December 2026',
				'https://www.lnc.nc/abonnements',
				'8 500 F Engagement'
			)
		],
		note: 'Papers also write “F” and “Fcfp”.'
	},
	ZMW: {
		symbol: 'K',
		cite: read(
			'News Diggers! (Lusaka), 4 December 2026',
			'https://diggers.news/opinion/2026/12/04/we-must-brace-ourselves-for-a-higher-cost-of-living/',
			'Diesel is now fetching K38.18, up from K34.45'
		)
	},
	SDP: {
		symbol: 'L.S.',
		cite: read(
			'Sudan Notes and Records, vol. 39 (Khartoum, 1958), p. 47',
			'https://archive.org/details/sudan-notes-and-records_1958_39/page/n66',
			'the total amount of loans in 1956 amounted to over L.S. 750,000 in the whole country'
		)
	},
	// R-139
	'X-CNP': {
		symbol: '貫',
		cite: read(
			'A Ming one-guan note of the Hongwu reign (1368–1398), its face, on Wikimedia Commons',
			'https://commons.wikimedia.org/wiki/File:1_Gu%C3%A0n_(1000_w%C3%A9n)_-_Treasury_of_the_Ming_Dynasty_(1368-1399)_01.jpg',
			'壹貫'
		)
	},
	// R-056, 2026-12-24: writing of each currency’s own years and country, read on the page images.
	CLE: {
		symbol: 'Eº',
		cite: read(
			'La Nación (Santiago), 25 September 1971, p. 8',
			'https://www.bibliotecanacionaldigital.gob.cl/colecciones/BND/00/PE/PE0001176_0633.pdf',
			'fijó en Eº 12,50 el precio máximo de venta al público del kilo de tomates'
		),
		also: [
			read(
				'La Nación (Santiago), 30 December 1971, p. 4',
				'https://www.bibliotecanacionaldigital.gob.cl/colecciones/BND/00/PE/PE0001176_0729.pdf',
				'entregue al de Vivienda la suma de Eº 390.972.090'
			),
			read(
				'La Nación (Santiago), 26 January 1972, p. 1 (masthead)',
				'https://arpa.udp.cl/uploads/r/cenfoto-udp/6/f/4/6f406682a1077320fb0218d71dbf0291a57d304e2b5ce67179a04345e2903edc/LN_1972_01_26_flat.pdf',
				'Provincia Santiago: Eº 2,30'
			)
		]
	},
	ARP: {
		symbol: '$a',
		cite: read(
			'Banco Central de la República Argentina, Comunicación “A” 450, 10 February 1984, p. 1',
			'https://www.bcra.gob.ar/archivos/Pdfs/comytexord/A0450.pdf',
			'Comunicación “A” 399 en $a 600.000'
		),
		also: read(
			'K64 Computación (Buenos Aires), no. 1, April 1985, image 2',
			'https://archive.org/details/K64Computacion/page/n2',
			'Precio de este ejemplar: $a 800'
		)
	},
	ARA: {
		symbol: '₳',
		cite: read(
			'Banco Central de la República Argentina, Comunicación “A” 1600, 3 January 1990, p. 3',
			'https://www.bcra.gob.ar/archivos/Pdfs/comytexord/A1600.pdf',
			'Ventas anuales (sin IVA ni Impuestos Internos): ₳ 157.200.000.-'
		),
		also: [
			read(
				'Babel (Buenos Aires), its price, April 1988',
				'https://ahira.com.ar/wp-content/uploads/2019/02/Babel-01.pdf',
				'Revista mensual. año I, nº 1, abril de 1988. ₳ 8.-'
			),
			read(
				'Babel (Buenos Aires), its price, May 1988',
				'https://ahira.com.ar/wp-content/uploads/2019/02/Babel-02.pdf',
				'Mayo 1988 ₳11'
			)
		]
	},
	BRB: {
		symbol: 'Cr$',
		cite: read(
			'Banco Central do Brasil, Resolução nº 330, 16 July 1975, p. 1',
			'https://www.bcb.gov.br/pre/normativos/res/1975/pdf/res_0330_v1_O.pdf',
			'no valor de Cr$600.000.000,00 (seiscentos milhões de cruzeiros)'
		),
		also: [
			read(
				'Revista Monitor de Rádio e Televisão, no. 296 (São Paulo, December 1972), advertisement, image 23',
				'https://archive.org/details/MRTV296Dez1972/page/n23',
				'Cr$ 18,50'
			),
			read(
				'Boletim do Banco Central do Brasil, July 1970, subscription price, image 127',
				'https://archive.org/details/boletimdobancoce0000banc_1_julhd1970/page/n127',
				'Brasil — Cr$ 30,00'
			)
		]
	},
	BRC: {
		symbol: 'Cz$',
		cite: read(
			'Secretaria da Receita Federal, Imposto de Renda, Pessoas Jurídicas, exercício 1988 (Brasília: Imprensa Nacional), image 429',
			'https://archive.org/details/imrendapessjur1988minif/page/n429',
			'VALORES EM CZ$ 1.000'
		),
		also: read(
			'Brasil Açucareiro (Rio de Janeiro: Instituto do Açúcar e do Álcool, January 1987), image 3',
			'https://archive.org/details/brasilacuca1987jan/page/n3',
			'ao preço de Cz$ 100,00 por exemplar'
		)
	},
	BRN: {
		symbol: 'NCz$',
		cite: read(
			'Almanaque Disney no. 213 (São Paulo: Editora Abril, February 1989), cover price',
			'https://archive.org/details/almanaque-disney-213-fevereiro-1989/page/n0',
			'NCz$ 0,63'
		),
		also: read(
			'Almanaque Disney no. 218 (São Paulo: Editora Abril, July 1989), cover price',
			'https://archive.org/details/almanaque-disney-218-julho-1989/page/n0',
			'NCz$ 1,80'
		)
	},
	BRR: {
		symbol: 'CR$',
		cite: read(
			'Eletrônica Total no. 68 (São Paulo, May 1994), advertisement, image 12',
			'https://archive.org/details/eletr-total-68/page/n12',
			'Até 28/05/94 - CR$ 69.500,00'
		)
	},
	BRE: {
		symbol: 'Cr$',
		cite: read(
			'Ação Games no. 12 (São Paulo, April 1992), advertisement, image 50',
			'https://archive.org/details/acao-games-12-abril-1992/page/n50',
			'vale postal no valor de Cr$ 35.000,00'
		),
		also: [
			read(
				'Games’ Feras no. 1 (Rio de Janeiro: Manchete, 1992), advertisement, image 66',
				'https://archive.org/details/games-feras-1/page/n66',
				'Este preço de Cr$ 30.000,00 é válido até o dia 03/02/92'
			),
			read(
				'Balanços Gerais da União, exercício de 1990, vol. 1 (Brasília: Imprensa Nacional, 1991), image 59',
				'https://archive.org/details/BalanosberaisdalRooo_2_oooBasbrazGerunV11990/page/n59',
				'cujos salários não excedessem Cr$ 23.017,30'
			)
		]
	},
	BRZ: {
		symbol: 'Cr$',
		cite: read(
			'Manaus Magazine, October–December 1965, advertisement, image 111',
			'https://archive.org/details/manaus-magazine-1965-out-dez/page/n111',
			'Preço — Cr$ 69.000'
		),
		also: [
			read(
				'Balanços Gerais da União relativos ao exercício de 1952 (Rio de Janeiro: Departamento de Imprensa Nacional, 1953), image 24',
				'https://archive.org/details/balger1952vol1uni/page/n24',
				'a despender Cr$ 28.565.846.641,80'
			),
			read(
				'Banco Central da República do Brasil, Resolução nº 5, 26 August 1965, p. 1',
				'https://www.bcb.gov.br/pre/normativos/res/1965/pdf/res_0005_v1_O.pdf',
				'crédito rural de valor até Cr$3.300.000 (três milhões e trezentos mil cruzeiros)'
			)
		]
	},
	HTG: {
		symbol: 'G.',
		cite: read(
			'Haïti, Code d’hygiène, d’assistance publique et sociale (Port-au-Prince: Impr. de l’État, 1954), image 59',
			'https://archive.org/details/codedhyginedas00hait/page/n59',
			'la somme de G. 1.500.000 (somme qui au taux d’échange de 5 Gourdes'
		),
		also: [
			read(
				'Recueil des lois et actes de la République d’Haïti de 1887 à 1904 (Port-au-Prince: chez l’auteur, 1912), image 63',
				'https://archive.org/details/recueildesloiset00hait/page/n63',
				's’élevant par mois à la somme de G.1,385.65'
			),
			read(
				'Banque de la République d’Haïti, Législation des banques et des institutions financières (Port-au-Prince, 1985), image 68',
				'https://archive.org/details/lgislationdesb00hait/page/n68',
				'billets à Gdes 750.000.000,00'
			),
			read(
				'Code douanier Dr. François Duvalier (Port-au-Prince: Imprimerie de l’État, 1963), p. 9, image 22',
				'https://archive.org/details/codedouanierdrfr01hait/page/n22',
				'CINQ CENTS GOURDES (G. 500.00)'
			),
			read(
				'Code du travail François Duvalier (Port-au-Prince: Imprimerie de l’État, 1961), art. 164, image 52',
				'https://archive.org/details/codedutravailfra01hait/page/n52',
				'une amende de G.50.00 à G. 500.00'
			)
		],
		note: '“Gdes” is also printed, and “G” in the finance ministry’s tables of 2026.'
	},
	CUP: {
		symbol: '$',
		cite: read(
			'Código de Defensa Social (La Habana: J. Montero, 1939), the publisher’s price list, image 7',
			'https://archive.org/details/codigodedefensas00cuba/page/n7',
			['465 págs.', '$4.00']
		),
		also: [
			read(
				'Enrique José Varona, De la colonia a la república (La Habana: Cuba Contemporánea, 1919), p. 44',
				'https://archive.org/details/delacolonialarep00varo/page/n47',
				'de una renta de $4,000 o pagan $800 de contribución directa al Tesoro'
			),
			read(
				'El primer centenario del Templete (La Habana: Sindicato de Artes Gráficas, 1928), image 29',
				'https://archive.org/details/elprimercentenar00lesc/page/n29',
				'terminadas con un costo total de $2,470.24'
			)
		]
	},
	VEB: {
		symbol: 'Bs.',
		cite: read(
			'Venezuela al día (Caracas: Imprenta Bolívar, 1928), image 237',
			'https://archive.org/details/venezuelaaldaven00viva/page/n237',
			['Departamento de Relaciones Interiores', 'Bs. 13.791.302,84']
		)
	},
	'X-BRS': {
		symbol: '$',
		cite: read(
			'A Lavoura: boletim da Sociedade Nacional de Agricultura (Rio de Janeiro), January–February 1908, price list, image 66',
			'https://archive.org/details/lavouraboletimda12soci/page/n66',
			['Dito 2ª', '1$700']
		),
		also: read(
			'Relatorio da Directoria Provisoria da Companhia Mogyana (Mogi Mirim, Typographia do Progresso, 1873), p. 4',
			'https://archive.org/details/ciamogiana1873set/page/n3',
			'entrando para o cofre da Companhia a quantia de Rs. 107:910$000'
		),
		note: 'The $ stands between the thousands and the units, often with “Rs.” before the amount.'
	},
	CYP: {
		symbol: '£',
		cite: read(
			'Cyprus, Annual medical and sanitary report for 1936 (Nicosia: Government Printing Office), image 10',
			'https://archive.org/details/b31481188/page/n10',
			'resulted in £1,933. 16s. 6p. being paid into revenue'
		),
		also: read(
			'Cyprus, Annual medical and sanitary report for 1944 (Nicosia: Government Printing Office), image 2',
			'https://archive.org/details/b31481267/page/n2',
			'£26,232 .. £25,803 .. £25,576'
		)
	},
	'X-NIG': {
		symbol: 'ƒ',
		cite: read(
			'K. Heyne, De nuttige planten van Nederlandsch-Indië (Batavia, 1922), image 62',
			'https://archive.org/details/denuttigeplanten1922heyn/page/n62',
			'voor ƒ 20'
		),
		also: [
			read(
				'K. Heyne, De nuttige planten van Nederlandsch-Indië, vol. 2 (Batavia: Ruygrok, 1916; for the government’s Museum voor Economische Botanie), image 49',
				'https://archive.org/details/denuttigeplanten02heyn/page/n49',
				'dan ƒ 3.— pp. voor te maken is'
			),
			read(
				'Tijdschrift voor Indische taal-, land- en volkenkunde, vol. 1 (Batavia, Lange, 1853), the price of cattle, image 268',
				'https://archive.org/details/tijdschriftvoor01indogoog/page/n268',
				'van koebeesten van ƒ 20 tot ƒ 50 per stuk'
			)
		]
	},
	'X-ICP': {
		symbol: '$',
		cite: read(
			'Bulletin économique de l’Indochine (Hanoi; volume printed 1901), image 12',
			'https://archive.org/details/bulletinconomiq00forgoog/page/n12',
			'ne dépasseront par 6,286 $ 71'
		),
		also: [
			read(
				'P. Doumer, Situation de l’Indo-Chine (1897–1901) (Hanoi: F. H. Schneider, 1902), table, image 160',
				'https://archive.org/details/situationdelind00doumgoog/page/n160',
				'4.889.672 $ 40'
			),
			read(
				'H. Brenier, Essai d’atlas statistique de l’Indochine française (Hanoi, Imprimerie d’Extrême-Orient, 1914), image 76',
				'https://archive.org/details/sc_0000867365_00000000679696/page/n76',
				'115.617 $ (y compris Saigon) en 1913'
			)
		]
	},
	'X-CLS': {
		symbol: '$',
		cite: read(
			'Diccionario personal de Chile, con el suplemento de 1924 (Santiago), image 57',
			'https://archive.org/details/diccionarioperso00unse/page/n57',
			'avaluado en $ 450,000'
		),
		also: [
			read(
				'Revista chilena de historia natural, vol. 25 (Santiago), publisher’s notice, image 5',
				'https://archive.org/details/revistachilenade25muse/page/n5',
				'Empastada en tela $ 10.00'
			),
			read(
				'Diccionario personal de Chile, with the supplement of 1924 (Santiago), image 127',
				'https://archive.org/details/diccionarioperso00unse/page/n127',
				'una propiedad avaluada en $ 30,000'
			)
		]
	},
	ARM: {
		symbol: '$ m/n',
		cite: read(
			'Don Quijote (Buenos Aires), 16 February 1884, subscription price, image 346',
			'https://archive.org/details/3944954.1/page/n346',
			'Suscrición por trimestre adelantado. $ m/n 1.00'
		),
		also: [
			read(
				'Censo general de la ciudad de Buenos Aires, vol. 3 (Buenos Aires, 1910), table head, image 302',
				'https://archive.org/details/censogeneraldep00martgoog/page/n302',
				'Valor efectivo $ m/n.'
			),
			read(
				'Los Libros (Buenos Aires), its price, July 1969',
				'https://ahira.com.ar/wp-content/uploads/2018/07/001.pdf',
				'$ 250'
			)
		],
		note: 'Short for pesos moneda nacional. The central bank’s list of old notes writes “m$n”, and Los Libros in 1969 “$”.'
	},
	PEI: {
		symbol: 'I/.',
		cite: read(
			'Oiga no. 405 (Lima), 11 July 1988, image 103',
			'https://archive.org/details/oiga07111988/page/n103',
			'Las entradas para el público cuestan I/. 500 y para los socios y alumnos I/. 350'
		),
		also: read(
			'Actualidad Sanmarquina, January–February 1990 (Lima: Universidad Nacional Mayor de San Marcos), schedule of fees, image 18',
			'https://archive.org/details/actualidad_202405/page/n18',
			'I/. 3,000.oo'
		),
		note: 'Peruvian print of its years puts a stroke before the full stop: “I/. 500”.'
	},
	'X-NFD': {
		symbol: '$',
		cite: read(
			'The Newfoundland Quarterly, vol. 4 (St. John’s), advertisement, image 39',
			'https://archive.org/details/v4t6newfoundlandquar04stjouoft/page/n39',
			['5 lb. boxes', '$1.50']
		),
		also: [
			read(
				'Report of the Newfoundland seal-fishery from 1863 to 1894 (St. John’s, 1894), image 11',
				'https://archive.org/details/cihm_13163/page/n11',
				'Net value $94,927.35'
			),
			read(
				'The Newfoundland Almanac for 1871 (St. John’s, J. Woods, 1870), image 79',
				'https://archive.org/details/cihm_37031/page/n79',
				'Annual Vote by the Legislature for the maintenance of the Force—$1200.'
			)
		]
	},
	'X-SKD': {
		symbol: '$',
		cite: read(
			'Annual report of the Sarawak Government Medical Department for 1924 (Kuching: Government Printing Office), image 13',
			'https://archive.org/details/b31478657/page/n13',
			'Salaries $8,223.50'
		),
		also: [
			read(
				'Annual report of the Sarawak Medical Department for 1948 (Kuching: Government Printing Office), image 11',
				'https://archive.org/details/b31717317/page/n11',
				'Medical and Health Services was $1,040,176'
			),
			read(
				'The Sarawak Museum Journal, vol. 1 (Kuching, 1911–13), image 284',
				'https://archive.org/details/sarawakmuseu119111913kuch/page/n284',
				'With prices of $60 and more per pikul for white pepper'
			)
		]
	},
	'X-NFP': {
		symbol: '£',
		cite: read(
			'Fourteenth annual report of the Newfoundland Church Society, 3 July 1855 (St. John’s), image 11',
			'https://archive.org/details/cihm_40002/page/n11',
			'contributing £30 per annum to the Society’s funds'
		),
		also: [
			read(
				'M. H. Warren, Lecture on Newfoundland and its fisheries (St. John’s, 1853), image 10',
				'https://archive.org/details/cihm_34141/page/n10',
				'the exports from Newfoundland sold for £2,830,000'
			),
			read(
				'Select cases from the records of the Supreme Court of Newfoundland (St. John’s, 1829), image 60',
				'https://archive.org/details/cihm_94106/page/n60',
				'amounting to the sum of £3,420 had become due'
			)
		]
	},
	'X-MYN': {
		symbol: '$',
		cite: read(
			'Report on the “birds’ nest” caves and industry of British North Borneo (Jesselton, 1931), image 10',
			'https://archive.org/details/Reportonquotbir00Chas/page/n10',
			['1926', '$39,497.00']
		),
		also: read(
			'North Borneo, Annual report of the Medical Department for 1937 (Sandakan: Government Printing Office), image 20',
			'https://archive.org/details/b31480871/page/n20',
			'$18,960.45 compared with $13,988.90'
		)
	},
	'X-TNF': {
		symbol: 'fr.',
		cite: read(
			'L’évolution économique de la Tunisie (Tunis: Imprimerie Rapide, 1921), image 35',
			'https://archive.org/details/IA41546425_0051/page/n35',
			'la somme de 851.827 fr. contre 22.896 fr.'
		),
		also: [
			read(
				'Prix courant … de graines & horticulture (Tunis: Établissement d’horticulture de Saint-Henry, winter 1922 – spring 1923), image 15',
				'https://archive.org/details/CAT109916848736607426/page/n15',
				'le cent, 20 fr.'
			),
			read(
				'Les allocations familiales en Tunisie (Tunis, 1953), image 62',
				'https://archive.org/details/IA41553217_0009/page/n62',
				'fixé à 12.000 frs de salaire par trimestre'
			),
			read(
				'Les produits tunisiens (Tunis, 1908), p. 14',
				'https://archive.org/details/lesproduitstunis00fran/page/n15',
				'Leur cours sur le marché de Tunis a varié durant l’année écoulée de 22 à 24 fr. le quintal'
			)
		],
		note: '“frs” is also printed.'
	},
	'X-DZR': {
		symbol: 'fr.',
		cite: read(
			'Bulletin officiel du gouvernement général de l’Algérie, 1874 (Alger), image 240',
			'https://archive.org/details/bulletinofficie13algegoog/page/n240',
			'De 2,400 fr. au sieur Pisier'
		),
		also: [
			read(
				'Grammaire bambara (Maison-Carrée, Algiers: imprimerie des missionnaires d’Afrique, 1913), image 78',
				'https://archive.org/details/grammairebambar00sauvgoog/page/n78',
				'40 pièces de 5 fr.) 200 fr.'
			),
			read(
				'Documents pour servir à l’étude du nord ouest africain, gathered by order of the governor general (Algiers, 1894), a table headed fr., image 596',
				'https://archive.org/details/documentspourser00lama/page/n596',
				'fr. 80.000'
			)
		]
	},
	'X-HUP': {
		symbol: 'P',
		cite: read(
			'Zsidó évkönyv for 1929 (Budapest), cover price',
			'https://archive.org/details/zsidoevkonyv3192unse/page/n0',
			'Ára P 7.50'
		),
		also: [
			read(
				'Polgárjogi és büntetőjogi határozatok tára (Budapest, Grill, 1942), image 305',
				'https://archive.org/details/polgarjogiesbunt00unse/page/n305',
				'perekben 100 P-t meg nem haladó értékre'
			),
			read(
				'Zemplén (Sátoraljaújhely), its price, 30 December 1934, p. 1',
				'https://epa.hu/04700/04772/03661/pdf/EPA04772_zemplen_1934_52.pdf',
				'Negyedévre 1·20 P, félévre 2·40 P, egész évre 4·80 P'
			),
			read(
				'Magyar Uriasszonyok Lapja (Budapest), its price, 1938, no. 22',
				'https://www.epa.hu/04000/04045/00454/pdf/EPA04045_magyar_uriasszonyok_lapja_1938_22.pdf',
				'egész évre 24 P, félévre 12 P'
			)
		]
	},
	'X-CZB': {
		symbol: 'K',
		cite: read(
			'Stavba českých dálnic (Praha: Spolek inženýrů, 1939), table headed K, image 26',
			'https://archive.org/details/stavba_ceskych_dalnic/page/n26',
			['K', 'Hrabě a Lozovský, Praha 16,197.685,40']
		),
		also: read(
			'Z vývoje české technické tvorby (Praha: Spolek českých inženýrů, 1940), advertisement, image 395',
			'https://archive.org/details/z_vyvoje_ceske_technicke_tvorby/page/n395',
			'Akciový kapitál K 54,000.000·—'
		)
	},
	'X-DER': {
		symbol: 'RM',
		cite: read(
			'Wilhelm Reuter, Magdeburg, wireless wholesaler’s catalogue 1935/36, image 3',
			'https://archive.org/details/wilhelmreutermagdeburgkatalog19351936/page/n3',
			'Mikrophon K. M. 1 . RM 86.—'
		),
		also: read(
			'Duden italiano (Leipzig: Bibliographisches Institut, 1939), publisher’s notice, image 986',
			'https://archive.org/details/dudenitalianodizweit/page/n986',
			'Jeder Band 1.80 RM.'
		),
		note: 'The documents cited print the plain letters RM, before or after the amount, not the script ℛℳ.'
	},
	'X-HIP': {
		symbol: '$',
		cite: read(
			'All about Hawaii: Thrum’s Hawaiian Annual (Honolulu, 1896), image 5',
			'https://archive.org/details/acp0143.1896.001.umich.edu/page/n5',
			'over $100,000 in lots have been sold'
		),
		also: [
			read(
				'Reports of decisions rendered by the Supreme Court of the Hawaiian Islands, terms to October 1886, with the rules in effect from April 1887 (Honolulu), image 9',
				'https://archive.org/details/reportsdecision07courgoog/page/n9',
				'in the sum of $50 for costs to accrue'
			),
			read(
				'Catalogue of the Loan Exhibition for the Benefit of the Institution’s Building Fund (Honolulu Library Association, 1882)',
				'https://archive.org/details/catalogueloanex01assogoog/page/n4',
				'will cost about $15,000'
			)
		]
	},
	'X-FJP': {
		symbol: '£',
		cite: read(
			'Report of the Commission appointed to inquire into the decrease of the native population (Suva: Government Printer, 1896), image 110',
			'https://archive.org/details/b24399401/page/n110',
			'sugar-cane, £4,768; cotton, £733; copra, £17,048'
		),
		also: [
			read(
				'Fiji, Annual medical and health report for 1937 (Suva: Government Printer), image 9',
				'https://archive.org/details/b31481322/page/n9',
				['£40,468 7 4', '£41,028 0 2']
			),
			read(
				'Inspector-General’s Report 1962–1963, South Pacific Health Service (Suva: Government Press), p. 11',
				'https://archive.org/details/b31484530/page/n14',
				'during 1962 and 1963 were £5,510 12s. 6d. and £9,919 7s. 6d. respectively'
			)
		]
	},
	FJD: {
		symbol: '$',
		cite: read(
			'Fiji, Report of the Medical Department for 1970 (Suva: Government Printing Department), table 3.7.4, image 12',
			'https://archive.org/details/b31481620/page/n12',
			['Budgetary provision and expenditure on health in Fijian dollars', '$ 2,209,335']
		),
		also: [
			read(
				'The Fiji Times (Suva), 19 December 2026',
				'https://www.fijitimes.com.fj/850k-theft-probe/',
				'THE alleged theft of $850,000 from Westpac Bank'
			),
			read(
				'Reserve Bank of Fiji, notice on the $2 coin',
				'https://www.rbf.gov.fj/core-functions/currency-management/fijis-2-coin/',
				'Fiji’s $2 Coin'
			)
		]
	},
	'X-MWP': {
		symbol: '£',
		cite: read(
			'Malawi, Ministry of Natural Resources, Development policies and plans, 1965–1969 (Zomba), image 42',
			'https://archive.org/details/developmentpolic00mala/page/n42',
			'£85,580'
		),
		also: read(
			'Malawi, Ministry of Economic Affairs, Development programme, 1968–70 (Zomba), image 5',
			'https://archive.org/details/micro_IA40244301_0039/page/n5',
			'Forestry will spend over £400,000'
		)
	},
	XEU: {
		symbol: 'ECU',
		cite: read(
			'Official Journal of the European Communities, C 1, 4 January 1990, price of an Office publication, p. 33 of the file',
			'https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ:C:1990:001:FULL',
			'per single-language volume: ECU 33,75'
		),
		also: [
			read(
				'Court of Auditors of the European Communities, Special Report No 3/90, Official Journal C 160, 29 June 1990, para. 1.1, p. 3 of the file',
				'https://www.eca.europa.eu/lists/ecadocuments/sr90_03/sr90_03_en.pdf',
				'The balance of borrowings outstanding at 31 December 1989 was almost 16 000 Mio ECU.'
			),
			read(
				'Patrick Honohan, Economic and Social Research Institute, Policy Research Series paper no. 15 (Dublin, 1992), p. 24 of the file',
				'https://www.esri.ie/system/files/media/file-uploads/2015-07/PRS15.pdf',
				'comes to (an undiscounted) 2,000 ECU (or about £1,500) per job'
			)
		],
		note: 'The Communities’ own documents print ECU, before or after the amount, not ₠.'
	},
	'X-GBP-AU': {
		symbol: '£',
		cite: read(
			'The pastoral possessions of New South Wales (Sydney, 1889), image 106',
			'https://archive.org/details/pastoralpossessi00hans/page/n106',
			'Annual rent, £165 19s. 0d. Rate per acre, 3d.'
		),
		also: [
			read(
				'J. Quick and R. R. Garran, The annotated constitution of the Australian Commonwealth (Sydney, 1901), image 105',
				'https://archive.org/details/annotatedconstit00quicuoft/page/n105',
				'the annual value of £15 or leasehold'
			),
			read(
				'The Cyclopedia of Victoria (Melbourne, 1903), image 13',
				'https://archive.org/details/cyclopediavicto00smitgoog/page/n13',
				'The civic revenue is £37,895'
			)
		]
	},
	'X-AUP': {
		symbol: '£',
		cite: read(
			'Australia, Department of Home Affairs, Digest no. 25 (Melbourne, 1916), image 18',
			'https://archive.org/details/digestno25issued00austrich/page/n18',
			'Remount Depôt—£1,500—authorized'
		),
		also: [
			read(
				'The Commonwealth of Australia (Melbourne: Government Printer, 1914), image 422',
				'https://archive.org/details/commonwealthofau00britrich/page/n422',
				'many herds are returning £14, £15, and even £20'
			),
			read(
				'E. J. Brady, Australia Unlimited (Melbourne: George Robertson, 1918), image 213',
				'https://archive.org/details/australiaunlimit00bradrich/page/n213',
				'price of a ton of potatoes is £3 in Grafton'
			)
		]
	},
	'X-GBP-NZ': {
		symbol: '£',
		cite: read(
			'New Zealand Official Year-Book 1906 (Wellington: Government Printer), image 41',
			'https://archive.org/details/newzealandoffic12deptgoog/page/n41',
			'His salary is £5,000'
		),
		also: [
			read(
				'Reminiscences of the early settlement of Dunedin and South Otago (Dunedin, 1912), image 82',
				'https://archive.org/details/reminiscencesofe00duneiala/page/n82',
				'but then it cost £80'
			),
			read(
				'Transactions and Proceedings of the New Zealand Institute, vol. 37 (Wellington, 1905), a society’s balance sheet, image 642',
				'https://archive.org/details/transactionsproc37newz/page/n642',
				'The one is an amount of £50'
			)
		]
	},
	'X-NZP': {
		symbol: '£',
		cite: read(
			'Yates’ annual, 1939 (Auckland: Arthur Yates & Co.), seed price list, image 66',
			'https://archive.org/details/CAT31354502/page/n66',
			['Aberbrothock', '13/6 £13/-/-']
		),
		also: [
			read(
				'Report of the Commission of Inquiry on the Fluoridation of Public Water Supplies (Wellington, 1957), image 207',
				'https://archive.org/details/b32173441/page/n207',
				'might cost about £1,000'
			),
			read(
				'Poirieria (Auckland Institute and Museum, conchology section, 1960s), shell prices, image 216',
				'https://archive.org/details/poirieria1319auck_0/page/n216',
				'varied from 5/-/- and £2/10/- for perfectly formed specimens'
			)
		]
	},
	'X-ZAP': {
		symbol: '£',
		cite: read(
			'Union of South Africa, Minutes of evidence of the Eastern Transvaal Natives Land Committee (Cape Town: Cape Times, government printers, 1918), image 125',
			'https://archive.org/details/minuteseastern00sout/page/n125',
			'more than £20 a morgen'
		),
		also: [
			read(
				'Journal of the Department of Agriculture, Union of South Africa, vol. 2 (Pretoria: Government Printing and Stationery Office), image 93',
				'https://archive.org/details/journalofdepartm02sout/page/n93',
				'the price was as low as £5 per ton'
			),
			read(
				'Minutes of Evidence of the Natal Natives Land Committee (Cape Town, Cape Times, government printers, 1918), image 13',
				'https://archive.org/details/minutesofevidenc00sout/page/n13',
				'an acre of good bananas is worth £100 to-day'
			),
			read(
				'Natal Province: Descriptive Guide and Official Hand-book (Durban, South African Railways Printing Works, 1911), harbour works, image 43',
				'https://archive.org/details/natalprovincedes00tatl/page/n43',
				'total estimated cost of the two works was about £85,000'
			)
		]
	},
	'X-BMP': {
		symbol: '£',
		cite: read(
			'O. A. Reade, Plants of the Bermudas (Hamilton: Royal Gazette Office, 1885), image 94',
			'https://archive.org/details/plantsofbermudas00read/page/n94',
			'representing a total value of £50,000'
		),
		also: [
			read(
				'Bermuda, Report of the Department of Agriculture for the year 1938, p. 6',
				'https://archive.org/details/report-agriculture-bermuda_1938/page/n9',
				'approximated to £5,400, mostly from sales in the United States'
			),
			read(
				'Bermuda Blue Book 1944 (Bermuda: The Hamilton Press Co., 1944), p. 7',
				'https://archive.org/details/bermuda-blue-book-1944/page/n9',
				['7 Horses', 'Each £1']
			)
		]
	},
	'X-JMC': {
		symbol: '£',
		cite: read(
			'The consolidated slave law, passed the 22d December, 1826 (Jamaica, 1827), image 11',
			'https://archive.org/details/consolidatedslav00jama/page/n11',
			'Imposes a penalty of £100 on the owner'
		)
	},
	'X-GBP-ZA': {
		symbol: '£',
		cite: read(
			'“Cape Times” Law Reports, cases of 1907 in the Supreme Court of the Cape of Good Hope (Cape Town), image 36',
			'https://archive.org/details/capetimeslawrep07courgoog/page/n36',
			'damages in the sum of £500'
		),
		also: [
			read(
				'Illustrated Official Handbook of the Cape and South Africa (Cape Town, 1893), image 545',
				'https://archive.org/details/illustratedoffic00nobliala/page/n545',
				'at a cost of £52,000'
			),
			read(
				'The South African Mining Journal (Johannesburg, 1891), a company’s capital, image 77',
				'https://archive.org/details/p2saminingengine21joha/page/n77',
				'has been fixed at £8,000, divided into 16,000 shares'
			)
		]
	},
	'X-JMP': {
		symbol: '£',
		cite: read(
			'The Handbook of Jamaica for 1903 (Kingston: Government Printing Office), image 98',
			'https://archive.org/details/handbookjamaica03unkngoog/page/n98',
			'of the Auditor General is £800'
		),
		also: [
			read(
				'McGeachy, Irrigation in the West Indies (Kingston, Jamaica, 1846), image 81',
				'https://archive.org/details/irrigationinwes00mcgegoog/page/n81',
				'A fixed price not exceeding £5 to £6 per lot'
			),
			read(
				'The statutes and laws of the island of Jamaica (Kingston: Government Printing Establishment, 1889), fees under Law 17 of 1873, image 50',
				'https://archive.org/details/cu31924016939062/page/n50',
				'for each £100 or portion of £100'
			),
			read(
				'The Handbook of Jamaica, 1893 (Kingston), image 287',
				'https://archive.org/details/handbookjamaica07cundgoog/page/n287',
				'the 31st March last £821,005 was on account of the Railway purchase'
			)
		]
	},
	'X-XWD': {
		symbol: '$',
		cite: read(
			'Trinidad and Tobago, Medical and sanitary report for 1952 (Trinidad: Government Printing Office, 1954), image 6',
			'https://archive.org/details/b31483379/page/n6',
			'expenditure will be reduced by nearly $17,540'
		),
		also: read(
			'Port of Spain, Administration report of the Public Health Department for 1951, image 47',
			'https://archive.org/details/b31487555/page/n47',
			'Average cost per cesspit emptied : $13.73'
		),
		note: 'Trinidad’s own reports write a plain $, not BWI$.'
	},
	'X-PEL': {
		symbol: 'Lp.',
		cite: read(
			'Mercurio peruano, vol. 1 (Lima, 1918), image 105',
			'https://archive.org/details/a1mercurioperua01limauoft/page/n105',
			'cerca de Lp.3.000,000'
		),
		also: [
			read(
				'Loreto: apuntes geográficos, históricos, estadísticos, políticos y sociales (Lima: La Revista, 1908), image 263',
				'https://archive.org/details/loretoapuntesge00fuengoog/page/n263',
				'Lp. 148,000:0:00'
			),
			read(
				'Boletín del Cuerpo de Ingenieros de Minas del Perú (Lima), image 669',
				'https://archive.org/details/boletndelcuerpo03minagoog/page/n669',
				'la cifra de Lp.417,708 es en realidad nominal'
			)
		]
	},
	'X-CAP': {
		symbol: '£',
		cite: read(
			'The Canada directory (Montreal: John Lovell, 1851), image 172',
			'https://archive.org/details/canadadirectoryc00montuoft/page/n172',
			'Board and Education, £25 to £30 per Annum'
		),
		also: [
			read(
				'Brown’s Toronto General Directory, 1856 (Toronto: W. R. Brown), p. xiii, on houses in King Street West',
				'https://archive.org/details/mightsgreatertor00unse/page/n22',
				'Rent about £100.'
			),
			read(
				'Hochelaga depicta (Montreal, 1846), p. 20',
				'https://archive.org/details/hochelagadepicta00unse/page/n33',
				'The whole cost of the building, exclusive of the ground, will be £7,000'
			)
		]
	},
	UZS: {
		symbol: 'soʻm',
		cite: read(
			'Lex.uz, Uzbekistan’s national database of legislation, the base calculation amount for 2026',
			'https://www.lex.uz/ru/bhm',
			'440 000 so‘m'
		)
	},
	MOP: {
		symbol: 'MOP',
		cite: read(
			'Macau Daily Times, on ferry fares, April 2026',
			'https://macaudailytimes.com.mo/ferries-to-raise-ticket-fares-this-week.html',
			'previously MOP160, will start costing MOP175'
		),
		also: [
			read(
				'Court of Final Appeal, Macao, case 32/2018, judgment, p. 4',
				'https://www.court.gov.mo/sentence/zh-a2e3a9b66bc79c00.pdf',
				'每項科處貳萬貳仟澳門元(MOP$22,000.00)之罰金'
			),
			read(
				'Court of Second Instance, Macao, case 553/2021, judgment, p. 3',
				'https://www.court.gov.mo/sentence/zh-788738f97b636585.pdf',
				'MOP$7,000.00'
			),
			read('Macau Business, December 2026', 'https://macaubusiness.com/', 'over MOP 2 million')
		],
		note: 'The courts write “MOP$”.'
	},
	ALL: {
		symbol: 'Lek',
		cite: read(
			'Albagame, an Albanian games shop, its price list, read in December 2026',
			'https://www.albagame.al/',
			'7,999 Lek'
		),
		note: 'Shops print “Lek”, “Lekë” (the plural) and “L”.'
	},
	// R-123, part 1 of the batch of 2026-12-24.
	AOA: {
		symbol: 'Kz',
		cite: read(
			'Expansão (Luanda), on bad loans, 21 December 2026',
			'https://expansao.co.ao/empresas/detalhe/credito-malparado-cresce-186-milhoes-usd-apesar-da-descida-da-inflacao-e-dos-juros-76743.html',
			'por cada 1.000 Kz emprestados'
		)
	},
	COP: {
		symbol: '$',
		cite: read(
			'El Tiempo (Bogotá), the price of its subscription, read in December 2026',
			'https://www.eltiempo.com/suscripcion-digital',
			'Desde $9.900/Mes'
		),
		also: [
			read(
				'El Colombiano (Medellín), on electricity bills, December 2026',
				'https://www.elcolombiano.com/negocios/ley-rescate-cuanto-subira-factura-energia-julio-2027-CC45219193',
				'el recibo de la luz subirá casi $3.800 más'
			),
			read(
				'Portafolio (Bogotá), on government bonds, December 2026',
				'https://www.portafolio.co/economia/gobierno-cerro-2026-con-emisiones-de-tes-por-82-1-billones-y-prepara-nuevas-subastas-para-enero-de-508691',
				'emisiones de TES por $82,1 billones'
			)
		]
	},
	MGA: {
		symbol: 'Ar',
		cite: read(
			'Yas Madagascar, a telephone company, its price list, read in December 2026',
			'https://www.yas.mg/devices/samsung-galaxy-a06/',
			'SAMSUNG Galaxy A06 549 000 Ar'
		),
		also: read(
			'Orange Madagascar, a prize notice, read in December 2026',
			'https://www.orange.mg/',
			"jusqu'à 1.000.000Ar"
		)
	},
	TOP: {
		symbol: '$',
		cite: read(
			'Matangi Tonga (Nukuʻalofa), 19 December 2026',
			'https://matangitonga.to/2026/12/19/eua-women-win-10000-tonga-fitness-competition',
			'women win $10,000'
		),
		also: [
			read(
				'National Reserve Bank of Tonga, foreign reserves, November 2026',
				'https://www.reservebank.to/',
				'$986.4M'
			),
			read(
				'Tonga Communications Corporation, its price list, read in December 2026',
				'https://www.tcc.to/',
				'T$870.00'
			)
		],
		note: 'Tonga Communications also writes “T$”.'
	},
	WST: {
		symbol: '$',
		cite: read(
			'Ministry of Finance of Samoa, fuel prices, December 2026',
			'https://www.mof.gov.ws/press-releases/december-2026-fuel-prices',
			'Petrol $4.09 ile lita'
		),
		also: [
			read(
				'Samoa Observer (Apia), classified advertisements, December 2026',
				'https://classifieds.samoaobserver.ws/listings/2-apple-imac-21-5-inch-500-wst',
				'$500 WST'
			),
			read(
				'Central Bank of Samoa, foreign reserves, October 2026',
				'https://www.cbs.gov.ws/',
				'SAT $1.68 Billions'
			)
		],
		note: 'The Central Bank of Samoa writes “SAT $”; “WS$” is also used.'
	},
	CLF: {
		symbol: 'UF',
		cite: read(
			'Portal Inmobiliario (Santiago), prices of flats, read in December 2026',
			'https://www.portalinmobiliario.com/',
			'Desde UF 2.676'
		),
		also: read(
			'Diario Financiero (Santiago), December 2026',
			'https://www.df.cl/',
			'multa de UF 20 mil'
		)
	},
	AUD: {
		symbol: '$',
		cite: read(
			'Australian Government, Budget 2026–27, front page',
			'https://www.budget.gov.au/',
			'Tax cut for Australian workers $250'
		),
		also: [
			read(
				'The Sydney Morning Herald, 23 December 2026',
				'https://www.smh.com.au/business/companies/coles-eyes-360-million-sales-boost-amid-woolies-struggles-20261223-p61ofq.html',
				'$360 million'
			),
			read(
				'ABC News (Australia), 21 December 2026',
				'https://www.abc.net.au/news/2026-12-21/bushfire-insurance-frustration-as-resilient-rebuilds-ignored/107055060',
				'a $25,000 insurance quote'
			)
		]
	},
	BBD: {
		symbol: '$',
		cite: read(
			'Barbados Revenue Authority, notice, December 2026',
			'https://bra.gov.bb/',
			'$83 Million'
		),
		also: [
			read(
				'Nation News (Bridgetown), business page, December 2026',
				'https://www.nationnews.com/category/business/',
				'GEL profits up to $96.5m'
			),
			read(
				'Central Bank of Barbados, news page, December 2026',
				'https://www.centralbank.org.bb/news',
				'Wins $6,000 BiMPay Grand Prize'
			)
		]
	},
	BND: {
		symbol: '$',
		cite: read(
			'DST (Brunei), a telephone company, its price list, read in December 2026',
			'https://www.dst.com.bn/',
			'from $0 to $148'
		),
		also: [
			read(
				'Progresif (Brunei), a telephone company, its price list, read in December 2026',
				'https://www.progresif.com/',
				'Speed $10'
			),
			read(
				'Imagine (Brunei), an internet company, its price list, read in December 2026',
				'https://www.imagine.com.bn/',
				'exclude B$10 fixed line'
			)
		],
		note: '“B$” is also written.'
	},
	TWD: {
		symbol: 'NT$',
		cite: read('Taipei Times, December 2026', 'https://www.taipeitimes.com/', 'to NT$1 trillion'),
		also: [
			read(
				'Focus Taiwan (Central News Agency), December 2026',
				'https://focustaiwan.tw/',
				'NT$19 billion'
			),
			read(
				'Ministry of Labor of Taiwan, on part-time workers’ pensions',
				'https://www.mol.gov.tw/',
				'時薪140元'
			)
		],
		note: 'In Chinese the amount is followed by 元.'
	},
	TND: {
		symbol: 'DT',
		cite: read(
			'Business News (Tunis), December 2026',
			'https://www.businessnews.com.tn/',
			'1 € = 3,322 DT'
		),
		also: [
			read(
				'Tunisianet, a shop, its price list, read in December 2026',
				'https://www.tunisianet.com.tn/',
				'0,000 DT'
			),
			read(
				'Wiki, a Tunisian shop, its price list, read in December 2026',
				'https://www.wiki.tn/',
				'0,00 TND'
			)
		],
		note: 'In French-language print, after the amount. Shops also write “TND”; د.ت. is the Arabic abbreviation.'
	},
	LYD: {
		symbol: 'د.ل.',
		cite: read(
			'Central Bank of Libya, exchange rates, 23 December 2026',
			'https://cbl.gov.ly/',
			'6.5339 د.ل'
		),
		also: read(
			'The Libya Observer (Tripoli), December 2026',
			'https://libyaobserver.ly/',
			'LD500,000 housing scam'
		)
	},
	BYN: {
		symbol: 'руб.',
		cite: read(
			'National Legal Internet Portal of Belarus, the base amount',
			'https://pravo.by/',
			'Базовая величина 45 руб.'
		),
		also: read(
			'A1 (Minsk), a telephone company, its price list, read in December 2026',
			'https://a1.by/',
			'от 81,20 руб/мес'
		),
		note: '“Br” was the sign before. The central bank approved ⃅ in 2026.'
	},
	FIM: {
		symbol: 'mk',
		cite: read(
			'Finland in figures 1982 (Helsinki: Central Statistical Office), p. 20',
			'https://archive.org/details/finlandinfigures00unse_0/page/n21',
			'Average income: 1970 8857 mk; 1979 26 554 mk.'
		)
	},
	NLG: {
		symbol: 'ƒ',
		cite: read(
			'De Nederlandsche Leeuw (The Hague: Koninklijk Nederlandsch Genootschap voor Geslacht- en Wapenkunde), 1895, its price, image 10',
			'https://archive.org/details/denederlandsche03wapegoog/page/n10',
			'verkrijgbaar per jaargang ad ƒ 6.00'
		),
		also: [
			read(
				'Algemeen Nederlandsch Familieblad (Rotterdam), a volume its library dates 1892, a bookseller’s list, image 332',
				'https://archive.org/details/algemeennederlan00vere/page/n332',
				['Het geheele werk compleet in drie prachtbanden', 'ƒ 200.—']
			),
			read(
				'Radio Amateur Magazine (Zandvoort), its price, November 1985',
				'https://archive.org/download/radio_amateur_magazine/RAM_062_1985_11_text.pdf',
				'Verkoopprijs ƒ 4,95 (incl. 5% BTW)'
			)
		]
	},
	PTE: {
		symbol: '$',
		cite: read(
			'Populações indígenas de Angola (Coimbra: Imprensa da Universidade, 1918), image 737',
			'https://archive.org/details/populaesindgena00dini/page/n737',
			'causas cujo valor não exceda a 20$00'
		)
	},
	BEF: {
		symbol: 'fr.',
		cite: read(
			'Exposition universelle d’Anvers 1894, Catalogue officiel général (Brussels: A. Mertens, 1894), image 51',
			'https://archive.org/details/catalogueofficie02expo/page/n51',
			'une couverture en bois pour serre, 10 fr.'
		),
		also: read(
			'Exposition universelle d’Anvers 1885, Catalogue officiel (Brussels, 1885), p. 11, a publisher’s prices',
			'https://archive.org/details/expositionunive00expo/page/n320',
			'Prix moyen des volumes, 3 fr. et 3 fr. 50'
		)
	},
	'X-ARE': {
		symbol: '$',
		cite: read(
			'Handbook of the River Plate (Buenos Ayres: Standard Printing Office, 1869), image 207',
			'https://archive.org/details/handbookofriverp00mulhrich/page/n207',
			'Vote of $30,000 to Dr.'
		)
	},
	'X-BCD': {
		symbol: '$',
		cite: read(
			'The laws of British Columbia (Victoria: Government Printing Office, 1871), an ordinance of March 1867, image 28',
			'https://archive.org/details/cu31924018100630/page/n28',
			'the sum of $566,658·30'
		),
		also: [
			read(
				'First Victoria directory, 3rd issue (Victoria: E. Mallandaine, 1871), a hotel’s charges, image 1',
				'https://archive.org/details/cihm_15577/page/n1',
				['Board and Lodging per week', '$5 to $6 50']
			),
			read(
				'The British Columbian (New Westminster), its price, 3 June 1865',
				'https://archive.org/details/TheBritishColumbian18650603/page/n1',
				'Terms per quarter, 10s., or $2.50'
			)
		]
	},
	'X-COB': {
		symbol: '$',
		cite: read(
			'Riqueza mineral de la República de Colombia (Bogotá: Imprenta de La Crónica, 1901), image 35',
			'https://archive.org/details/riquezaminerald00gambgoog/page/n35',
			'$ 668 millones, y $ 20 millones á la oriental'
		),
		also: [
			read(
				'Crónicas de Bucaramanga (Bogotá, 1896), image 174',
				'https://archive.org/details/crnicasdebucara00garcgoog/page/n174',
				'fué de $ 20, cobrados por comisión sobre el valor de unas letras'
			),
			read(
				'Santiago Cortés, Flora de Colombia, vol. I (Bogotá: Matiz, 1897), advertisement dated 1898',
				'https://archive.org/details/floradecolombia1cort/page/n305',
				'á $ 3 el ejemplar'
			)
		]
	},
	RHD: {
		symbol: '$',
		cite: read(
			'NADA: The Rhodesia Native Affairs Department Annual (Salisbury: Government Printer, 1979), image 63',
			'https://archive.org/details/TheRhodesiaNativeAffairsDept.AnnualFor1979/page/n63',
			'awarded him a prize of $300 for the best work in Shona'
		),
		also: [
			read(
				'The Story of Melsetter (Salisbury, 1971), a subscription, image 128',
				'https://archive.org/details/TheStoryOfMelsetter/page/n128',
				'(this had soon to be increased, and is now $2)'
			),
			read(
				'Official Journal of the Ninth Session of the Rhodesia Annual Conference (United Methodist Church), 1975, p. 28',
				'https://archive.org/details/officialjournalo09unit/page/n31',
				'The budget balance of $1108,20 and assessments for 1975'
			)
		]
	},
	ZWD: {
		symbol: '$',
		cite: read(
			'Delta Corporation Limited, Annual Report 2006 (Harare), PDF p. 10',
			'https://delta.co.zw/wp-content/uploads/2025/06/Delta-Corporation-Annual-Report-2006.pdf',
			'attributable to shareholders of the Company amounts to $182 billion'
		),
		also: [
			read(
				'Reserve Bank of Zimbabwe, Annual Report 2005, PDF p. 5',
				'https://www.rbz.co.zw/documents/ar/2005AnnualReport.pdf',
				'financial provisions capped at $12 trillion'
			),
			read(
				'Delta Corporation Limited, Annual Report 2005 (Harare), PDF p. 9',
				'https://delta.co.zw/wp-content/uploads/2025/06/Delta-Corporation-Annual-Report-2005.pdf',
				'Operating income grew by 234% to $630 billion'
			),
			read(
				'Gallery: the art magazine from Gallery Delta (Harare, 1994–97), an art prize, image 45',
				'https://archive.org/details/galleryartmagazi157121994199519961997gall/page/n45',
				'lucrative first prize of Z$25,000'
			)
		],
		note: '“Z$” also occurs, mostly beside “US$”.'
	},
	'X-ATK': {
		symbol: 'K',
		cite: read(
			'Österreichische botanische Zeitschrift, vol. 68 (Vienna, 1919), a bookseller’s prices, image 371',
			'https://archive.org/details/sterreichische68wien/page/n371',
			'Pospischil, Die Heimstätte. Gr. 8º. V und 141 S. Brosch. K 6·48.'
		),
		also: read(
			'Heinrich Lammasch, seine Aufzeichnungen, sein Wirken und seine Politik (Vienna: F. Deuticke, 1922), publisher’s advertisement',
			'https://archive.org/details/heinrichlammasch00lamm/page/n7',
			'Der jährliche Bezugspreis beträgt K 600.— für Österreich'
		)
	},
	'X-DEB': {
		symbol: 'Thlr.',
		cite: read(
			'Abhandlungen herausgegeben vom Naturwissenschaftlichen Vereine zu Bremen, vol. 1 (Bremen, 1866–68), the price of a catalogue, image 127',
			'https://archive.org/details/abhandlungenhera01natu/page/n127',
			'welcher für das Publikum 1 Thlr. kostet'
		)
	},
	CHF: {
		symbol: 'Fr.',
		cite: read(
			'Bibliographisches Bulletin der Schweizerischen Landesbibliothek, 1905 (Bern: Benteli), the price of a directory, image 10',
			'https://archive.org/details/bibliographisch01unkngoog/page/n10',
			'Zürich, Orell Füssli, 1905. [geb. fr. 10.—]'
		),
		also: [
			read(
				'Die Arve in der Schweiz (Basel: Georg, 1909), prices of seedlings, image 395',
				'https://archive.org/details/diearveinderschw12rikl/page/n395',
				'Preis Fr. 65‰'
			),
			read(
				'Das Eisenbahnwesen der Schweiz, vol. 1 (Zürich: Orell Füssli, 1913), image 169',
				'https://archive.org/details/daseisenbahnwese01weis/page/n169',
				'Haftpflichtentschädigungen von mehr als 20,000 Fr.'
			)
		]
	},
	GWE: {
		symbol: '$',
		cite: read(
			'Boletim Cultural da Guiné Portuguesa, 1956, on the colony’s accounts, p. 138',
			'https://archive.org/details/dli.ernet.448002/page/n70',
			['Custas contadas em processos do Contencioso', '2.280$80']
		),
		also: [
			read(
				'Nô Pintcha (Bissau), no. 10, 17 April 1975, p. 1',
				'https://nopintcha-chul.letras.ulisboa.pt/pdf/2019-11/No-Pintcha-1975-no-10.pdf',
				'TRISSEMANÁRIO NACIONAL PREÇO: 2$50'
			),
			read(
				'Nô Pintcha (Bissau), no. 56, 2 August 1975, p. 1',
				'https://nopintcha-chul.letras.ulisboa.pt/pdf/2019-11/No-Pintcha-1975-no-56.pdf',
				'TRISSEMANÁRIO NACIONAL * PREÇO: 2$50'
			)
		]
	},
	ANG: {
		symbol: 'NAf',
		cite: read(
			'Amigoe (Willemstad), 20 March 1993, a concert’s ticket, image 1',
			'https://archive.org/details/AMIGOE-1993-03-20/page/n1',
			'Toegangsprijs Naf 15,00 p.p.'
		),
		also: [
			read(
				'Arubaanse Courant (Oranjestad), May 1955, an examination fee, image 3',
				'https://archive.org/details/BNA-DIG-ARUBAANSECOURANT-1955-05/page/n3',
				'Het examengeld bedraagt: f. 10,—'
			),
			read(
				'Publicatieblad van Curaçao 2015 no. 67, Landsverordening of 23 November 2015, PDF p. 57',
				'https://gobiernu.cw/wp-content/uploads/2019/07/P.B._20015__no._67-2.pdf',
				'doch minimaal NAf 400.000,- beloopt'
			)
		],
		note: 'Dutch-language print on the islands also writes “f.” before the amount.'
	},
	USD: {
		symbol: '$',
		cite: read(
			'Los Angeles Times, 23 December 2026',
			'https://www.latimes.com/business/story/2026-12-23/waymo-could-face-2-5-million-penalty-for-transporting-minors',
			'could be fined $2.5 million'
		),
		also: [
			read(
				'US Bureau of Engraving and Printing, on US currency, read in December 2026',
				'https://www.bep.gov/currency',
				'more than $2.3 trillion worth of Federal'
			),
			read(
				'National Park Service, Yellowstone’s entrance fees, read in December 2026',
				'https://www.nps.gov/yell/planyourvisit/fees.htm',
				'Standard entrance pass is $20.00–$35.00'
			)
		]
	},
	INR: {
		symbol: '₹',
		cite: read(
			'The Hindu, December 2026',
			'https://www.thehindu.com/business/panacea-biotec-stock-surges-on-350-cr-unicef-vaccine-order/article71853552.ece',
			'surges on ₹350 cr.'
		),
		also: [
			read(
				'Business Standard, December 2026',
				'https://www.business-standard.com/india-news/parliament-approves-additional-govt-spending-of-1-10-trn-for-fy27-126122301086_1.html',
				'₹12,660 crore for food subsidy'
			),
			read(
				'Mint, December 2026',
				'https://www.livemint.com/politics/news/congress-income-fell-40-in-fy-2025-26-how-did-the-grand-old-party-spend-rs-539-crore-ec-filing-reveals-details-11797843011289.html',
				'spend ₹539 crore'
			)
		]
	},
	ILS: {
		symbol: '₪',
		cite: read(
			'Bug, an Israeli shop, its price list, read in December 2026',
			'https://www.bug.co.il/page/apple/watch/se/3?orderby=h&express-by-city=undefined',
			'1,139 ₪'
		),
		also: [
			read(
				'E-vrit, an Israeli bookshop, its price list, read in December 2026',
				'https://www.e-vrit.co.il/',
				'דיגיטלי 32 ₪'
			),
			read(
				'Ivory, an Israeli shop, its price list, read in December 2026',
				'https://www.ivory.co.il/',
				'449 ₪'
			)
		]
	},
	SSP: {
		symbol: 'SSP',
		cite: read(
			'The City Review (Juba), 20 July 2022',
			'https://cityreviewss.com/',
			'allocates SSP 75million to Upper Nile'
		),
		also: [
			read(
				'Eye Radio (Juba), on a savings group, December 2026',
				'https://eyeradio.org/korok-womens-savings-group-accumulates-ssp-38-86-million-to-improve-members-livelihoods/',
				'accumulates SSP 38.86 million to improve members’ livelihoods'
			),
			read(
				'Radio Tamazuj (Juba), on election fees',
				'https://www.radiotamazuj.org/en/news/article/opinion-a-licence-to-rule-south-sudans-election-fees-and-the-privatisation-of-democracy',
				'SSP 50 million for presidential candidates'
			)
		],
		note: 'Papers in Juba write the three letters, not £.'
	},
	CVE: {
		symbol: '$',
		cite: read(
			'Banco Comercial do Atlântico (Praia), houses for sale, read in December 2026',
			'https://www.bca.cv/',
			'Preço Base: 15.800.000$00'
		)
	},
	'X-DEN': {
		symbol: 'Thlr.',
		cite: read(
			'Allgemeine Historie der Reisen zu Wasser und Lande, vol. 21 (Leipzig: Arkstee und Merkus, 1774), preface, p. V',
			'https://archive.org/details/cihm_33456/page/n5',
			'von den ersten zehn Bänden noch 2 Thlr. 7 Gr. zu Gute'
		),
		also: [
			read(
				'Militair-Conversations-Lexikon, vol. 4 (Leipzig: C. Brüggemann, 1833), p. 571, image 586',
				'https://archive.org/details/militairconvers04lhgoog/page/n586',
				'Summe entspricht ungefähr 50 Thlr.'
			),
			read(
				'Archiv für das Studium der neueren Sprachen (Brunswick), vol. 15, on a book of 1853, p. 97',
				'https://archive.org/details/archivfrdasstud02spragoog/page/n108',
				'Subscriptionspreis 1 Thlr.'
			)
		]
	},
	SUR: {
		symbol: 'руб',
		cite: read(
			'Большая советская энциклопедия, 3rd ed. (Moscow, 1969 on), the volume’s imprint, image 697',
			'https://archive.org/details/B-001-033-601-30vols/page/n697',
			'Цена 1 экз. книги 5 руб. 50 коп'
		),
		also: read(
			'Альфа и омега: краткий справочник (Tallinn: Valgus, 1988), imprint, image 419',
			'https://archive.org/details/B-001-033-177-ALL/page/n419',
			'Цена 3 руб'
		)
	},
	VEF: {
		symbol: 'Bs.F.',
		cite: read(
			'El Universal (Caracas), advertisements, 31 May 2012',
			'https://web.archive.org/web/20120531232006/http://www.eluniversal.com/',
			'Mazda 3 Bs.F. 180.000'
		),
		also: [
			read(
				'Banco Central de Venezuela, the bank’s own site, 29 May 2012',
				'https://web.archive.org/web/20120530083027/http://www.bcv.org.ve/',
				'Bs.F./US$ 5,30'
			),
			read(
				'Mercado Libre Venezuela, prices of goods, 31 May 2012',
				'https://web.archive.org/web/20120531004207/http://www.mercadolibre.com.ve/',
				'BsF 1.819 99'
			),
			read(
				'Gaceta Laboral 15:1 (Maracaibo: Universidad del Zulia, 2009), on the minimum wage, PDF p. 18',
				'https://produccioncientifica.luz.edu.ve/index.php/gaceta/article/download/3603/3601',
				'SM aprobado en mayo de 2008 (Bs.F. 799,23)'
			)
		],
		note: 'Papers also wrote “Bs” alone, and shops “BsF”.'
	},
	// R-123, part 2 of the batch of 2026-12-24.
	'X-CNU': {
		symbol: '元',
		cite: read(
			'華北日報 (Huabei Ribao, Beiping), 1 January 1935, p. 1, the paper’s price for a year',
			'https://archive.org/details/huabei-ribao-1935.01.01/page/n0',
			'全年八元五角'
		),
		also: [
			read(
				'北平晨報 (The Peiping Morning Post), 1 January 1935, p. 1, the paper’s price for half a year',
				'https://archive.org/details/beiping-chenbao-1935.01.01/page/n0',
				'半年六元'
			),
			read(
				'大公報 (Ta Kung Pao, Shanghai), 1 January 1946, p. 1, the paper’s price',
				'https://archive.org/details/dagongbao-shanghai-1946.01.01/page/n0',
				'定價國幣三十元'
			)
		]
	},
	// R-056, R-123, 2026-12-24, second round: writing of each currency’s own years and country, read on the page images.
	'X-XMB': {
		symbol: '$',
		cite: read(
			'Annual report of the Medical Department, 1953 (Singapore, Government Printing Office, 1954), image 224',
			'https://archive.org/details/b31833792/page/n224',
			'The cost of maintenance of the laboratory at $3,493 is extremely low'
		),
		also: [
			read(
				'Report of the Ministry of Health, 1964 (Singapore, Government Publications Bureau), image 119',
				'https://archive.org/details/b31415738/page/n119',
				'at a cost of $249,029'
			),
			read(
				'City Council of Singapore, Annual report of the Health Department, 1955 (Singapore: Straits Times), image 12',
				'https://archive.org/details/b31753255/page/n12',
				'The total cost of mosquito control during the year was $985,971.52'
			)
		]
	},
	'X-GHN': {
		symbol: '£',
		cite: read(
			'Ghana Medical Field Units, Annual Report, 1959 (typescript), image 110',
			'https://archive.org/details/b31841545/page/n110',
			'180 miles of "clearing" in the North East cost £21,500'
		),
		also: read(
			'Ghana Medical Field Units, Annual Report, 1959 (typescript), image 56',
			'https://archive.org/details/b31841545/page/n56',
			'£G12,500 was provided for this project.'
		)
	},
	'X-NGP': {
		symbol: '£',
		cite: read(
			'Rural Health Report, Northern Nigeria (Kaduna, Government Printer, 1965), image 67',
			'https://archive.org/details/b3147858x/page/n67',
			'A sum of £48,000 has been voted for a new teaching school'
		),
		also: read(
			'Annual Report of the Ministry of Health, Northern Nigeria (Kaduna, Government Printer, 1961), image 12',
			'https://archive.org/details/b3141672x/page/n12',
			'Its total cost is about £65,000 per year'
		)
	},
	'X-XWP': {
		symbol: '£',
		cite: read(
			'Report on the Medical and Sanitary Departments, 1926–27 (Accra, Gold Coast, Government Printer, 1927), image 49',
			'https://archive.org/details/b31475577/page/n49',
			'a sum of over £1,380 in rents was obtained'
		),
		also: [
			read(
				'Laws of Barbados (Barbados: Advocate Printing Works, 1912), an act of 1908, image 39',
				'https://archive.org/details/cu31924017514450/page/n39',
				'Authority to borrow £1,000 for completion of Park.'
			),
			read(
				'St Vincent, Annual medical and sanitary report, 1934 (Kingstown: Government Printer), image 21',
				'https://archive.org/details/b31497305/page/n21',
				'Fines imposed totalled £23.'
			)
		]
	},
	'X-IEO': {
		symbol: '£',
		cite: read(
			'James Hardiman, The History of the Town and County of the Town of Galway (Dublin, W. Folds, 1820), image 496',
			'https://archive.org/details/historyoftowncou00hard/page/n496',
			'to be sold to the retailer at £40 the tun'
		),
		also: [
			read(
				'Statistical Survey of the County of Armagh (Dublin: Graisberry and Campbell, 1804), p. 251',
				'https://archive.org/details/statisticalsurv06socigoog/page/n287',
				['Thatching and straw', '£.7 19 3']
			),
			read(
				'Appendix to the Fever Hospital and House of Recovery report (no imprint; catalogued as Dublin, 1809), p. lxxxvi',
				'https://archive.org/details/b22009784/page/n45',
				['Maintenance, &c.', '£. 2300 0 0']
			),
			read(
				'Crim. Con.: report of the trial, Doyle v. Brown (Dublin: James Charles, 1820), p. 5',
				'https://archive.org/details/crimconafullfai00pleagoog/page/n9',
				'The damages are laid at £30,000'
			)
		],
		note: 'Some Dublin books write “l.” after the amount.'
	},
	'X-INE': {
		symbol: '$',
		cite: read(
			'A Jornada Continua (Goa, Imprensa Nacional, 1960), p. 311, grants to parishes',
			'https://archive.org/details/dli.ernet.535294/page/n156',
			['para conclusão das obras (1959)', '36 000$00']
		),
		also: read(
			'Ao Serviço da Mocidade Portuguesa (Goa, Imprensa Nacional, 1961), image 117',
			'https://archive.org/details/dli.ernet.448069/page/n117',
			'avaliadas em 27 000$00 anuais'
		)
	},
	'X-PLM': {
		symbol: 'mk.',
		cite: read(
			'Kalendarz spółdzielczy na rok 1922 (Warsaw, Związek Polskich Stowarzyszeń Spożywców, 1921), image 476',
			'https://archive.org/details/kalendarzspodzie1922zwia/page/n476',
			'który nie przekracza kwoty 500 mk.'
		),
		also: [
			read(
				'Dziennik Ustaw Rzeczypospolitej Polskiej 1922, item 751, court fees, p. 1453 (second page)',
				'https://api.sejm.gov.pl/eli/acts/DU/1922/751/text.pdf',
				'do 500.000 mk. włącznie'
			),
			read(
				'Polskie Pismo Entomologiczne, the Entomological Union’s general meeting of January 1923, image 166',
				'https://archive.org/details/polskiepismoento13192224pols/page/n166',
				'za rok 1923 na 2.000 Mp'
			)
		],
		note: '“Mp” (marka polska) after the amount is also printed.'
	},
	'X-PTR': {
		symbol: '$',
		cite: read(
			'Tentativa etymologico-toponymica, vol. 3 (Porto, Typographia Pereira, 1907–17), the price of wine, image 458',
			'https://archive.org/details/tentativaetymolo03ferr/page/n458',
			'a 72$000 réis a pipa'
		),
		also: [
			read(
				'Teófilo Braga, O povo portuguez nos seus costumes, crenças e tradições (Lisbon, Ferreira, 1885), image 263',
				'https://archive.org/details/opovoportuguezn00braggoog/page/n263',
				'contar de ouro no valor 20$000 réis'
			),
			read(
				'Catálogo da livraria de José Maria Nepomuceno (Lisbon: Francisco Arthur da Silva, 1897), prices of the appendix',
				'https://archive.org/details/catalogodalivra00silvgoog/page/n414',
				['Em papel commum in-8.º por assignatura', '1$500']
			)
		]
	},
	'X-LRL': {
		symbol: '$',
		cite: read(
			'Benjamin Anderson’s report of 1874 to the Liberian government, Narrative of the Expedition Despatched to Musahdu, first printed at Monrovia by the College of West Africa Press, 1912, image 42',
			'https://archive.org/details/narrativeofexped00anderich/page/n42',
			'horses at $30, $40 and $50 apiece'
		)
	},
	'X-UAN': {
		symbol: 'карб.',
		cite: read(
			'Klym Polishchuk, Тіні минулого (Kyiv, Siaivo, 1919), the price of a book of 1919; image 136',
			'https://archive.org/details/tini-mynuloho-klym-polishchuk-1919/page/n136',
			'Ціна 5 карб.'
		),
		also: [
			read(
				'D. Revutsky, Українські думи та пісні історичні (Kyiv, 1919), back cover, the price; image 307',
				'https://archive.org/details/revucky1/page/n307',
				'Ціна 12 карб.'
			),
			read(
				'Збірник законів і постанов Українського Правительства (laws of the Hetman and the Directory, compiled by I. Khrapko, Vienna, 1919), p. 19',
				'https://archive.org/details/zbirnykzakonivip00ukra/page/n20',
				'добові по 15 карб.'
			)
		],
		note: 'The word is карбованець; the notes write it in full.'
	},
	// R-056
	'X-KRY': {
		symbol: '圓',
		cite: read(
			'東亞日報 (Dong-A Ilbo, Seoul), 1 May 1925, p. 1, the paper’s price for six months',
			'https://archive.org/details/tongailbo-1925.05.01/page/n0',
			'五圓四拾五錢'
		),
		also: [
			read(
				'農民 (Nongmin, Seoul), vol. 4 no. 2, 10 February 1933, back cover, prizes for finding readers',
				'https://archive.org/details/nongmin-4-2-1933.02.10/page/n71',
				'獎勵金 二百圓'
			),
			read(
				'農民生活 (Nongmin Saenghwal), vol. 1 no. 5, 15 October 1929, a chemist’s advertisement from Busan; image 50',
				'https://archive.org/details/nongmin-saenghwal-1-5-1929.10.15/page/n50',
				'貳圓四十錢'
			)
		],
		note: 'In 1935 the Dong-A Ilbo’s price has the short form “円”.'
	},
	// R-056
	KPW: {
		symbol: '원',
		cite: read(
			'근로자 (Kulloja, Pyongyang), March 1961, farmers’ shares of cash, p. 50',
			'https://archive.org/details/kulloja-1961.03/page/n26',
			'700원의 현금'
		),
		also: [
			read(
				'조선 (Choson, Pyongyang), May 1961, the state budget, p. 1',
				'https://archive.org/details/choson-1961.05/page/n1',
				'수입은 23억 5천 988만 3천 원'
			),
			read(
				'근로자 (Kulloja, Pyongyang), May 1960, back cover, the price of a book',
				'https://archive.org/details/kulloja-1960.05/page/n34',
				'값 2 원 50 전'
			)
		],
		note: 'North Korean print writes the word after the amount; “₩” was not found in it.'
	},
	'X-KPL': {
		symbol: '원',
		cite: read(
			'근로자 (Kulloja, Pyongyang), March 1961, farmers’ shares of cash, p. 50',
			'https://archive.org/details/kulloja-1961.03/page/n26',
			'700원의 현금'
		),
		also: [
			read(
				'조선 (Choson, Pyongyang), May 1961, the state budget, p. 1',
				'https://archive.org/details/choson-1961.05/page/n1',
				'수입은 23억 5천 988만 3천 원'
			),
			read(
				'근로자 (Kulloja, Pyongyang), May 1960, back cover, the price of a book',
				'https://archive.org/details/kulloja-1960.05/page/n34',
				'값 2 원 50 전'
			)
		],
		note: 'North Korean print writes the word after the amount; “₩” was not found in it.'
	},
	// R-057
	'X-BSP': {
		symbol: '£',
		cite: read(
			'Bahamas, Medical and sanitary report for 1938 (Nassau: Government Printer), image 3',
			'https://archive.org/details/b31408230/page/n3',
			'Actual expenditure on the Medical and Sanitary Services for year 1938 was £34,879 16s. 5d.'
		),
		also: [
			read(
				'The Bahamas law reports (Nassau: Dupuch, 1906), a judgment of 1903, image 20',
				'https://archive.org/details/cu31924017501283/page/n20',
				'for the sum of £212. 15. 8. and £7. 7. 4. costs'
			),
			read(
				'Bahamas Blue Book, 1937, image 25',
				'https://archive.org/details/bahamas-blue-book-1937/page/n25',
				'which may be rented separately which shall exceed £30'
			)
		]
	},
	// R-057
	'X-RNP': {
		symbol: '£',
		cite: read(
			'Proceedings of the Southern Rhodesia Christian Conference (Bulawayo, 1960), image 8',
			'https://archive.org/details/proceedingsrelev1960sout/page/n8',
			'provide the Swedish Lutheran Mission with £300 per year'
		),
		also: [
			read(
				'Northern Rhodesia, Department of Lands, Annual report for 1957 (Lusaka: Government Printer, 1958), image 4',
				'https://archive.org/details/annual-report-research-branch-zambia_1957/page/n4',
				'The total revenue collected by the department amounted to £166,141.'
			),
			read(
				'Official Journal of the Rhodesia Annual Conference of the Methodist Church, 1962, image 28',
				'https://archive.org/details/officialjournalo24meth/page/n28',
				'the gift of £400 for the Chikwizo minister’s house'
			)
		]
	},
	// R-057
	'X-RHP': {
		symbol: '£',
		cite: read(
			'Rhodesiana, no. 10 (Salisbury: The Rhodesiana Society, July 1964), the society’s subscription, image 3',
			'https://archive.org/details/rhodesiana-vol-10/page/n3',
			'the subscription is £1 1s. 0d.'
		),
		also: [
			read(
				'Official Journal of the Rhodesia Annual Conference of the United Methodist Church, 1968 (Rhodesia Mission Press), image 27',
				'https://archive.org/details/officialjourn01unit/page/n27',
				'the gift of £7-0-0 from Chief Maranke'
			),
			read(
				'Rhodesiana (Salisbury), no. 21, 1969, its subscription, p. viii',
				'https://archive.org/details/Rhodesiana/page/n8',
				'the subscription is £1 10s. Rhodesian currency'
			)
		]
	},
	// R-057
	'X-SRP': {
		symbol: '£',
		cite: read(
			'Southern Rhodesia, Report on the public health, 1950 (Salisbury: Argus, 1952), image 28',
			'https://archive.org/details/b31477872/page/n28',
			'The profit on the farm amounted to £787.'
		)
	},
	// R-057
	'X-GMP': {
		symbol: '£',
		cite: read(
			'The development programme in education for the Gambia, 1965–1975 (Bathurst), image 11',
			'https://archive.org/details/micro_IA40244301_0038/page/n11',
			'The unit cost per classroom is £1,250.'
		)
	},
	// R-057
	'X-WSP': {
		symbol: '£',
		cite: read(
			'Western Samoa, Economic Development Board, report for 1965, image 30',
			'https://archive.org/details/micro_IA40244302_0141/page/n30',
			'The total cost of the projects included in this budget is £957,467.'
		),
		also: [
			read(
				'Western Samoa, Department of Agriculture, Forests and Fisheries, Annual Report, 1959 (typescript), image 6',
				'https://archive.org/details/dept-agriculture-forests-fisheries-annual-report_1959/page/n6',
				'for domestic use and sale £250,000'
			),
			read(
				'Ata Lafoia, the yearbook of the Church College of Western Samoa, 1963 (Apia), image 59',
				'https://archive.org/details/atalafoia6300chur/page/n59',
				'Your fine will be £ 10. 0. 0'
			)
		]
	},
	// R-057
	'X-PAP': {
		symbol: '£P',
		cite: read(
			'Jewish Agency, Statistical handbook of Middle Eastern countries (Jerusalem, 1945), image 21',
			'https://archive.org/details/statisticalhandb00jewi/page/n21',
			'Persons with £P. 1,000'
		),
		also: read(
			'Palestine Blue Book, 1937, image 13',
			'https://archive.org/details/palestine-blue-book-1937/page/n13',
			'Currency notes of £P. 100, £P. 50, £P. 10, £P. 5, £P. 1 and 500 mils. are in use'
		)
	},
	// R-057
	'X-ITK': {
		symbol: 'lir.',
		cite: read(
			'Corriere milanese (Milan), 2 August 1813, the paper’s price for a year, image 0',
			'https://archive.org/details/il-corriere-milanese-1813-08-images/page/n0',
			'Il prezzo annuale in tutto il regno d’Italia è di lir. 20 italiane'
		),
		also: [
			read(
				'Ragguaglio della moneta milanese coll’italiana (Milan: Destefanis, 1808), image 250',
				'https://archive.org/details/ragguagliodellam00fran/page/n250',
				'Italiane Lir. 1. Cent. 12.'
			),
			read(
				'Corriere milanese (Milan), September 1807, the price of a book, image 7',
				'https://archive.org/details/il-corriere-milanese-1807-09-images/page/n7',
				'è di lir. 2 milanesi lir. 1 cent. 54 ital.'
			)
		]
	},
	// R-057
	XCG: {
		symbol: 'Cg.',
		cite: read(
			'Curaçao, ministerial order on the prices of oil products, August 2026',
			'https://gobiernu.cw/wp-content/uploads/2026/07/159.-MRMAW-tot-wijzig.-Prijzenbesch.-aardolieprod._aug.-2026-1.pdf',
			'Gasoil 15 ppm Cg 1,8159 per liter'
		),
		also: [
			read(
				'Curaçao Chronicle, a fall in fuel prices, 2026',
				'https://www.curacaochronicle.com/post/local/fuel-electricity-and-water-prices-to-drop-in-curacao',
				'The price of a liter of regular gasoline will fall from Cg 1.98 to Cg 1.91'
			),
			read(
				'Curaçao, ministerial order on the prices of oil products, April 2026',
				'https://gobiernu.cw/wp-content/uploads/2026/04/80.-Mrmaw-wijziging-van-de-Prijzenbes.-aardolieproducten.pdf',
				'Gasoil 15 ppm Cg 2,2260 per liter'
			)
		]
	},
	// R-057
	TZS: {
		symbol: 'Sh',
		cite: read(
			'Mwananchi (Dar es Salaam), December 2026',
			'https://www.mwananchi.co.tz/mw',
			'wamekuwa wakipoteza hadi Sh3,500 katika kila Sh10,000'
		),
		also: [
			read(
				'The Citizen (Dar es Salaam), petrol prices in January 2026',
				'https://www.thecitizen.co.tz/tanzania/business/petrol-and-kerosene-prices-up-diesel-prices-down-in-january-5318874',
				'Diesel prices have fallen to Sh2,726 per liter from Sh2,779'
			),
			read(
				'The Chanzo (Dar es Salaam), 2 December 2026',
				'https://thechanzo.com/2026/12/02/petrol-and-diesel-prices-fall-in-december-as-kerosene-rises/',
				'In Dar es Salaam, petrol is capped at Sh3,608 a litre'
			)
		]
	},
	// R-057
	'X-ITQ': {
		symbol: 'lire',
		cite: read(
			'Royal decree of Joachim Napoleon on the new coins, in Ragguaglio della vecchia colla nuova moneta (Naples, 1812), image 2',
			'https://archive.org/details/bub_gb_4qHIInLOLJgC/page/n2',
			'in ragione di lire 4 40/100 per ogni ducato'
		)
	},
	// R-057
	SVC: {
		symbol: '₡',
		cite: read(
			'Diario Oficial (San Salvador), 3 July 1962, p. 6337, a town’s building works, image 0',
			'https://archive.org/details/julio-1962-parte-3-ocr/page/n0',
			'cuatrocientos cincuenta colones (₡ 24.450.00)'
		),
		also: [
			read(
				'Banco Central de Reserva de El Salvador, Ley de fundación y estatutos (San Salvador, 1940), p. 22, image 23',
				'https://archive.org/details/leyfundayestatutosguat/page/n23',
				'por valor nominal de ₡150,000.00'
			),
			read(
				'Revista Económica (San Salvador), December 1926, p. 123, customs revenue, image 52',
				'https://archive.org/details/revistaeconomica142guat/page/n52',
				'un notable aumento de ₡ 1.561.852'
			)
		]
	},
	// R-057
	MTP: {
		symbol: '£',
		cite: read(
			'Malta Blue Book, 1921, stamp duties, image 19',
			'https://archive.org/details/blue-book-malta-1921/page/n19',
			'1/- for each £ 100 or fraction of £ 100'
		),
		also: read(
			'Zammit, Malta: the islands and their history (Valletta: Malta Herald, 1929), p. 420, image 447',
			'https://archive.org/details/malta0018unse/page/n447',
			'a decrease of the Government’s expenditure by about £22,000'
		)
	},
	// R-123
	'X-VEL': {
		symbol: 'Bs.S',
		cite: read(
			'Gaceta Oficial de la República Bolivariana de Venezuela, no. 41.472, 31 August 2018, p. 1',
			'https://faolex.fao.org/docs/pdf/ven192652.pdf',
			'(Bs.S 1.800,00) mensuales'
		),
		also: [
			read(
				'Finanzas Digital (Caracas), the minimum wage from 1 September 2018',
				'https://finanzasdigital.com/gaceta-oficial-extraordinaria-n-6-403-se-incrementa-el-salario-minimo-mensual-a-bs-s-1-80000-mensuales-a-partir-del-1-de-septiembre-de-2018/',
				'(Bs.S 1.350,00) mensuales'
			),
			read(
				'Cámara Venezolana de la Construcción, circular on the minimum wage, 2018, p. 1',
				'https://cvc.com.ve/wp-content/uploads/2024/07/0011-2018-Ajuste-SMN.pdf',
				'quedaría en Bs. S. 1.800'
			),
			read(
				'Forvis Mazars Venezuela, InfoMazars no. 10-2018, on the tax unit of 11 September 2018',
				'https://www.forvismazars.com/ve/en/insights/forvis-mazars-insights/infomazars-n-10-2018',
				'DIECISIETE BOLIVARES SOBERANOS (Bs.S 17,00)'
			)
		]
	},
	// R-123
	'X-ZWN': {
		symbol: '$',
		cite: read(
			'Delta Corporation Limited, Annual Report 2008 (Harare), PDF p. 7',
			'https://delta.co.zw/wp-content/uploads/2025/06/Delta-Corporation-Annual-Report-2008.pdf',
			'on an after tax basis comes to $49 trillion and $188 trillion'
		),
		also: [
			read(
				'Delta Corporation Limited, Annual Report 2007 (Harare), PDF p. 7',
				'https://delta.co.zw/wp-content/uploads/2025/06/Delta-Corporation-Annual-Report-2007.pdf',
				'the Group share of which amounts to $11,8 billion'
			),
			read(
				'Zimbabwe Independent (Harare), 30 November 2007, the budget, as copied by The Zimbabwe Situation',
				'https://www.zimbabwesituation.com/old/nov30b_2007.html',
				'budget was $7 840 000 000 000 000'
			)
		],
		note: '“Z$” also occurs, mostly beside “US$”.'
	},
	// R-123
	ZWR: {
		symbol: '$',
		cite: read(
			'Reserve Bank of Zimbabwe, circular on bank charges, 13 November 2008, p. 2',
			'https://www.rbz.co.zw/documents/publications/circulars/revised-product-and-service-charges---13-november-2008.pdf',
			['Ledger fees (per transaction)', '$1,000']
		),
		also: read(
			'Reserve Bank of Zimbabwe, Annual Report 2008, the budget, PDF p. 22',
			'https://www.rbz.co.zw/documents/ar/2008AnnualReport.pdf',
			'budget surplus of $14.9 sextillion'
		),
		note: '“Z$” also occurs, mostly beside “US$”.'
	},
	// R-123
	'X-ZWF': {
		symbol: 'Z$',
		cite: read(
			'Delta Corporation Limited, Annual Report 2009 (Harare), PDF p. 39',
			'https://delta.co.zw/wp-content/uploads/2025/06/Delta-Corporation-Annual-Report-2009.pdf',
			'translated at a rate of US$1 = Z$200'
		),
		also: read(
			'The Herald (Harare), 3 February 2009, the new exchange rate, as copied by The Zimbabwe Situation',
			'https://www.zimbabwesituation.com/old/feb4a_2009.html',
			'Z$20 to the US dollar'
		)
	},
	// R-123
	'X-USD-ZW': {
		symbol: 'US$',
		cite: read(
			'Delta Corporation Limited, Annual Report 2010 (Harare), PDF p. 18',
			'https://delta.co.zw/wp-content/uploads/2025/06/Delta-Corporation-Annual-Report-2010.pdf',
			'for the year to 31 March 2010 totalled US$47,6 million'
		),
		also: [
			read(
				'Reserve Bank of Zimbabwe, Monetary Policy Statement, January 2010, PDF p. 18',
				'https://www.rbz.co.zw/documents/mps/mpsjan2010.pdf',
				'a total public debt of US$5.7 billion'
			),
			read(
				'Delta Corporation Limited, Annual Report 2012 (Harare), PDF p. 5',
				'https://delta.co.zw/wp-content/uploads/2025/06/Delta-Corporation-Annual-Report-2012.pdf',
				'increased by US$30 million over prior year to US$121 million'
			)
		]
	},
	// R-123
	SOS: {
		symbol: 'Sh. So.',
		cite: read(
			'Bollettino ufficiale della Repubblica Democratica Somala (Mogadishu), 3 November 1970, suppl. 1 bis to no. 11, its price, p. 1',
			'https://arcadia.sba.uniroma3.it/bitstream/2307/7321/1/74b.%20ANNO%20II.%20Mogadiscio_%203%20Novembre%201970_%20Suppl.%20N.1%20bis%20al%20N.%2011.pdf',
			'PREZZO: Sh. So. 5 per numero'
		),
		also: [
			read(
				'Bollettino ufficiale della Repubblica Democratica Somala (Mogadishu), 1 October 1970, no. 10, fines, PDF p. 3',
				'https://arcadia.sba.uniroma3.it/bitstream/2307/7229/1/63.%20ANNO%20I.%20Mogadiscio_%201%20Ottobre%201970_%20N.%2010.pdf',
				'10,000 to Sh. So. 50,000, and the essential article involved'
			),
			read(
				'Bollettino ufficiale della Repubblica Democratica Somala (Mogadishu), 28 July 1971, suppl. 4 to no. 7, its price, p. 1',
				'https://arcadia.sba.uniroma3.it/bitstream/2307/7433/1/48.%20ANNO%20II.%20Mogadiscio_%2028%20Luglio%201971_%20Suppl.%20N.%204%20al%20N.%207.pdf',
				'PREZZO: Sh. So. 5 per numero'
			),
			read(
				'Halgan (Mogadishu), no. 27, January 1979, p. 3 of the file',
				'https://www.marxists.org/subject/africa/periodicals/halgan/halgan-27.pdf',
				'January 1979 — Price Sh. SO. 2'
			),
			read(
				'Halgan (Mogadishu), nos. 39–41, January–March 1980, p. 3 of the file',
				'https://www.marxists.org/subject/africa/periodicals/halgan/halgan-39-41.pdf',
				'Jan. Feb. March 1980 — Price Sh.So.2'
			)
		]
	},
	// R-123
	SRG: {
		symbol: 'Sf',
		cite: read(
			'Finabank N.V., Jaarverslag 2003 (Paramaribo), balance sheets, PDF p. 5',
			'https://finabanknv.com/media/51211/jaarverslag2003.pdf',
			'BALANSEN PER 31 DECEMBER (x Sf 1.000)'
		),
		also: [
			read(
				'Staatsblad van de Republiek Suriname, 2002 no. 73, Algemene Geldboetewet, PDF p. 2',
				'https://www.sris.sr/wp-content/uploads/2022/10/SB-2002-No-73-Algemene-geldboetewet.pdf.pdf',
				'ten hoogste Sf.350.000,-'
			),
			read(
				'Decreet Stichting Staatsziekenfonds, 19 November 1980 (S.B. 1980 no. 120), PDF p. 4',
				'https://www.dna.sr/media/sbqha1sv/szf.pdf',
				'ten hoogste Sf. 5.000,-'
			)
		],
		note: 'Laws often have a point: “Sf.”.'
	},
	// R-123
	ILP: {
		symbol: 'ל״י',
		cite: read(
			'Bank of Israel, annual report for 1970, ch. 19, PDF p. 1',
			'https://www.boi.org.il/media/shlejdae/p19.pdf',
			'6,543 מיליון ל״י'
		),
		also: [
			read(
				'State Comptroller of Israel, annual report 16 (Jerusalem, 1966), government companies, PDF p. 1',
				'https://library.mevaker.gov.il/sites/DigitalLibrary/Documents/1950-2008/1966-16/1966-16-103-Chashav.pdf',
				'800,000 ל״י'
			),
			read(
				'State Comptroller of Israel, annual report 22 (Jerusalem, 1972), PDF p. 1',
				'https://library.mevaker.gov.il/sites/DigitalLibrary/Documents/1950-2008/1972-22/1972-22-105-hashav-meniv.pdf',
				'127.75 מליון ל״י'
			)
		]
	},
	// R-123
	CUC: {
		symbol: 'CUC',
		cite: read(
			'Granma (Havana), 19 December 2016, the price of an hour online',
			'https://www.granma.cu/cuba/2016-12-19/etecsa-informa-sobre-rebaja-de-servicio-y-navegacion-por-internet-desde-hogares',
			'se cifra el nuevo precio en 1.50 CUC'
		),
		also: [
			read(
				'Juventud Rebelde (Havana), 15 June 2015, the price of turkey mince',
				'https://www.juventudrebelde.cu/cuba/2015-06-15/fijan-valor-del-picadillo-de-pavo-segun-su-calidad',
				'tendrá un precio de 1,70 CUC'
			),
			read(
				'Trabajadores (Havana), 3 July 2017, the price of a room',
				'https://www.trabajadores.cu/20170703/regresan-las-posadas-la-habana/',
				'como mínimo, 5 CUC o su conversión en CUP'
			)
		]
	},
	// R-123
	MZE: {
		symbol: '$',
		cite: read(
			'Boletim Oficial de Moçambique, series I, 14 June 1969, Diploma Legislativo no. 2893, fines, PDF p. 3',
			'https://faolex.fao.org/docs/pdf/moz21320.pdf',
			'multas de 5000$ e de 10 000$'
		),
		also: [
			read(
				'Boletim Oficial de Moçambique, series I no. 104, 28 November 1970, seed rules, fees, PDF p. 3',
				'https://faolex.fao.org/docs/pdf/moz21359.pdf',
				'A taxa de inscrição será de 100$'
			),
			read(
				'CEDIMO (Maputo), Criação da moeda nacional: o metical, 16 June 1980, p. 37 (p. 35 calls $ “sinal do escudo”)',
				'https://www.mozambiquehistory.net/economy/finance/money/19800616_faq.pdf',
				'4 × 2.000$00 = 8.000$00'
			)
		]
	},
	// R-123
	ARL: {
		symbol: '$',
		cite: read(
			'Ley 21.845 (Buenos Aires, 3 August 1978), fines',
			'https://servicios.infoleg.gob.ar/infolegInternet/anexos/70000-74999/72990/norma.htm',
			'Multa de $ 60.000 a $ 600.000.000'
		),
		also: [
			read(
				'Decreto 917 (Buenos Aires, 7 August 1981), fines',
				'https://servicios.infoleg.gob.ar/infolegInternet/anexos/70000-74999/72988/norma.htm',
				'pesos ($ 217.040)'
			),
			read(
				'Decreto 1.590 (Buenos Aires, 8 August 1980), fines',
				'https://servicios.infoleg.gob.ar/infolegInternet/anexos/70000-74999/72991/norma.htm',
				'pesos ($ 222.314)'
			),
			read(
				'Crisis (Buenos Aires), its price, May 1973',
				'https://ahira.com.ar/wp-content/uploads/2018/06/CrisisN01.pdf',
				'$ 5.–'
			),
			read(
				'Punto de Vista (Buenos Aires), its price, March 1978',
				'https://ahira.com.ar/wp-content/uploads/2018/06/pdv1.pdf',
				'marzo de 1978 600 $'
			)
		]
	},
	// R-123
	ECS: {
		symbol: 'S/.',
		cite: read(
			'Registro Oficial (Quito), 3 May 2000, a court’s judgment',
			'https://derechoecuador.com/registro-oficial-3-de-mayo-del-2000/',
			'se sigue para el cobro de S/. 2’483.404,oo'
		)
	},
	// R-123
	'X-DZF': {
		symbol: 'NF',
		cite: read(
			'Journal officiel de la République algérienne (Algiers), 26 March 1963, its price, p. 1',
			'https://www.joradp.dz/FTP/Jo-Francais/1963/F1963016.pdf',
			['Etranger', '12 NF', '20 NF', '35 NF']
		),
		also: [
			read(
				'Journal officiel de la République algérienne (Algiers), 16 July 1963, its price, p. 1',
				'https://www.joradp.dz/FTP/Jo-Francais/1963/F1963048.pdf',
				'Tarif des insertions : 2,50 NF. la ligne'
			),
			read(
				'Journal officiel de la République algérienne (Algiers), 10 April 1964, its price, p. 1',
				'https://www.joradp.dz/FTP/Jo-Francais/1964/F1964030.pdf',
				'Tarif des insertions : 2,50 NF la ligne'
			)
		]
	},
	// R-123
	MVR: {
		symbol: 'MVR',
		cite: read(
			'Corporate Maldives (Malé), on the Green Fund, December 2026',
			'https://corporatemaldives.com/green-fund-balance-reaches-mvr-5-29-billion-as-spending-trails-inflows/',
			'just MVR 218.59 million in project expenditure'
		),
		also: read(
			'The Edition (Malé), on fines for advertising',
			'https://edition.mv/business/43171',
			'Up to MVR 10,000 for a first offence'
		)
	},
	// R-123
	ADP: {
		symbol: 'PTA',
		cite: read(
			'Consell General d’Andorra, customs-fraud law, 1996, p. 1',
			'https://www.consellgeneral.ad/fitxers/documents/lleis-1989-2002/llei-contra-el-frau-en-materia-duanera.pdf',
			'donen lloc a la imposició d’una sanció de 10.000 PTA'
		),
		also: [
			read(
				'Consell General d’Andorra, law on fees of the trade mark office, 1995, p. 1',
				'https://www.consellgeneral.ad/fitxers/documents/lleis-1989-2002/llei-de-taxes-de-loficina-de-marques.pdf',
				'3 classes de la classificació de Niça: 20.000 PTA'
			),
			read(
				'Consell General d’Andorra, law on the vehicle tax, 1994, p. 2',
				'https://www.consellgeneral.ad/fitxers/documents/lleis-1989-2002/llei-de-la-taxa-sobre-la-tinenca-de-vehicles.pdf/at_download/file',
				'multa de 1.000 a 5.000 PTA'
			)
		]
	},
	// R-123
	'X-ATC': {
		symbol: 'S',
		cite: read(
			'Dahlienbauer (Vienna), catalogue, spring 1931, p. 2',
			'https://archive.org/details/CAT109917020378207426/page/n3',
			['Jungpflanze S 3.–', 'Knolle S 6.–']
		),
		also: [
			read(
				'Dahlienbauer (Vienna), price list, spring 1934',
				'https://archive.org/details/CAT109917020377907426/page/n3',
				'Nur in Jungpflanzen S 8.—'
			),
			read(
				'Roman & Linhart (Vienna), seed price list, spring 1935, p. 20',
				'https://archive.org/details/CAT109917020478207426/page/n23',
				['100 Stangen S 11.—', '10 Stangen S 1.50']
			)
		]
	},
	// R-123
	'X-OTL': {
		symbol: 'Ltq.',
		cite: read(
			'Annuaire oriental (Constantinople), 1907, p. 309',
			'https://archive.org/details/annuaireoriental1907/page/n146',
			'la proportion de l’annuité accordée aux Lots Turcs correspondant à cet intérêt, soit Ltq. 243,000'
		),
		also: [
			read(
				'Imperial Ottoman Bank (Constantinople), examination questions, 1906',
				'https://archive.org/details/recueildesquest00bankgoog/page/n7',
				'Montant du crédit en compte courant : Ltq. 10.000'
			),
			read(
				'Le Kémalisme devant les Alliés (Constantinople, 1922)',
				'https://archive.org/details/kemalismedeva00pail/page/n78',
				'de 15 à 20.000 Ltqs au minimum'
			),
			read(
				'Report on the lazaret of Beirut (Constantinople, 1906), p. 40',
				'https://archive.org/details/b3218430x/page/n59',
				'Les sommes de LT. 660 et LT. 140'
			)
		],
		note: '“LT.” is also found.'
	},
	// R-123
	'X-EEM': {
		symbol: 'Emk.',
		cite: read(
			'Eesti Pank (Tallinn), annual report for 1922, p. 3',
			'https://archive.org/details/annualreportofee1922eest/page/n4',
			'Loans to the amount of Emk. 3053 millions'
		)
	},
	// R-123
	'X-FRR': {
		symbol: 'fr.',
		cite: read(
			'Vilmorin-Andrieux (Paris), plant catalogue, 1939',
			'https://archive.org/details/Vilmorin1939P/page/n3',
			['12 fr.', '24 fr.', '45 fr.', '90 fr.']
		),
		also: [
			read(
				'Vilmorin-Andrieux (Paris), bulb catalogue, 1924, p. 8',
				'https://archive.org/details/Vilmorin1924ogn/page/n9',
				['6 variétés à fleur de Cactus, à notre choix', '8 fr.']
			),
			read(
				'Muséum national d’histoire naturelle (Paris), list of its journals, 1936',
				'https://archive.org/details/memoiresdumuseu2musef/page/n1',
				'Un vol. par an, 200 fr.'
			)
		]
	},
	// R-123
	'X-BCF': {
		symbol: 'fr.',
		cite: read(
			'Bulletin officiel du Congo belge, 1950, p. 480',
			'https://www.kaowarsom.be/documents/BOC/BOC1950.pdf',
			'trois mille sept cent cinquante francs (3.750 fr.) pour la première année'
		),
		also: read(
			'Bulletin officiel du Congo belge, 1930, p. 114',
			'https://www.kaowarsom.be/documents/BOC/BOC1930.pdf',
			'60 c., 1 fr. 1 fr. 75, 3 frs. 50'
		),
		note: '“frs.” is also found.'
	},
	// R-057
	'X-HUT': {
		symbol: 'adópengő',
		cite: read(
			'Magyar Rádió (Budapest), vol. 2, no. 27, 5 July 1946, cover: the magazine’s price',
			'https://archive.org/details/kalendarchive-rtv-1946-07-09/page/n1',
			'Ára 60.000 adópengő'
		),
		also: [
			read(
				'Magyar Rádió (Budapest), vol. 2, no. 27, 5 July 1946, p. 19: notice of the state reconstruction lottery',
				'https://archive.org/details/kalendarchive-rtv-1946-07-09/page/n19',
				'Egymilliárd adópengő'
			),
			read(
				'Hungarian Ministry of Finance, tax note for 500,000 tax pengő, Budapest, 25 May 1946; photograph on Wikimedia Commons (CC BY-SA 3.0)',
				'https://commons.wikimedia.org/wiki/File:HAP_500000_obverse.jpg',
				'ÖTSZÁZEZER ADÓPENGŐRŐL'
			)
		],
		note: 'The unit’s name, written out: prices of the summer of 1946 print no shorter form. The tax note has the word with the ending “-ről”.'
	},
	'X-ARF': {
		symbol: '$f.',
		cite: read(
			'La Nación (Buenos Aires), 27 June 1874, front page',
			'https://archive.org/details/BNA_S001197445_18740627N1313/page/n0',
			['$f. 28,163,177—cts. 29', '$f. 3.483,185—cts 39']
		),
		note: 'The f is for fuerte, “strong”: it set these pesos apart from the paper ones.'
	},
	'X-GQP': {
		symbol: 'PTAS.',
		cite: read(
			'Equatorial Guinea, 15-peseta airmail stamp, 1972, with two motor cars; picture on Wikimedia Commons',
			'https://commons.wikimedia.org/wiki/File:Guinea_Ecuatorial_Exposicion_de_Coches_de_Epoca_-_27433225352.jpg',
			'15 PTAS. GUINEANAS'
		),
		note: 'In capitals, as printed. The stamp adds “guineanas” to tell them from Spain’s pesetas.'
	},
	'X-XRU': {
		symbol: 'f',
		cite: read(
			'Rwanda, 1-franc postage stamp for independence, 1962; picture on Wikimedia Commons',
			'https://commons.wikimedia.org/wiki/File:Stamp_of_Rwanda_-_1962_-_Colnect_154928_-_Independence.jpeg',
			'1f'
		),
		also: read(
			'Burundi, 4-franc postage stamp for its first year in the United Nations, 1963; picture on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:BDI_1963_MiNr0067_pm_B002.jpg',
			'4F'
		),
		note: 'Rwanda and Burundi shared this franc until 1964.'
	},
	// R-057
	'X-CDK': {
		symbol: 'fr.',
		cite: read(
			'Livre blanc du Gouvernement katangais sur les événements de septembre et décembre 1961 (Elisabethville, 1962)',
			'https://archive.org/details/LivreBlancDuGouvernementKatangaisSurLesEvenementsDeSeptembreEt/page/n27',
			'50.000 fr.'
		),
		note: 'From a book of Katanga’s own government. Its newspapers write “francs” in full.'
	},
	// R-057
	'X-IDJ': {
		symbol: 'ƒ',
		cite: read(
			'Soeara Moeslimin Indonesia (Djakarta), January 2604 (1944), p. 14: news from Java',
			'https://archive.org/details/soeara-moeslim-indonesia-jilid-2-3/page/n15',
			'oeang sedjoemlah ƒ 770,67'
		),
		also: read(
			'Soeara Moeslimin Indonesia (Djakarta), January 2604 (1944), inside cover: the magazine’s price',
			'https://archive.org/details/soeara-moeslim-indonesia-jilid-2-3/page/n1',
			['Tiga boelan', 'ƒ 1.—']
		),
		note: 'The guilder’s sign stayed in Malay print under the occupation. The first notes name the unit in Dutch, “EEN GULDEN”.'
	},
	// R-057
	'X-YUK': {
		symbol: 'K',
		cite: read(
			'Hrvatska prosvjeta (Zagreb), nos 8–10, 1920: the monthly’s price',
			'https://archive.org/details/hrvatska_prosvjeta_br_8-9-10_1920-ljubomir_marakovic/page/n1',
			'POJEDINI BROJ STOJI K 5.—'
		),
		also: [
			read(
				'Glasnik svetog Josipa, October–December 1920: readers’ gifts',
				'https://archive.org/details/glasnik_svetog_josipa_1920_listopad_studeni_prosinac/page/n28',
				'Zimmerman Micika, Zagreb, K 30'
			),
			read(
				'Ministry of Finance of the Kingdom of Serbs, Croats and Slovenes, 100-dinar note overprinted 400 krone, 1919; National Museum of American History photograph on Wikimedia Commons (public domain)',
				'https://commons.wikimedia.org/wiki/File:YUG-19-Finance_Ministry-Kingdom_of_Serbs,_Croats_%26_Slovenes-400_Kronen_(1919).jpg',
				'400 KRUNA'
			)
		],
		note: 'Before the amount in prices and lists; in a sentence it can follow (“200 K”). The state’s own notes print the word, “КРУНА” and “KRUNA”.'
	},
	// R-057
	'X-INS': {
		symbol: 'Rs.',
		cite: read(
			'Report on the Administration of the Baroda State for 1896–97 (Baroda, 1901), p. 85',
			'https://archive.org/details/india.history.resource.109214/page/n94',
			'amounted to Rs. 1,18,570 British and Rs. 43,366 Babashai'
		),
		also: read(
			'Report on the Administration of the Baroda State for 1886–87 (Bombay, 1888), p. 103',
			'https://archive.org/details/india.history.resource.109211/page/n116',
			'Babashai Rs. 240 and British Rs. 57-8-0'
		),
		note: 'The same abbreviation as British India’s rupee; where both appear, the state’s reports add “Babashai” for Baroda’s own.'
	},
	// R-057
	'X-INB': {
		symbol: 'कोरी',
		cite: read(
			'Khengarji III of Kutch, silver 5-kori coin, Bhuj, VS 1975 (1919), reverse; photograph on Wikimedia Commons (CC0)',
			'https://commons.wikimedia.org/wiki/File:Silver_5_Kori_coin_struck_of_Kutch_in_the_name_of_Maharaja_Dhiraj_Mirza_Maharau_Shree_Khengarji_Sawai_Bahadur,_AD_1919,_photographed_from_a_personal_collection_in_West_Bengal,_India.jpg',
			'कोरी पांच'
		),
		also: read(
			'Report on the Administration of the Kutch State for 1909–10, on advances to cultivators, p. 4',
			'https://archive.org/details/india.history.resource.108971/page/n13',
			'This added to Koris 3,81,674 (Rs. 1,00,706) advanced in previous years'
		),
		note: 'The unit’s name on the state’s own coin (“five kori”). The state’s reports in English write “Koris” before the amount.'
	},
	// R-057
	'X-RUV': {
		symbol: 'руб.',
		cite: read(
			'Михаилъ Пуришкевичъ, Республика или Монархія? (Rostov-on-Don: Полубатко, 1919), back cover: the pamphlet’s price',
			'https://archive.org/details/purishkevichmrespublikailimonarhijar59/page/n39',
			'Цѣна 10 руб.'
		),
		also: [
			read(
				'Вечернее Время (Rostov-on-Don), no. 221, 16 March 1919, p. 4',
				'https://archive.org/details/Vechernee_vremya_1919/page/n3',
				'свыше 70,000 руб. пособіе больнымъ и раненымъ'
			),
			read(
				'High Command of the Armed Forces of South Russia, 1,000-rouble note, 1919; photograph on Wikimedia Commons (public domain)',
				'https://commons.wikimedia.org/wiki/File:Russia-High_Command_of_Armed_Forces_of_South_Russia-1919-Banknote-1000-Obverse.png',
				'1000 РУБЛЕЙ'
			)
		],
		note: 'The newspaper also prints the shorter “р.”.'
	},
	// R-057
	'X-XTR': {
		symbol: 'руб.',
		cite: read(
			'Труды 1-го Закавказского экономического совещания (Tiflis, 1923), p. 40, on the wine excise',
			'https://archive.org/details/zakavkazskoeekonomicheskoesoveschanie151/page/n43',
			'в 200.000 руб. закдензнаками с ведра'
		),
		also: read(
			'Transcaucasian Federation, 100,000-rouble note; photograph on Wikimedia Commons (CC BY-SA 3.0)',
			'https://commons.wikimedia.org/wiki/File:Banknot-zakaukazie-rubel.jpg',
			'100000 РУБЛЕЙ'
		),
		note: '“Закдензнаками” means “in Transcaucasian money tokens”, which sets these roubles apart from Moscow’s.'
	},
	// R-057
	'X-GEA': {
		symbol: 'მან',
		cite: read(
			'Republic of Georgia, 2-rouble postage stamp, 1920; picture on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:Stamp_Georgia_1920_2r.jpg',
			'მან'
		),
		note: 'Short for maneti, the Georgian for rouble. The stamp sets the three letters round the figure 2; the notes write the word in full.'
	},
	// R-057
	'X-LVU': {
		symbol: 'RUBLIS',
		cite: read(
			'Latvian State Treasury, 1-ruble note, 1919, front; photograph on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:Latvia_1rublis.jpg',
			'WEENS RUBLIS'
		),
		note: 'The note’s own name for the unit, in capitals as printed: “weens rublis”, one ruble in the spelling of the time.'
	},
	// R-097
	'X-NGB': {
		symbol: '£',
		cite: read(
			'C. Odumegwu Ojukwu, speech of February 1969 on Biafra’s currency, quoted in Symes, P., The Bank Notes of Biafra (1997)',
			'https://web.archive.org/web/2024/http://www.pjsymes.com.au/articles/biafra.htm',
			'could only produce notes in denominations of £1 and 5/-'
		),
		note: 'The pound sign, as the head of Biafra’s government wrote it of its own notes.'
	},
	// R-096
	'X-RUC': {
		symbol: 'РУБЛЕЙ',
		cite: read(
			'State Bank, Chita branch, 100-rouble note, 1920; photograph on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:Chita_State_Bank_Branch_Ataman_Semyonov_100_rubles_emergency_note_(1920)_-_Lyuban_Museum.jpg',
			'СТО РУБЛЕЙ'
		),
		note: 'The note’s own word for the unit, in capitals as printed: “a hundred roubles”.'
	},
	'X-RUF': {
		symbol: 'РУБЛЕЙ',
		cite: read(
			'Far Eastern Republic, 1,000-rouble state credit note, 1920, back; photograph on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:1000_roubles_Far_Eastern_Republic_back.png',
			'ТЫСЯЧА РУБЛЕЙ'
		),
		note: 'The note’s own word for the unit, in capitals as printed: “a thousand roubles”.'
	},
	// R-057
	'X-RUP': {
		symbol: 'РУБЛЬ',
		cite: read(
			'Provisional Government of the Far East, 1-rouble note, 1920, front; photograph on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:Russia-Far_East_Provisional_Government-1920-Banknote-1-Obverse.png',
			'ОДИНЪ РУБЛЬ'
		),
		note: 'The note’s own name for the unit, in capitals as printed: “one rouble”.'
	},
	// R-057
	'X-VNH': {
		symbol: 'đ',
		cite: read(
			'Văn Như Cương, Lịch sử hình học (Hanoi: Khoa học và Kỹ thuật, 1977): the book’s price',
			'https://archive.org/details/lich-su-hinh-hoc-van-nhu-cuong-b-5/page/n161',
			'Giá tiền Bắc : 0đ45'
		),
		note: '“Price in northern money”; the book gives a southern price beside it. The sign stands at the decimal point there.'
	},
	// R-057
	'X-VNO': {
		symbol: 'đ',
		cite: read(
			'Học tập (Hanoi), no. 9, September 1958, back cover: the journal’s prices',
			'https://archive.org/details/hoctap-9.1958/page/n83',
			['200đ.', '700 đ']
		),
		note: 'The notes write “đồng” in full, in capitals.'
	},
	// R-057
	'X-LRK': {
		symbol: 'ກີບ',
		cite: read(
			'Banque nationale du Laos, 1-kip note, 1957, front; photograph on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:Laos-1kip-1957-a.png',
			'ໜຶ່ງກີບ'
		),
		also: read(
			'Banque nationale du Laos, 100-kip note, 1957, both sides; photograph on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:100_Kip_(Laos,_1957).jpg',
			'ຮ້ອຍກີບ'
		),
		note: 'The unit’s name on its notes. The French side of the 100-kip note has “CENT KIP”.'
	},
	// R-057
	'X-LAL': {
		symbol: 'ກີບ',
		cite: read(
			'Lao People’s Democratic Republic, 1-kip note, both sides; photograph by Vintage Printery on Flickr (CC BY-NC-SA 2.0)',
			'https://www.flickr.com/photos/30438072@N07/49820105653',
			'ໜຶ່ງກີບ'
		),
		note: 'The unit’s name on its note, “one kip”.'
	},
	// R-057
	'X-LYM': {
		symbol: 'M.A.L.',
		cite: read(
			'British stamp overprinted for Tripolitania, 10 lire, 1950; picture on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:Stamp_UK_Tripolitania_1950_10mal.jpg',
			'10 M.A.L.'
		),
		note: 'Military Authority lire, the British administration’s own short name for its money. The notes write “LIRE”.'
	},
	// R-057
	'X-ITJ': {
		symbol: 'corone',
		cite: read(
			'Regio decreto-legge 24 February 1924, no. 235, Conversione monetaria di Fiume, art. 2, in Gazzetta Ufficiale del Regno d’Italia, 1 March 1924, p. 1007',
			'https://archive.org/details/19240301_052/page/n10',
			['Le corone « Città di Fiume »', 'di L. 0,40 per ogni corona']
		),
		also: read(
			'Austro-Hungarian Bank, 10-krone note stamped “Città di Fiume”, back; National Museum of American History photograph on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:FIU-S108-Free_State_of_Fiume_(Provisional)-10_Kronen_(1920).jpg',
			'DIECI CORONE'
		),
		note: 'The word, as Italy’s decree for Fiume has it in the krone’s last weeks. The Austro-Hungarian notes stamped “Città di Fiume” give the unit in several languages, among them “dieci corone”.'
	},
	// R-057
	'X-UZV': {
		symbol: 'ТИНГОВ',
		cite: read(
			'Khanate of Khiva, 500-tenga silk note, 1918; photograph on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:500_Tingov_or_100_Rubles_-_Khiva_Khanate_(1918)_01.jpg',
			'ПЯТЬ СОТЪ ТИНГОВ'
		),
		note: 'The Russian word on the khanate’s own note, “five hundred tenga”, in capitals as printed.'
	},
	// R-057
	'X-GRP': {
		symbol: 'ΦΟΙΝΙΚΕΣ',
		cite: read(
			'Greek state, 5-phoenix note, about 1830, as reproduced in Paparrigopoulos, History of the Greek Nation; photograph on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:Foinikes_5_Early_Greek_paper_bill_around_1830.jpg',
			'ΦΟΙΝΙΚΕΣ 5 ΠΕΝΤΕ'
		),
		note: 'The unit’s name, in the plural and in capitals as the note prints it. No Greek print of these years with a shorter form has been found.'
	},
	// R-191
	'X-GBV': {
		symbol: 'caps',
		cite: CAPSULE_DIARY(
			'They serve as the basic unit of currency for almost all transactions in a jail.'
		),
		also: STAFFORD_2024('caps priced at £2.60'),
		note: 'The word prisoners and their newspaper use for them.'
	},
	'X-USR': {
		symbol: 'macks',
		cite: WSJ_2008('"A haircut is two macks,"'),
		also: MORGANTOWN('This usually runs for 1 mack per garment'),
		note: 'The word prisoners use for them.'
	},
	'X-USP': {
		symbol: 'stamps',
		cite: STAMPS_2024('which converts into 25 stamps (traded in books of five)'),
		also: PJP_2022('Mackerels have a value of three to four stamps, and soups a stamp or so.'),
		note: 'The word prisoners use for them.'
	},
	'X-UST': {
		symbol: '$',
		cite: IMMIGRATION_1911('in $1, $2, $3, $5, $8, and $10 denominations'),
		note: 'Scrip was counted in dollars, and worth its face at the company’s store only.'
	},
	// R-057
	'X-LBN': {
		symbol: 'HOURS',
		cite: read(
			'National Equitable Labour Exchange, Birmingham branch, note of 22 July 1833; National Library of Wales photograph on Wikimedia Commons (CC0)',
			'https://commons.wikimedia.org/wiki/File:Truck_system_of_payment_by_order_of_Robert_Owen_and_Benj_Woolfield,_July_22nd_1833_(1294620).jpg',
			'to the Value of TWO HOURS'
		),
		also: read(
			'The Crisis (London), 22 September 1832, p. 1',
			'https://archive.org/details/letterpresscris00unkngoog/page/n121',
			['Labour Notes.', '5 hours—value 6d. per hour', '10 hours']
		),
		note: 'The note’s own unit, an hour’s labour, in capitals as printed.'
	},
	// R-057
	'X-ITE': {
		symbol: 'L. c.',
		cite: read(
			'Asmodeo il diavolo zoppo (Venice), 3 May 1849, front page: the paper’s subscription',
			'https://archive.org/details/asmodeo-il-diavolo-zoppo-1849-05/page/n0',
			'mensilmente con L. c. 1:75'
		),
		note: 'Short for lire correnti, the lira current in Venice under its provisional government.'
	},
	// R-057
	'X-PEB': {
		symbol: 'S.',
		cite: read(
			'Reglamentos orgánico y económico de la Aduana del Callao (Lima, 1879), p. 20',
			'https://archive.org/details/reglamentosorga00perugoog/page/n25',
			'S. 15,000'
		),
		note: 'The notes themselves print the word, “Veinte Soles”.'
	},
	// R-057
	'X-PEI': {
		symbol: 'INCA',
		cite: read(
			'República del Perú, 1-inca note, Lima, 1880–81, front; photograph on Wikimedia Commons (public domain)',
			'https://commons.wikimedia.org/wiki/File:1_Inca.jpg',
			'UN INCA en moneda de oro'
		),
		note: 'The note’s own name for the unit, in capitals as printed.'
	},
	// R-057
	'X-BOS': {
		symbol: 'S',
		cite: read(
			'8 soles, Potosí, 1844, reverse (Bibliothèque nationale de France, photograph on Wikimedia Commons)',
			'https://commons.wikimedia.org/wiki/File:Monnaie_-_Bolivie,_République,_8_soles,_1844_-_btv1b11346959j_(2_of_2).jpg',
			'8S'
		),
		also: read(
			'8 soles, Potosí, 1832, reverse (Bibliothèque nationale de France, photograph on Wikimedia Commons)',
			'https://commons.wikimedia.org/wiki/File:Monnaie_-_Bolivie,_République,_8_soles,_1832_-_btv1b113469566_(2_of_2).jpg',
			'8S'
		),
		note: 'The coins strike the S after the number, 8S.'
	},
	// R-057
	'X-COR': {
		symbol: 'R',
		cite: read(
			'8 reales, Cundinamarca, Bogotá, 1821 (American Numismatic Society, 1942.92.2)',
			'https://numismatics.org/collection/1942.92.2',
			['8', 'R']
		),
		note: 'The coin puts the R beside the number, 8 – R.'
	},
	// R-057
	'X-MBV': {
		symbol: 'NB',
		cite: read(
			'Hudson’s Bay Company, set of brass tokens for East Main (EM), 1, ½, ¼ and ⅛ made beaver (photograph on Wikimedia Commons)',
			'https://commons.wikimedia.org/wiki/File:Hudson%27s_Bay_Company_brass_token_set.jpg',
			['HB', 'EM', '1', 'NB']
		),
		note: 'Stamped on the Hudson’s Bay Company’s brass tokens under the number of made beaver, or its fraction.'
	},
	// R-057
	'X-ITF': {
		symbol: 'FRANCHI',
		cite: read(
			'5 franchi, Principality of Lucca, 1805, reverse (Bibliothèque nationale de France, photograph on Wikimedia Commons)',
			'https://commons.wikimedia.org/wiki/File:Monnaie_-_Italie,_Principauté_de_Lucques,_5_francs,_1805,_Lucques_-_btv1b113129970_(2_of_2).jpg',
			'5 FRANCHI'
		),
		note: 'The coin’s own name for the unit, in capitals as struck.'
	},
	// R-057
	'X-DOT': {
		symbol: 'PESOS',
		cite: read(
			'República Dominicana, note for 2 pesos, 1867 (Museo Numismático, Banco Central de la República Dominicana)',
			'https://repositoriocultural.bancentral.gov.do/items/26ac348c-aa68-4aef-8c95-37b5651b7b71',
			'2 PESOS'
		),
		also: read(
			'Elementos de geografía físico-histórica, antigua y moderna de la isla de Santo Domingo (Santo Domingo: García Hermanos, 1866), p. 16',
			'https://archive.org/details/elementosdegeogr00angu/page/n25',
			'La de 300,000 pesos fuertes, representados en papel moneda'
		),
		note: 'The note’s own name for the unit, in capitals as printed. No shorter sign has been found.'
	},
	// R-057
	'X-DOR': {
		symbol: 'peso',
		cite: read(
			'República Dominicana, note for one peso, decree of 23 July 1849 (National Museum of American History, photograph on Wikimedia Commons)',
			'https://commons.wikimedia.org/wiki/File:DOM-9-Republica_Dominica-1_peso_(1849).jpg',
			'Un peso'
		),
		note: 'The note writes the unit out. No shorter sign has been found.'
	},
	// R-057
	'X-SVR': {
		symbol: 'rs.',
		cite: read(
			'Lecciones de Geografía (San Salvador: Imprenta Nacional, 1878)',
			'https://archive.org/details/leccionesdegeogr00gonguat/page/n198',
			'año económico de 1877 ascendieron $ 3,245-4 4 rs.'
		),
		note: 'Printed the year after the real ended, for a sum of 1877. Laws of the 1860s write “reales” in full.'
	},
	// R-057
	'X-ITT': {
		symbol: 'lire',
		cite: read(
			'Bullettino officiale de’ decreti del R. Governo della Toscana (Florence: Stamperia Reale, 1860), decree of 7 January 1860, p. 31',
			'https://archive.org/details/bub_gb_KyG3qNGBAAYC/page/n33',
			'Un fondo di lire italiane 2,100,000 pari a lire toscane 2,500,000'
		),
		note: 'The government’s decrees write lire italiane in full; their “L.” is the old Tuscan lira.'
	},
	// R-057
	'X-ITD': {
		symbol: 'll.',
		cite: read(
			'Compendio di aritmetica ad uso delle regie scuole militari d’artiglieria (Turin: Barberis, 1814), p. 110',
			'https://archive.org/details/TO0E041810_TO0324_PNI-2788_000000/page/n117',
			'moltiplicato il secondo ll. 25. 13. 4. nel terzo 27'
		)
	},
	// R-057
	'X-VAT': {
		symbol: 'lb.',
		cite: read(
			'George Webb, The Office and Authority of a Justice of Peace (Williamsburg: William Parks, 1736), pp. 11 and 18',
			'https://archive.org/details/officeauthorityo00webb/page/n24',
			['or 500 lb. Tobacco, and Costs', 'on Penalty of 1000 lb. Tobacco']
		),
		also: read(
			'The Acts of Assembly, now in force, in the Colony of Virginia (Williamsburg: Rind, Purdie and Dixon, 1769), index, p. 533',
			'https://archive.org/details/actsofassemblyno00virg/page/n536',
			'upon Pain of forfeiting 2000 lbs. of Tobacco'
		),
		note: 'Pounds of tobacco; the word Tobacco usually follows. The index to the laws of 1769 prints lbs.'
	},
	// R-057
	'X-MDT': {
		symbol: 'l. Tobacco',
		cite: read(
			'A Compleat Collection of the Laws of Maryland (Annapolis: William Parks, 1727), p. 26, margin',
			'https://archive.org/details/bim_eighteenth-century_a-compleat-collection-of_maryland_1727/page/n29',
			'On pain of 1000 l. Tobacco.'
		),
		note: 'The word is kept, as “l.” alone also stands for pounds of money.'
	},
	// R-057
	'X-TWL': {
		symbol: '元',
		cite: read(
			'臺灣省農業試驗所農報 (Journal of the Taiwan Agricultural Research Institute, Taipei), vol. 1, no. 1, 1947, last page',
			'https://archive.org/details/tari-scholars-123456789-15440/page/n22',
			'半年六期，暫收臺幣壹佰貳拾元'
		),
		also: [
			read(
				'臺灣省農業試驗所農報 (Journal of the Taiwan Agricultural Research Institute, Taipei), vol. 1, no. 4, 1947, p. 2',
				'https://archive.org/details/tari-scholars-123456789-15458/page/n3',
				'預約價：臺幣五百元'
			),
			read(
				'臺灣省農業試驗所農報 (Journal of the Taiwan Agricultural Research Institute, Taipei), vol. 2, no. 1, 1948, p. 25',
				'https://archive.org/details/tari-scholars-123456789-15476/page/n26',
				'半年六册，改收臺幣五百元'
			)
		],
		note: 'The amount is written 臺幣 (Taiwan money), the number, then 元.'
	},
	// R-057
	'X-CHZ': {
		symbol: 'fl.',
		cite: read(
			'City of Zürich, Bericht über die Verrichtungen der Armenpflege for 1847 (1848), p. 11',
			'https://archive.org/details/bub_gb_qjFCAAAAcAAJ_2/page/n10',
			'der Erlös für verkaufte Arbeit um fl. 554. 25'
		),
		also: [
			read(
				'City of Zürich, Bericht über die Verrichtungen der Armenpflege for 1849 (1850), p. 8',
				'https://archive.org/details/bub_gb_qzFCAAAAcAAJ/page/n7',
				'Im Jahre 1848 hatten 287 Personen fl. 12,949. 22 ß. 5 hlr. empfangen'
			),
			read(
				'Das Obmannamt in Zürich und dessen Schicksale (Zürich: Schulthess, 1845), p. 19',
				'https://archive.org/details/bub_gb_RTlCAAAAcAAJ/page/n23',
				'wurde 1832 die ehemalige Kirche für 17,000 fl.'
			)
		]
	},
	// R-057
	'X-CHG': {
		symbol: 'fl.',
		cite: read(
			'Téron aîné, Changes et arbitrages de l’Helvétie et Genève, vol. I (Geneva, 1806)',
			'https://archive.org/details/changesetarbitr00trgoog/page/n62',
			['au change de fl. 51 de Genève', 'fl. 17 de Genève']
		),
		note: 'The same book also writes “florins” in full. “L.” there is the Genevan livre.'
	},
	// R-123
	UAK: {
		symbol: 'крб.',
		cite: read(
			'Cabinet of Ministers of Ukraine, resolution no. 109 of 13 February 1995, on rents',
			'https://kodeksy.com.ua/print/norm_akt/source-КМУ/type-Постанова/109-95-п-13.02.1995.htm',
			'з 1 лютого 1995 р. - 1500 крб.'
		)
	},
	// R-056
	LVR: {
		symbol: 'rbļ.',
		cite: read(
			'Ministry of Finance of Latvia, letter no. 648 of 15 June 1993 on the change to the lats, Latvijas Vēstnesis no. 39, 17 June 1993',
			'https://www.vestnesis.lv/ta/id/232536',
			'pēc kursa 1 lats (Ls)= 200 Latvijas rbļ.(LVR)'
		),
		note: 'Short for rubļi. The Ministry of Finance adds the code LVR after it.'
	},
	// R-123
	LUF: {
		symbol: 'F',
		cite: read(
			'forum (Luxembourg), no. 108, February 1989, p. 45',
			'https://www.forum.lu/wp-content/uploads/1989/01/2258_108_Magazin.pdf',
			'CCP 11074-16; 495 F le numéro'
		)
	},
	// R-056
	'X-ZMP': {
		symbol: '£',
		cite: read(
			'The Use of Mass Media in the Education of Adults: Conference 1965 (Evelyn Hone College of Further Education, Lusaka), p. 18',
			'https://archive.org/details/micro_IA41153063_0120/page/n22',
			'Complete accountancy training can be had for about £125'
		),
		also: read(
			'Friedrich Ebert Foundation, Adult Education Seminar, Lusaka 1966, p. 37 of the file as numbered by hand',
			'https://archive.org/details/micro_IA41153659_0027/page/n36',
			'for each £1, raised towards the project by the local community, the Government gives another £1'
		)
	},
	// R-056
	RUR: {
		symbol: 'руб.',
		cite: read(
			'Красное знамя (Tomsk), no. 135, 7 June 1995, p. 4',
			'https://www.lib.tsu.ru/mminfo/2012/000024359/1995/1995_135.pdf',
			'от 6800 руб. за 1 кг'
		),
		also: [
			read(
				'Game.EXE (Moscow), no. 10, 1997, p. 5',
				'https://archive.org/details/Game.EXE_10_1997/page/n6',
				'номер журнала (за 22000 руб.)'
			),
			read(
				'За рулём (Moscow), no. 9, 1996, on subscriptions for 1997',
				'https://www.zr.ru/archive/zr/1996/09/podpiska-97',
				'10 000 руб. - не изменилась'
			)
		],
		note: '“р.” also occurs, as in Мурзилка, July 1997: “59 900 р.”'
	},
	// R-056
	'X-GRC': {
		symbol: 'δρχ.',
		cite: read(
			'Γρηγόριος ὁ Παλαμᾶς (Thessaloniki), nos. 393–394, January–February 1951, cover',
			'https://archive.org/details/gregorios-o-palamas_january-february-1951_34_393-394/page/n62',
			['Ἐτησία συνδρομὴ', 'Δρχ. 20.000']
		),
		also: read(
			'Γρηγόριος ὁ Παλαμᾶς (Thessaloniki), no. 395, March 1951, p. 93',
			'https://archive.org/details/gregorios-o-palamas_1951-03_34_395/page/n48',
			'Νὰ δωρηθῶσι ἀντὶ στεφάνου δρχ. 500.000 εἰς τὴν Σχολὴν τυφλῶν'
		)
	},
	// R-056
	TPE: {
		symbol: '$',
		cite: read(
			'A Voz de Timor (Dili), no. 777, 5 April 1975, p. 1',
			'https://openresearch-repository.anu.edu.au/bitstreams/709205c4-b059-473e-9af0-8195aa9cca13/download',
			'ANO XVI — N.º 777 PREÇO 2$50'
		)
	}
};

/**
 * Flags in force during a withdrawn currency's years where Wikidata doesn't date them (I5): each
 * a Commons file, its years, and a quote dating it. Listed oldest first; the one in force in the
 * currency's last year is its era flag.
 */
export interface FlagEra {
	file: string;
	/** Whose flag, for the alt text ("Angola", "Southern Rhodesia"). */
	of: string;
	from: number;
	/** Last year in use; open while the flag is current. */
	to?: number;
	/** The alt text itself, where "Flag of X, 1960–1975" wouldn't say enough. */
	alt?: string;
	/** Still this territory's flag: one picture with its current one. */
	current?: string;
	cite: Citation;
}
const ANGOLA: FlagEra[] = [
	{
		file: 'Flag of Angola.svg',
		of: 'Angola',
		from: 1975,
		cite: wiki(
			'Flag of Angola',
			'It was adopted on 11 November 1975, when Angola became independent from Portugal'
		)
	}
];
const PERU: FlagEra[] = [
	{
		file: 'Flag of Peru.svg',
		of: 'Peru',
		from: 1825,
		cite: wiki(
			'Flag of Peru',
			'The current flag was adopted by the Congress of Peru on 25 February 1825'
		)
	}
];
const ISRAEL: FlagEra[] = [
	{
		file: 'Flag of Israel.svg',
		of: 'Israel',
		from: 1948,
		cite: wiki('Flag of Israel', 'The flag of Israel was officially adopted on 28 October 1948.')
	}
];
const BOSNIA: FlagEra[] = [
	{
		file: 'Flag of Bosnia and Herzegovina (1992–1998).svg',
		of: 'Bosnia and Herzegovina',
		from: 1992,
		to: 1998,
		cite: wiki('Flag of Bosnia and Herzegovina', [
			'until a new flag was adopted on 20 May 1992',
			'the former Bosnian national flag used from 1992 to 1998'
		])
	}
];
const FR_YUGOSLAVIA: FlagEra[] = [
	{
		file: 'Flag of Serbia and Montenegro (1992–2006).svg',
		of: 'Yugoslavia (Serbia and Montenegro)',
		from: 1992,
		to: 2006,
		cite: wiki(
			'Flag of Serbia and Montenegro',
			"was used from 1992 until the state's dissolution in 2006"
		)
	}
];
const BELARUS_1995: FlagEra = {
	file: 'Flag of Belarus (1995–2012).svg',
	of: 'Belarus',
	from: 1995,
	to: 2012,
	cite: wiki(
		'Flag of Belarus',
		'The current design was introduced in 2012 by the State Committee for Standardisation of the Republic of Belarus, and is adapted from a design approved in a May 1995 referendum.'
	)
};
const RHODESIA_1968: FlagEra = {
	file: 'Flag of Rhodesia (1968–1979).svg',
	of: 'Rhodesia',
	from: 1968,
	to: 1979,
	cite: wiki('Flag of Rhodesia', [
		'until a new flag (the green and white triband) was adopted in 1968',
		'until a new flag was adopted in September 1979'
	])
};
const PORTUGAL_FLAG: FlagEra[] = [
	{
		file: 'Flag of Portugal.svg',
		of: 'Portugal',
		from: 1910,
		cite: wiki('Flag of Portugal', 'was officially presented nationwide on 1 December 1910')
	}
];
// The flags over the thirteen colonies and states whose pounds ran until the dollar (1793): England's
// cross, Great Britain's union flag from 1707, the Continental Union Flag of the United Colonies, then
// the thirteen-star flag. The longest, Great Britain's, is shared, so a note stays each one's icon.
const THIRTEEN_COLONIES: FlagEra[] = [
	{
		file: 'Flag of England.svg',
		of: 'England',
		from: 1190,
		to: 1706,
		cite: wiki('Flag of England', [
			'was adopted by England and the City of London in 1190',
			'In the Acts of Union of 1707, which united the Kingdom of Scotland and the Kingdom of England'
		])
	},
	{
		file: 'Flag of Great Britain (1707–1800).svg',
		of: 'Great Britain',
		from: 1707,
		to: 1775,
		cite: wiki(
			'Flag of Great Britain',
			'with the flag of the new kingdom formally chosen on 17 April 1707'
		)
	},
	{
		file: 'Flag of the United States (1776–1777).svg',
		of: 'the United Colonies',
		from: 1775,
		to: 1777,
		cite: wiki(
			'Continental Union Flag',
			'was the flag of the United Colonies from 1775 to 1776, and the de facto flag of the United States until 1777'
		)
	},
	{
		file: 'Flag of the United States (1777–1795).svg',
		of: 'the United States',
		from: 1777,
		to: 1795,
		cite: wiki('Flag of the United States', [
			'On June 14, 1777, the Continental Congress passed the Flag Resolution',
			'In 1795, the number of stars and stripes was increased from 13 to 15'
		])
	}
];
export const FLAG_ERAS: Record<string, FlagEra[]> = {
	// R-163: the state's flag, older than its rule in Taiwan.
	'X-TWL': [
		{
			file: 'Flag of the Republic of China.svg',
			of: 'the Republic of China',
			from: 1945,
			alt: 'Flag of the Republic of China, used in Taiwan from 1945',
			current: 'TW',
			cite: wiki(
				'Flag of the Republic of China',
				'the island of Taiwan, whose administration was handed over to the ROC from Japan in 1945'
			)
		}
	],
	'X-MAC': THIRTEEN_COLONIES,
	'X-NYC': THIRTEEN_COLONIES,
	'X-PAC': THIRTEEN_COLONIES,
	'X-VAC': THIRTEEN_COLONIES,
	'X-SCC': THIRTEEN_COLONIES,
	'X-MDC': THIRTEEN_COLONIES,
	'X-NJC': THIRTEEN_COLONIES,
	'X-CTC': THIRTEEN_COLONIES,
	'X-NHC': THIRTEEN_COLONIES,
	'X-RIC': THIRTEEN_COLONIES,
	'X-NCC': THIRTEEN_COLONIES,
	'X-DEC': THIRTEEN_COLONIES,
	'X-GAC': THIRTEEN_COLONIES,
	// The Kingdom of Scotland's saltire, not the United Kingdom's flag of 1707 that the code GB finds.
	'X-GBS': [
		{
			file: 'Flag of Scotland.svg',
			of: 'Scotland',
			from: 1542,
			to: 1707,
			cite: wiki(
				'Flag of Scotland',
				'Use of the flag is first recorded with the illustration of a heraldic flag in Sir David Lyndsay of the Mount’s Register of Scottish Arms, c. 1542.'
			)
		}
	],
	// The Protectorate's white, red and blue tricolour, not Czechoslovakia's flag of 1920 (today
	// Czechia's), which the code CZ finds and the Protectorate's government banned.
	'X-CZB': [
		{
			file: 'Flag of Bohmen und Mahren.svg',
			of: 'the Protectorate of Bohemia and Moravia',
			from: 1939,
			to: 1945,
			cite: doc('cswiki-vlajka-protektoratu', [
				'třemi vodorovnými pruhy: bílým, červeným a modrým',
				'Nová vlajka byla přijata na základě zákonného nařízení protektorátní vlády č. 222/1939 Sb. dne 19. září 1939.'
			])
		}
	],
	// The kingdom's tricolour, not the flag of 2004 that the code ME finds (R-122).
	'X-MEP': [
		{
			file: 'Flag of Montenegro (1905–1918).svg',
			of: 'Montenegro',
			from: 1905,
			to: 1918,
			cite: wiki(
				'Flag of Montenegro',
				'According to the 1905 constitution, the national flag was a tricolour of red-bluish-white'
			)
		}
	],
	// Not the Weimar tricolour, which is today's flag (the Deutsche Mark's), nor the swastika flag
	// (EXCLUDED_FLAG_FILES): the black-white-red tricolour, a national flag again from 1933.
	'X-DER': [
		{
			file: 'Flag of Germany (1933–1935).svg',
			of: 'Germany',
			from: 1933,
			to: 1935,
			cite: wiki(
				'Flag of Germany',
				"The Nazis (National Socialist German Workers' Party) re-established these colours along with the party's own swastika flag in 1933."
			)
		}
	],
	AOK: ANGOLA,
	AON: ANGOLA,
	AOR: ANGOLA,
	ANG: [
		{
			file: 'Flag of the Netherlands Antilles (1959–1986).svg',
			of: 'the Netherlands Antilles',
			from: 1959,
			to: 1985,
			cite: wiki('Flag of the Netherlands Antilles', 'It was adopted on 15 December 1959.')
		},
		{
			file: 'Flag of the Netherlands Antilles.svg',
			of: 'the Netherlands Antilles',
			from: 1986,
			to: 2010,
			cite: wiki('Flag of the Netherlands Antilles', [
				'On 1 January 1986, Aruba seceded from the Netherlands Antilles',
				'On 10 October 2010, the Netherlands Antilles was dissolved'
			])
		}
	],
	AZM: [
		{
			file: 'Flag of Azerbaijan.svg',
			of: 'Azerbaijan',
			from: 1991,
			cite: wiki(
				'Flag of Azerbaijan',
				'It was reinstated, with slight variations to the colors and size, on 5 February 1991'
			)
		}
	],
	BAD: BOSNIA,
	BAN: BOSNIA,
	BUK: [
		{
			file: 'Flag of Burma (1948–1974).svg',
			of: 'Burma',
			from: 1948,
			to: 1974,
			cite: wiki(
				'Flag of Myanmar',
				'It was hoisted for the first time at 4:25 AM on 4 January 1948 when Burma gained its independence from the United Kingdom.'
			)
		},
		{
			file: 'Flag of Myanmar (1974–2010).svg',
			of: 'Burma',
			from: 1974,
			to: 2010,
			cite: wiki(
				'Flag of Myanmar',
				'was adopted by enacting the 2010 Union Flag Law and the abolishment of the 1974 State Flag Law on 21 October 2010'
			)
		}
	],
	BYB: [BELARUS_1995],
	BYR: [BELARUS_1995, { ...BELARUS_1995, file: 'Flag of Belarus.svg', from: 2012, to: undefined }],
	CLE: [
		{
			file: 'Flag of Chile.svg',
			of: 'Chile',
			from: 1817,
			cite: wiki('Flag of Chile', 'It was adopted on 18 October 1817.')
		}
	],
	CSD: FR_YUGOSLAVIA,
	CSK: [
		{
			file: 'Flag of the Czech Republic.svg',
			of: 'Czechoslovakia',
			from: 1920,
			to: 1992,
			cite: wiki(
				'Flag of the Czech Republic',
				'The flag was officially approved by the National Assembly of Czechoslovakia on 30 March 1920'
			)
		}
	],
	CUC: [
		{
			file: 'Flag of Cuba.svg',
			of: 'Cuba',
			from: 1902,
			cite: wiki('Flag of Cuba', 'officially adopted May 20, 1902')
		}
	],
	GEK: [
		{
			file: 'Flag of Georgia (1990–2004).svg',
			of: 'Georgia',
			from: 1991,
			to: 2004,
			cite: wiki('Flag of Georgia (country)', [
				'was reestablished as the flag of the Republic of Georgia on 8 December 1991',
				'The flag was adopted by Parliament on 14 January 2004.'
			])
		}
	],
	GNS: [
		{
			file: 'Flag of Guinea.svg',
			of: 'Guinea',
			from: 1958,
			cite: wiki('Flag of Guinea', 'It was adopted on 10 November 1958')
		}
	],
	// Portugal's colonies flew its flag; not British India's for Goa, which the code IN finds (R-082).
	'X-INP': PORTUGAL_FLAG,
	'X-INE': PORTUGAL_FLAG,
	'X-STE': PORTUGAL_FLAG,
	'X-AOP': PORTUGAL_FLAG,
	GWE: [
		{
			file: 'Flag of Portugal.svg',
			of: 'Portugal',
			from: 1910,
			to: 1973,
			cite: wiki('Flag of Portugal', 'was officially presented nationwide on 1 December 1910')
		},
		{
			file: 'Flag of Guinea-Bissau.svg',
			of: 'Guinea-Bissau',
			from: 1973,
			cite: wiki(
				'Flag of Guinea-Bissau',
				'The national flag of Guinea-Bissau was adopted on the day Guinea-Bissau proclaimed its independence from Portugal on 24 September 1973.'
			)
		}
	],
	ILP: ISRAEL,
	ILR: ISRAEL,
	LVR: [
		{
			file: 'Flag of Latvia.svg',
			of: 'Latvia',
			from: 1990,
			cite: wiki(
				'Flag of Latvia',
				'On 27 February 1990, shortly before Latvia regained independence, the government re-adopted the traditional red-white-red flag.'
			)
		}
	],
	MAF: [
		{
			file: 'Flag of Morocco.svg',
			of: 'Morocco',
			from: 1915,
			cite: wiki(
				'Flag of Morocco',
				'On 17 November 1915, Sultan Yusef signed a dahir introducing the current flag design.'
			)
		}
	],
	MDC: [
		{
			file: 'Flag of Moldova.svg',
			of: 'Moldova',
			from: 1990,
			cite: wiki(
				'Flag of Moldova',
				'On this day in 1990, the tricolor was officially adopted by the Supreme Soviet of the Moldavian SSR as the state flag of the country.'
			)
		}
	],
	MGF: [
		{
			file: 'Flag of Madagascar.svg',
			of: 'Madagascar',
			from: 1958,
			cite: wiki(
				'Flag of Madagascar',
				'The design was chosen by a technical commission on 15 October 1958 and officially adopted on 21 October'
			)
		}
	],
	MTP: [
		{
			file: 'Flag of Malta (1943–1964).svg',
			of: 'Malta',
			from: 1943,
			to: 1964,
			cite: wiki(
				'Flag of Malta',
				'The symbol was later officially added to the Maltese flag on 28 December 1943'
			)
		},
		{
			file: 'Flag of Malta.svg',
			of: 'Malta',
			from: 1964,
			cite: wiki(
				'Flag of Malta',
				"The flag was changed on 21 September 1964 with Malta's independence"
			)
		}
	],
	MVP: [
		{
			file: 'Flag of Maldives.svg',
			of: 'the Maldives',
			from: 1965,
			cite: wiki('Flag of the Maldives', 'It was adopted on 25 July 1965.')
		}
	],
	PEI: PERU,
	PES: PERU,
	RHD: [
		RHODESIA_1968,
		{
			file: 'Flag of Zimbabwe Rhodesia.svg',
			of: 'Zimbabwe Rhodesia',
			from: 1979,
			to: 1979,
			cite: wiki('Flag of Rhodesia', 'until a new flag was adopted in September 1979')
		}
	],
	'X-RHP': [
		{
			file: 'Flag of Rhodesia (1964–1968).svg',
			of: 'Rhodesia',
			from: 1964,
			to: 1968,
			cite: wiki(
				'Flag of Rhodesia',
				'In April 1964 Rhodesia adopted a light Royal Air Force blue ensign'
			)
		},
		RHODESIA_1968
	],
	YUM: FR_YUGOSLAVIA,
	YUR: FR_YUGOSLAVIA,
	'X-YUO': FR_YUGOSLAVIA,
	'X-YUG': FR_YUGOSLAVIA,
	SLL: [
		{
			file: 'Flag of Sierra Leone.svg',
			of: 'Sierra Leone',
			from: 1961,
			cite: wiki(
				'Flag of Sierra Leone',
				'It was first hoisted at midnight on 27 April 1961, the day Sierra Leone became an independent country.'
			)
		}
	],
	SRG: [
		{
			file: 'Flag of Suriname (1959–1975).svg',
			of: 'Suriname',
			from: 1959,
			to: 1975,
			cite: wiki(
				'Flag of Suriname',
				'The pre-independence flag was designed by Noni Lichtveld and was adopted in 1959.'
			)
		},
		{
			file: 'Flag of Suriname.svg',
			of: 'Suriname',
			from: 1975,
			cite: wiki(
				'Flag of Suriname',
				'The national flag of Suriname was legally adopted on 25 November 1975'
			)
		}
	],
	STD: [
		{
			file: 'Flag of São Tomé and Príncipe.svg',
			of: 'São Tomé and Príncipe',
			from: 1975,
			cite: wiki(
				'Flag of São Tomé and Príncipe',
				'It was adopted upon the independence of São Tomé and Príncipe on 12 July 1975.'
			)
		}
	],
	SUR: [
		{
			file: 'Flag of the Soviet Union.svg',
			of: 'the Soviet Union',
			from: 1955,
			to: 1991,
			cite: wiki('Flag of the Soviet Union', [
				'In 1923, 1924, 1936, and in 1955, statutes were adopted',
				'the flag stayed in use with this design until the disintegration of the USSR on 26 December 1991'
			])
		}
	],
	TJR: [
		{
			file: 'Flag of Tajikistan.svg',
			of: 'Tajikistan',
			from: 1992,
			cite: wiki(
				'Flag of Tajikistan',
				'The national flag of Tajikistan was adopted in November 1992'
			)
		}
	],
	TRL: [
		{
			file: 'Flag of Turkey.svg',
			of: 'Turkey',
			from: 1844,
			cite: wiki(
				'Flag of Turkey',
				'The white star and crescent moon on red as the flag of the Ottoman Empire were introduced in 1844.'
			)
		}
	],
	UYP: [
		{
			file: 'Flag of Uruguay.svg',
			of: 'Uruguay',
			from: 1830,
			cite: wiki('Flag of Uruguay', 'The formal change to the flag took place on 11 July 1830')
		}
	],
	VNN: [
		{
			file: 'Flag of Vietnam.svg',
			of: 'Vietnam',
			from: 1976,
			cite: wiki(
				'Flag of Vietnam',
				'The red flag of North Vietnam was later adopted as the flag of the unified Vietnam in 1976.'
			)
		}
	],
	'X-DZR': [
		{
			file: 'Flag of France.svg',
			of: 'France',
			from: 1830,
			to: 1962,
			cite: wiki(
				'Flag of Algeria',
				'as a result of the July Revolution in metropolitan France, the tricolor was adopted, which remained in use until the independence of'
			)
		}
	],
	'X-DZF': [
		{
			file: 'Flag of France.svg',
			of: 'France',
			from: 1830,
			to: 1962,
			cite: wiki(
				'Flag of Algeria',
				'as a result of the July Revolution in metropolitan France, the tricolor was adopted, which remained in use until the independence of'
			)
		},
		{
			file: 'Flag of Algeria.svg',
			of: 'Algeria',
			from: 1962,
			cite: wiki('Flag of Algeria', 'The flag was adopted on 3 July 1962.')
		}
	],
	XEU: [
		{
			file: 'Flag of Europe.svg',
			of: 'the European Communities',
			from: 1986,
			cite: wiki(
				'Flag of Europe',
				'as its de facto flag from 1986, raising it outside the Berlaymont building'
			)
		}
	],
	'X-GMP': [
		{
			file: 'Flag of The Gambia.svg',
			of: 'the Gambia',
			from: 1965,
			cite: wiki(
				'Flag of the Gambia',
				'It was first hoisted at midnight on February 18, 1965, the day the Gambia became an independent country.'
			)
		}
	],
	'X-JMP': [
		{
			file: 'Flag of Jamaica.svg',
			of: 'Jamaica',
			from: 1962,
			cite: wiki('Flag of Jamaica', 'The flag of Jamaica was adopted on 6 August 1962')
		}
	],
	'X-NZP': [
		{
			file: 'Flag of New Zealand.svg',
			of: 'New Zealand',
			from: 1902,
			cite: wiki(
				'Flag of New Zealand',
				'given statutory recognition in 1902 by the New Zealand Ensign Act 1901'
			)
		}
	],
	'X-SRP': [
		{
			file: 'Flag of Southern Rhodesia.svg',
			of: 'Southern Rhodesia',
			from: 1924,
			to: 1953,
			cite: wiki(
				'Flag of Southern Rhodesia',
				'The flag was in use in Southern Rhodesia (later Zimbabwe) from 1924 to 1953 and from 1963 to 1965.'
			)
		}
	],
	'X-ZMP': [
		{
			file: 'Flag of Zambia.svg',
			of: 'Zambia',
			from: 1964,
			cite: wiki(
				'Flag of Zambia',
				'The national flag of Zambia was adopted upon independence on 24 October 1964'
			)
		}
	],
	'X-XWD': [
		{
			file: 'Flag of the West Indies Federation.svg',
			of: 'the West Indies Federation',
			from: 1958,
			to: 1962,
			cite: wiki(
				'Flag of the West Indies Federation',
				'The flag of the West Indies Federation was used between 1958 and 1962.'
			)
		}
	],
	YDD: [
		{
			file: 'Flag of South Yemen.svg',
			of: 'South Yemen',
			from: 1967,
			to: 1990,
			cite: wiki(
				'Flag of South Yemen',
				'The flag was adopted on 30 November 1967 when South Yemen declared independence from the United Kingdom until the Yemeni unification in 1990.'
			)
		},
		{
			file: 'Flag of Yemen.svg',
			of: 'Yemen',
			from: 1990,
			cite: wiki(
				'Flag of Yemen',
				'It was adopted on 22 May 1990, the day of the unification of Yemen.'
			)
		}
	],
	XCG: [
		{
			file: 'Flag of Curaçao.svg',
			of: 'Curaçao',
			from: 1984,
			cite: wiki('Flag of Curaçao', 'With some modifications, the flag was adopted on 2 July 1984.')
		},
		{
			file: 'Flag of Sint Maarten.svg',
			of: 'Sint Maarten',
			from: 1985,
			cite: wiki(
				'Flag of Sint Maarten',
				'The new banner, designed by Roselle Richardson, was adopted by the government on 13 June 1985.'
			)
		}
	],
	ZRZ: [
		{
			file: 'Flag of Zaire.svg',
			of: 'Zaire',
			from: 1971,
			to: 1997,
			cite: wiki(
				'Flag of the Democratic Republic of the Congo',
				'During the period between 1971 and 1997 as Zaire, the flag consisted of a light green fabric'
			)
		}
	],
	ZRN: [
		{
			file: 'Flag of Zaire.svg',
			of: 'Zaire',
			from: 1971,
			to: 1997,
			cite: wiki(
				'Flag of the Democratic Republic of the Congo',
				'During the period between 1971 and 1997 as Zaire, the flag consisted of a light green fabric'
			)
		},
		{
			file: 'Flag of the Democratic Republic of the Congo (1997–2003).svg',
			of: 'the Democratic Republic of the Congo',
			from: 1997,
			to: 2006,
			cite: wiki('Flag of the Democratic Republic of the Congo', [
				'a new flag was adopted in 1997 which was closely modelled on the original post-independent flag',
				'It was adopted on 18 February 2006.'
			])
		}
	]
};
