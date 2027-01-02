/**
 * Shapes for the map's areas that a country code doesn't settle (docs/spec.md §4.6): which states
 * of 1886–2011 a code stands for, and the parts of countries that some currencies were named for.
 */
import type { MapNote, ShapeRef, StateNote } from '../../src/lib/domain/map.js';
import type { CurrencyId, Year } from '../../src/lib/domain/types.js';
import { SDR_MEMBERS } from './map-sdr.js';

/** The app's own codes for areas that ISO 3166-2 has in parts, or not at all. */
export const KASHMIR = 'X-KASHMIR';
export const GOLAN = 'X-GOLAN';
/** The parts of the two regions held by the “people's republics” of 2014, behind the line of before 2022. */
export const DONETSK = 'X-DONETSK';
export const LUHANSK = 'X-LUHANSK';
/** Places outside the control of the state they are counted to, with other money (R-166). */
export const NORTH_CYPRUS = 'X-CYPRUS-N';
export const ABKHAZIA = 'X-ABKHAZIA';
export const SOUTH_OSSETIA = 'X-OSSETIA-S';
/** Western Sahara on either side of the berm: Morocco holds the west. */
export const SAHARA_WEST = 'X-SAHARA-W';
export const SAHARA_EAST = 'X-SAHARA-E';
/** The regions of Ukraine that Russia has held in part since 2022: Donetsk, Luhansk, Zaporizhzhia, Kherson. */
const HELD_IN_PART = ['UA-14', 'UA-09', 'UA-23', 'UA-65'];

/** The Hudson's Bay Company's lands: its own to 1870, and the posts it kept there after. */
export const RUPERTS_LAND = 'X-RUPERT';
export const FORMER_RUPERTS_LAND = 'X-RUPERT-LATER';
export const NORTH_WEST = 'X-HBC-NW';
export const COLUMBIA = 'X-HBC-COLUMBIA';
export const NEW_CALEDONIA = 'X-HBC-BC';
export const FORT_YUKON = 'X-HBC-YUKON';
/** The rest of the two provinces: Canada before it had the company's lands. */
export const SOUTH_ONTARIO = 'X-ONTARIO-S';
export const SOUTH_QUEBEC = 'X-QUEBEC-S';
/** Parts of today's states where goods were money (R-136): cut by the app's own straight lines. */
export const KLAMATH_RIVER = 'X-KLAMATH';
export const CLAM_BEAD_COUNTRY = 'X-CLAM-BEADS';
export const CHUMASH_COUNTRY = 'X-CHUMASH';
export const FRANKLIN = 'X-FRANKLIN';

type Part = [region: string, within?: [west: number, south: number, east: number, north: number]];
/**
 * “Rupert's Land, the vast drainage area of the Hudson Bay basin” (Archives of Manitoba, HBCA, Common
 * research topics): all Manitoba, most of Saskatchewan, the south of Alberta and Nunavut, and the
 * north of Ontario and Quebec (The Canadian Encyclopedia, “Rupert's Land”). No border file has it. The straight
 * lines that cut the provinces are the app's own, near the height of land: hence never drawn as exact.
 */
const RUPERT: Part[] = [
	['CA-MB'],
	['CA-SK'],
	['CA-AB', [-116, 48, -109, 53.5]],
	['CA-ON', [-96, 49.7, -79, 58]],
	['CA-QC', [-80, 50.5, -68, 63]],
	['CA-NU', [-102, 60, -86, 66]]
];
export const JAVA = 'X-JAVA';
/** The plain of Tarsus and the hills about it: today's Mersin, Adana and Osmaniye (R-182). */
export const CILICIA = 'X-CILICIA';
export const MESOAMERICA = 'X-MESOAMERICA';
export const NORTHERN_IRELAND = 'X-NIR';
/** Parts of today's countries larger than Natural Earth's provinces, by the names it groups them under. */
export const GROUPED: Record<
	string,
	[country: string, by: 'region' | 'geonunit', names: string[]]
> = {
	'X-TUSCANY': ['IT', 'region', ['Toscana']],
	'X-SICILY': ['IT', 'region', ['Sicily']],
	'X-LOMBARDY-VENETIA': ['IT', 'region', ['Lombardia', 'Veneto']],
	'X-NAPLES': [
		'IT',
		'region',
		['Campania', 'Apulia', 'Basilicata', 'Calabria', 'Abruzzo', 'Molise']
	],
	'X-CATALONIA': ['ES', 'region', ['Cataluña']],
	'X-VALENCIA': ['ES', 'region', ['Valenciana']],
	// The kingdom, by today's Central Region
	'X-BUGANDA': ['UG', 'region', ['Central']],
	'X-BALEARICS': ['ES', 'region', ['Islas Baleares']],
	'X-AZORES': ['PT', 'geonunit', ['Azores']],
	[NORTHERN_IRELAND]: ['GB', 'geonunit', ['Northern Ireland']]
};
/** The app's own areas put together from today's provinces and states, or parts of them. */
export const COMPOSED: Record<string, Part[]> = {
	// Parts of Africa that the evidence is about, not the whole of today's countries
	'X-SWAHILI': [
		['TZ-25'],
		['TZ-19'],
		['TZ-02'],
		['TZ-12'],
		['TZ-17'],
		['TZ-07'],
		['TZ-10'],
		['TZ-06'],
		['TZ-15'],
		['TZ-11']
	],
	'X-LAKE-CHAD': [['TD-LC'], ['TD-KA'], ['TD-HL'], ['TD-CB'], ['TD-ND']],
	'X-NIGER-RIVER': [['NE-6'], ['NE-8'], ['NE-3']],
	// The river from Saint-Louis to Bakel, and the Moors' country north of it, with the capital inside Trarza
	'X-SENEGAL-VALLEY': [['SN-SL'], ['SN-MT'], ['SN-TC', [-14, 14.2, -11, 15.5]]],
	'X-MOORS': [['MR-06'], ['MR-NKC'], ['MR-05'], ['MR-04'], ['MR-10']],
	'X-BAMAKO': [['ML-BKO'], ['ML-2', [-9, 12, -7, 13.5]]],
	'X-SOUTH-RIVERS': [['GN-BK'], ['GN-BF'], ['GN-DU'], ['GN-FR'], ['GN-CO'], ['GN-FO'], ['GN-C']],
	[CILICIA]: [['TR-33'], ['TR-01'], ['TR-80']],
	[JAVA]: [['ID-JK'], ['ID-BT'], ['ID-JB'], ['ID-JT'], ['ID-YO'], ['ID-JI']],
	// Mexico south of the deserts
	[MESOAMERICA]: [
		...['MX-MIC', 'MX-COL', 'MX-GRO', 'MX-MEX', 'MX-DIF', 'MX-MOR', 'MX-QUE', 'MX-HID', 'MX-TLA'],
		...['MX-PUE', 'MX-VER', 'MX-OAX', 'MX-TAB', 'MX-CHP', 'MX-CAM', 'MX-YUC', 'MX-ROO']
	].map((code): Part => [code]),
	[RUPERTS_LAND]: RUPERT,
	[FORMER_RUPERTS_LAND]: RUPERT,
	[NORTH_WEST]: [['CA-AB', [-121, 53.5, -109, 61]], ['CA-NT', [-137, 59, -101, 70]], ['CA-YT']],
	[COLUMBIA]: [['US-WA'], ['US-OR'], ['US-ID'], ['CA-BC']],
	[NEW_CALEDONIA]: [['CA-BC']],
	[SOUTH_ONTARIO]: [['CA-ON', [-96, 41, -74, 49.7]]],
	[SOUTH_QUEBEC]: [['CA-QC', [-80, 44, -57, 50.5]]],
	[FORT_YUKON]: [['US-AK', [-149, 65, -141, 68]]],
	[KLAMATH_RIVER]: [['US-CA', [-125, 40.9, -122.8, 42.1]]],
	// From the Pomo of Clear Lake and the coast to the Nisenan of the Sierra's foot
	[CLAM_BEAD_COUNTRY]: [['US-CA', [-124.2, 38.2, -120.3, 39.9]]],
	[CHUMASH_COUNTRY]: [['US-CA', [-121.4, 33.7, -118.7, 35.5]]],
	[FRANKLIN]: [['US-TN', [-84.4, 34.9, -81.6, 36.7]]]
};

/** A CShapes number, with the years it stands for the code where not all of its own. */
export type StateCode = number | [code: number, from: Year, to: Year];

/**
 * The CShapes 2.0 states (Gleditsch and Ward's numbers) for each code of the catalogue. A code
 * not here is a small state or island that CShapes leaves out: today's borders are used.
 */
export const CSHAPES: Record<string, StateCode[]> = {
	AE: [696],
	AF: [700],
	AL: [339],
	AM: [371],
	AO: [540],
	AR: [160],
	AT: [300, 305],
	AU: [900, 901, 902, 903, 904, 905, 906],
	AZ: [373],
	BA: [346],
	BB: [53],
	BD: [771],
	BE: [211],
	BF: [439],
	BG: [355],
	BH: [692],
	BI: [516, 515],
	BJ: [434],
	BN: [835],
	BO: [145],
	BR: [140],
	BS: [31],
	BT: [760],
	BU: [775],
	BW: [571],
	BY: [370],
	BZ: [80],
	CA: [20],
	CD: [490],
	CF: [482],
	CG: [484],
	CH: [225],
	CI: [437],
	CL: [155],
	CM: [471, 470],
	CN: [710],
	CO: [100],
	CR: [94],
	CS: [345],
	CU: [40],
	CV: [402],
	CY: [352],
	CZ: [315, 316],
	DD: [265],
	DE: [255, 260, [265, 1945, 1947]],
	DJ: [522],
	DK: [390],
	DO: [42],
	DZ: [615],
	EC: [130],
	EE: [366],
	EG: [651],
	EH: [609, 610],
	ER: [531],
	ES: [230],
	ET: [530],
	FI: [375],
	FJ: [950],
	FR: [220],
	GA: [481],
	GB: [200],
	GE: [372],
	GF: [120],
	GH: [452],
	GM: [420],
	GN: [438],
	GP: [65],
	GQ: [411],
	GR: [350],
	GT: [90],
	GW: [404],
	GY: [110],
	HN: [91],
	HR: [344],
	HT: [41],
	HU: [310],
	ID: [850],
	IE: [205],
	IL: [666],
	IN: [750],
	IQ: [645],
	IR: [630],
	IS: [395],
	IT: [325],
	JM: [51],
	JO: [663],
	JP: [740],
	KE: [501],
	KG: [703],
	KH: [811],
	KM: [581],
	KP: [731],
	KR: [732, 730],
	KW: [690],
	KZ: [705],
	LA: [812],
	LB: [660],
	LK: [780],
	LR: [450],
	LS: [570],
	LT: [368],
	LU: [212],
	LV: [367],
	LY: [620],
	MA: [600],
	MD: [359],
	ME: [341],
	MG: [580],
	MK: [343],
	ML: [432],
	MM: [775],
	MN: [712],
	MQ: [66],
	MR: [435],
	MT: [338],
	MU: [590],
	MV: [781],
	MW: [553, 550],
	MX: [70],
	MY: [820, 821, 822],
	MZ: [541],
	NA: [565],
	NC: [930],
	NE: [436],
	NG: [475, 4783, 4784, 4781],
	NI: [93],
	NL: [210],
	NO: [385],
	NP: [790],
	NZ: [920],
	OM: [698],
	PA: [95],
	PE: [135],
	PF: [960],
	PG: [910, 911, 912],
	PH: [840],
	PK: [770],
	PL: [290],
	PR: [6],
	PS: [665, 6511, 6631],
	PT: [235],
	PY: [150],
	QA: [694],
	RE: [585],
	RO: [360],
	RS: [340],
	RU: [365],
	RW: [517, 515],
	SA: [670],
	SB: [940],
	SD: [625],
	SE: [380],
	SG: [830, 827],
	SI: [349],
	SK: [317],
	SL: [451],
	SN: [433],
	SO: [520],
	SR: [115],
	SS: [626],
	SU: [365],
	SV: [92],
	SY: [652],
	SZ: [572],
	TD: [483],
	TG: [461, 460],
	TH: [800],
	TJ: [702],
	TL: [860],
	TM: [701],
	TN: [616],
	TP: [860],
	TR: [640],
	TT: [52],
	TW: [713],
	TZ: [510],
	UA: [369],
	UG: [500],
	US: [2, 3, 4],
	UY: [165],
	UZ: [704],
	VE: [101],
	VN: [815, 816],
	'X-TIB': [711],
	XK: [347],
	YD: [680, 6801, 681, 6812],
	YE: [678],
	YU: [345],
	ZA: [560, 561, 562, 563, 564],
	ZM: [551, 550],
	ZR: [490],
	ZW: [552, 550]
};

/**
 * Currencies of 1886–2011 whose issuer was another state than today's country (“Place today”), or
 * only one of the states the code stands for: the state, where CShapes has it.
 */
export const CURRENCY_STATES: Record<CurrencyId, StateCode[]> = {
	// The Soviet and Russian money of states that weren't in the Union, or had left the Empire, by 1 July.
	'X-SUB': [365],
	'X-RUE': [365],
	'X-MYJ': [820, 821, 822, 823, 824, 827, 830, 835],
	GWE: [404],
	MZE: [541],
	RHD: [552],
	'X-RHP': [552],
	'X-AOE': [540],
	'X-AOG': [540],
	'X-AOP': [540],
	'X-AOM': [540],
	'X-BCF': [490],
	'X-DZF': [615],
	'X-DZR': [615],
	'X-ERT': [531],
	'X-GWR': [404],
	'X-GYB': [110],
	'X-MYN': [823],
	'X-MZR': [541],
	'X-NFD': [21],
	'X-NIG': [850],
	'X-PGM': [912],
	'X-PLD': [291],
	'X-PLF': [291],
	'X-SKD': [824],
	'X-SOL': [5200],
	'X-SOM': [5200, 520],
	'X-SOR': [5200],
	'X-SVP': [817],
	'X-TNF': [616],
	'X-TTD': [52],
	'X-TWY': [713],
	'X-TZS': [511],
	'X-TZZ': [511],
	'X-UZB': [7020],
	'X-UZV': [7030],
	'X-OTL': [640],
	'X-TWL': [713]
};

/** The part of today's country that a currency was the money of, by ISO 3166-2. */
export const REGIONS: Record<CurrencyId, string[]> = {
	// Towns and small states, by the province or land of today that has them: they were first shown all over
	// Italy, Germany, Spain or India (the user, 2026-12-26). The places are those of overrides.ts.
	'X-CHG': ['CH-GE'],
	'X-CHR': ['CH-GE'],
	'X-CHZ': ['CH-ZH'],
	'X-DEA': ['DE-NW'], // Cologne
	'X-DEB': ['DE-HB'],
	'X-DEF': ['DE-HE'], // Frankfurt
	'X-DEH': ['DE-HH'],
	'X-DEL': ['DE-SH'], // Lübeck
	'X-ESB': ['X-CATALONIA'],
	'X-ESV': ['X-VALENCIA'],
	'X-ESY': ['X-BALEARICS'],
	'X-ETS': ['ET-AM'], // Gondar
	'X-IDV': [JAVA],
	'X-INB': ['IN-GJ'], // Kutch
	'X-INC': ['IN-GJ'],
	'X-IND': ['IN-DL'],
	'X-INF': ['IN-PY'],
	'X-INH': ['IN-TN'], // Madras
	'X-INO': ['IN-TG'], // Hyderabad
	'X-INP': ['IN-GA'],
	'X-INQ': ['IN-TN'], // Arcot
	'X-INS': ['IN-GJ'], // Baroda
	'X-INW': ['IN-WB'],
	'X-ITB': ['IT-LU'],
	'X-ITF': ['IT-LU'],
	'X-ITO': ['X-SICILY'],
	'X-ITQ': ['X-NAPLES'],
	'X-ITT': ['X-TUSCANY'],
	'X-ITU': ['IT-LU'],
	'X-ITV': ['X-LOMBARDY-VENETIA'],
	'X-MXC': [MESOAMERICA],
	'X-MYN': ['MY-12'],
	'X-PTI': ['X-AZORES'],
	'X-SKD': ['MY-13'],
	'X-SNG': ['X-SENEGAL-VALLEY', 'X-MOORS'],
	'X-UGC': ['X-BUGANDA'],
	'X-XTF': ['X-TUSCANY'],
	'X-ZAR': ['ZA-WC', 'ZA-NC', 'ZA-EC'], // the Cape Colony
	'X-AUC': ['AU-NSW'],
	'X-BCD': ['CA-BC'],
	// Not the north of today's provinces, which was the Hudson's Bay Company's to 1870.
	'X-CAL': [SOUTH_QUEBEC],
	'X-CAP': [SOUTH_ONTARIO, SOUTH_QUEBEC],
	'X-CNB': ['CN-YN'],
	// Manchukuo, with the east of Inner Mongolia, and Mengjiang, its middle: see AREA_CITES.
	'X-CNM': ['CN-LN', 'CN-JL', 'CN-HL', 'CN-NM'],
	// R-136: goods that were money in a part of today's country
	'X-MXQ': ['MX-MEX', 'MX-DIF', 'MX-MOR', 'MX-HID', 'MX-TLA', 'MX-PUE'],
	'X-MXH': ['MX-OAX', 'MX-GRO'],
	'X-BOC': ['BO-P'],
	'X-CLT': ['CL-LL'],
	'X-XTP': ['LB-JA'], // R-184: Tyre and Sidon both lie in today's South Lebanon
	'X-XSI': ['LB-JA'],
	'X-XBY': ['LB-JL'], // R-184: Byblos is today's Jubayl, and Arwad an island off Tartus
	'X-XAW': ['SY-TA'],
	'X-DEY': ['DE-NI', 'DE-NW', 'DE-ST'], // R-181: about the old Saxons' land, most of it
	'X-XCI': [CILICIA], // R-182: how far beyond Tarsus the governors' coin went isn't known
	'X-XLC': ['TR-07', 'TR-48'], // R-182: Lycia was the coast of today's Antalya and the east of Muğla
	'X-XKN': ['TR-48'], // R-182: Caunus is by today's Dalyan, in Muğla; Caria was about Muğla and Aydın
	'X-XHE': ['TR-48', 'TR-09'],
	'X-PYH': ['AR-W'], // Corrientes, with all Paraguay (ALSO)
	'X-VER': ['VE-A', 'VE-X', 'VE-M', 'VE-O'], // Caracas and Margarita
	'X-COT': ['CO-CUN', 'CO-BOY'],
	'X-ECQ': ['EC-N'], // Hatunquijos, about Baeza, between the Coca and the Napo
	'X-COQ': ['CO-NAR'], // the towns about San Juan de Pasto; the price is from their Spanish tribute assessment
	'X-BRA': ['BR-RJ', 'BR-BA'],
	'X-BRP': ['BR-MA', 'BR-PI'],
	'X-BRK': ['BR-PA'],
	'X-MAI': ['US-MA'],
	'X-BRC': ['BR-SP'], // R-191: the state of the one prison
	'X-USG': ['US-CA', 'US-MI'], // R-191: the states of the two prisons studied
	'X-UST': ['US-WV', 'US-KY', 'US-VA', 'US-TN', 'US-AL'], // R-191: where the survey of 1934 compared store prices, without South Carolina
	'X-PLE': ['PL-LD'], // R-191: the ghetto, a small part of the city
	'X-USK': ['US-OH', 'US-IN'],
	'X-USL': ['US-MO'],
	'X-USH': ['US-GA', 'US-AL'],
	'X-USF': [FRANKLIN],
	'X-USS': ['US-SC'],
	'X-USB': [CLAM_BEAD_COUNTRY],
	'X-USM': [CHUMASH_COUNTRY],
	'X-USY': [KLAMATH_RIVER],
	// R-171
	'X-CNE': ['CN-LN', 'CN-JL', 'CN-HL'],
	'X-JPB': ['JP-47'],
	'X-XTU': ['RU-TY'],
	'X-IDK': ['ID-KR'],
	'X-IDB': ['ID-PA', 'ID-PB'],
	'X-CNJ': ['CN-NM'],
	'X-CNQ': ['CN-SC'],
	'X-HIP': ['US-HI'],
	'X-INJ': [KASHMIR],
	'X-MBV': [RUPERTS_LAND],
	'X-NFC': ['CA-NL'],
	'X-NFD': ['CA-NL'],
	'X-NFP': ['CA-NL'],
	'X-NSC': ['CA-NS'],
	'X-NSD': ['CA-NS'],
	'X-PEC': ['CA-PE']
};

