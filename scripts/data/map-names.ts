/**
 * What the map calls the states of 1886–2011, today's countries since, and some towns, year by year
 * (docs/spec.md §4.6). A name's year is the last in which it was in use on 1 July, the day the
 * borders are taken from. A state whose name stayed the same has CShapes' name, tidied.
 */
import type { DatedName } from '../../src/lib/domain/map.js';
import type { Year } from '../../src/lib/domain/types.js';
import { read, wiki, type Citation } from './cite.js';

interface Named {
	names: DatedName[];
	/** Where the changes of name come from. */
	cites?: Citation[];
}

/** By CShapes number. */
const CHANGED: Record<number, Named> = {
	563: {
		names: [
			['South African Republic', 1900],
			['Transvaal', null]
		],
		cites: [
			wiki(
				'South African Republic',
				'on 1 September 1900, the British declared by special proclamation that the name of the country had been changed from Zuid Afrikaansche Republiek to "the Transvaal"'
			)
		]
	},
	663: {
		names: [
			['Transjordan', 1948],
			['Jordan', null]
		],
		cites: [
			wiki(
				'Emirate of Transjordan',
				'In 1949 the country\'s official name was changed to the "Hashemite Kingdom of Jordan".'
			)
		]
	},
	820: {
		names: [
			['Malaya', 1963],
			['Malaysia', null]
		],
		cites: [
			wiki(
				'Malaysia',
				'On 16 September 1963, independent Malaya united with the then British crown colonies of North Borneo, Sarawak, and Singapore to become Malaysia.'
			)
		]
	},
	80: {
		names: [
			['British Honduras', 1972],
			['Belize', null]
		],
		cites: [wiki('Belize', 'On 1 June 1973, British Honduras was officially renamed Belize.')]
	},
	110: {
		names: [
			['British Guiana', 1965],
			['Guyana', null]
		],
		cites: [
			wiki(
				'Guyana',
				'Guyana achieved independence from the United Kingdom as a dominion on 26 May 1966'
			)
		]
	},
	115: {
		names: [
			['Surinam', 1977],
			['Suriname', null]
		],
		cites: [
			wiki(
				'Suriname',
				'The official spelling was changed from "Surinam" to "Suriname" in January 1978'
			)
		]
	},
	260: {
		names: [
			['Western zones of Germany', 1948],
			['West Germany', 1990],
			['Germany', null]
		],
		cites: [
			wiki(
				'West Germany',
				'West Germany was the common English name for the Federal Republic of Germany (FRG) from its formation on 23 May 1949 until its reunification with East Germany on 3 October 1990.'
			)
		]
	},
	265: {
		names: [
			['Soviet zone of Germany', 1949],
			['East Germany', null]
		],
		cites: [wiki('Allied-occupied Germany', 'The GDR was founded on 7 October 1949.')]
	},
	345: {
		names: [
			['Kingdom of the Serbs, Croats and Slovenes', 1929],
			['Yugoslavia', 2002],
			['Serbia and Montenegro', null]
		],
		cites: [
			wiki('Yugoslavia', [
				'was renamed the Kingdom of Yugoslavia on 3 October 1929.',
				'the Federal Republic of Yugoslavia was officially renamed Serbia and Montenegro in 2003.'
			])
		]
	},
	365: {
		names: [
			['Russian Empire', 1917],
			['Russia', 1922],
			['Soviet Union', 1991],
			['Russia', null]
		],
		cites: [
			wiki(
				'Russian Empire',
				'from its establishment in 1721 until the proclamation of the Russian Republic in 1917.'
			),
			wiki('Soviet Union', 'from its formation in 1922 until its dissolution in 1991.')
		]
	},
	404: {
		names: [
			['Portuguese Guinea', 1974],
			['Guinea-Bissau', null]
		],
		cites: [
			wiki(
				'Portuguese Guinea',
				'was a Portuguese overseas province in West Africa from 1588 until 10 September 1974, when it gained independence as Guinea-Bissau.'
			)
		]
	},
	411: {
		names: [
			['Spanish Guinea', 1968],
			['Equatorial Guinea', null]
		],
		cites: [
			wiki(
				'Spanish Guinea',
				'On 12 October 1968, Spain conceded the independence of the Republic of Equatorial Guinea.'
			)
		]
	},
	432: {
		names: [
			['French Sudan', 1958],
			['Sudanese Republic', 1960],
			['Mali', null]
		],
		cites: [
			wiki(
				'French Sudan',
				'The colony was formally called French Sudan from 1890 until 1899 and then again from 1921 until 1958'
			),
			wiki(
				'Mali',
				'which allowed the Sudanese Republic to become the independent Republic of Mali on 22 September 1960'
			)
		]
	},
	434: {
		names: [
			['Dahomey', 1975],
			['Benin', null]
		],
		cites: [
			wiki('Benin', [
				'On 30 November 1975, following a Marxist–Leninist military coup',
				'the country was renamed Benin'
			])
		]
	},
	439: {
		names: [
			['Upper Volta', 1984],
			['Burkina Faso', null]
		],
		cites: [wiki('Burkina Faso', 'The country was renamed "Burkina Faso" on 4 August 1984')]
	},
	452: {
		names: [
			['Gold Coast', 1956],
			['Ghana', null]
		],
		cites: [
			wiki(
				'Ghana',
				'At midnight on 6 March 1957, the Gold Coast, Ashanti, the Northern Territories, and British Togoland were unified as one single independent dominion within the British Commonwealth under the name Ghana.'
			)
		]
	},
	482: {
		names: [
			['Ubangi-Shari', 1958],
			['Central African Republic', null]
		],
		cites: [
			wiki('Ubangi-Shari', 'it was renamed the Central African Republic (CAR) on 1 December 1958')
		]
	},
	490: {
		names: [
			['Congo Free State', 1908],
			['Belgian Congo', 1960],
			['Congo-Léopoldville', 1964],
			['Democratic Republic of the Congo', 1971],
			['Zaire', 1996],
			['Democratic Republic of the Congo', null]
		],
		cites: [
			wiki(
				'Belgian Congo',
				'This way, on 15 November 1908 the Belgian Congo became a colony of the Belgian Kingdom.'
			),
			wiki('Republic of the Congo (Léopoldville)', [
				'the country was also widely known as Congo-Léopoldville',
				"In 1964, the state's official name was changed to the Democratic Republic of the Congo"
			]),
			wiki('Zaire', [
				'the name of the country was changed to the Republic of Zaire on 27 October 1971',
				"In 1997, the country's name was restored to the Democratic Republic of the Congo"
			])
		]
	},
	510: {
		names: [
			['German East Africa', 1915],
			['Tanganyika', 1963],
			['Tanzania', null]
		],
		cites: [
			wiki('Tanganyika Territory', [
				'which was administered by the United Kingdom in many forms from 1916 until 1961.',
				'which later became known as the United Republic of Tanzania'
			])
		]
	},
	522: {
		names: [
			['French Somaliland', 1966],
			['Afars and Issas', 1976],
			['Djibouti', null]
		],
		cites: [
			wiki(
				'Djibouti',
				'From 1897 to 1967 the area was known as French Somaliland (French: Côte française des Somalis), and from 1967 to 1977 as the French Territory of the Afars and the Issas'
			)
		]
	},
	551: {
		names: [
			['Northern Rhodesia', 1964],
			['Zambia', null]
		],
		cites: [
			wiki('Zambia', 'The territory of Zambia was known as "Northern Rhodesia" from 1911 to 1964.')
		]
	},
	552: {
		names: [
			['Southern Rhodesia', 1965],
			['Rhodesia', 1978],
			['Zimbabwe Rhodesia', 1979],
			['Zimbabwe', null]
		],
		cites: [
			wiki(
				'Rhodesia',
				'The official name of the country, according to the constitution adopted concurrently with the UDI in November 1965, was Rhodesia'
			),
			wiki(
				'Zimbabwe Rhodesia',
				'was a short-lived sovereign state that existed from 1 June 1979 to 18 April 1980'
			),
			wiki('Harare', '18 April 1982, the second anniversary of Zimbabwean independence')
		]
	},
	553: {
		names: [
			['British Central Africa', 1907],
			['Nyasaland', 1964],
			['Malawi', null]
		],
		cites: [
			wiki('Nyasaland', [
				'was established in 1907 as the newly named former British Central Africa Protectorate',
				'Nyasaland became independent from Britain on 6 July 1964 and was renamed Malawi.'
			])
		]
	},
	565: {
		names: [
			['German South West Africa', 1914],
			['South West Africa', 1967],
			['Namibia (South West Africa)', 1989],
			['Namibia', null]
		],
		cites: [
			wiki('Namibia', [
				'Before Namibia became independent in 1990, its territory was known first as German South-West Africa (Deutsch-Südwestafrika), and then as South West Africa',
				'On 12 June 1968, the UN General Assembly adopted a resolution proclaiming that, in accordance with the desires of its people, South West Africa be renamed Namibia.'
			])
		]
	},
	570: {
		names: [
			['Basutoland', 1966],
			['Lesotho', null]
		],
		cites: [
			wiki(
				'Lesotho',
				'Basutoland gained its independence from the United Kingdom and became the Kingdom of Lesotho on 4 October 1966.'
			)
		]
	},
	571: {
		names: [
			['Bechuanaland', 1966],
			['Botswana', null]
		],
		cites: [
			wiki(
				'Botswana',
				'Bechuanaland became an independent Commonwealth republic under its current name on 30 September 1966.'
			)
		]
	},
	630: {
		names: [
			['Persia', 1934],
			['Iran', null]
		],
		cites: [
			wiki(
				'Name of Iran',
				'The exonym Persia was the official name of Iran in the Western world before March 1935'
			)
		]
	},
	640: {
		names: [
			['Ottoman Empire', 1922],
			['Turkey', null]
		],
		cites: [
			wiki(
				'Ottoman Empire',
				'when the newly established Ankara-based Turkish government chose Turkey as the sole official name.'
			)
		]
	},
	678: {
		names: [
			['North Yemen', 1989],
			['Yemen', null]
		],
		cites: [
			wiki(
				'North Yemen',
				'is a term used to describe the Kingdom of Yemen (1918–1962), the Yemen Arab Republic (1962–1990)'
			)
		]
	},
	696: {
		names: [
			['Trucial States', 1971],
			['United Arab Emirates', null]
		],
		cites: [
			wiki(
				'Trucial States',
				'The Trucial States remained an informal British protectorate until the treaties were revoked on 1 December 1971.'
			)
		]
	},
	775: {
		names: [
			['Burma', 1988],
			['Myanmar', null]
		],
		cites: [
			wiki(
				'Names of Myanmar',
				'These renamings took the form of the "Adaptation of Expressions Law", passed on 18 June 1989.'
			)
		]
	},
	780: {
		names: [
			['Ceylon', 1971],
			['Sri Lanka', null]
		],
		cites: [wiki('Sri Lanka', 'In 1972, the country became a republic named Sri Lanka')]
	},
	800: {
		names: [
			['Siam', 1938],
			['Thailand', null]
		],
		cites: [wiki('Thailand', 'the country was officially renamed Thailand on 24 June 1939.')]
	},
	815: {
		names: [
			['Annam, Cochinchina and Tonkin', 1945],
			['Vietnam', null]
		],
		cites: [
			wiki('North Vietnam', "In 1945, the nation's official name was changed back to Vietnam.")
		]
	},
	816: {
		names: [
			['North Vietnam', 1976],
			['Vietnam', null]
		],
		cites: [
			wiki(
				'North Vietnam',
				'North and South Vietnam were officially reunited on 2 July 1976 as the Socialist Republic of Vietnam.'
			)
		]
	},
	850: {
		names: [
			['Dutch East Indies', 1945],
			['Indonesia (Dutch East Indies)', 1949],
			['Indonesia', null]
		],
		cites: [
			wiki(
				'Dutch East Indies',
				'which led to the agreement to transfer sovereignty to a Republic of the United States of Indonesia.'
			)
		]
	},
	860: {
		names: [
			['Portuguese Timor', 1975],
			['Timor-Leste', null]
		],
		cites: [
			wiki(
				'Portuguese Timor',
				'was a Portuguese colony on the territory of present-day Timor-Leste from 1702 until 1975.'
			)
		]
	}
};

