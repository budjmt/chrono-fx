/**
 * Hand-curated corrections and enrichments layered over CLDR.
 * Keep entries small and sourced where possible.
 */
import type { CurrencyKind, EconomyId, Region, Year } from '../../src/lib/domain/types.js';
import { wiki, type Citation } from './cite.js';

export interface Override {
	name?: string;
	symbol?: string;
	aliases?: string[];
	kind?: CurrencyKind;
	region?: Region;
	economy?: EconomyId;
	/** The economy is a stand-in for a multi-country union. */
	economyProxy?: boolean;
}

/** Monetary unions and shared currencies. */
export const UNION_CODES = new Set(['EUR', 'XOF', 'XAF', 'XCD', 'XPF', 'XCG', 'ANG', 'XEU']);

/** Non-tender CLDR codes we still want in the catalog. */
export const INCLUDE_NON_TENDER = new Set(['XEU']);

/**
 * Price-index economy for shared currencies (README §4.2). The euro uses the euro-area index;
 * other unions use their largest member economy as a proxy, which is flagged in results.
 */
export const UNION_ECONOMIES: Record<string, Override> = {
	EUR: { economy: 'EA' },
	XEU: { economy: 'EA' },
	XOF: { economy: 'CI', economyProxy: true },
	XAF: { economy: 'CM', economyProxy: true },
	XCD: { economy: 'LC', economyProxy: true },
	XPF: { economy: 'NC', economyProxy: true },
	XCG: { economy: 'CW', economyProxy: true },
	ANG: { economy: 'CW', economyProxy: true }
};