/** Names of those parts that differ from Natural Earth's: usual English ones, and the app's own for Tibet (R-119). */
export const REGION_NAMES: Record<string, string> = {
	[CILICIA]: 'Cilicia',
	'X-SWAHILI': 'Tanzanian coast',
	'X-LAKE-CHAD': 'Kanem and Lake Chad',
	'X-NIGER-RIVER': 'Niger valley',
	'X-SENEGAL-VALLEY': 'Senegal valley',
	'X-MOORS': 'Trarza, Brakna, Gorgol and Guidimaka',
	'X-BAMAKO': 'Bamako and around',
	'X-BUGANDA': 'Buganda',
	'X-SOUTH-RIVERS': 'Southern Rivers (Guinea)',
	'KE-300': 'Kenyan coast',
	'CI-03': 'Kong',
	'ML-1': 'Kayes',
	'X-TUSCANY': 'Tuscany',
	'X-SICILY': 'Sicily',
	'X-LOMBARDY-VENETIA': 'Lombardy and Veneto',
	'X-NAPLES': 'Southern Italy',
	'X-CATALONIA': 'Catalonia',
	'X-VALENCIA': 'Valencia',
	'X-BALEARICS': 'Balearic Islands',
	'X-AZORES': 'Azores',
	[NORTHERN_IRELAND]: 'Northern Ireland',
	[JAVA]: 'Java',
	[MESOAMERICA]: 'Southern Mexico',
	'CH-GE': 'Geneva',
	'CH-ZH': 'Zurich',
	'DE-NW': 'North Rhine-Westphalia',
	'DE-HE': 'Hesse',
	'CN-NM': 'Inner Mongolia',
	'CN-XZ': 'Tibet',
	[GOLAN]: 'Golan Heights',
	[KASHMIR]: 'Jammu and Kashmir',
	[DONETSK]: 'Donetsk region (part held since 2014)',
	[LUHANSK]: 'Luhansk region (part held since 2014)',
	// Not “Northern Cyprus”, the short name of the state declared there (resolution 541).
	[NORTH_CYPRUS]: 'Cyprus (northern part)',
	[ABKHAZIA]: 'Abkhazia',
	[SOUTH_OSSETIA]: 'South Ossetia',
	[SAHARA_WEST]: 'Western Sahara, west of the sand wall',
	[SAHARA_EAST]: 'Western Sahara, east of the sand wall',
	'UA-09': 'Luhansk region',
	'UA-14': 'Donetsk region',
	'UA-23': 'Zaporizhzhia region',
	'UA-65': 'Kherson region',
	'UA-40': 'Sevastopol',
	'UA-43': 'Crimea',
	[RUPERTS_LAND]: 'Rupert’s Land',
	[FORMER_RUPERTS_LAND]: 'Former Rupert’s Land',
	[NORTH_WEST]: 'The North-West (Hudson’s Bay Company)',
	[COLUMBIA]: 'Columbia District (Hudson’s Bay Company)',
	[NEW_CALEDONIA]: 'British Columbia (Hudson’s Bay Company)',
	[SOUTH_ONTARIO]: 'Southern Ontario',
	[SOUTH_QUEBEC]: 'Southern Quebec',
	[FORT_YUKON]: 'Fort Yukon and around',
	[KLAMATH_RIVER]: 'Klamath River',
	[CLAM_BEAD_COUNTRY]: 'Northern California',
	[CHUMASH_COUNTRY]: 'Santa Barbara Channel and around',
	[FRANKLIN]: 'East Tennessee'
};

/**
 * Codes whose borders of today were already drawn in the years before 2012 in which CShapes gives
 * them no shape of their own (the West Bank and Gaza after 1967, Western Sahara after 1975, East Timor 1976–2001, Taiwan 1946–49): not
 * marked as approximate, and drawn over the state that CShapes counts them to.
 */
export const DRAWN_ALREADY = new Set(['EH', 'PS', 'TL', 'TW']);

/**
 * Natural Earth's file that follows ISO 3166 leaves out most of what it lists as disputed, so that
 * Guyana would lose the land west of the Essequibo. Each such area is given to the country that
 * administers it by Natural Earth's own notes (“Admin. by …”), as CShapes does up to 2011; its
 * dotted outline still says that it is disputed. By Natural Earth's numbers. Crimea and the
 * Golan Heights are named apart, in ALSO. Plain land: the Siachen Glacier and what no country
 * administers alone.
 */
export const ADMINISTERED: Record<string, string[]> = {
	// Jammu and Kashmir, Arunachal Pradesh, Junagadh, five valleys.
	IN: ['B05', 'B00', 'C01', 'B03', 'B01', 'B02', 'B04', 'B88'],
	// Gilgit-Baltistan, Azad Kashmir.
	PK: ['B08', 'B09'],
	// Aksai Chin, the Shaksam Valley.
	CN: ['B07', 'B06'],
	// West of the Essequibo; the headwaters of the Courantyne.
	GY: ['B56', 'B15'],
	// Sabah (North Borneo).
	MY: ['C04'],
	// The south of Belize.
	BZ: ['B51'],
	// The Halaib Triangle; Tiran and Sanafir.
	EG: ['B93', 'B68'],
	// Abyei.
	SD: ['B13'],
	// The southern Kurils.
	RU: ['B29'],
	// The headwaters of the Lawa.
	GF: ['B14'],
	// The Ilemi Triangle.
	KE: ['B17'],
	// Olivenza.
	ES: ['B67'],
	// The Corner of Artigas.
	BR: ['B92']
};

/** Western Sahara: the part Morocco holds, and the part it doesn't. ISO 3166 has them as one. */
export const WESTERN_SAHARA = ['B19', 'B28'];

/** The app's own areas, by the numbers of Natural Earth's disputed areas. */
export const OWN_AREAS: Record<string, string[]> = {
	// The former princely state: the parts that India, Pakistan and China hold.
	[KASHMIR]: ['B05', 'B06', 'B07', 'B08', 'B09', 'B45'],
	[GOLAN]: ['B16'],
	[DONETSK]: ['C02'],
	[LUHANSK]: ['C03'],
	[NORTH_CYPRUS]: ['B20'],
	[ABKHAZIA]: ['B35'],
	[SOUTH_OSSETIA]: ['B37'],
	[SAHARA_WEST]: ['B19'],
	[SAHARA_EAST]: ['B28']
};

/**
 * Left out of the disputed areas: Israel, the only state outlined whole, without a reason given;
 * and Hans Island, which Canada and Denmark divided by agreement in 2022.
 */
export const NOT_DISPUTED = new Set(['B91', 'B21']);

/** The states of the Holy Roman Empire's German lands, 1352–1756, each in the years it is drawn. */
const GERMAN_STATES: [id: string, from: Year, to: Year][] = [
	['Holy Roman Empire Minor States', 1260, 1806],
	['Holy Roman Empire', 1619, 1621],
	['Duchy of Bavaria', 1352, 1751],
	['Margraviate of Brandenburg', 1385, 1414],
	['Electorate of Brandenburg', 1422, 1618],
	['Brandenburg-Prussia', 1619, 1701],
	['Kingdom of Prussia', 1702, 1756],
	['Electorate of Saxony', 1363, 1699],
	['House of Ascania', 1344, 1486],
	['Electorate of Trier', 1333, 1618],
	['Electorate of Hanover', 1709, 1756]
];
/** Somewhere within each of them, in the years given. */
const inGermany = (first: Year, last: Year): [ShapeRef, Year, Year, true][] =>
	GERMAN_STATES.filter(([, from, to]) => from <= last && to >= first).map(([id, from, to]) => [
		`h:${id}`,
		Math.max(from, first),
		Math.min(to, last),
		true
	]);

/** The states of northern India from 600 BCE, when the borders begin, to the Mauryas: somewhere within each. */
const EARLY_INDIA = [
	'Janapada of Magadha',
	'Janapada of Anga',
	'Janapada of Kāśī',
	'Janapada of Kosala',
	'Janapada of Vajji',
	'Janapada of Malla',
	'Janapada of Cedī',
	'Janapada of Vatsa',
	'Janapada of Kuru',
	'Janapada of Pañcāla',
	'Janapada of Matsya',
	'Janapada of Surasena',
	'Janapada of Aśmaka',
	'Janapada of Avanti',
	'Mahajanapadas',
	'Magadha - Haryanka Dynasty',
	'Magadha - Shaishunaga Dynasty',
	'Nanda Empire'
].map((state): [ShapeRef, Year, Year, true] => [`h:${state}`, -599, -318, true]);

/**
 * Areas to add to a currency's: in years its list of countries doesn't cover, or where a part of a
 * country has other money besides. `approximate`: somewhere within them.
 */
export const ALSO: Record<
	CurrencyId,
	[ShapeRef, from: Year, to: Year | null, approximate?: true][]