/** CShapes' own names, tidied: without its brackets, and in the app's spelling. */
const SAME: Record<number, string> = {
	2: 'United States',
	3: 'Alaska',
	4: 'Hawaii',
	6: 'Puerto Rico',
	20: 'Canada',
	21: 'Newfoundland',
	31: 'Bahamas',
	40: 'Cuba',
	41: 'Haiti',
	42: 'Dominican Republic',
	51: 'Jamaica',
	52: 'Trinidad and Tobago',
	53: 'Barbados',
	65: 'Guadeloupe',
	66: 'Martinique',
	70: 'Mexico',
	90: 'Guatemala',
	91: 'Honduras',
	92: 'El Salvador',
	93: 'Nicaragua',
	94: 'Costa Rica',
	95: 'Panama',
	100: 'Colombia',
	101: 'Venezuela',
	120: 'French Guiana',
	130: 'Ecuador',
	135: 'Peru',
	140: 'Brazil',
	145: 'Bolivia',
	150: 'Paraguay',
	155: 'Chile',
	160: 'Argentina',
	165: 'Uruguay',
	200: 'United Kingdom',
	205: 'Ireland',
	210: 'Netherlands',
	211: 'Belgium',
	212: 'Luxembourg',
	220: 'France',
	225: 'Switzerland',
	230: 'Spain',
	235: 'Portugal',
	255: 'Germany',
	290: 'Poland',
	291: 'Danzig',
	300: 'Austria-Hungary',
	305: 'Austria',
	310: 'Hungary',
	315: 'Czechoslovakia',
	316: 'Czech Republic',
	317: 'Slovakia',
	325: 'Italy',
	338: 'Malta',
	339: 'Albania',
	340: 'Serbia',
	341: 'Montenegro',
	343: 'Macedonia',
	344: 'Croatia',
	346: 'Bosnia and Herzegovina',
	347: 'Kosovo',
	349: 'Slovenia',
	350: 'Greece',
	352: 'Cyprus',
	355: 'Bulgaria',
	359: 'Moldova',
	360: 'Romania',
	366: 'Estonia',
	367: 'Latvia',
	368: 'Lithuania',
	369: 'Ukraine',
	370: 'Belarus',
	371: 'Armenia',
	372: 'Georgia',
	373: 'Azerbaijan',
	375: 'Finland',
	380: 'Sweden',
	385: 'Norway',
	390: 'Denmark',
	395: 'Iceland',
	402: 'Cape Verde',
	420: 'Gambia',
	430: 'French West Africa',
	433: 'Senegal',
	435: 'Mauritania',
	436: 'Niger',
	437: 'Ivory Coast',
	438: 'Guinea',
	450: 'Liberia',
	451: 'Sierra Leone',
	460: 'German Togoland',
	461: 'Togo',
	462: 'British Togoland',
	470: 'Kamerun',
	471: 'Cameroon',
	472: 'British Cameroons',
	475: 'Nigeria',
	481: 'Gabon',
	483: 'Chad',
	484: 'Congo',
	500: 'Uganda',
	501: 'Kenya',
	511: 'Zanzibar',
	515: 'Ruanda-Urundi',
	516: 'Burundi',
	517: 'Rwanda',
	520: 'Somalia',
	521: 'British Somaliland',
	530: 'Ethiopia',
	531: 'Eritrea',
	540: 'Angola',
	541: 'Mozambique',
	550: 'Federation of Rhodesia and Nyasaland',
	560: 'South Africa',
	561: 'Cape Colony',
	562: 'Natal',
	564: 'Orange Free State',
	572: 'Swaziland',
	580: 'Madagascar',
	581: 'Comoros',
	585: 'Réunion',
	590: 'Mauritius',
	600: 'Morocco',
	602: 'Spanish Morocco',
	609: 'Spanish Sahara',
	610: 'Spanish West Africa',
	615: 'Algeria',
	616: 'Tunisia',
	620: 'Libya',
	625: 'Sudan',
	626: 'South Sudan',
	645: 'Iraq',
	651: 'Egypt',
	652: 'Syria',
	660: 'Lebanon',
	665: 'Palestine',
	666: 'Israel',
	670: 'Saudi Arabia',
	680: 'South Yemen',
	681: 'Aden',
	690: 'Kuwait',
	692: 'Bahrain',
	694: 'Qatar',
	698: 'Oman',
	700: 'Afghanistan',
	701: 'Turkmenistan',
	702: 'Tajikistan',
	703: 'Kyrgyzstan',
	704: 'Uzbekistan',
	705: 'Kazakhstan',
	710: 'China',
	711: 'Tibet',
	712: 'Mongolia',
	713: 'Taiwan',
	730: 'Korea',
	731: 'North Korea',
	732: 'South Korea',
	740: 'Japan',
	750: 'India',
	760: 'Bhutan',
	770: 'Pakistan',
	771: 'Bangladesh',
	781: 'Maldives',
	790: 'Nepal',
	811: 'Cambodia',
	812: 'Laos',
	817: 'South Vietnam',
	821: 'Federated Malay States',
	822: 'Unfederated Malay States',
	823: 'North Borneo',
	824: 'Sarawak',
	827: 'Straits Settlements',
	830: 'Singapore',
	835: 'Brunei',
	840: 'Philippines',
	851: 'Dutch New Guinea',
	900: 'Australia',
	901: 'New South Wales',
	902: 'Western Australia',
	903: 'South Australia',
	904: 'Victoria',
	905: 'Queensland',
	906: 'Tasmania',
	910: 'Papua New Guinea',
	911: 'Papua',
	912: 'New Guinea',
	920: 'New Zealand',
	930: 'New Caledonia',
	940: 'Solomon Islands',
	950: 'Fiji',
	960: 'French Polynesia',
	1201: 'Inini',
	3461: 'Bosnia',
	3462: 'Herzegovina',
	4781: 'Lagos',
	4782: 'Oil Rivers Protectorate',
	4783: 'Southern Nigeria',
	4784: 'Northern Nigeria',
	5200: 'Italian Somaliland',
	5518: 'North-Eastern Rhodesia',
	5519: 'North-Western Rhodesia',
	5612: 'British Bechuanaland',
	6021: 'Southern Spanish Morocco',
	6511: 'Gaza',
	6631: 'West Bank',
	6801: 'Federation of South Arabia',
	6812: 'East Aden Protectorate',
	7020: 'Bukhara',
	7030: 'Khiva',
	7351: 'Southern Sakhalin',
	7506: 'Jammu and Kashmir',
	7708: 'Azad Kashmir',
	8201: 'Perak',
	8202: 'Selangor',
	8203: 'Pahang',
	9401: 'German Solomon Islands'
};