export const OVERRIDES: Record<string, Override> = {
	// Named after a country code that no longer exists; prices are in the successor's data.
	BUK: { economy: 'MM' },
	TPE: { economy: 'TL' },
	ZRZ: { economy: 'CD' },
	ZRN: { economy: 'CD' },
	CSD: { economy: 'RS' },
	DEM: { name: 'Deutsche Mark', symbol: 'DM', aliases: ['German Mark', 'D-Mark', '₰', 'pfennig'] },
	DDM: { symbol: 'M', aliases: ['Mark der DDR', 'Ostmark', 'East German mark'] },
	FRF: { symbol: 'F', aliases: ['franc', 'nouveau franc'] },
	ITL: { symbol: '₤', aliases: ['lira'] },
	ESP: { symbol: '₧', aliases: ['peseta'] },
	GRD: { symbol: '₯', aliases: ['drachma'] },
	NLG: { symbol: 'ƒ', aliases: ['gulden', 'florin'] },
	BEF: { symbol: 'fr.', aliases: ['franc belge'] },
	ATS: { symbol: 'S', aliases: ['Schilling'] },
	PTE: { symbol: 'Esc', aliases: ['escudo'] },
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
	XEU: {
		symbol: '₠',
		aliases: ['ECU', 'European Currency Unit', 'basket'],
		kind: 'account'
	},
	EUR: { aliases: ['Eurozone', 'European Union'] },
	GBP: { aliases: ['sterling', 'quid', 'pound'] },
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

/** Every former name of `territory`. */
export const formerNames = (territory: string): string[] =>
	(FORMER_NAMES[territory] ?? []).flatMap((e) => e.names);

/**
 * Pounds divided into 20 shillings (pre-decimal), by currency: the subdivision as the source
 * states it, and the last pre-decimal year (undefined: throughout the currency's life). The app
 * shows amounts in decimal pounds, so the UI says how they were written at the time. Currencies
 * whose article doesn't state their own subdivision are left out (the South African pound's only
 * describes sterling's; the Jamaican pound's only implies it; Saint Helena's gives no year).
 */
const TWELVE = '£1 = 20 shillings = 240 pence';
export const PRE_DECIMAL: Record<string, { until?: Year; subdivision: string; cite: Citation }> = {
	GBP: {
		until: 1970,
		subdivision: TWELVE,
		cite: wiki('Decimal Day', [
			'Decimal Day (Irish: Lá Deachúil) was Monday 15 February 1971, when the United Kingdom and Ireland decimalised their £sd currencies of pounds, shillings, and pence.',
			'Until then, the British pound sterling (£) and the Irish pound (£) were divided into 20 shillings, each of 12 (old) pence, for a total of 240 pence.'
		])
	},
	IEP: {
		until: 1970,
		subdivision: TWELVE,
		cite: wiki('Decimal Day', [
			'Decimal Day (Irish: Lá Deachúil) was Monday 15 February 1971, when the United Kingdom and Ireland decimalised their £sd currencies of pounds, shillings, and pence.',
			'Until then, the British pound sterling (£) and the Irish pound (£) were divided into 20 shillings, each of 12 (old) pence, for a total of 240 pence.'
		])
	},
	FKP: {
		until: 1970,
		subdivision: TWELVE,
		cite: wiki('Falkland Islands pound', [
			'Initially, sterling coins circulated, in units of a pound subdivided into 20 shillings, each of 12 pence.',
			'In 1971, the pound was decimalised and subdivided into 100 (new) pence.'
		])
	},
	GIP: {
		until: 1970,
		subdivision: TWELVE,
		cite: wiki(
			'Gibraltar pound',
			'Gibraltar decimalised in 1971 at the same time as the UK, replacing the system of 1 pound = 20 shillings = 240 pence with one of 1 pound = 100 (new) pence.'
		)
	},
	CYP: {
		until: 1954,
		subdivision: '£1 = 20 shillings = 180 piastres',
		cite: wiki('Cypriot pound', [
			'The Cypriot pound was initially divided into 20 shillings',
			'the Cypriot shilling was divided into 9 piastres',
			'The Cypriot pound was decimalised in 1955 at 1,000 mils'
		])
	},
	MTP: {
		until: 1971,
		subdivision: TWELVE,
		cite: wiki(
			'Maltese pound',
			'Until 1972, the pound was divided into 20 shillings, each of 12 pence with 4 farthings to the penny; from May 1972 it was decimalised into 100 cents, and each cent into 10 mils.'
		)
	},
	MTL: {
		until: 1971,
		subdivision: TWELVE,
		cite: wiki(
			'Maltese pound',
			'Until 1972, the pound was divided into 20 shillings, each of 12 pence with 4 farthings to the penny; from May 1972 it was decimalised into 100 cents, and each cent into 10 mils.'
		)
	},
	'X-AUP': {
		subdivision: TWELVE,
		cite: wiki(
			'Australian pound',
			'Like other £sd currencies, it was subdivided into 20 shillings (denoted by s), each of which was subdivided into 12 pence (denoted by d).'
		)
	},
	'X-NZP': {
		subdivision: TWELVE,
		cite: wiki(
			'New Zealand pound',
			'Like the pound sterling, it was subdivided into 20 shillings (abbreviation s or /) each of 12 pence (symbol d).'
		)
	},
	'X-NGP': {
		subdivision: TWELVE,
		cite: wiki('Nigerian pound', 'The pound was subdivided into 20 shillings, each of 12 pence')
	},
	'X-BWAP': {
		subdivision: TWELVE,
		cite: wiki(
			'British West African pound',
			'It was equal to one pound sterling and was similarly subdivided into 20 shillings, each of 12 pence.'
		)
	},
	'X-GHP': {
		subdivision: TWELVE,
		cite: wiki('Ghanaian pound', 'It was subdivided into 20 shillings, each of 12 pence.')
	},
	'X-GMP': {
		subdivision: TWELVE,
		cite: wiki(
			'Gambian pound',
			'1 pound was made up of 20 shillings (symbol: "s" or "/–"), each shilling consisting of 12 pence'
		)
	},
	'X-MWP': {
		subdivision: TWELVE,
		cite: wiki('Malawian pound', 'The pound was subdivided into 20 shillings, each of 12 pence.')
	},
	'X-RHP': {
		subdivision: TWELVE,
		cite: wiki('Rhodesian pound', 'It was subdivided into 20 shillings, each of 12 pence.')
	},
	'X-RNP': {
		subdivision: TWELVE,
		cite: wiki(
			'Rhodesia and Nyasaland pound',
			'It was subdivided into 20 shillings, each of 12 pence.'
		)
	},
	'X-SRP': {
		subdivision: TWELVE,
		cite: wiki(
			'Southern Rhodesian pound',
			'The pound was subdivided into 20 shillings, each of 12 pence.'
		)
	},
	'X-ZMP': {
		subdivision: TWELVE,
		cite: wiki('Zambian pound', 'It was subdivided into 20 shillings, each of 12 pence.')
	},
	'X-BSP': {
		subdivision: TWELVE,
		cite: wiki(
			'Bahamian pound',
			'It was equivalent to the pound sterling and was divided into 20 shillings, each of 12 pence.'
		)
	}
};