> = {
	// Money already known in more of the states that used it. The evidence is in
	// docs/research/m0-data-sources.md, "Known money in more states".
	'X-PTR': [
		['h:Iberian Union', 1582, 1639, true],
		['h:Portuguese Empire', 1619, 1621, true],
		['h:Portuguese Empire', 1640, 1823, true]
	],
	'X-BRS': [['h:Portuguese Empire', 1747, 1821, true]],
	'X-XRG': [...inGermany(1354, 1626), ['h:Swiss Confederation', 1354, 1600, true]],
	'X-DEI': [...inGermany(1566, 1750), ['h:Habsburg Monarchy', 1566, 1750, true]],
	'X-DEN': inGermany(1667, 1750),
	'X-DES': inGermany(1690, 1750),
	'X-ATP': [
		['h:House of Habsburg', 1352, 1515, true],
		['h:Habsburg Monarchy', 1516, 1753, true]
	],
	'X-NPM': [['h:Tibet', 1640, 1791, true]],
	'X-XTB': [['h:Tibet', 1763, 1793, true]],
	'X-XRS': [
		// "The to-do list of the blank states" in docs/research/m0-data-sources.md
		['h:Ostrogothic Kingdom', 500, 560],
		['h:Vandal Kingdom', 439, 533, true],
		// The only coins there: the state struck none
		['h:First Bulgarian Empire', 900, 1017, true],
		['h:Visigothic Kingdom', 426, 583, true],
		// Until the caliphs struck coins of their own design
		['h:Rashidun Caliphate', 633, 665, true],
		['h:Umayyad Caliphate', 656, 696, true]
	],
	'X-XSN': [
		// "The to-do list of the blank states" in docs/research/m0-data-sources.md
		['h:Turk Shahis', 561, 651, true],
		['h:Kingdom of Armenia', 224, 428, true],
		['h:Hephthalites', 474, 560, true],
		['h:Rashidun Caliphate', 633, 665, true],
		['h:Umayyad Caliphate', 656, 697, true],
		// Their own drachms of the kind, and Persia's before the copies of Peroz's
		['h:Kidarites', 358, 450, true],
		['h:Hephthalites', 410, 473, true],
		// At Turfan, in contracts from 584
		['h:Göktürk Khaganate', 584, 586, true],
		['h:Western Göktürks', 587, 640, true],
		// The last king's reign: the bishop of al-Hira lent him 80,000 dirhams (R-175)
		['h:Lakhmid Kingdom', 580, 601, true]
	],
	// The Chaulukyas' own; other western Indian states had coins of the kind too.
	'X-INC': [
		// "The to-do list of the blank states" in docs/research/m0-data-sources.md
		['h:Paramara Dynasty', 980, 1235, true],
		['h:Chaulukya Dynasty', 947, 1249],
		// Inscriptions at Kanheri give drammas from 843, for robes, books and repairs ("The Deccan and Sri Lanka")
		['h:Rashtrakuta Dynasty', 843, 989, true]
	],
	'X-CZG': [['h:Grand Duchy of Lithuania', 1380, 1449, true]],
	'X-CHZ': [['h:Swiss Confederation', 1425, 1779, true]],
	'X-ESB': [['h:Crown of Aragon', 1169, 1515, true]],
	'X-DKM': [['h:Kalmar Union', 1402, 1525, true]],
	'X-SEM': [['h:Kalmar Union', 1402, 1520, true]],
	'X-XGH': [
		// The western half of the Horde, and a mint on the Syr Darya in the eastern one
		['h:Blue Horde', 1363, 1384],
		['h:White Horde', 1367, 1377, true],
		['h:Golden Horde', 1411, 1494, true]
	],
	// The khanate had no mint of its own: its hoards are of Moscow's coins
	'X-RUM': [
		['h:Khanate of Kazan', 1440, 1551, true],
		// Ivan IV's kopeks at Isker, from the khanate's first tribute to Moscow
		['h:Khanate of Sibir', 1555, 1587, true]
	],
	'X-EGM': [
		// At Qasr Ibrim, in letters and deeds, at Egypt's own rates
		['h:Makuria', 1172, 1414, true],
		['h:Ifat Sultanate', 1285, 1414, true]
	],
	// The later Kushans', and the Kushano-Sasanians' on their model
	'X-INK': [
		['h:Eastern Kushans', 238, 346],
		['h:Indo-Sasanian Empire', 260, 357, true]
	],
	'X-ETA': [['h:Himyarite Kingdom', 400, 533, true]],
	// Delhi's, struck in the Chauhans' names from their taking of the city
	'X-IND': [['h:Chauhan Dynasty', 1154, 1192, true]],
	'X-OTA': [
		['h:Principality of Moldavia', 1527, 1687, true],
		['h:Principality of Wallachia', 1457, 1599, true],
		['h:Principality of Wallachia', 1602, 1687, true],
		['h:Kingdom of Imereti', 1612, 1687, true]
	],
	'X-INY': [
		['h:Bijapur Sultanate', 1492, 1646, true],
		['h:Golconda Sultanate', 1519, 1646, true],
		['h:Ahmadnagar Sultanate', 1492, 1646, true],
		['h:Berar Sultanate', 1492, 1578, true],
		['h:Bidar Sultanate', 1492, 1618, true]
	],
	'X-IRT': [
		['h:Hotaki Dynasty', 1709, 1737, true],
		['h:Kingdom of Kartli', 1612, 1737, true],
		['h:Kingdom of Kartli', 1744, 1761, true],
		['h:Kingdom of Kakheti', 1706, 1737, true],
		['h:Kingdom of Kakheti', 1744, 1761, true],
		['h:Kingdom of Imereti', 1612, 1774, true]
	],
	'X-NLL': [
		['h:Principality of Moldavia', 1590, 1713, true],
		['h:Principality of Wallachia', 1602, 1713, true]
	],
	'X-XIK': [['h:Kingdom of Georgia', 1333, 1346, true]],
	'X-XHF': [['h:Zayyanid Dynasty', 1236, 1555]],
	'X-JPC': [
		['h:Trịnh lords', 1661, 1677, true],
		['h:Nguyễn lords', 1633, 1677, true]
	],
	// Gold by weight ("The to-do list of the blank states" in docs/research/m0-data-sources.md)
	XAU: [
		// Aceh: “payments are commonly made in gold dust” (Marsden, 1783 and 1811), beside its mas (R-175)
		['h:Sultanate of Aceh', 1783, 1811, true],
		// "The to-do list of the blank states" in docs/research/m0-data-sources.md
		// From the state's loans of gold by weight in 322 BCE, on the bamboo slips of Baoshan; stamped sheets,
		// cut and weighed, beside small bronze coins
		['h:Chu', -321, -223, true],
		['h:Hunnic Empire', 430, 468, true],
		// Sent to the Tang as a bride-gift about 640 and 702, gathered as tax in 708–709, and set as a fine at
		// Dunhuang, which was Tibetan from 787 to 848; then beside silver, and silk (X-XSK)
		['h:Tibetan Empire', 640, 848, true],
		['h:Tibetans', 1000, 1259, true],
		['h:Tibet', 1363, 1649, true],
		// Its king taxed each load of salt, copper and goods in gold, and left the gold dust to the people
		// (al-Bakri, writing in 1068)
		['h:Ghana Empire', 1000, 1100, true],
		// By the kalañju's weight: lent and deposited at temples under Parantaka I, and paid for fines and to
		// free land from tax, to 1118. Between, Rajaraja's own coin
		['h:Chola Empire', 907, 984, true],
		['h:Chola Empire', 1018, 1118, true],
		// Left with merchants to keep a temple's lamp at Puri, by 1114; the king's grants of land priced in
		// gold madhas, and land bought for madas at Simhachalam in 1403 and 1406 (R-175)
		['h:Eastern Ganga Kingdom', 1114, 1406, true],
		// Yasovarman's fines by the pala of gold, from princes to commoners (889); a court's fine of 962; still a
		// court's fine, on a Chinese who killed a Cambodian, in 1349 ("Gold and silver at Angkor")
		['h:Khmer Empire', 889, 1349, true],
		// Its taxes "in gold, silver, pearls and incense" (Jin shu), then trade in gold, silver and silk (Nan Qi shu)
		['h:Funan', 265, 499, true],
		['h:Scandinavian minor kingdoms', 500, 550, true]
	],
	// Frankish gold in England ("Gold shillings, dollars and the price of rice" in docs/research/m0-data-sources.md):
	// most of the gold coins lost at Rendlesham, "circulating as currency" there; in Kent from Æthelberht's laws
	'X-XMS': [
		['h:Kingdom of East Anglia', 580, 674, true],
		['h:Kingdom of Kent', 600, 674, true]
	],
	// England's own beside it: struck in Kent, and lost in East Anglia too from about 650
	'X-XEE': [
		['h:Kingdom of Kent', 620, 675, true],
		['h:Kingdom of East Anglia', 650, 675, true]
	],
	// The small silver coins of both shores of the North Sea ("Early pennies" in docs/research/m0-data-sources.md):
	// anonymous, and not used in every part, so never solid. Most ceased by about 760, Northumbria's about 790
	'X-XSC': [
		['h:Kingdom of Kent', 675, 760, true],
		['h:Kingdom of Sussex', 675, 760, true],
		['h:Kingdom of Mercia', 675, 760, true],
		['h:Kingdom of Wessex', 675, 760, true],
		['h:Kingdom of East Anglia', 675, 760, true],
		['h:Kingdom of Northumbria', 685, 790, true],
		['h:Magna Frisia', 690, 760, true],
		// Ribe's own, in common use in the town
		['h:Scandinavian minor kingdoms', 725, 799, true]
	],
	'X-XIS': [['h:Indo-Scythians', -57, 20, true]],
	'X-XWS': [
		['h:Western Satraps', 43, 409],
		// Gautamiputra Satakarni restruck theirs, and his successors to Yajna Satakarni struck the like, beside
		// lead and copper. His years are disputed; this takes the latest dating
		['h:Satavahana Dynasty', 125, 196, true]
	],
	'X-XLY': [['h:Achaemenid Empire', -545, -500, true]],
	'X-XLS': [['h:Achaemenid Empire', -545, -500, true]],
	'X-INM': [
		['h:Maratha Empire', 1718, 1819, true],
		['h:British East India Company', 1757, 1834, true]
	],
	'X-IDG': [['h:Dutch East India Company', 1602, 1799, true]],
	'X-ZAR': [
		['h:Dutch Cape Colony', 1782, 1795],
		['h:British Cape Colony', 1796, 1825]
	],
	'X-XSE': [['h:Kingdom of Armenia', -187, -77, true]],
	'X-XPA': [
		// Beside Roman coins, which led from the first century
		['h:Kingdom of Armenia', -99, 223, true],
		['h:Caucasian Iberia', 41, 224, true],
		['h:Caucasian Albania', -63, 224, true]
	],
	// Close to Delhi's in weight, by the Bahmanis' own mints
	'X-INT': [['h:Bahmani Sultanate', 1352, 1491, true]],
	'X-XRD': [
		['h:Kingdom of Armenia', 1, 259, true],
		// Juba II's and Ptolemy's own, on Rome's standard
		['h:Mauretania', -19, 42, true],
		// To Commodus, as Rome's later and baser denarii were passed over there
		['h:Caucasian Iberia', 1, 193, true],
		['h:Caucasian Albania', -49, 193, true]
	],
	'X-EGF': [
		// By letters and deeds at Qasr Ibrim, of al-Amir's reign to al-Adid's
		['h:Makuria', 1101, 1171, true],
		// Struck in the Fatimids' name, but for some years around 1050
		['h:Zirid Dynasty', 1056, 1148]
	],
	'X-RUG': [
		// The time without coins, from the 12th century to the middle of the 14th
		...[
			'Principality of Kiev',
			'Principality of Volhynia',
			'Principality of Rostov-Suzdal',
			'Principality of Chernigov',
			'Principality of Peremyshl',
			'Principality of Pereyaslavl',
			'Principality of Smolensk',
			'Principality of Polotsky',
			'Principality of Terebovlia',
			'Principality of Ryazan',
			'Principality of Drutsk',
			'Principality of Minsk',
			'Principality of Vitebsk',
			'Principality of Halych',
			'Principality of Turov and Pinsk',
			'Principality of Galicia-Volhynia',
			'Kingdom of Galicia-Volhynia',
			'Pskov Republic',
			'Nizhny Novgorod',
			'Grand Principality of Moscow',
			'Principality of Vladimir-Suzdal',
			'Principality of Tver'
		].map((state): [ShapeRef, Year, Year] => [`h:${state}`, 1101, 1350]),
		// The kuna's last years, to its end in 1410
		['h:Novgorod Republic', 1400, 1409, true]
	],
	// Before coins (the user, 2026-12-26): silver by weight and barley, where they were the money. The
	// evidence is in docs/research/m0-data-sources.md, "Silver and barley as money before coins".
	'X-XBS': [
		['h:Sumerian City-States', -2599, -1760],
		['h:Akkadian Empire', -2299, -2100, true]
	],
	// Rice and silk ("Rice and silk" there). Under the Tang silk went beside coins, which lead.
	'X-XRI': [
		['h:Asuka Japan', 540, 707, true],
		// With cloth and furs, where barter prevailed ("Silk and rice in Balhae" there)
		['h:Balhae (Bohai)', 705, 925, true],
		['h:Goryeo', 942, 995],
		['h:Heian Japan', 1001, 1149],
		// With cloth, until coins lasted from 1633
		['h:Goryeo', 996, 1259, true],
		['h:Joseon', 1395, 1632, true],
		// For small purchases, and silver for large ones (XAG), as Zhou Daguan saw
		['h:Khmer Empire', 1296, 1297, true]
	],
	'X-XSK': [
		['h:Cao Wei', 221, 226],
		['h:Northern Wei', 386, 494],
		// At Turfan and Dunhuang, beside rugs and cotton, then grain
		['h:Rouran Khaganate', 423, 514, true],
		// Beside horses, from the yearly trade with the Tang
		['h:Uyghur Khaganate', 758, 839, true],
		['h:Tang Dynasty', 618, 906, true],
		// With rice, other cloth and furs, as above
		['h:Balhae (Bohai)', 705, 925, true],
		// For larger prices, beside salt, as the Man Shu saw it in about 864
		['h:Nanzhao', 850, 864, true],
		['h:Tibetan Empire', 800, 848, true],
		['h:Qocho Kingdom', 860, 1000, true],
		['h:Heian Japan', 1001, 1149]
	],
	'X-XBL': [
		// From the first accounts of it, at Uruk
		['h:Sumerian City-States', -3299, -2700, true],
		['h:Sumerian City-States', -2699, -1760],
		['h:Akkadian Empire', -2299, -2100, true]
	],
	XAG: [
		// "The to-do list of the blank states" in docs/research/m0-data-sources.md
		['h:Kingdom of Sweden', 980, 1152, true],
		['h:Kingdom of Poland', 962, 1138, true],
		['h:Hittites', -1649, -1100, true],
		['h:Phoenicia', -1199, -599, true],
		['h:Philistia', -1199, -599],
		['h:Kingdom of Israel', -999, -599],
		['h:Kingdom of Judah', -999, -599],
		['h:Neo-Assyrian Empire', -716, -608, true],
		// Yasovarman's smaller fines, by the pala; part of the price of land and people; for the largest purchases in
		// 1296–97; then by the damleng and bat in 1444, under Cambodia
		['h:Khmer Empire', 889, 1439, true],
		// Levied by the srang, in a letter from the fort at Miran ("The srang at last" there)
		['h:Tibetan Empire', 787, 848, true],
		// By the klyap, or tical: in inscriptions from 1196, then in royal orders ("Known money, third round")
		['h:Pagan Kingdom', 1196, 1293, true],
		['h:Toungoo Dynasty', 1649, 1750, true],
		// Assur's merchants, to about 1718 BCE
		['h:Assyria', -1799, -1717, true],
		// Weighed, whole or cut
		['h:Scandinavian minor kingdoms', 960, 1002, true],
		['h:Old Kingdom of Norway', 866, 1045, true],
		['h:Icelandic Commonwealth', 936, 1271, true],
		// Fines and bribes by the bat in Fa Ngum's law, and land paid for under Visoun; then the kingdoms it broke into,
		// where silver passed by weight ("Silver in Laos and Lan Na")
		['h:Lan Xang', 1363, 1708, true],
		['h:Kingdom of Vientiane', 1709, 1827, true],
		['h:Kingdom of Luang Phrabang', 1709, 1885, true],
		// Beside cowries: a field's tax in 1375, land bought of the king in 1474, loans at interest in 1500
		['h:Lan Na Kingdom', 1375, 1563, true],
		// The Shan kingdom of Luchuan: “all trade must use silver”, and a yearly tax of it on each house (Baiyi zhuan, 1396),
		// until the Ming put another office in its place in 1446
		['h:Shan States', 1396, 1445, true],
		// Weighed to the smallest units, by the History of the Song; and by the tael from China
		// From 1280 to Ma Huan’s account of 1433: “pale gold of seven parts in ten, or silver”; and still in
		// trade to Pires, about 1515, beside China’s cash for small sums
		['h:Chámpa', 960, 1515, true],
		// Fields sold, let and pledged for silver at Susa, under the Sukkalmahs
		['h:Elam', -1899, -1599, true],
		// Cut silver hoarded at Nush-i Jan, about 600 BCE: “silver currency” to the British Museum
		['h:Median Kingdom', -614, -550, true],
		['h:Cambodia', 1440, 1594, true],
		// As its gold, above
		['h:Funan', 265, 499, true]
	],
	// Money of one state in another (2026-12-27; sources in docs/research/m0-data-sources.md, "Older states
	// that used another's money"). Solid: the state's own coin of that kind. Dotted: beside barter or other
	// money, or in a part of it.
	'X-INA': [
		// By the states of the time, not over today's India, Pakistan, Nepal and Bangladesh
		...EARLY_INDIA,
		['h:Maurya Empire', -317, -170],
		['h:Shunga Empire', -169, -66, true],
		['h:Kanva Dynasty', -65, -27, true],
		['h:Satavahana Dynasty', -224, 0, true],
		// Imported from India, then copied
		['h:Anurādhapura', -249, 0, true]
	],
	// The Greek cities of the time, not today's Greece: but in the years in which the borders have Athens
	// and Corinth under Alexander, his heirs or Rome, whose dots would be over half of Asia (LEFT_OUT)
	'X-XAR': [
		// "The to-do list of the blank states" in docs/research/m0-data-sources.md
		['h:Thirtieth Dynasty of Egypt', -383, -338, true],
		['h:Greek City-States', -545, -337, true],
		['h:Greek City-States', -322, -315, true],
		['h:Greek City-States', -300, -291, true],
		['h:Greek City-States', -224, -145, true],
		['h:Second Athenian League', -365, -337, true],
		['h:Athenian Coalition', -322, -256, true],
		['h:Antigonid Dynasty', -290, -277, true],
		['h:Antigonid Macedonia', -276, -225, true]
	],
	// None were struck from 430 to 405 BCE, when Athens held the island; that the old ones stayed in use is an
	// inference (R-207)
	'X-XGA': [
		['h:Greek City-States', -579, -337, true],
		['h:Greek City-States', -322, -319, true]
	],
	'X-XGK': [
		['h:Greek City-States', -569, -337, true],
		['h:Greek City-States', -322, -315, true],
		['h:Greek City-States', -300, -291, true],
		['h:Antigonid Dynasty', -290, -277, true],
		['h:Antigonid Macedonia', -276, -242, true]
	],
	'X-XOX': [['h:Greek City-States', -749, -593, true]],
	// Cattle as money (R-181): the laws' own countries. The south of Wales has no borders of its own after 1055.
	'X-XRB': [['h:Roman Republic', -453, -429, true]],
	'X-GBB': [
		['h:Kingdom of Gwynedd', 960, 1284, true],
		['h:Kingdom of Powys', 945, 1168, true],
		['h:Kingdom of Morgannwg', 945, 1055, true],
		['h:Kingdom of Deheubarth', 945, 959, true],
		['h:Kingdom of Powys Wenwynwyn', 1169, 1209, true],
		['h:Kingdom of Powys Fadog', 1169, 1215, true]
	],
	'X-GBK': [
		['h:Kingdom of Alba', 1124, 1293, true],
		['h:Kingdom of Scotland', 1294, 1304, true]
	],
	'X-IRO': [['h:Sasanian Empire', 224, 643, true]],
	// The northern states of the time, as for the punch-marked coins; after Harsha's, Gujarat's. The texts don't say how
	// far counting in cows went.
	'X-INX': [
		...EARLY_INDIA,
		['h:Maurya Empire', -317, -170, true],
		['h:Shunga Empire', -169, -66, true],
		['h:Kanva Dynasty', -65, -27, true],
		['h:Indo-Scythians', -26, 29, true],
		['h:Kushan Empire', 30, 237, true],
		['h:Eastern Kushans', 238, 323, true],
		['h:Gupta Empire', 324, 554, true],
		['h:Maukhari Dynasty', 555, 611, true],
		["h:Harsha's Empire", 612, 655, true],
		['h:Maitraka Dynasty', 656, 700, true]
	],
	// Medieval money ("Medieval money for the map" there). Solid under Timur; later, copper took the
	// tanga's place in Transoxania and eastern Khorasan. Kebek's reform was for a land mostly of nomads,
	// and the balish was for large sums only. Every mint of the Empire had pfennigs of its own.
	'X-XTT': [
		['h:Timurid Empire', 1392, 1405],
		['h:Timurid Empire', 1406, 1507, true],
		// Their own, of the same weight
		['h:Qara Qoyunlu', 1440, 1467, true],
		['h:Aq Qoyunlu', 1453, 1497, true],
		// Esen Buqa II's, after Shah Rukh's; Kashgar's copper passed at Osh beside Bukhara's ("The srang at last")
		['h:Chagatai Khanate', 1429, 1462, true]
	],
	'X-XKB': [['h:Chagatai Khanate', 1318, 1370, true]],
	'X-XSH': [
		// "The to-do list of the blank states" in docs/research/m0-data-sources.md
		['h:Khanate of Khiva', 1512, 1784, true],
		['h:Khanate of Bukhara', 1516, 1784],
		// In the towns of the south
		['h:Kazakh Khanate', 1600, 1699, true]
	],
	// ── New currencies of the same to-do list ──
	'X-XKH': [
		['h:Anurādhapura', 853, 1017, true],
		// Rajaraja I's own, of the same pattern, weight and gold; one type is found only on the mainland
		['h:Chola Empire', 985, 1017, true]
	],
	// ── States that struck their own coins ("Coins first" in docs/research/m0-data-sources.md) ──
	'X-CNO': [
		// Few coins there before the empire, and cloth beside them
		['h:Qin', -335, -218, true],
		['h:Qin Dynasty', -217, -203],
		['h:Han Dynasty', -205, -118]
	],
	'X-AFB': [['h:Greco-Bactrian Kingdom', -246, -126, true]],
	'X-PKJ': [['h:Ghaznavid Empire', 1031, 1186, true]],
	// ── "The Deccan and Sri Lanka" in docs/research/m0-data-sources.md ──
	'X-XIG': [['h:Indo-Greeks', -125, -77, true]],
	// ── "The largest blanks" in docs/research/m0-data-sources.md ──
	'X-KRC': [
		// Taxes in cloth: from Okjeo by the 240s, and from every man in the 6th century
		['h:Goguryeo (Gaogouli)', 244, 668, true],
		['h:Baekje', 535, 660, true],
		// Its market price in the capital in 654–661; the bolt’s size was set in 665
		['h:Silla', 654, 681, true],
		// Its village registers give each village a hemp field, for the cloth owed to the state
		['h:Unified Silla', 682, 935, true],
		// Beside rice; everyday money when coarse cloth was banned, until 1002
		['h:Goryeo', 936, 1391, true],
		// Under the Mongols, whose borders the map draws over it; silver bottles and cloth were its money
		['t:KR', 1260, 1362, true],
		['t:KP', 1260, 1362, true]
	],
	'X-MMP': [
		['h:Pyu City-States', 500, 832, true],
		// More than 500 “rising sun” coins and cut fractions, a design of about the 5th century, from its
		// cities of Oc Eo and Angkor Borei (Harris and others 2025)
		['h:Funan', 500, 627, true]
	],
	'X-YEH': [['h:Himyarite Kingdom', 1, 199, true]],
	// "The weak ones reviewed" there
	'X-YES': [
		['h:Sabaeans', -324, -149, true],
		['h:Qataban', -324, -66, true]
	],
	'X-TDT': [['h:Wadai Empire', 1811, 1885, true]],
	// "Payment in coins, a twelfth round" there
	'X-XAL': [['h:Macedonian Empire', -334, -291, true]],
	// Little used beyond the home provinces
	'X-JPK': [
		['h:Asuka Japan', 708, 709, true],
		['h:Nara Japan', 710, 792, true],
		['h:Heian Japan', 793, 1000, true]
	],
	'X-YER': [
		['h:Rasulid Dynasty', 1236, 1426],
		// Then beside many Mamluk dirhams from Syria
		['h:Rasulid Dynasty', 1427, 1458, true]
	],
	// Most of the prices are from the king's lands in Shaanxi (R-178)
	'X-CNS': [
		// The Zhou have no borders on the map before 1000 BCE
		['t:CN', -1041, -1000, true],
		['h:Zhou Dynasty', -999, -899, true]
	],
	'X-THC': [
		['h:Sukhothai Kingdom', 1300, 1449, true],
		['h:Sukhothai Kingdom', 1453, 1458, true],
		['h:Lan Na Kingdom', 1300, 1563, true],
		// Used “instead of coins”, 10,000 to 24 ounces of Chinese notes (Wang Dayuan, who was at sea in 1330; R-175)
		['h:Lavo Kingdom', 1330, 1394, true],
		// Money in Siam in 1349 (Wang Dayuan), and about 1416 (Ma Huan)
		['h:Ayutthaya Kingdom', 1352, 1768, true],
		// Without borders of its own then, under Pegu
		['t:TH', 1572, 1587, true]
	],
	'X-MMA': [['h:Kingdom of Mrauk U', 1500, 1784]],
	'X-NGK': [
		['h:Empire of Kanem', 1337, 1384, true],
		// Taxes were taken in it in the 17th century; cowries came in about 1849
		['h:Bornu Empire', 1385, 1885, true]
	],
	'X-INZ': [
		// The Kalachuris' own, whose borders the map hasn't: coins found from Salsette to Satara
		['r:IN-MH', 550, 609, true],
		// After the last Kalachuri record; a grant of 710–711 still counts in them
		['h:Chalukya Dynasty', 610, 711, true]
	],
	// The empire's own; in Sri Lanka, worn coins and copies made there, in hoards of the 5th century and later
	'X-XRN': [
		['h:Eastern Roman Empire', 395, 632],
		['h:Western Roman Empire', 395, 475],
		['h:Byzantine Empire', 633, 641],
		['h:Anurādhapura', 425, 637, true]
	],
	'X-INU': [
		['h:Western Chalukya Empire', 1015, 1187, true],
		['h:Hoysala Kingdom', 1111, 1351, true],
		['h:Yadava Dynasty', 1188, 1311, true],
		// Dues on trade, land and shops in gadyāṇas and māḍas, in dated inscriptions of four reigns from 1228 to 1321
		['h:Kakatiya Dynasty', 1205, 1321, true]
	],
	'X-UAC': [
		// Before the khanate's borders are known
		['r:UA-43', 1441, 1449, true],
		['h:Crimean Khanate', 1450, 1782, true],
		// The year Russia annexed it
		['r:UA-43', 1783, 1783, true]
	],
	'X-XYU': [['h:Yuezhi', -126, 29, true]],
	'X-XEK': [['h:Eastern Kara-Khanids', 1046, 1138, true]],
	// "Kashmir's dinnāra, Assyria's copper" in docs/research/m0-data-sources.md
	'X-INR': [
		// The source moves the valley from one shape to another; these are the ones that hold Srinagar
		['h:Karkota Dynasty', 855, 859, true],
		['h:Kashmir', 860, 1055, true],
		['h:Lohara Dynasty', 1056, 1151, true],
		['h:Kashmir', 1152, 1235, true],
		// No shape holds it in these years
		[`r:${KASHMIR}`, 1236, 1293, true],
		['h:Kashmir', 1294, 1343, true],
		['h:Kashmiri Sultanate', 1344, 1586, true]
	],
	// Money with no rate found, and Malacca's tin ("Money without a value" in docs/research/m0-data-sources.md, R-175)
	'X-CNV': [
		// The mint at Guanzhuang, in Zheng, had begun by 550 BCE; those of Xinzheng and of Jin’s capital are put at 650–500 by their pottery
		['h:Zheng', -549, -366, true],
		['h:Eastern Zhou', -499, -255, true],
		['h:Jin', -499, -404, true],
		['h:Zhao', -403, -225, true],
		['h:Wei', -403, -224, true],
		['h:Han', -403, -230, true]
	],
	'X-CND': [
		// The first duke of the Tian line, 386 BCE (Peng, p. 37); in wide use by 400 BCE (von Glahn)
		['h:Qi', -385, -220, true],
		['h:Yan', -399, -222, true]
	],
	'X-CNI': [['h:Qocho Kingdom', 1001, 1138, true]],
	'X-XAN': [['h:Assyria', -1349, -1049, true]],
	'X-XAB': [['h:Neo-Assyrian Empire', -834, -787, true]],
	'X-GBY': [['h:Kingdom of Northumbria', 791, 878, true]],
	'X-YED': [['h:Hadhramaut', -299, 305, true]],
	'X-MYT': [['h:Sultanate of Malacca', 1402, 1455, true]],
	'X-XAS': [['h:Neo-Assyrian Empire', -802, -608, true]],
	// Three sultanates' own coins ("The Malay sultanates" in docs/research/m0-data-sources.md, R-175)
	'X-MYC': [['h:Sultanate of Malacca', 1456, 1511, true]],
	'X-IDS': [['h:Samudera Pasai Sultanate', 1416, 1520, true]],
	'X-IDM': [['h:Sultanate of Aceh', 1530, 1820, true]],
	'X-IDC': [['h:Sultanate of Gowa', 1615, 1669, true]],
	'X-PHK': [
		['h:Sultanate of Sulu', 1761, 1776, true],
		['h:Sultanate of Maguindanao', 1775, 1776, true]
	],
	// Cambodia’s own silver, and Vietnam’s zinc cash, “la plus employée” (Moura, 1883; R-175)
	'X-KHM': [['h:Cambodia', 1595, 1846, true]],
	'X-KHT': [
		['h:Cambodia', 1847, 1865, true],
		// Within French Indochina's borders then, and still in Lemire's price list
		['t:KH', 1866, 1869, true]
	],
	'X-VNQ': [['h:Cambodia', 1847, 1865, true]],
	'X-XMD': [
		// Before the khanate's borders are known
		['t:UZ', 1271, 1293, true],
		['t:KG', 1271, 1293, true],
		['h:Chagatai Khanate', 1294, 1317, true]
	],
	'X-XBD': [
		['h:Northern Yuan', 1571, 1635, true],
		['h:Tümed', 1571, 1699, true],
		['h:Khalkha Mongols', 1636, 1695, true]
	],
	'X-XKS': [['h:Kazakh Khanate', 1700, 1847, true]],
	// The Kyrgyz had no state of their own on the map then, so today's Kyrgyzstan stands for their lands.
	'X-KGK': [['t:KG', 1856, 1857, true]],
	// A tax to the khans, and tribute from them; not known as money ("Sibir, and Tibet again" and "The Kipchaks,
	// and furs in Sibir" in docs/research/m0-data-sources.md)
	'X-XSB': [['h:Khanate of Sibir', 1429, 1587, true]],
	// Herds as payment, and a measure of price among the Nogais only, as far as is known ("The steppe in antiquity" and "The steppe after
	// antiquity" there): sheep for all livestock where the texts name them, and horses where they name only
	// those. The years after antiquity are those that the account covers, or a span about it.
	'X-XOV': [
		// Historians disagree on the tax in livestock ("The Xiongnu's own taxes" there). After their defeat of 91
		// the Xianbei held the land, which these borders give them only from 106
		['h:Xiongnu', -207, 105, true],
		['h:Xianbei', 60, 237, true],
		// The Tang's years, whose history tells of them (no borders for 763–792)
		['h:Yenisei Kyrgyz', 618, 762, true],
		['h:Yenisei Kyrgyz', 793, 907, true],
		// Between two accounts, of the 1230s and the 1590s, and livestock offered for grain in 1551; then the
		// bodo (X-XBD)
		['h:Northern Yuan', 1375, 1570, true],
		['h:Tümed', 1547, 1570, true],
		// About Jenkinson's voyage of 1558, in the years for which Trepavlov has sums put in livestock,
		// and which the Nogais reckoned in sheep
		['h:Nogai Horde', 1500, 1634, true]
	],
	'X-XHO': [
		// Until Sasanian silver at Turfan (X-XSN)
		['h:Göktürk Khaganate', 555, 583, true],
		['h:Eastern Göktürks', 587, 632, true],
		// Ibn Fadlan was there in 922
		['h:Oghuz Turks', 900, 1055, true]
		// Not the Wusun, the Kipchaks or the Four Oirats, whose known payments in horses all went to
		// outsiders ("Payment among themselves" there)
	],
	'X-XYP': [
		// The Tarim's towns, under the khans of Yarkand and then the Dzungars
		['h:Eastern Moghulistan', 1635, 1686, true],
		['h:Dzungar Khanate', 1687, 1756, true]
	],
	'X-XZD': [
		// Prices at the khan's camp, and tribute from the Tarim's towns (R-189)
		['h:Dzungar Khanate', 1723, 1756, true]
	],
	'X-XDF': [['h:Sultanate of Darfur', 1793, 1876, true]],
	'X-XBR': [['h:Kingdom of Axum', 1, 269, true]],
	'X-NVD': [['h:Novgorod Republic', 1420, 1478]],
	// “Current throughout the country” of Pegu about 1512 (Pires; R-175), which Toungoo took in 1539.
	// Seen in the south, and beside silver by weight later
	'X-XGZ': [
		['h:Hanthawaddy Kingdom', 1512, 1546, true],
		['h:Toungoo Dynasty', 1539, 1727, true]
	],
	'X-XBA': [
		['h:Mongol Empire', 1218, 1293, true],
		['h:Yuan Dynasty', 1294, 1312, true]
	],
	'X-DEO': [
		['h:Holy Roman Empire', 962, 1259, true],
		['h:Holy Roman Empire Minor States', 1260, 1400, true]
	],
	'X-XMA': [
		[`r:${JAVA}`, 800, 1299, true],
		['h:Srivijaya', 1000, 1293, true]
	],
	'X-ETS': [['h:Ethiopian Empire', 1520, 1799]],
	'X-XAH': [
		// "The to-do list of the blank states" in docs/research/m0-data-sources.md
		['h:Hamdanid Emirates', 936, 1009, true],
		// Counted by weight in the north, until few came after the 950s.
		['h:Scandinavian minor kingdoms', 800, 959, true],
		['h:Khazaria', 800, 965, true],
		['h:Samanid Empire', 886, 999],
		['h:Abbasid Caliphate/Buyid Dynasty', 947, 969],
		['h:Buyid Dynasty', 936, 1000],
		['h:Ghaznavid Empire', 962, 1027, true],
		['h:Volga Bulgaria', 902, 990, true],
		["h:Kievan Rus'", 900, 1000, true],
		// The Samanids' coin carried on, with less and less silver in it
		['h:Kara-Khanids', 991, 1045, true],
		['h:Saffarid Dynasty', 860, 899]
	],
	'X-XAD': [
		// "The to-do list of the blank states" in docs/research/m0-data-sources.md
		['h:Tulunids', 875, 910],
		['h:Abbasid Caliphate/Buyid Dynasty', 947, 969],
		['h:Buyid Dynasty', 936, 1055],
		['h:Ghaznavid Empire', 998, 1030, true],
		// Mawdud's
		['h:Ghaznavid Empire', 1041, 1048, true],
		// Ibrahim's, some of them debased
		['h:Ghaznavid Empire', 1059, 1099, true],
		['h:Great Seljuk Empire', 1040, 1117],
		['h:Great Seljuk Empire', 1118, 1157, true],
		// The Aghlabids' own, on the Abbasid pattern: the earliest read is of 826
		['h:Aghlabid Dynasty', 826, 909],
		// While silver was scarce, to 1271, gold went beside copper coated in silver
		['h:Khwarezmid Dynasty', 1094, 1201, true],
		['h:Khwarezmid Empire', 1202, 1220, true],
		['h:Kara-Khitans', 1126, 1219, true],
		// Their own gold of Ghazna, from the first year the borders hold it; the last is in a dead sultan's name (R-175)
		['h:Ghurid Dynasty', 1177, 1209, true],
		// An imam left 17 dinars in coin in 894, and his brother's income came in dinars and dirhams (R-175)
		['h:Rustamid Dynasty', 894, 908, true],
		// The amiri dinar of Mosul, from 1145 at the latest
		['h:Zengid Dynasty', 1139, 1259, true],
		// “They likewise use dinars”, beside dirhams of its own: Ibn Hawqal on Mansura, in the 10th century
		['h:Sind-Habbari Dynasty', 900, 1010, true]
	],

	'X-CNW': [
		// "The to-do list of the blank states" in docs/research/m0-data-sources.md
		['h:Western Wei', 540, 560],
		['h:Northern Qi', 555, 576],
		['h:Northern Zhou', 561, 586],
		['h:Later Jin Dynasty', 1619, 1644, true],
		// “The currency here is now the Chinese brass ‘cash’”, 900 to the dollar (Burbidge, in 1878; R-175)
		['h:Sultanate of Sulu', 1878, 1879, true],
		['h:Southern Ming', 1645, 1658],
		['h:Southern Ming', 1662, 1682],
		['h:Lê Dynasty', 1429, 1528, true],
		['h:Lê Dynasty', 1534, 1571, true],
		['h:Mạc Dynasty', 1529, 1676, true],
		['h:Trịnh lords', 1572, 1787, true],
		['h:Nguyễn lords', 1572, 1775, true],
		// Chinese coins, Japan's money from the 12th century ("Known money in more states" there).
		['h:Heian Japan', 1150, 1187, true],
		['h:Kamakura Shogunate', 1188, 1332, true],
		// The Tang's coins, and the khagans' own cast on their pattern
		['h:Türgesh', 692, 749, true],
		['h:Srivijaya', 750, 1293, true],
		['h:Sultanate of Johor', 1529, 1826, true],
		['h:Sultanate of Brunei', 1363, 1868, true],
		['h:Shu Han', 224, 262],
		// In taxes of 235 before the state cast its own
		['h:Eastern Wu', 222, 246, true],
		// Beside grain and cloth in the oases, two of which cast coins of the kind
		['h:Tarim Basin (Western Regions)', 117, 601, true],
		// The Five Dynasties, and those of the Ten Kingdoms that are known to have cast coins
		...[
			'Later Liang Dynasty',
			'Later Tang',
			'Later Jin',
			'Later Han',
			'Later Zhou',
			'Former Shu',
			'Later Shu',
			'Min',
			'Southern Chu',
			'Southern Han',
			'Southern Tang',
			'Wuyue'
		].map((state): [ShapeRef, Year, Year] => [`h:${state}`, 911, 979]),
		// Old coins before the state’s own of 979–982, by the History of Liao
		['h:Liao Dynasty', 911, 1125, true],
		['h:Western Xia', 1053, 1226, true],
		['h:Great Jin', 1126, 1235],
		['h:Đại Việt', 1010, 1637, true],
		['h:Majapahit', 1300, 1518, true],
		// "Payment in coins, a twelfth round" there. “For small money, cash from China” in Sunda, and all of
		// Java’s trade in it (Pires, about 1515), until the lead coins of about 1590
		['h:Sunda Kingdom', 1500, 1578, true],
		['h:Demak Sultanate', 1475, 1551, true],
		['h:Sultanate of Cirebon', 1482, 1589, true],
		['h:Sultanate of Banten', 1529, 1589, true],
		// In its markets, beside cloth (Ma Huan, about 1416), until its own tin coins of about 1600
		['h:Sultanate of Palembang', 1459, 1599, true]
	],
	// The whole island, which today's Ireland isn't
	'X-IEB': [[`r:${NORTHERN_IRELAND}`, 600, 1500, true]],
	'X-IEO': [[`r:${NORTHERN_IRELAND}`, 1460, 1825, true]],
	'X-INW': [
		// In inscriptions, and found at Paharpur
		['h:Pala Empire', 850, 1168, true],
		['h:Sena Dynasty', 1072, 1235, true],
		// 134,400 shells given for a temple's lamp near Puri; “current coinage in Orissa” still about 1512 (R-175)
		['h:Eastern Ganga Kingdom', 1140, 1439, true],
		// For small purchases, beside the sultans' silver
		['h:Sultanate of Bengal', 1344, 1533, true],
		['t:BD', 1236, 1343, true],
		['t:BD', 1534, 1860, true]
	],
	'X-MXC': [
		...(['GT', 'BZ', 'SV', 'HN', 'NI'] as const).map((c): [ShapeRef, Year, Year, true] => [
			`t:${c}`,
			-399,
			1821,
			true
		]),
		['h:Mayan City-States', 600, 849, true],
		['h:Later Mayan City-States', 850, 1546, true]
	],
	// Beside silver, by today's borders
	'X-CRM': [['t:CR', 1699, 1817, true]],
	'X-MAF': [['t:MA', 1664, 1902, true]],
	// R-136: goods that were money, beside silver or before it. Those of a part of a country are in REGIONS.
	'X-PYH': [['t:PY', 1618, 1799, true]],
	'X-BBS': [['t:BB', 1640, 1715, true]],
	'X-AGS': (['AG', 'KN', 'MS'] as const).map((c): [ShapeRef, Year, Year, true] => [
		`t:${c}`,
		1670,
		1746,
		true
	]),
	// The Province of Canada, then Ontario and Quebec, until the prairies and British Columbia joined
	CAD: [
		[`r:${SOUTH_ONTARIO}`, 1858, 1870, true],
		[`r:${SOUTH_QUEBEC}`, 1858, 1870, true]
	],
	// The company's monopoly was taken from Rupert's Land to the Pacific and the North-Western Territory
	// in December 1821 (Wikipedia, “Rupert's Land”). The Columbia south of the 49th parallel went to the
	// United States in 1846; British Columbia was a colony from 1858 (inferred to end it there). Fort
	// Yukon: 1847–1869 (FortWiki). In the north to its last year here: trade-units.ts has it on the Mackenzie
	// in 1864–95.
	'X-MBV': [
		[`r:${NORTH_WEST}`, 1821, 1908, true],
		[`r:${COLUMBIA}`, 1821, 1846, true],
		[`r:${NEW_CALEDONIA}`, 1847, 1858, true],
		[`r:${FORT_YUKON}`, 1847, 1869, true],
		[`r:${FORMER_RUPERTS_LAND}`, 1871, 1908, true]
	],
	// South Vietnam, the IMF's member before the country was united in 1976 (map-sdr.ts).
	// Western Sahara is dotted, as for the dirham. Crimea is Ukraine's until 2014, then dotted: Ukraine
	// and Russia are both members, and the hatching doesn't say whose it is. So with what Russia holds since.
	XDR: [
		['c:817', 1970, 1974],
		['t:EH', 1976, null, true],
		['r:UA-43', 2012, 2013],
		['r:UA-40', 2012, 2013],
		['r:UA-43', 2014, null, true],
		['r:UA-40', 2014, null, true],
		[`r:${DONETSK}`, 2015, null, true],
		[`r:${LUHANSK}`, 2015, null, true],
		...HELD_IN_PART.map((r): [ShapeRef, Year, null, true] => [`r:${r}`, 2022, null, true])
	],
	// Gaza, under Egypt until June 1967.
	// Eritrea, under British military rule: legal tender from April 1941 to October 1942 (Liganda).
	EGP: [
		['c:6511', 1951, 1966],
		['c:531', 1941, 1942, true]
	],
	// The West Bank and Gaza: Israel's money was legal tender there (docs/sensitivities.md).
	ILR: [
		['t:PS', 1980, 1985],
		[`r:${GOLAN}`, 1980, 1985]
	],
	// The Golan Heights, named apart: the money used there, not whose land it is (the user, 2026-12-25).
	ILP: [[`r:${GOLAN}`, 1967, 1980]],
	ILS: [[`r:${GOLAN}`, 1985, null]],
	// Crimea by the money used there: the hryvnia to 2013 (CShapes, used to 2011, has it in Ukraine),
	// the rouble from June 2014. Donetsk and Luhansk behind the line of before 2022: both from 2015,
	// the rouble alone from 2023. The rest of what Russia holds: both, dotted, as the front moves and
	// no border file has it (R-166; the user, 2026-12-25).
	RUB: [
		// Abkhazia and South Ossetia kept the rouble when Georgia left it in 1993 (map-names.ts).
		[`r:${ABKHAZIA}`, 1998, null],
		// Dotted to 2007: the Akhalgori district was under Georgia, with its money, until August 2008.
		[`r:${SOUTH_OSSETIA}`, 1998, 2007, true],
		[`r:${SOUTH_OSSETIA}`, 2008, null],
		['r:UA-40', 2014, null],
		['r:UA-43', 2014, null],
		[`r:${DONETSK}`, 2015, null],
		[`r:${LUHANSK}`, 2015, null],
		...HELD_IN_PART.map((r): [ShapeRef, Year, null, true] => [`r:${r}`, 2022, null, true])
	],
	UAH: [
		['r:UA-40', 2012, 2013],
		['r:UA-43', 2012, 2013],
		[`r:${DONETSK}`, 2015, 2022],
		[`r:${LUHANSK}`, 2015, 2022],
		...HELD_IN_PART.map((r): [ShapeRef, Year, null, true] => [`r:${r}`, 2022, null, true])
	],
	// The six places below by the money used there, by the user's decision (R-166, 2026-12-25).
	RUR: [
		[`r:${ABKHAZIA}`, 1993, 1998],
		[`r:${SOUTH_OSSETIA}`, 1993, 1998, true]
	],
	GEK: [[`r:${SOUTH_OSSETIA}`, 1993, 1995, true]],
	// In the Akhalgori district, until its shops were barred from taking it in January 2011.
	GEL: [[`r:${SOUTH_OSSETIA}`, 1995, 2010, true]],
	CYP: [[`r:${NORTH_CYPRUS}`, 1974, 1983]],
	TRL: [[`r:${NORTH_CYPRUS}`, 1974, 2005]],
	TRY: [[`r:${NORTH_CYPRUS}`, 2005, null]],
	// Kosovo: the UN mission's money all over, the dinar in areas with a Serb majority.
	DEM: [['t:XK', 1999, 2002]],
	EUR: [['t:XK', 2002, 2007]],
	YUM: [['t:XK', 1999, 2002, true]],
	CSD: [['t:XK', 2002, 2006, true]],
	RSD: [['t:XK', 2006, null, true]],
	// Tibet's own money until August 1959; the renminbi was made legal tender there that July.
	'X-XTS': [['r:CN-XZ', 1951, 1959]],
	// Before that in the Chamdo area, beside silver dollars, from 1955.
	CNY: [
		['r:CN-XZ', 1955, 1958, true],
		['r:CN-XZ', 1959, 1962]
	],
	// The silver dollars the army paid in, barred from use in May 1962. The catalogue ends the yuan in 1948.
	'X-CNU': [['r:CN-XZ', 1951, 1962, true]],
	// Spain's colony: how far inland the peseta passed isn't known.
	// Spanish Guinea: “the Spanish decimal system of pesetas” (Foreign Office handbook 125, 1920, p. 44).
	ESP: [
		['t:EH', 1886, 1976, true],
		// Before the handbook: from about 1870 (Schuler).
		['t:GQ', 1870, 1885, true],
		['c:411', 1886, 1919, true],
		['c:411', 1920, 1968]
	],
	MAD: [[`r:${SAHARA_WEST}`, 2012, null]],
	DZD: [
		['t:EH', 1976, 2011, true],
		[`r:${SAHARA_EAST}`, 2012, null, true]
	],

	// ── Africa under colonial rule, to 1961 (R-166, 2026-12-25; quotations and gaps in its task) ──
	// The 19th century (2026-12-26; evidence in m0-data-sources.md) stands beside it. “Schuler”: Tables of
	// Modern Monetary History: Africa (2005, a draft), with the source he gives. “Chalmers”: A History of
	// Currency in the British Colonies (1893). “Pallaver 2023”: African Studies Review 66(3).
	// Solid: a law or a survey of the time makes it the money of the whole territory. Dotted: it was
	// used somewhere within it, beside other money, or brought by an occupying army. A year without a
	// source stays blank. “Handbook”: US Department of Commerce, Handbook of Foreign Currency and
	// Exchange (1930). “Liganda”: liganda.ch, which lists each territory's ordinances.
	'X-FRR': [
		// Algeria as far as France held it: to be “compulsorily received” by an order of 7 September 1831 (Schuler).
		['h:French Algeria', 1831, 1847],
		// The Gambia: five-franc pieces were cut up as money in 1838, and made “85 per cent, of the total
		// circulation” in 1880 (Chalmers, pp. 219–220). Legal tender from 1843 to 1922 (Gardner 2015, abstract). Sierra Leone: rated in
		// 1843, still one of the two coins left in 1893 (pp. 210–211).
		['t:GM', 1838, 1889, true],
		['c:420', 1890, 1921, true],
		['t:SL', 1843, 1885, true],
		['c:451', 1886, 1893, true],
		// Gabon: a decree of 1 June 1878 gave it Senegal's laws, those on money too (Schuler, from Mazard
		// 1953, p. 75). The Middle Congo, one colony with it from 1888, is inferred. Ubangi-Shari: a poll
		// tax in francs from 1900 (Abakar Kassambara 2010, p. 163). Of all four in 1913: “La monnaie légale
		// est la monnaie nationale” (Rouget, L'Afrique équatoriale illustrée, p. 33).
		['t:GA', 1878, 1885, true],
		['c:481', 1886, 1916, true],
		['c:484', 1889, 1916, true],
		['t:CF', 1900, 1905, true],
		['c:482', 1906, 1916, true],
		['c:483', 1913, 1916, true],
		// French Sudan: from 1888 half of what was sent to Kayes was coin; until then guinée cloth had been
		// used as money (African Economic History 53.1, pp. 70–71). Guinea: under Senegal, and its rule of
		// 1826, by a decree of 12 October 1882. Côte d'Ivoire: from the reoccupation of 1890 (both Schuler).
		['r:ML-1', 1888, 1904, true],
		['r:X-SOUTH-RIVERS', 1882, 1893, true],
		['c:438', 1894, 1897, true],
		['c:437', 1890, 1897, true],
		// Obock: thaler, rupee and franc made legal tender by an order of 21 November 1885 (Schuler, from
		// Mazard 1953, p. 76). The Djibouti franc is the catalogue's from 1909.
		['t:DJ', 1885, 1885, true],
		['c:522', 1886, 1908, true],
		// Madagascar: by one account the five-franc piece led from mid-century (Schuler, from Campbell 2005,
		// pp. 288–289); it “served solely for the Madagascar trade” at Mauritius (Chalmers, p. 367).
		['h:Merina Kingdom', 1850, 1885, true],
		['c:580', 1886, 1899, true],
		// Mayotte: the five-franc piece passed at full value, of about 1846 (Eagleton 2021, p. 13).
		// Grande Comore: the Sultan's coins of 1890, in francs, “circulé jusqu'en 1912” (Banque centrale des Comores).
		['t:YT', 1846, 1925, true],
		['t:KM', 1890, 1925, true],
		// Senegal: small coins “declared legal tender” by a decree of 16 August 1826 (BCEAO, History of
		// WAMU, vol. 1, p. 137). Other money stayed in use; from 1907 the treasury refused cowries (p. 139).
		['t:SN', 1826, 1885, true],
		['c:433', 1886, 1906, true],
		['c:433', 1907, 1944],
		// The rest of French West Africa: from 1898 the poll tax “would be paid in French money” (p. 139).
		// Around Bobo-Dioulasso “In 1903 half the taxes were paid in colonial currency”, and “In 1908, 98
		// percent” in five-franc coins (Şaul 2004, “Money in Colonial Transition”, pp. 75, 79). Solid from
		// 1907, as the state's money: cowries stayed in its markets “until the 1940s” (p. 79).
		// The Handbook (p. 74) has the franc in all nine colonies in 1930. Not CShapes 430 (1895–1903),
		// which takes in the Sahara as France claimed it, to Morocco and Libya.
		...(['c:434', 'c:437', 'c:438'] as const).flatMap((ref): [ShapeRef, Year, Year, true?][] => [
			[ref, 1898, 1906, true],
			[ref, 1907, 1944]
		]),
		// Mauritania and Niger: nothing read shows the franc in general use before the Handbook. Early in
		// the century a piece of “guinée” cloth “était l'unité monétaire chez les Maures” (Monnaie de
		// Paris, collection AFR-000021), and Niger east of Zinder was held in name only.
		['c:435', 1905, 1929, true],
		['c:435', 1930, 1944],
		['c:432', 1905, 1906, true],
		['c:432', 1907, 1944],
		['c:436', 1905, 1929, true],
		['c:436', 1930, 1944],
		['c:439', 1919, 1932],
		// French Equatorial Africa: “The French franc circulated, together with distinct banknotes from
		// 1917” (Wikipedia, “French Equatorial African franc”); in 1930 the unit of all four (Handbook, p. 73).
		...(['c:481', 'c:482', 'c:483', 'c:484'] as const).flatMap(
			(ref): [ShapeRef, Year, Year, true?][] => [
				[ref, 1917, 1929, true],
				[ref, 1930, 1944]
			]
		),
		// Togo and Cameroon: French money came with the troops, about 1915 (Liganda); a decree of 20 May
		// 1921 “Made BAO notes legal tender in Cameroon and Togo” (Bian 2018, p. 24).
		// CShapes 460 is the British part alone from 1919, and has no French part until 1923.
		['c:460', 1915, 1918, true],
		['t:TG', 1919, 1922, true],
		['c:461', 1923, 1944],
		['c:470', 1915, 1918, true],
		['c:471', 1919, 1920, true],
		['c:471', 1921, 1944],
		// Madagascar: “introduced French accounting in 1900” (Liganda), from 26 June.
		['c:580', 1900, 1944],
		// The Comoros used French coins under the Bank of Madagascar, open from 1926 (a study of its
		// balance sheets, Johns Hopkins, 2020, p. 8).
		['t:KM', 1926, 1944],
		['t:YT', 1926, 1944]
	],
	// Togo: mark accounting two years after 1884; “British and French coins were demonetized in 1893”.
	// Kamerun: a governor's decree of 1886; foreign gold coins demonetized in 1900. South West Africa:
	// from 1 February 1901 (Liganda).
	'X-DEG': [
		// South West Africa: beside the Cape's money, by a decree of 1 August 1893 (Schuler).
		['c:565', 1893, 1900, true],
		['c:460', 1886, 1892, true],
		['c:460', 1893, 1914],
		['c:470', 1886, 1899, true],
		['c:470', 1900, 1914],
		['c:565', 1901, 1914]
	],
	// South West Africa's war notes in marks, until South Africa's money alone was legal tender (1919).
	'X-DEP': [['c:565', 1915, 1918, true]],
	GBP: [
		// Saint Helena: accounts and pay “were expressed in sterling” from the first, but the coins were
		// foreign; from 17 June 1880 only the United Kingdom's were legal tender (Chalmers, pp. 221, 227).
		['t:SH', 1800, 1879, true],
		['t:SH', 1880, 1916],
		// The Gambia: sterling with rated foreign coins from 1843, beside a larger stock of five-franc pieces
		// (Chalmers, pp. 210, 219–220); barter up-country to 1890.
		['t:GM', 1843, 1889, true],
		['c:420', 1890, 1911, true],
		// Gold Coast, with Lagos to 1886: the proclamation of 1843 repeated in 1875, only sterling and gold
		// from 1880, gold dust ended in 1889; then the coin was “practically confined to sterling” (Chalmers,
		// pp. 212–215). Dotted again from 1898, when the border takes in Asante and the north. Lagos: its
		// silver was “exclusively” Great Britain's, though cowries were “in general use” (p. 217).
		['h:British Gold Coast', 1875, 1885, true],
		['c:452', 1886, 1888, true],
		['c:452', 1889, 1897],
		['c:452', 1898, 1911, true],
		['c:4781', 1886, 1905, true],
		// British coins “had been declared legal tender in 1893” there, were withdrawn in 1901, and
		// admitted again from 1906 (Liganda).
		['c:565', 1893, 1901, true],
		['c:565', 1906, 1914, true],
		// The Rhodesias and Nyasaland: the Cape's coinage by Ordinance 3 of 1891 (Mashonaland) and 6 of
		// 1894 (the Company's other lands: Nyamunda and Mseba 2023, p. 620); Nyasaland's own order of
		// 1913 (Liganda). In 1930 “the monetary unit is the British pound sterling” (Handbook, pp. 26–27).
		['c:552', 1891, 1893, true],
		['c:552', 1894, 1939],
		['t:ZM', 1894, 1911, true],
		['c:551', 1912, 1939],
		['c:553', 1894, 1912, true],
		['c:553', 1913, 1939],
		// Liberia: customs were paid in “principally British coin” from 1912, and sterling was “replaced by
		// the U.S. dollar in 1943” (Gardner, The rise and fall of sterling in Liberia, pp. 18, 4). “Chiefly
		// British gold and silver” in 1930 (Handbook, p. 109). Its use began in the 1870s and 1880s (pp. 14–15).
		['h:Republic of Liberia', 1880, 1885, true],
		['c:450', 1886, 1911, true],
		['c:450', 1912, 1942]
	],
	// Liberia's unit by a law of 1935, but the change took effect only in 1943 (Gardner, p. 29).
	USD: [['c:450', 1935, 1942, true]],
	'X-GBP-ZA': [
		['h:British Cape Colony', 1826, 1885],
		['h:Colony of Natal', 1846, 1885],
		// Whose own money was equal to it
		['h:Free Orange State', 1856, 1885, true],
		['h:South African Republic', 1856, 1885, true],
		// Natal: British coins were “the exclusive medium of exchange” (Chalmers, p. 228).
		['h:Colony of Natal', 1846, 1885],
		// British Bechuanaland, now in South Africa: the Cape's laws by proclamation 2 of 6 October 1885.
		// The Protectorate, now Botswana, had the Cape's coinage only from 10 June 1891 (Chalmers, pp. 239–240).
		['c:5612', 1886, 1895],
		['c:571', 1886, 1890, true],
		['c:571', 1891, 1909],
		// Basutoland: under the Cape from 1871, with a tax of ten shillings (Maloka 1995, pp. 19–20); in 1893
		// it had no legal currency, “but sterling coins monopolise the circulation” (Chalmers, p. 239).
		['t:LS', 1871, 1885, true],
		['c:570', 1886, 1892, true],
		['c:570', 1893, 1909],
		// Swaziland: the king was paid in pounds for concessions by 1888 (Bonner 1983, p. 186).
		['t:SZ', 1888, 1894, true],
		['c:572', 1895, 1909, true],
		// South West Africa: the Cape's money led in the first years of German rule (Schuler).
		['t:NA', 1884, 1885, true],
		['c:565', 1886, 1900, true]
	],
	'X-ZAP': [
		// The year before their coinage orders, from the Union on: inferred.
		['c:570', 1910, 1910, true],
		['c:572', 1910, 1911, true],
		['c:571', 1910, 1961],
		// Basutoland's coinage proclamation of 1911 and Swaziland's order of 1911, in force in 1912 (Liganda).
		['c:570', 1911, 1961],
		['c:572', 1912, 1961],
		// South West Africa: with the troops of 1915; “sole legal tender” from 1 January 1919 (Liganda).
		['c:565', 1915, 1918, true],
		['c:565', 1919, 1961],
		// Beside sterling in both Rhodesias (Nyamunda and Mseba 2023, pp. 629–632).
		['c:552', 1910, 1931, true],
		['c:551', 1912, 1931, true]
	],
	// Swaziland took the rand on 14 February 1961 (Hansard, 8 November 1960) and kept it until 1974 (Liganda).
	ZAR: [['c:572', 1961, 1974]],
	// The British parts of Togoland and Cameroon: about 1915, with the troops, to their end (Liganda).
	// Cameroon from 1919: before that no border file has the British part.
	'X-XWP': [
		['c:460', 1915, 1918, true],
		['c:460', 1919, 1922],
		['c:462', 1923, 1955],
		['c:472', 1919, 1961]
	],
	// Ruanda-Urundi, to 1960 (Wikipedia, “Ruanda-Urundi franc”, from 1916; Liganda, from 1922).
	'X-BCF': [['c:515', 1921, 1960]],
	ITL: [
		// Eritrea: its own tallero to 1921; “the monetary unit is the Italian lira” in 1930 (Handbook, p. 99).
		['c:531', 1922, 1941],
		// Libya: used “in the territory occupied by the Italians” (Foreign Office handbook 127, 1920,
		// p. 54); in 1930 the unit of both provinces (Handbook, p. 100).
		['c:620', 1913, 1929, true],
		['c:620', 1930, 1942],
		// Ethiopia under Italian occupation: by a decree-law in force on 15 July 1936 (Liganda).
		['c:530', 1936, 1941, true]
	],
	// Under British military rule, by an ordinance of 7 April 1941 in Eritrea (Liganda); Ethiopia,
	// Somalia and British Somaliland, and Zanzibar from 1936, by Wikipedia (“East African shilling”).
	'X-EAS': [
		['c:511', 1936, 1963],
		['c:531', 1941, 1952, true],
		['c:530', 1941, 1945, true],
		['c:5200', 1942, 1949, true],
		['c:521', 1941, 1959]
	],
	// British Somaliland: “the monetary unit is the Indian rupee” in 1930 (Handbook, p. 27). Eritrea: to 1 May 1942.
	INR: [
		['h:British East India Company', 1835, 1858, true],
		// British Somaliland: used before the protectorate of 1887, and with it (Schuler).
		['c:521', 1887, 1929, true],
		// Zanzibar: legal tender by the Sultan's decree of 6 July 1863, “no other coin but Rupees” in 1878;
		// accepted on the mainland coast by 1884 (Eagleton 2021, pp. 17, 26, 27).
		['h:Sultanate of Zanzibar', 1863, 1885, true],
		['c:511', 1890, 1907],
		['r:X-SWAHILI', 1886, 1889, true],
		['c:510', 1891, 1903, true],
		// Kenya: legal tender in 1898 (Eagleton, p. 1). Uganda: official in 1895 or 1898 (Pallaver 2023,
		// pp. 641–642), or 1906 (Schuler), while cowries were “the chief currency” (her
		// “Paying in Rupees, Paying in Cents”, p. 298).
		['r:KE-300', 1884, 1888, true],
		['c:501', 1889, 1897, true],
		['c:501', 1898, 1905],
		['c:500', 1895, 1905, true],
		// Obock and Djibouti: as for the franc above; “tolerated until the 1920s” (Liganda). Italian
		// Somaliland: thaler, rupee and Eritrea's tallero from 1889 (Schuler).
		['t:DJ', 1885, 1885, true],
		['c:522', 1886, 1920, true],
		['c:5200', 1890, 1910, true],
		['c:521', 1930, 1940],
		['c:531', 1941, 1941, true]
	],
	// Eritrea's coin “in general use” (Foreign Office handbook 126, 1920, p. 28), preferred to its own
	// tallero by 1898 (Liganda); Ethiopia's beside Menelik's coin from 1894 (lineage.ts, X-ATT to X-ETM).
	'X-ATT': [
		// Both before that: “the most widely used coin” in Eritrea from about 1790 (Schuler, from Gill 1991,
		// p. 80), and widely used in Ethiopia from about 1800 (Schuler).
		['t:ER', 1800, 1885, true],
		['c:531', 1886, 1897, true],
		['h:Ethiopian Empire', 1800, 1885, true],
		['c:530', 1886, 1893, true],
		['c:531', 1898, 1945, true],
		['c:530', 1894, 1945, true],
		// Obock, Djibouti and Italian Somaliland: as for the rupee above.
		['t:DJ', 1885, 1885, true],
		['c:522', 1886, 1920, true],
		['c:5200', 1890, 1910, true],
		// Zanzibar: small copper was rated by it about 1845; “the only coin that has a fixed & reliable
		// value” in 1851, the unit of account after the rupee had come; on the mainland still in 1884
		// (Eagleton 2021, pp. 8, 4, 25, 27).
		['h:Omani coast of East Africa', 1845, 1855, true],
		['h:Sultanate of Zanzibar', 1856, 1885, true],
		['r:KE-300', 1845, 1885, true],
		// Kano and Bornu in 1851, beside cowries and cloth: 2,500 shells to “the Spanish or Austrian dollar”
		// (Barth, Travels, vol. 2). Chad: the east of Bornu; a horse tax of a thaler in 1904 (Abakar
		// Kassambara 2010, p. 168), and strips of cloth at 6 to 12 to the thaler (Carbou 1912, vol. 1, note 80).
		['h:Sokoto Caliphate', 1851, 1885, true],
		['h:Bornu Empire', 1851, 1885, true],
		['r:X-LAKE-CHAD', 1851, 1900, true],
		['c:483', 1901, 1912, true],
		// Niger: “especially the silver Maria Theresa thaler” (Schuler).
		['c:436', 1905, 1929, true]
	],

	// ── Africa before colonial rule, beside the above (R-166, 2026-12-26) ──
	// The Spanish dollar, to 1826, where the catalogue ends it. Sierra Leone: “the principal coin in
	// circulation” in 1822; the Gambia had the same currency from 1807. Saint Helena: 50,000 l. in dollars
	// brought in in 1819 (Chalmers, pp. 208, 219, 223). Madagascar: cut up and weighed, in Lewis's account
	// of 1817 (King's College London). Darfur: “Quatre toukkiyéh de chykéh valent un talari d'Espagne”
	// (El-Tounsy, there 1803–1811). The Funj: at Shendi in 1814 the only dollars taken, beside millet
	// and cloth (Burckhardt, Travels in Nubia); to the state's end, inferred.
	'X-XSD': [
		['h:Iberian Union', 1582, 1639, true],
		// "Almost the entire metallic currency" (Chalmers, p. 170), though coin wasn't in common use; from the act of 1775 that
		// made wages payable "in money, or in good bills of exchange"
		['r:CA-NL', 1775, 1824, true],
		['t:SL', 1800, 1826, true],
		['t:GM', 1807, 1826, true],
		['t:SH', 1819, 1826, true],
		['h:Merina Kingdom', 1817, 1826, true],
		['h:Sultanate of Darfur', 1803, 1811, true],
		['h:Funj Sultanate', 1699, 1821, true],
		['h:Sultanate of Johor', 1575, 1826, true],
		['h:Sultanate of Brunei', 1575, 1826, true],
		// “Spanish pieces of Eight go here also” (Dampier, 1688), beside Aceh’s own mas (R-175)
		['h:Sultanate of Aceh', 1688, 1826, true],
		// 490 of them in a tax raised on 500 families (Forrest, 1775, p. 295)
		['h:Sultanate of Maguindanao', 1775, 1776, true],
		// “Spanish dollars and Chinese cash are current” (Milburn, 1825, p. 438), and still in Lemire’s list
		['h:Cambodia', 1825, 1865, true]
	],
	// The Mexican dollar: rated with Spain's in British West Africa in 1825, 1843 and 1875, until 1880
	// (Chalmers, pp. 210–219; at Lagos in 1879 the dollars were “mainly Mexican”, p. 216). Madagascar: by
	// royal decrees of 1872 and 1881 (Schuler, from Campbell 2005, p. 191), and before the five-franc piece in
	// Mauritius's trade there (Chalmers, p. 367).
	MXP: [
		// Blood money, rice fields, rents and loans in dollars, “Spanish (Mexican)” (Snouck Hurgronje), after the Spanish dollar (R-175).
		// It stands for the old Spanish coin, which Aceh still preferred: the Mexican was refused there in 1837
		['h:Sultanate of Aceh', 1827, 1885, true],
		['t:SL', 1825, 1879, true],
		['t:GM', 1825, 1879, true],
		['h:British Gold Coast', 1875, 1879, true],
		['h:Merina Kingdom', 1850, 1885, true]
	],
	// Asante “definitely prescribed one currency—gold dust—and proscribed all others” (African Economic
	// History 53.1, p. 1 ff.).
	'X-GHA': [['h:Ashanti Empire', 1817, 1885]],
	// The Sokoto Caliphate's land tax: “usually paid in money, that is, cowries” (the same). Bornu took them
	// up about 1849 (Barth, vol. 2).
	'X-NGC': [
		['h:Sokoto Caliphate', 1805, 1885, true],
		['h:Bornu Empire', 1849, 1885, true]
	],
	// 24 lat to the tical there in 1866 (Garnier, in Aymonier), and the head tax in ticals in 1883
	'X-THS': [['h:Kingdom of Champasak', 1866, 1885, true]],
	// Dori in 1853 (after Barth) and the Mossi in 1888, where silver coins were “jamais utilisées comme
	// monnaie”; Kong, 1888 (Binger, Du Niger au golfe de Guinée, vol. 1). Niger is on the catalogue's own list.
	'X-MLC': [
		['t:BF', 1853, 1900, true],
		['r:CI-03', 1888, 1900, true],
		['r:X-NIGER-RIVER', 1800, 1885, true]
	],
	// Guinée cloth beyond the Senegal valley and the Moors' country (REGIONS). Kayes: “unité monétaire
	// généralement bien acceptée” in the trade of Galam about 1851 (Pasquier 1987, p. 275), “une véritable
	// monnaie” on the upper Senegal in 1863 (Mage), only a third of a caravan tax was paid in coin in
	// 1897 (Masaki 2025, p. 76). Bamako: the army paid in it by the tariffs of 1884 to 1888, and half in
	// coin in 1888–89 (the same, pp. 67–71).
	'X-SNG': [
		['r:ML-1', 1851, 1897, true],
		['r:X-BAMAKO', 1884, 1889, true]
	],
	// The Ottoman province of Tripoli from 1835: “used Ottoman currency” (Schuler, from Pamuk 2000, p. 185).
	'X-OTK': [
		['t:LY', 1835, 1839, true],
		['h:Ottoman Tripolitania', 1840, 1843, true]
	],
	'X-OTL': [['h:Ottoman Tripolitania', 1844, 1885, true]],
	// The Seychelles, a dependency of Mauritius to 1903, had its currency (Schuler; Chalmers, pp. 368, 370).
	'X-MUD': [['t:SC', 1820, 1876, true]],
	MUR: [['t:SC', 1877, 1913]],
	// Fernando Po: Spanish rule in 1858 “brought Spanish currency”: the real, the escudo from 1865, the
	// peseta from about 1870 (Schuler).
	'X-ESR': [['t:GQ', 1858, 1864, true]],
	'X-ESE': [['t:GQ', 1865, 1868, true]]
};