export const STATE_NAMES: Record<number, Named> = {
	...Object.fromEntries(Object.entries(SAME).map(([k, n]) => [k, { names: [[n, null]] }])),
	...CHANGED
};

/** Countries of today renamed since 2012, by catalogue code; only for the years after 2011. */
export const RENAMED_SINCE: Record<string, Named> = {
	MK: {
		names: [['Macedonia', 2018]],
		cites: [
			wiki(
				'North Macedonia',
				'the country changed its name to the "Republic of North Macedonia" in 2019.'
			)
		]
	},
	SZ: {
		names: [['Swaziland', 2017]],
		cites: [
			wiki(
				'Eswatini',
				'On 19 April 2018, Mswati III announced that the Kingdom of Swaziland had been renamed as the Kingdom of Eswatini'
			)
		]
	}
};

/** Names of Cliopatria's that the app doesn't use as they are. */
export const POLITY_NAMES: Record<string, string> = {
	'Omani Slave Coast': 'Omani coast of East Africa',
	// By their Korean and Chinese names, as both countries claim their history (the user, 2026-12-28)
	Balhae: 'Balhae (Bohai)',
	Goguryeo: 'Goguryeo (Gaogouli)',
	// Not China's for all of 117–601: the office lapsed, and had ended by 439 (the user, 2026-12-28)
	'Protectorate of the Western Regions': 'Tarim Basin (Western Regions)'
};