const BASKET: [place: string, from: Year, to: Year | null][] = [
	'BE',
	'DE',
	'DK',
	'FR',
	'GB',
	'IE',
	'IT',
	'LU',
	'NL'
].map((place) => [place, 1975, null]);

/**
 * Units of account shared by several countries, which their issuer alone doesn't give: the countries
 * and years (the user, 2026-12-25), and what the area stands for, said beside the map.
 */
export const MEMBERS: Record<
	CurrencyId,
	{ places: [place: string, from: Year, to: Year | null][]; note: MapNote }
> = {
	// Council Decision 75/250/EEC, art. 1: "the sum of the following amounts in the currencies of the
	// Member States": mark, sterling, French franc, lira, guilder, Belgian and Luxembourg francs,
	// Danish krone and Irish pound.
	'X-EUA': {
		places: BASKET,
		note: {
			text: 'Shown over the countries whose currencies made up its value.',
			source: 'Council Decision 75/250/EEC, art. 1',
			url: 'https://eur-lex.europa.eu/eli/dec/1975/250/oj'
		}
	},
	// The same nine at first (Regulation 3180/78, art. 1). The drachma "with effect from 17 September
	// 1984" (Regulation 2626/84, art. 1); the peseta and escudo "with effect from 21 September 1989"
	// (Regulation 1971/89, art. 1). Regulation 3320/94, art. 1, lists the same twelve: Austria, Finland and
	// Sweden joined the Union in 1995, but their currencies were never in it.
	XEU: {
		places: [...BASKET, ['GR', 1984, null], ['ES', 1989, null], ['PT', 1989, null]],
		note: {
			text: 'Shown over the countries whose currencies made up its value: nine at first, with Greece from 1984 and Spain and Portugal from 1989.',
			source: 'Council Regulation (EC) No 3320/94, art. 1',
			url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:31994R3320'
		}
	},
	// The eight governments of the agreement of 22 October 1963 (Czechoslovak parliamentary print 169);
	// the bank "was joined also later by Cuba (1974) and Vietnam (1977)" (Kaliński and Dwilewicz, p. 174).
	'X-TRR': {
		places: [
			...['BG', 'CZ', 'DD', 'HU', 'MN', 'PL', 'RO', 'SU'].map((place): [string, Year, null] => [
				place,
				1964,
				null
			]),
			['CU', 1974, null],
			['VN', 1977, null]
		],
		note: {
			text: 'Shown over the members of Comecon’s bank, whose trade with each other was settled in it: eight at first, with Cuba from 1974 and Vietnam from 1977.',
			source: 'Kaliński and Dwilewicz (2014), p. 174',
			url: 'https://doi.org/10.5771/9783845254227_169'
		}
	},
	XDR: {
		places: SDR_MEMBERS,
		note: {
			text: 'Shown over the IMF’s members in the SDR scheme: 105 at first, and every member since April 1980. Until then the government in Taiwan represented China, and since then the People’s Republic.',
			source: 'IMF, List of Members and Annual Reports, 1970–1980',
			url: 'https://www.imf.org/external/np/sec/memdir/memdate.htm'
		}
	}
};

/** What an area stands for, said beside the map, for a currency that isn't shared as those are. */
export const AREA_NOTES: Record<CurrencyId, MapNote> = {
	'X-GBV': {
		text: 'Shown over the whole United Kingdom, which this map doesn’t divide, but used only inside prisons. The evidence of their use as money is from England, and the prices are those of England and Wales. This app has no figures for Scotland or Northern Ireland, which have their own prison services.',
		source: 'Jayes and others (2023)',
		url: 'https://doi.org/10.1093/ntr/ntac296'
	},
	'X-BRC': {
		text: 'Shown over the whole state of São Paulo, but used only inside prisons. The value comes from one of them, Carandiru, in the city of São Paulo.',
		source: 'Varella (1999), p. 53',
		url: 'https://archive.org/details/estacaocarandiru00vare/page/53'
	},
	'X-PTT': {
		text: 'Shown over the whole of Portugal, but used only inside prisons. The value comes from interviews in five of them, which the study doesn’t name.',
		source: 'Lopes (2025), p. 3',
		url: 'https://doi.org/10.3989/arbor.2025.813.2893'
	},
	'X-GBT': {
		text: 'Shown over the whole United Kingdom, which this map doesn’t divide, but each ticket was good only at one employer’s shop or an allied one. The price of 1869 is from Scotland. The source gives no place for that of 1829, and no price for Ireland.',
		source: 'Hilton (1960), p. 26',
		url: 'https://archive.org/details/trucksysteminclu0000geor/page/26'
	},
	'X-USG': {
		text: 'Shown over the whole of California and Michigan, but used only inside prisons. The values come from one prison in each: San Quentin in 1966–68, and the State Prison of Southern Michigan in 1976–77. Prisoners elsewhere used cigarettes as money too.',
		source: 'Davidson (1974), p. 119, and Kalinich (1980), p. 36',
		url: 'https://archive.org/details/chicanoprisoners0000davi/page/119'
	},
	'X-USR': {
		text: 'Shown over the whole United States, but used only inside federal prisons, and not in all of them. The values come from three: Fort Dix, one not named, and Morgantown.',
		source: 'The Wall Street Journal, 2 October 2008',
		url: 'https://www.wsj.com/articles/SB122290720439096481'
	},
	'X-USP': {
		text: 'Shown over the whole United States, but used as money only inside prisons. The values come from five accounts of federal prisons: Fort Dix, Duluth and three that don’t name theirs.',
		source: 'Prison Journalism Project, 21 January 2022',
		url: 'https://prisonjournalismproject.org/2022/01/21/prison-currency/'
	},
	'X-PLE': {
		text: 'Shown over the whole of today’s Łódź province, which is as near as this map can come. The receipts were good only inside the ghetto, in the north-east of the city. Germany had occupied Łódź in September 1939 and annexed it.',
		source: 'United States Holocaust Memorial Museum, “Łódź”',
		url: 'https://encyclopedia.ushmm.org/content/en/article/lodz'
	},
	'X-UST': {
		text: 'Shown over the whole of five states where the survey of 1934 compared prices at company stores in or near coal districts: West Virginia, Kentucky, Virginia, Tennessee and Alabama. It visited five more states, Pennsylvania among them. The prices of 1890 and 1908 are from West Virginia only, and that of 1922 from Alabama. Other states had company scrip too.',
		source: 'Monthly Labor Review, July 1935, pp. 50–51',
		url: 'https://archive.org/details/sim_monthly-labor-review_1935-07_41_1'
	},
	'X-NFC': {
		text: 'Shown over all of today’s Newfoundland and Labrador. The settlers lived along the coast, the English ones on the east and south-east at first. They bought supplies on credit and paid in cod at the end of the season. Coin, mostly Spanish dollars, was not in common use about 1800–1812.',
		source: 'Pope, The South Avalon Planters, pp. 386 and 470, and Anspach (1819), pp. 476–477',
		url: 'https://memorial.scholaris.ca/bitstreams/c66122d2-4903-488a-98d8-cdedfd8df258/download'
	},
	'X-MYC': {
		text: 'Small blocks of tin were Malacca’s money when a Chinese traveller described it in the early 15th century. Later sultans cast tin coins with their names, which a Portuguese writer called cash. They are drawn from the reign a museum gives for one, 1456–1477. Their worth is known only for 1511, when the city fell.',
		source: 'Ying-yai Sheng-lan, in Groeneveldt (1880), p. 124, and Pires, Suma Oriental, p. 275',
		url: 'https://archive.org/details/McGillLibrary-136388-15666'
	},
	'X-IDM': {
		text: 'Under the queens of Aceh, from 1641, a large house paid two mas a year in tax and a small one one mas. The coins were struck for people’s “ordinary occasions in their Traffick one with another”. Foreign merchants took gold by weight, and by 1783 most payments were in gold dust. The coins’ gold was lowered more than once.',
		source: 'Anderson, Acheen (1840), p. 212, and Dampier, Voyages and Descriptions (1705), p. 132',
		url: 'https://archive.org/details/acheenandportso00andegoog/page/n234'
	},
	'X-IDC': {
		text: 'Rice and cloth were sold for mas at Makassar in 1615–1617, and the king of Gowa took his weighing duties in them. The one rate found is for a coin of twelve grains, which the Dutch took for a guilder.',
		source:
			'Letters Received by the East India Company, V, p. 227, and VI, p. 61, and Tavernier (1684), p. 7',
		url: 'https://archive.org/details/collectionsoftra15tave/page/n310'
	},
	'X-PHK': {
		text: 'Chinese cotton cloth, brought by junk, was the money of Sulu and much of Maguindanao. In Maguindanao 160 pieces were part of a tax in 1775, with dollars, gold and rice. Small payments were made in unhusked rice. Sulu also cast its own copper cash, 170 to 200 to the piece of cloth.',
		source:
			'Forrest, A Voyage to New Guinea (1779), pp. 295–296, and Dalrymple, Oriental Repertory, I, p. 570',
		url: 'https://archive.org/details/voyagetonewguine00forr/page/n332'
	},
	'X-KHM': {
		text: 'Cambodia’s kings struck small silver coins from the 1590s or before. In 1636 the king set what foreign silver was worth in them. In 1642 people who plotted against him were each paid between one and sixteen. The silver was poor, and the last rate found is of about 1720.',
		source: 'Muller, De Oost-Indische Compagnie in Cambodja en Laos (1917), pp. 88, 135 and 266',
		url: 'https://archive.org/details/deoostindischeco00mull/page/n163'
	},
	'X-KHT': {
		text: 'King Ang Duong struck it with a European press, dated 1847. It was worth a Siamese tical, or four strings of zinc cash. The cash was what people used most.',
		source:
			'Groslier, Recherches sur les Cambodgiens (1921), pp. 31–36, and Moura (1883), I, p. 323',
		url: 'https://archive.org/details/recherchessurles01gros_0/page/n63'
	},
	'X-INR': {
		text: 'Kashmir counted money in dinnāras, by hundreds, thousands and lakhs. The coin was copper, worth 25, and the chronicles give prices in them: rice at 200 a load in good years of the 9th century, 300 in the 15th. For 1236–1293 the map’s source has no borders around the valley. The outline of the later princely state of Jammu and Kashmir is drawn instead. It isn’t the kingdom’s extent.',
		source: 'Stein, Kalhaṇa’s Rājataraṅgiṇī (1900), vol. II, pp. 308–328',
		url: 'https://archive.org/details/dli.pahar.1528/page/n312'
	},
	'X-CNV': {
		text: 'Many cities cast these bronze coins, in several shapes and sizes, and ordinary people used them. The oldest mint with a firm date, in the state of Zheng, had begun by about 550 BCE. A peasant family’s budget ascribed to a minister of Wei counts grain at 30 cash a measure, but doesn’t name the coin. What they were worth in gold or silver isn’t known. The borders of these states are rough here: Wei’s later capital, Daliang, falls outside them.',
		source:
			'Peng Xinwei, A Monetary History of China, pp. 85–87; von Glahn, Fountain of Fortune (1996), p. 25; and Zhao and others, Antiquity 95 (2021)',
		url: 'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703'
	},
	'X-CND': {
		text: 'Qi and Yan each cast bronze coins in the shape of a knife, of different kinds and weights. When they began is disputed. They were the money of ordinary people, and a philosopher of the time complains of levies taken in them. What they were worth in gold or silver isn’t known.',
		source: 'Peng Xinwei, A Monetary History of China, pp. 85–87',
		url: 'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703'
	},
	'X-CNI': {
		text: 'Cotton cloth bearing the khan’s seal was used in trade in the 11th century. Every seven years it was patched, washed and sealed again. Prices and taxes were counted in it, but what it was worth in silver or gold isn’t known.',
		source: 'Mahmud al-Kashghari, tr. Dankoff and Kelly, I, p. 317',
		url: 'https://archive.org/details/CompendiumOfTheTurkicDialectsPart1-MahmudAl-Kashghari/page/n331'
	},
	'X-XAN': {
		text: 'Silver is seldom named in this period’s texts. Another metal, probably lead, usually took its place in payments and prices, and the laws set fines in it. What it was worth in silver then isn’t known.',
		source: 'Rosa, on money in the Middle Assyrian period (2011)',
		url: 'https://www.rivisteweb.it/doi/10.1410/34283'
	},
	'X-XAB': {
		text: 'Contracts were paid in bronze by weight in 835–788 BCE, and in copper beside it from 803 BCE. What the bronze was worth in copper or silver isn’t known.',
		source: 'Radner, Money in the Neo-Assyrian Empire (1999), pp. 128–129 and 139',
		url: 'https://epub.ub.uni-muenchen.de/25070/'
	},
	'X-GBY': {
		text: 'Northumbria’s small pennies held less and less silver, and in the 9th century they came to be of copper alloy. They have been dug up at monasteries, at York Minster and in Viking camps. No document says what one was worth.',
		source: 'Moore, PhD thesis, University of York (2025), pp. 374–375',
		url: 'https://etheses.whiterose.ac.uk/id/eprint/38329/'
	},
	'X-YED': {
		text: 'The kingdom struck coins of bronze, many of them marked with the name of its royal palace. They have been dug up at its capital, Shabwa, and its port, Sumhuram. No account of a payment in them was found, nor what they were worth.',
		source: 'Munro-Hay, The Coinage of Shabwa (1991), and Chiarantini and Benvenuti (2014)',
		url: 'https://www.persee.fr/doc/syria_0039-7946_1991_num_68_1_7224'
	},
	'X-MYT': {
		text: 'The king’s officers had tin cast in blocks of two set weights, and people traded with them instead of money. Their worth in silver is reckoned from a price of tin there about a century later.',
		source: 'Chinese accounts in Groeneveldt (1880), pp. 124 and 126',
		url: 'https://archive.org/details/notes-on-the-malay-archipelago'
	},
	'X-XAS': {
		text: 'Contracts from Nimrud, Nineveh and Assur set prices in copper by weight: a woman sold for 28 minas in 725 BCE, for example. Silver was paid beside it, and more often than copper from about 712 BCE.',
		source:
			'Radner, Money in the Neo-Assyrian Empire (1999), pp. 127–157, and Radner (2015), p. 193',
		url: 'https://epub.ub.uni-muenchen.de/26267/'
	},
	'X-XEK': {
		text: 'People at Yarkand sold land for dirhams: 500 in 1096, and 27,000 in 1135 “of the currency of the cities of Kāšġar and Yārkanda”. Only 1062–1068 have a value here. It is that of a silvered coin struck at Balasaghun, where one of 1067–68 names the western khan. Documents of about 1066 at Samarkand count 47 of this kind to a mithqal of gold. Whether Kashgar struck it isn’t known.',
		source: 'Invisible East, nos. 139 and 150, and Fedorov (2002)',
		url: 'https://www.invisible-east.org/corpus/139/'
	},
	'X-INU': {
		text: 'In the Kakatiya kingdom, 1205–1321, inscriptions record gifts, taxes and dues in gadyāṇas, also called māḍas: 12 for a temple lamp in 1205, dues on sea trade in 1244, and a local tax of 80 a year in 1296. The weight of the Kakatiyas’ own gold coins isn’t settled. The value here is that of the Yadavas’ coins, next door.',
		source:
			'Epigraphia Indica XII, p. 197, Epigraphia Telanganica III, and South Indian Inscriptions X, no. 244',
		url: 'https://jainqq.org/pagetext/Epigraphia_Indica_Vol_12/032566/238'
	},
	'X-KGK': {
		text: 'Shown over today’s Kyrgyzstan, as the map has no borders for the Kyrgyz of the 1850s. Travellers around Issyk-Kul and to its east saw goods priced in sheep, and the losses of a feud, people among them, reckoned in sheep. Coins were used a little, mostly those of Kokand.',
		source:
			'Ploskikh, Киргизы и Кокандское ханство, pp. 101–103, and Semenov-Tyan-Shansky (in Russian)',
		url: 'https://www.krsu.kg/upload/iblock/1d5/aibzt0pnimfekh70exzjvd1ao7becex9/KyrgyzKokandskoe%20Hanstvo%20Tom%20II.pdf'
	},
	'X-XOV': {
		text: 'Shown over peoples of the steppe who paid taxes, tribute, bride-prices or fines in livestock, or traded it for goods. Historians disagree on whether the Xiongnu taxed their own herders. The Xianbei took most of the Xiongnu’s land after 91, though the borders here change in 106. China paid the Xianbei in coins, but they aren’t known to have used them as money. The Nogais of the 16th century reckoned sums in sheep too. Of the others that isn’t known.',
		source: 'Hou Han shu, ch. 90 (in Chinese)',
		url: 'https://zh.wikisource.org/wiki/後漢書_(維基文庫點校本)/卷90'
	},
	'X-XHO': {
		text: 'Shown over peoples of the steppe who paid damages or bride-prices in horses, among other animals. It isn’t known that they reckoned prices in them.',
		source: 'Sui shu, ch. 84 (in Chinese)',
		url: 'https://zh.wikisource.org/wiki/隋書_(維基文庫點校本)/卷84'
	},
	'X-XSB': {
		text: 'Shown over the Khanate of Sibir, whose people paid the khan a yearly tax in sable and other furs, among other goods. No account is known of furs as money among themselves. Eastern coins and Russian kopeks were used at its capital.',
		source: 'Trepavlov and Belyakov (2018), pp. 33–34 (in Russian)',
		url: 'https://royalhouseofsiberia.org/wp-content/uploads/2018/07/%D1%81%D1%86.pdf'
	}
};