/** Where the areas of map-regions.ts that nothing else in the data supports come from. */
/** Kherson and Zaporizhzhia from May 2022, and the end of the hryvnia by Russian law in all four regions. */
const HRYVNIA_BESIDE_ROUBLE = [
	read(
		'Ukrainian Parliament Commissioner for Human Rights, 24 May 2022, on the Kherson region',
		'https://ombudsman.gov.ua/en/news_details/upovnovazhenij-rosijski-zagarbniki-vvodyat-v-obig-rubl-u-timchasovo-okupovanij-chastini-hersonskoyi-oblasti',
		'when both the Ukrainian hryvnia and the russian ruble were in circulation'
	),
	read(
		'Rzeczpospolita, “Na wschodzie Ukrainy rubel zastąpił hrywnę”, on the Zaporizhzhia region',
		'https://www.rp.pl/finanse/art37708881-na-wschodzie-ukrainy-rubel-zastapil-hrywne',
		'do końca 2022 roku w regionach obowiązywał system dwuwalutowy – ukraińska hrywna i rosyjski rubel.'
	),
	read(
		'Russia, Federal Constitutional Law No. 8-FKZ of 4 October 2022, article 19 (the laws on the other three regions have the same article)',
		'https://www.zakonrf.info/doc-37493291/st19/',
		'До 31 декабря 2022 года на территории Херсонской области допускаются обращение национальной денежной единицы Украины - гривны и осуществление расчетов в гривнах.'
	)
];