/**
 * Land that a source's borders give to a state that had none there: Cliopatria has specks of Ireland,
 * about the Norse towns, with Denmark from 1395 to 1546, and the English had taken those by 1171
 * (Wikipedia, “Lordship of Ireland”; the user, 2026-12-27).
 */
export const NOT_THERE: { states: string[]; places: ShapeRef[] }[] = [
	{
		states: ['Kingdom of Denmark', 'Kalmar Union', 'Denmark-Norway'],
		places: ['t:IE', `r:${NORTHERN_IRELAND}`]
	}
];

const LEAD = {
	text: 'Its coins were mainly of lead and copper. What they were worth isn’t known.',
	source: 'Wikipedia, Satavahana dynasty',
	url: 'https://en.wikipedia.org/wiki/Satavahana_dynasty'
};

const EARLY_KNIVES = {
	text: 'It later cast bronze coins in the shape of knives. Some scholars date the first of them this early, but none is firmly dated.',
	source:
		'von Glahn, Fountain of Fortune (1996), p. 25, and Peng Xinwei, A Monetary History of China, pp. 31–37',
	url: 'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703'
};

/**
 * States in which no coin was struck, or none was in general use, with what is known of how people
 * paid: said when the state is pointed at (docs/spec.md §4.6, W2). Only where a source says so. A state
 * without a note is one whose money the app doesn't have, which is not the same. The evidence is in
 * docs/research/m0-data-sources.md, "Known money, third round".
 */
const WICKS = {
	source: 'Wicks, Money, Markets, and Trade in Early Southeast Asia',
	url: 'https://muse.jhu.edu/book/59404'
};
const TIBET: Omit<StateNote, 'from' | 'to'> = {
	text: 'Most trade was by barter until contact with China grew in the 13th century.',
	source: 'The Development of Currency in Tibet, University of Virginia',
	url: 'https://sources.mandala.library.virginia.edu/node/123153'
};
const NOGAI: Omit<StateNote, 'from' | 'to'> = {
	text: 'An English traveller of the 16th century wrote that no money was used here. Its people sold horses in Russia, for goods and for money.',
	source: 'Trepavlov, on the Nogais’ trade with Russia',
	url: 'https://www.reenactor.ru/ARH/PDF/Trepavlov.pdf'
};
export const STATE_NOTES: Record<ShapeRef, StateNote[]> = {
	'h:Qi': [{ from: -479, to: -386, ...EARLY_KNIVES }],
	'h:Yan': [{ from: -479, to: -400, ...EARLY_KNIVES }],
	// "Early pennies" there
	'h:Makuria': [
		{
			from: 347,
			to: 1100,
			text: 'In the 10th century money was used only near Egypt, in trade with Muslims. Further south people exchanged cattle, slaves, camels, iron and grain.',
			source: 'Ibn Selim al-Aswani, in Burckhardt, Travels in Nubia',
			url: 'https://www.gutenberg.org/ebooks/71129'
		}
	],
	// "Kashmir's dinnāra, Assyria's copper" there
	// Silk before this, and nothing that gives the cloth a value (R-175)
	'h:Scythia': [
		{
			from: -649,
			to: -223,
			text: 'Small bronze arrowheads were a kind of money among Scythians, Thracians and Greeks by the Black Sea in the 6th and 5th centuries BCE. Who made them is disputed, and their worth isn’t known.',
			source: 'Stolyarik, American Numismatic Society',
			url: 'https://numismatics.org/pocketchange/scythians/'
		}
	],
	'h:Tuyuhun': [
		{
			from: 287,
			to: 665,
			text: 'There was no regular tax: when in need, the state took from rich households and merchants. Lesser crimes were paid for in goods, but which goods isn’t said.',
			source: 'Wei shu, ch. 101 (in Chinese)',
			url: 'https://zh.wikisource.org/wiki/魏書/卷101'
		}
	],
	// "Payment in coins, a twelfth round" there
	'h:Tahirid Sultanate': [
		{
			from: 1459,
			to: 1515,
			text: 'Silver dirhams from Mamluk Syria came here in great numbers, and were probably the usual money. Only its last ruler is known to have struck coins.',
			source: 'Album, Checklist of Islamic Coins, 3rd edition',
			url: 'https://www.stevealbum.com/pdfs/ChecklistOfIslamicCoins3rdEdition2011Free.pdf'
		}
	],
	// "The largest blanks" there
	'h:Kingdom of Dali': [
		{
			from: 947,
			to: 1259,
			text: 'Shells were the everyday money of Yunnan when the Mongols set up their government here in the 1270s. Whether they already were in this kingdom is disputed.',
			source: 'Pelliot, Notes on Marco Polo',
			url: 'https://dsr.nii.ac.jp/toyobunko/III-2-F-c-104/V-1/page/0560.html.en'
		}
	],
	'h:Zhou Dynasty': [
		{
			from: -898,
			to: -770,
			text: 'Earlier bronze inscriptions give prices in strings of cowrie shells. None was found from these years.',
			source: 'ChinaKnowledge, Currencies of the Zhou period',
			url: 'https://web.archive.org/web/20240226014027/http://www.chinaknowledge.de/History/Zhou/zhou-econ-currency.html'
		}
	],
	// "The weak ones reviewed" there
	'h:Avar Khaganate': [
		{
			from: 574,
			to: 626,
			text: 'The Eastern Roman Empire paid the Avars millions of gold coins in these years, but fewer than a hundred have been found from their time. That they were spent as money here isn’t known.',
			source: 'Bollók, A Century of Gold',
			url: 'https://real.mtak.hu/138885/1/A%20Century%20of%20Gold.pdf'
		}
	],
	'h:Kazakh Khanate': [
		{
			from: 1468,
			to: 1599,
			text: 'In 1509 a traveller saw people of the steppe bring sheep, horses, camels and furs to the town of Sighnaq, to sell or exchange for the towns’ goods. No money of their own is known.',
			source: 'Ibn Ruzbihan, Mihman-nama-yi Bukhara',
			url: 'https://www.vostlit.info/Texts/rus7/Isfachani/text3.phtml'
		}
	],
	'h:Satavahana Dynasty': [
		{ from: 1, to: 124, ...LEAD },
		{ from: 197, to: 223, ...LEAD }
	],
	'h:Indus Valley Civilization': [
		{
			from: -2999,
			to: -1700,
			text: 'No money is known. Goods were weighed by an accurate standard.',
			source: 'Harappa.com, How did Harappans measure value?',
			url: 'https://www.harappa.com/answers/how-did-harappans-measure-value'
		}
	],
	'h:Kingdom of Kush': [
		{
			// Of Meroe's kings
			from: -299,
			to: 346,
			text: 'It struck no coins, though Axum beside it did. How people paid isn’t known.',
			source: 'Hellenistic History and Culture, ch. 2',
			url: 'https://publishing.cdlib.org/ucpressebooks/view?docId=ft0000035f&doc.view=content&chunk.id=ch2&toc.depth=1&anchor.id=0&brand=eschol'
		}
	],
	'h:Vakataka Kingdom': [
		{
			from: 260,
			to: 554,
			text: 'It is disputed whether it struck any coins: only a few, of copper, have been linked to it.',
			source: 'The Myth of the Vākāṭaka Coins',
			url: 'https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_journals_2442850568'
		}
	],
	'h:Kamarupa Kingdom': [
		{
			from: 353,
			to: 1138,
			text: 'Land was valued in rice, and money was little used in Assam before the 15th century. A few copper coins are thought to be of two kings of the 9th.',
			...WICKS
		}
	],
	// Then gold by weight (ALSO)
	'h:Tibetan Empire': [{ from: 623, to: 639, ...TIBET }],
	'h:Tibetans': [{ from: 850, to: 999, ...TIBET }],
	'h:Khmer Empire': [
		// Gold and silver from 889, by the first dated fines in them
		{
			from: 802,
			to: 888,
			text: 'Few coins have been found at Angkor’s sites, and it isn’t known that they were money there. Most was paid for in kind.',
			source: 'Hendrickson and others (2025)',
			url: 'https://link.springer.com/article/10.1007/s41826-025-00108-z'
		}
	],
	'h:Inca Empire': [
		{
			from: 1440,
			to: 1532,
			text: 'No money in general use is known: the state took its taxes in labour.',
			source: 'Labor and Power in the Incan Economy, University of Michigan',
			url: 'https://sites.lsa.umich.edu/mje/2022/12/19/labor-and-power-in-the-incan-economy/'
		}
	],
	'h:Haudenosaunee': [
		{
			from: 1450,
			to: 1782,
			text: 'Wampum recorded councils and agreements here. Its use as money was the colonists’.',
			source: 'EBSCO, Wampum',
			url: 'https://www.ebsco.com/research-starters/social-sciences-and-humanities/wampum'
		}
	],
	'h:First Bulgarian Empire': [
		{
			from: 682,
			to: 899,
			text: 'It struck no coins of its own. Little coined money was used, which limited trade between town and country.',
			source: 'Browning, Byzantium and Bulgaria, ch. 6',
			url: 'https://macedonia.kroraina.com/en/rbbb/rbbb_1_6.htm'
		}
	],
	'h:Kimek-Kipchak confederation': [
		{
			from: 750,
			to: 1102,
			text: 'Hardly any money seems to have been used on the steppe. Very few graves there hold coins.',
			source: 'Fedorov-Davydov, Кочевники Восточной Европы',
			url: 'https://historylib.org/historybooks/German-Alekseevich-Fedorov-Davydov_Kochevniki-Vostochnoy-Evropy-pod-vlastyu-zolotoordynskikh-khanov/18'
		},
		{
			from: 1103,
			to: 1235,
			text: 'Very few graves of the steppe hold coins. In 1103 a captured khan offered Rus gold, silver, horses and livestock as ransom. What the Kipchaks paid each other with isn’t known.',
			source: 'Fedorov-Davydov, Кочевники Восточной Европы; Primary Chronicle, 1103',
			url: 'https://historylib.org/historybooks/German-Alekseevich-Fedorov-Davydov_Kochevniki-Vostochnoy-Evropy-pod-vlastyu-zolotoordynskikh-khanov/18'
		}
	],
	'h:Xiongnu': [
		{
			from: 106,
			to: 153,
			text: 'Some of the Xiongnu fled west after their defeat in 91. What they paid each other with isn’t known.',
			source: 'Miller, Xiongnu: The World’s First Nomadic Empire, pp. 223–224',
			url: 'https://global.oup.com/academic/product/xiongnu-9780190083694'
		}
	],
	'h:Wusun': [
		{
			from: -169,
			to: 22,
			text: 'The rich here owned thousands of horses, and the king sent a thousand to the Han court as a bride-gift. What people paid each other with isn’t known.',
			source: 'Han shu, ch. 96B (in Chinese)',
			url: 'https://zh.wikisource.org/wiki/漢書_(維基文庫點校本)/卷096下'
		}
	],
	'h:Four Oirats': [
		{
			from: 1402,
			to: 1474,
			text: 'The Oirats sent horses to the Ming court as tribute. What they paid each other with isn’t known.',
			source: 'Ming shi, ch. 328 (in Chinese)',
			url: 'https://zh.wikisource.org/wiki/明史_(維基文庫點校本)/卷328'
		}
	],
	'h:Ethiopian Empire': [
		{
			from: 1272,
			to: 1519,
			text: 'Most people traded sheep, cattle and grain for goods. In some Muslim lands on its border, iron needles served as money.',
			source: 'National Museum of Ethiopia guide, after al-Umari, 14th century',
			url: 'https://www.soleb.com/pdf/addis-ababa/addis-ababa-english.pdf'
		}
	],
	'h:Nogai Horde': [
		// Sheep between (ALSO)
		{ from: 1450, to: 1499, ...NOGAI },
		{ from: 1635, to: 1737, ...NOGAI }
	],
	'h:Funj Sultanate': [
		{
			from: 1507,
			to: 1698,
			text: 'Its markets rarely used coins before the 18th century.',
			source: 'Wikipedia, Funj Sultanate',
			url: 'https://en.wikipedia.org/wiki/Funj_Sultanate'
		}
	]
};