const AREA_CITES: Record<string, Citation[]> = {
	// The Golan Heights: the pound's successors followed it, and since 1981 by Israel's own law there.
	ILP: [
		read(
			'Jewish Telegraphic Agency, “Trading Brisk in Israel-Held Arab Areas Following Introduction of Israeli Currency”, 7 August 1967',
			'https://www.jta.org/archive/trading-brisk-in-israel-held-arab-areas-following-introduction-of-israeli-currency',
			'The Israeli pound is now the only legal tender in the Gaza Strip and in the Golan Heights in Syria.'
		)
	],
	RUB: [
		wiki(
			'Republic of Crimea (Russia)',
			'On 1 June 2014, Crimea officially switched over to the Russian ruble as its only form of legal tender.'
		),
		read(
			'Interfax, “Рубль стал основной валютой в ДНР”, 12 September 2015',
			'https://www.interfax.ru/world/466311',
			'Весной обе республики перешли на мультивалютную систему рассчетов'
		),
		read(
			'Radio Free Europe/Radio Liberty, 3 September 2015, on Luhansk',
			'https://www.globalsecurity.org/wmd/library/news/ukraine/2015/ukraine-150903-rferl01.htm',
			'effective September 1, it will be the official monetary unit for taxes, the budget, wages, pensions, and other social benefits.'
		),
		...HRYVNIA_BESIDE_ROUBLE
	],
	UAH: HRYVNIA_BESIDE_ROUBLE,
	// R-166: the six places coloured by the money used there.
	DEM: [
		read(
			'UNMIK Administrative Direction No. 1999/2, 4 October 1999',
			'https://unmik.unmissions.org/sites/default/files/regulations/02english/E1999ads/ADE1999_02.htm',
			'the designated currency to be used for compulsory payments shall be Deutsche Marks'
		)
	],
	RUR: [
		read(
			'International Alert, From War Economies to Peace Economies in the South Caucasus (2004), p. 160',
			'https://www.international-alert.org/app/uploads/2021/09/Caucasus-War-Economies-To-Peace-Economies-EN-2004.pdf',
			'The Russian rouble, the de facto currency in Abkhazia, quickly shed its value'
		),
		read(
			'Национальный банковский журнал, 31 March 2008, on South Ossetia',
			'https://nbj.ru/publs/archive-publ-14057/29483/',
			'Летом 1992 года Верховный Совет вынес постановление о том, что Южная Осетия остается в рублевой зоне.'
		)
	],
	CNY: [
		read(
			'西藏在线, on Tibet’s money, 20 June 2013',
			'https://www.tibetol.cn/2013/06/20/b4ceccafba8e11eeb3d00c42a1e8003a.html',
			[
				'1955年昌都地区改为人民币与银元混合流通市场',
				'1959年7月，西藏自治区筹备委员会发出了在全区普遍发行使用人民币的布告。'
			]
		)
	],
	CSD: [
		read(
			'International Crisis Group, Bridging Kosovo’s Mitrovica Divide, 13 September 2005, p. 5',
			'https://www.files.ethz.ch/isn/13565/165_bridging_kosovos_mitrovica_divide.pdf',
			"Belgrade's dinar is the accepted currency"
		)
	],
	RSD: [
		read(
			'Vreme, 24 November 2025',
			'https://vreme.com/en/ekonomija/dinar-i-dalje-u-opticaju-u-srpskim-opstinama-na-kosovu/',
			'the Serbian dinar continues to live on in daily transactions in northern Kosovo.'
		)
	],
	TRL: [
		read(
			'liganda.ch, Monetary History: Cyprus',
			'https://liganda.ch/ligmohi/CY_monhist.html',
			'In secessionist Northern Cyprus, the Turkish Lira became current immediately after the occupation.'
		)
	],
	GEL: [
		read(
			'Caucasian Knot, 11 January 2011',
			'https://www.eng.kavkaz-uzel.eu/articles/15784',
			'only the Russian ruble will be circulating in the district and the whole republic as well'
		)
	],
	'X-XTS': [
		wiki('Tibetan srang', [
			'was a currency of Tibet between 1909 and 1959.',
			'In 1959, the Chinese central government replaced the srang with the renminbi'
		])
	],
	EGP: [
		wiki(
			'Palestine pound',
			'In the Gaza Strip, the Palestine pound continued to circulate until April 1951, when it was replaced by the Egyptian pound'
		)
	],
	JOD: [
		wiki(
			'Palestine pound',
			'when the West Bank was annexed by Jordan, and the Jordanian dinar became legal tender there.'
		)
	],
	'X-MYJ': [
		wiki(
			'Japanese government–issued dollar in Malaya and Borneo',
			'territories of Singapore, Malaya, North Borneo, Sarawak and Brunei between 1942 and 1945.'
		)
	],
	'X-CNM': [
		wiki('Northeast China', [
			'consisting officially of the provinces Liaoning, Jilin, and Heilongjiang.',
			'The four prefectures of Inner Mongolia (which is part of North China) east of the Greater Khingan',
			'to lead the Japanese puppet state of Manchukuo.'
		])
	],
	'X-CNJ': [
		wiki(
			'Mengjiang',
			'It consisted of the previously Chinese provinces of Chahar and Suiyuan, corresponding to the central part of modern Inner Mongolia.'
		)
	]
};