/** Drawn otherwise in some years: today's borders have the berm, so the dirham isn't dotted over the whole. */
export const LEFT_OUT: Record<CurrencyId, [ShapeRef, from: Year, to: Year | null][]> = {
	// Babylonia's later borders stood in for Sumer's and Akkad's, which are drawn themselves (ALSO)
	'X-XBS': [['h:Babylonia', -2599, -1800]],
	// Without coins: abolished in 221 and restored under Emperor Ming, from 226; none in the north until 495
	// The Tang's last borders stood in for the kingdoms after them, which are drawn themselves (ALSO)
	'X-CNW': [
		['h:Cao Wei', 221, 226],
		['h:Northern Wei', 386, 494],
		['h:Tang Dynasty', 911, 959]
	],
	'X-IEB': [['t:GB', 600, 1500]],
	// Drawn by the colonies of the time (ALSO)
	'X-GBP-ZA': [['t:ZA', 1826, 1885]],
	'X-ZAR': [
		['r:ZA-WC', 1782, 1825],
		['r:ZA-NC', 1782, 1825],
		['r:ZA-EC', 1782, 1825]
	],
	'X-INC': [
		['r:IN-GJ', 843, 939],
		['r:IN-GJ', 947, 1249]
	],
	// Drawn by the empire's borders (ALSO)
	'X-XRN': [
		['t:IT', 395, null],
		['t:TR', 395, null]
	],
	// Drawn by the states of the time (ALSO)
	'X-INA': (['BD', 'IN', 'NP', 'PK'] as const).map((c): [ShapeRef, Year, null] => [
		`t:${c}`,
		-599,
		null
	]),
	'X-XAR': [
		['t:GR', -545, -337],
		['t:GR', -322, -315],
		['t:GR', -300, -145]
	],
	'X-XGA': [
		['t:GR', -579, -337],
		['t:GR', -322, null]
	],
	'X-XGK': [
		['t:GR', -569, -337],
		['t:GR', -322, -315],
		['t:GR', -300, null]
	],
	'X-XOX': [['t:GR', -749, null]],
	'X-XRB': [['t:IT', -453, null]],
	'X-GBB': [
		['t:GB', 945, null],
		// Under Hywel Dda and his sons they were Deheubarth's
		['h:Kingdom of Gwynedd', 945, 959],
		['h:Kingdom of Powys', 947, 959]
	],
	'X-GBK': [['t:GB', 1124, null]],
	'X-IRO': [['t:IR', 224, 643]], // as the empire fell, over today's Iran
	// No borders are known before 600 BCE; then by the states of the time (ALSO)
	'X-INX': (['IN', 'PK'] as const).map((c) => [`t:${c}`, -599, null]),
	'X-XIS': (['AF', 'IN', 'PK'] as const).map((c) => [`t:${c}`, -57, null]),
	'X-XWS': (['IN', 'PK'] as const).map((c) => [`t:${c}`, 43, null]),
	'X-XTT': (['AF', 'IR', 'TJ', 'TM', 'UZ'] as const).map((c) => [`t:${c}`, 1392, null]),
	// Today's Uzbekistan until the khanate's borders are known
	'X-XSH': (['AF', 'TJ', 'TM', 'UZ'] as const).map((c) => [
		`t:${c}`,
		c === 'UZ' ? 1516 : 1507,
		null
	]),
	'X-NVD': [['t:RU', 1420, null]],
	// The last borders of an undivided state stood in for its parts, which are drawn themselves (ALSO)
	'X-XGH': [['h:Golden Horde', 1363, 1384]],
	'X-INK': [['h:Kushan Empire', 238, 346]],
	// West Bengal by the states of the time, where they are known
	'X-INW': [
		['r:IN-WB', 850, 1235],
		['r:IN-WB', 1344, 1533]
	],
	'X-XKH': [['t:LK', 853, null]],
	'X-CNO': [['t:CN', -335, null]],
	'X-AFB': (['AF', 'TJ', 'UZ'] as const).map((c) => [`t:${c}`, -246, null]),
	'X-PKJ': [['t:PK', 1031, null]],
	'X-XEE': [['t:GB', 620, null]],
	'X-XSC': (['GB', 'NL', 'DK'] as const).map((c) => [`t:${c}`, 675, null]),
	'X-XIG': (['AF', 'IN', 'PK'] as const).map((c) => [`t:${c}`, -125, null]),
	'X-INZ': [['t:IN', 550, null]],
	'X-KRC': (['KP', 'KR'] as const).map((c) => [`t:${c}`, 244, null]),
	'X-MMP': [['t:MM', 500, null]],
	'X-YEH': [['t:YE', 1, null]],
	'X-YES': [['t:YE', -324, null]],
	'X-YER': [['t:YE', 1236, null]],
	'X-MMA': [['t:MM', 1500, null]],
	'X-CNS': [['t:CN', -1041, null]],
	'X-THC': [['t:TH', 1300, null]],
	'X-JPK': [['t:JP', 708, null]],
	'X-XAL': (['GR', 'TR', 'SY', 'IQ', 'IR', 'EG'] as const).map((c) => [`t:${c}`, -334, null]),
	'X-TDT': [['t:TD', 1811, null]],
	'X-NGK': (['NG', 'TD'] as const).map((c) => [`t:${c}`, 1337, null]),
	'X-INU': [['t:IN', 1015, null]],
	'X-UAC': [['t:UA', 1441, null]],
	'X-XYU': (['AF', 'TJ', 'UZ'] as const).map((c) => [`t:${c}`, -126, null]),
	'X-MYC': [['t:MY', 1456, null]],
	'X-IDS': [['t:ID', 1416, null]],
	'X-IDM': [['t:ID', 1530, null]],
	'X-IDC': [['t:ID', 1615, null]],
	'X-PHK': [['t:PH', 1761, null]],
	'X-KHM': [['t:KH', 1595, null]],
	'X-KHT': [['t:KH', 1847, null]],
	'X-XEK': (['CN', 'KG', 'KZ'] as const).map((c) => [`t:${c}`, 1046, null]),
	'X-INR': (['IN', 'PK'] as const).map((c) => [`t:${c}`, 855, null]),
	'X-CNV': [['t:CN', -549, null]],
	'X-CND': [['t:CN', -399, null]],
	'X-CNI': [['t:CN', 1001, null]],
	'X-XAN': (['IQ', 'SY'] as const).map((c) => [`t:${c}`, -1349, null]),
	'X-XAB': (['IQ', 'SY'] as const).map((c) => [`t:${c}`, -834, null]),
	'X-GBY': [['t:GB', 791, null]],
	'X-YED': (['YE', 'OM'] as const).map((c) => [`t:${c}`, -299, null]),
	'X-MYT': [['t:MY', 1402, null]],
	'X-XAS': (['IQ', 'SY'] as const).map((c) => [`t:${c}`, -802, null]),
	'X-XMD': [
		['t:KZ', 1271, null],
		['t:KG', 1294, null],
		['t:UZ', 1294, null]
	],
	'X-XBD': (['MN', 'CN'] as const).map((c) => [`t:${c}`, 1571, null]),
	'X-XSB': [['t:RU', 1429, null]],
	'X-XKS': [['t:KZ', 1700, null]],
	'X-KGK': [['t:KG', 1856, null]],
	'X-XYP': [['t:CN', 1635, null]],
	'X-XZD': [['t:CN', 1723, null]],
	'X-XDF': [['t:SD', 1793, null]],
	'X-XBR': (['ET', 'ER'] as const).map((c) => [`t:${c}`, 1, null]),
	'X-XGZ': [['t:MM', 1512, null]],
	'X-XKB': (['KG', 'KZ', 'TJ', 'UZ'] as const).map((c) => [`t:${c}`, 1318, null]),
	'X-XBA': (['CN', 'KZ', 'MN', 'UZ'] as const).map((c) => [`t:${c}`, 1218, null]),
	'X-DEO': [['t:DE', 962, null]],
	'X-XRG': [['t:DE', 1354, null]],
	'X-DEI': (['AT', 'CZ', 'DE'] as const).map((c) => [`t:${c}`, 1566, null]),
	'X-DEN': [['t:DE', 1667, 1750]],
	'X-DES': [['t:DE', 1690, 1750]],
	'X-ATP': [['t:AT', 1352, null]],
	'X-IDG': [['t:ID', 1602, 1799]],
	'X-BRS': [['h:Empire of Brazil', 1747, 1821]],
	'X-XTB': [['r:CN-XZ', 1763, 1793]],
	'X-MXC': (['BZ', 'GT'] as const).map((c) => [`t:${c}`, 600, 1546]),
	INR: [['h:British Raj', 1835, 1858]],
	'X-XMA': (['ID', 'MY'] as const).map((c) => [`t:${c}`, 800, null]),
	'X-ETS': [['r:ET-AM', 1520, 1799]],
	CAD: [['t:CA', 1858, 1870]],
	MAD: [['t:EH', 2012, null]],
	'X-MBV': [[`r:${RUPERTS_LAND}`, 1871, null]]
};

/** Countries on a currency's list that its area leaves out: Serbia's dinar went on beside the euro. */
export const NOT_DRAWN: Record<CurrencyId, string[]> = { EUR: ['CS'] };

/** States that stand for a code for one currency only: the dinar was the West Bank's, not Gaza's. */
export const CODES_FOR: Record<CurrencyId, Record<string, StateCode[]>> = {
	JOD: { PS: [6631] }
};

/**
 * Used somewhere within the borders, not all over them: occupation money, whose fronts moved, and
 * the Made Beaver, a fur company's. A list names the only countries of which that is true: by
 * territory, for today's borders, or by shape (`c:346`), for those of 1886–2011.
 */
export const SOMEWHERE_IN: Record<CurrencyId, true | string[]> = {
	// R-171: only where the Nationalist government, and the Việt Minh, held the land.
	'X-CNE': true,
	'X-VNT': true,
	YUR: ['c:346'], // Bosnia and Herzegovina: its Serb-held areas (NOTES)
	'X-YUO': ['c:346'],
	YUM: ['c:346'],
	HRD: ['c:346'], // its Croat-held areas
	HRK: ['c:346'],
	JOD: ['PS'],
	MAD: ['EH'], // Western Sahara: the part Morocco holds
	'X-ITJ': true, // Fiume, a town
	'X-INX': true, // before 600 BCE: the texts don't say how far counting in cows went (R-181)
	'X-DEY': true, // the old Saxons' borders aren't those of today's states
	'X-IDJ': true,
	'X-MBV': true,
	'X-GBV': true, // inside prisons only (R-191)
	'X-PTT': true,
	'X-GBT': true, // at some employers only
	'X-USR': true,
	'X-USP': true,
	// Portugal held little of the inland, and cowries went beside sterling, marks and gold dust (Chalmers 1893,
	// pp. 212–217; the user, 2026-12-26)
	'X-AOM': true,
	'X-MZR': true,
	'X-NGC': true,
	'X-MYJ': true,
	'X-SNG': true, // cloth, beside coin and millet
	'X-UGC': true, // cowries, by today's borders
	'X-USW': true, // wampum, beside other money
	'X-MXQ': true,
	'X-MXH': true,
	'X-BOC': true,
	'X-PYH': true,
	'X-CLT': true,
	'X-COT': true,
	'X-BBS': true,
	'X-AGS': true,
	'X-USB': true, // R-136: goods, beside other money
	'X-ECQ': true,
	'X-COQ': true,
	'X-MAI': true,
	// Debts to the merchants were paid in it along the coast, beside bills and a little coin ("Newfoundland's cod"
	// in docs/research/m0-data-sources.md)
	'X-NFC': true,
	'X-USK': true,
	'X-USL': true,
	'X-USY': true,
	'X-VER': true,
	'X-BRA': true,
	'X-BRP': true,
	'X-USH': true,
	'X-USS': true,
	'X-USM': true,
	'X-USF': true,
	'X-BRK': true,
	'X-XSD': true, // the Spanish dollar, beside local money
	'X-XOP': true
};

/** Today's borders to use for a state of the past in years for which no border file has it. */
export const STANDS_FOR: Record<string, ShapeRef> = {
	'X-BAB': 't:IQ',
	'X-BYZ': 't:TR',
	'X-ROM': 't:IT',
	'X-TIB': 'r:CN-XZ'
};

/**
 * The islands of the Netherlands Antilles, which ended in 2010: CLDR has their guilder only from
 * then, under each island's new code. It is the guilder CLDR has in Aruba from 1940 (X-CWG, the
 * guilder before it, lists all four), so theirs starts there too.
 */
export const ANTILLES = ['BQ', 'CW', 'SX'];

/**
 * CShapes states drawn, in these years, in their borders of a later one: `as`. It gives Mauritania the
 * land between 26° and 27°40' N until the convention of 27 November 1912, but France had already
 * recognised Spain's “pleine liberté d'action” there by article 6 of the convention of 3 October 1904
 * (quoted in the ICJ's Western Sahara opinion of 1975). South of 26° the border is that of 27 June 1900.
 */
export const REDRAWN: { code: number; from: Year; to: Year; as: Year }[] = [
	{ code: 435, from: 1905, to: 1912, as: 1913 },
	{ code: 610, from: 1905, to: 1912, as: 1913 }
];

/** Of the parts in `REGIONS`, islands: today's borders are those of the time. */
export const UNCHANGED: ReadonlySet<string> = new Set(['CA-PE', 'US-HI']);