/** Towns that have been renamed: `place` is the name in Natural Earth, for where it is. */
export const TOWNS: (Named & { place: string; country: string; from: Year })[] = [
	{
		place: 'Istanbul',
		country: 'TR',
		from: -195,
		names: [
			['Byzantium', 329],
			['Constantinople', 1929],
			['Istanbul', null]
		],
		cites: [
			wiki(
				'History of Istanbul',
				'was known as Byzantium in Latin until 330, when the city, soon renamed as Constantinople, became the new capital of the Roman Empire.'
			),
			wiki(
				'Names of Istanbul',
				'Beginning in 1930, Turkey officially requested that other countries use Turkish names for Turkish cities'
			)
		]
	},
	{
		place: 'St. Petersburg',
		country: 'RU',
		from: 1703,
		names: [
			['Saint Petersburg', 1914],
			['Petrograd', 1923],
			['Leningrad', 1991],
			['Saint Petersburg', null]
		],
		cites: [
			wiki('Saint Petersburg', [
				'When in June 1703 Peter the Great renamed the site after Saint Peter',
				'On 26 January 1924, five days after Lenin',
				'On 6 September 1991, the original name, Sankt-Peterburg, was returned by a citywide referendum.'
			])
		]
	},
	{
		place: 'Oslo',
		country: 'NO',
		from: 1877,
		names: [
			['Kristiania', 1924],
			['Oslo', null]
		],
		cites: [
			wiki('Oslo', [
				'In 1877 the city was renamed Kristiania.',
				'The city and municipality used the name Kristiania until 1 January 1925 when the original name of Oslo was restored.'
			])
		]
	},
	{
		place: 'Jakarta',
		country: 'ID',
		from: 1620,
		names: [
			['Batavia', 1941],
			['Jakarta', null]
		],
		cites: [
			wiki('Jakarta', [
				'seized and destroyed Jayakarta in 1619, it rebuilt the settlement as Batavia',
				'In March 1942, Dutch forces surrendered Batavia to Japan, and the Japanese occupation authorities renamed the city Jakarta.'
			])
		]
	},
	{
		place: 'Ho Chi Minh City',
		country: 'VN',
		from: 1800,
		names: [
			['Saigon', 1976],
			['Ho Chi Minh City', null]
		],
		cites: [
			wiki('Ho Chi Minh City', [
				'the Vietnamese city became Saigon in the 18th century.',
				'The name Ho Chi Minh City was given after reunification in 1976'
			])
		]
	},
	{
		place: 'Chennai',
		country: 'IN',
		from: 1640,
		names: [
			['Madras', 1996],
			['Chennai', null]
		],
		cites: [
			wiki('Chennai', [
				'On 17 July 1996, the city was officially renamed from Madras to Chennai',
				'In 1639, the British East India Company obtained a grant'
			])
		]
	},
	{
		place: 'Harare',
		country: 'ZW',
		from: 1891,
		names: [
			['Salisbury', 1981],
			['Harare', null]
		],
		cites: [
			wiki('Harare', [
				'The city was founded in 1890 by the Pioneer Column',
				'The name of the city was changed to Harare on 18 April 1982'
			])
		]
	},
	{
		place: 'Kinshasa',
		country: 'CD',
		from: 1882,
		names: [
			['Léopoldville', 1965],
			['Kinshasa', null]
		],
		cites: [wiki('Kinshasa', 'formerly named Léopoldville (Dutch: Leopoldstad) from 1881 to 1966')]
	},
	{
		place: 'New York',
		country: 'US',
		from: 1625,
		names: [
			['New Amsterdam', 1664],
			['New York', null]
		],
		cites: [
			wiki('New Amsterdam', [
				'was designated as the capital of the province in 1625.',
				'In 1664, the English military seized control over New Amsterdam and renamed it New York'
			])
		]
	},
	{
		place: 'Tokyo',
		country: 'JP',
		from: 1603,
		names: [
			['Edo', 1868],
			['Tokyo', null]
		],
		cites: [wiki('Tokyo', 'Edo was renamed Tokyo (Eastern Capital) on September 3, 1868')]
	}
];

export const MAP_NAME_CITES: { label: string; cite: Citation }[] = [
	...Object.entries(AREA_CITES).flatMap(([id, cites]) =>
		cites.map((cite) => ({ label: `MAP_AREAS.${id}`, cite }))
	),
	...Object.entries<Named>({ ...CHANGED, ...RENAMED_SINCE }).flatMap(([k, n]) =>
		n.cites!.map((cite) => ({ label: `MAP_NAMES.${k}`, cite }))
	),
	...TOWNS.flatMap((t) => t.cites!.map((cite) => ({ label: `MAP_TOWNS.${t.place}`, cite })))
];
