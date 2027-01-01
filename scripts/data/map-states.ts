/**
 * The states before 1886 whose money each currency was, by their names in Cliopatria 0.2.2, and the
 * colonies of map-colonies.ts by theirs
 * (docs/spec.md §4.6). A state colours the map in the years that both it and the currency last.
 *
 * Named one by one, never by where a place lay: a town's or colony's money would otherwise take
 * the empire around it (the New York pound, all of Britain's). A currency not here is shown by
 * today's borders, as approximate. `pnpm data:map` stops at a name that Cliopatria doesn't have
 * in the currency's years.
 */
import type { CurrencyId } from '../../src/lib/domain/types.js';

const ENGLAND = ['Kingdom of England', 'Commonwealth of England'];
const FRANCE = [
	'Kingdom of France',
	'French First Republic',
	'French Directory',
	'French Consulate',
	'First French Empire',
	'Bourbon Kingdom of France',
	'French Second Republic',
	'Second French Empire',
	'French Third Republic'
];
const SPAIN = ['Crown of Castile', 'Kingdom of Spain', 'First Spanish Republic'];
const NETHERLANDS = [
	'Union of Utrecht',
	'Dutch Republic',
	'Batavian Republic',
	'Sovereign Principality of the United Netherlands',
	'Netherlands'
];
const AUSTRIA = ['Habsburg Monarchy', 'Austrian Empire', 'Austria-Hungary'];
const RUSSIA = ['Tsardom of Russia', 'Russian Empire'];
const COLOMBIA = [
	'New Granada',
	'Gran Colombia',
	'Republic of New Granada',
	'Granadine Confederation',
	'United States of Colombia',
	'Republic of Colombia'
];
const ARGENTINA = [
	'Río de la Plata',
	'Argentine Confederation',
	'State of Buenos Aires',
	'Argentine Republic'
];
const PERU = ['Republic of Peru', 'Peru-Bolivian Confederation'];
const BOLIVIA = ['Bolivia', 'Peru-Bolivian Confederation'];
const VENEZUELA = ['Venezuela'];
const JAPAN = ['Tokugawa Shogunate', 'Empire of Japan'];
const EGYPT_OLD = [
	'Early Dynastic Period of Egypt',
	'Old Kingdom of Egypt',
	'Middle Kingdom of Egypt'
];
const DELHI = [
	'Mamluk Dynasty',
	'Khalji Dynasty',
	'Tughlaq Dynasty',
	'Sayyid Dynasty',
	'Lodi Dynasty'
];
const HAITI = ['Republic of Haiti', 'Second Empire of Haiti'];
const SWEDEN = ['Kingdom of Sweden', 'Swedish Empire'];
const NORWAY = ['United Kingdoms of Sweden and Norway'];
const DENMARK = ['Kingdom of Denmark', 'Denmark-Norway', 'Denmark'];
const GREECE = ['First Hellenic Republic', 'Kingdom of Greece'];
const ITALY = ['Kingdom of Italy'];
const PORTUGAL = ['Kingdom of Portugal'];

/**
 * States whose borders stand in for a place that had none of its own that year: a province of an
 * empire, by the state it had been. Only ever dotted, never as the state whose money it was.
 */
export const BORDERS_OF: Record<CurrencyId, string[]> = {
	// Roman Egypt, by the kingdom it was made from in 30 BCE.
	'X-EGR': ['Ptolemaic Kingdom'],
	EGP: ['Khedivate of Egypt'],
	// The Welsh kingdoms, for 1094–98, when the source has the Normans over all of Wales.
	'X-GBB': ['Kingdom of Gwynedd', 'Kingdom of Powys']
};

export const STATES: Record<CurrencyId, string[]> = {
	// Europe
	GBP: [...ENGLAND, 'Kingdom of Great Britain', 'United Kingdom'],
	'X-XEP': [
		'Kingdom of Mercia',
		'Kingdom of East Anglia',
		'Kingdom of Wessex',
		'Kingdom of England',
		'Norman England',
		'Kingdom of England'
	],
	'X-GBS': ['Kingdom of Alba', 'Kingdom of Scotland'],
	'X-XLT': FRANCE.slice(0, 2),
	'X-XLP': FRANCE.slice(0, 1),
	'X-FRA': FRANCE.slice(0, 3),
	'X-FRM': ['French Directory'],
	'X-FRR': FRANCE.slice(1),
	'X-XFD': ['Kingdom of the Franks', 'Kingdom of Neustria', 'West Franks', 'East Franks'],
	'X-XMS': ['Kingdom of the Franks'],
	ESP: SPAIN.slice(1),
	'X-ESE': SPAIN.slice(1, 2),
	'X-ESR': SPAIN.slice(0, 2),
	'X-ESM': ['Crown of Castile'],
	'X-ESN': ['Kingdom of Navarre'],
	'X-XVT': ['Visigothic Kingdom'],
	'X-PTR': PORTUGAL,
	'X-PTL': PORTUGAL,
	NLG: NETHERLANDS,
	'X-NLL': NETHERLANDS.slice(0, 2),
	'X-BEB': ['County of Brabant'],
	'X-BEG': ['County of Flanders'],
	BEF: ['Kingdom of Belgium'],
	CHF: ['Helvetic Republic', 'Swiss Confederation'],
	'X-AHG': AUSTRIA,
	'X-ATT': AUSTRIA,
	'X-HUD': ['Kingdom of Hungary'],
	'X-HUA': ['Kingdom of Hungary'],
	'X-NOP': ['Old Kingdom of Norway'],
	'X-CZG': ['Kingdom of Bohemia'],
	'X-DET': ['Kingdom of Prussia'],
	'X-DEG': ['German Empire'],
	DKK: ['Denmark'],
	'X-DKR': DENMARK.slice(1),
	'X-DKC': ['Denmark-Norway'],
	'X-DKM': DENMARK.slice(0, 2),
	SEK: ['United Kingdoms of Sweden and Norway'],
	NOK: NORWAY,
	'X-NOR': NORWAY,
	'X-SED': SWEDEN,
	'X-SEM': ['Kingdom of Sweden'],
	'X-PLO': ['House of Jagiellon', 'Polish-Lithuanian Commonwealth', 'Duchy of Warsaw'],
	'X-PLK': ['Kingdom of Poland'],
	'X-PLT': ['Teutonic Order'],
	'X-RUE': RUSSIA,
	'X-RUA': ['Russian Empire'],
	'X-RUM': ['Grand Principality of Moscow', 'Tsardom of Russia'],
	'X-RUG': ["Kievan Rus'", 'Novgorod Republic'],
	'X-RUK': ["Kievan Rus'", 'Principality of Kiev'],
	'X-ROE': ['United Principalities of Moldavia and Wallachia', 'Kingdom of Romania'],
	'X-ROW': ['Principality of Wallachia', 'United Principalities of Moldavia and Wallachia'],
	'X-RSM': ['Kingdom of Serbia', 'Serbian Empire', 'Moravian Serbia', 'Serbian Despots'],
	'X-RSN': ['Principality of Serbia', 'Kingdom of Serbia'],
	BGO: ['Principality of Bulgaria'],
	'X-GRP': ['First Hellenic Republic'],
	'X-GRR': GREECE,
	'X-XRP': ['Republic of Ragusa'],
	// Italy
	ITL: ITALY,
	'X-XVD': ['Republic of Venice'],
	'X-XVL': ['Republic of Venice'],
	'X-XFF': ['Republic of Florence'],
	'X-XFL': ['Republic of Florence', 'Grand Duchy of Tuscany'],
	'X-ITA': ['Duchy of Parma and Piacenza'],
	'X-ITC': ['Duchy of Modena and Reggio'],
	'X-ITD': ['Kingdom of Sardinia'],
	'X-ITS': ['Kingdom of Sardinia'],
	'X-ITG': ['Republic of Genoa'],
	'X-ITH': ['Papal States'],
	'X-ITR': ['Papal States'],
	'X-ITK': ['Kingdom of Italy (Napoleonic)'],
	'X-ITM': ['Duchy of Milan'],
	'X-ITN': ['Kingdom of Naples', 'Kingdom of the Two Sicilies'],
	'X-ITP': ['Republic of Pisa'],
	// The ancient Mediterranean and Near East
	'X-XRD': ['Roman Republic', 'Roman Empire'],
	'X-XRS': ['Roman Empire', 'Western Roman Empire', 'Eastern Roman Empire', 'Byzantine Empire'],
	'X-XBH': ['Byzantine Empire'],
	'X-XBT': ['Byzantine Empire'],
	'X-TNC': ['Carthage'],
	'X-XLY': ['Lydia'],
	'X-XLS': ['Lydia'],
	'X-XPD': ['Achaemenid Empire'],
	'X-XPS': ['Achaemenid Empire'],
	'X-XSE': ['Seleucid Empire'],
	'X-XPA': ['Parthian Empire'],
	'X-XSN': ['Sasanian Empire'],
	'X-EGD': ['Ptolemaic Kingdom'],
	'X-EGB': [...EGYPT_OLD, 'New Kingdom of Egypt'],
	'X-EGG': EGYPT_OLD,
	'X-XBS': ['Babylonia', 'Neo-Babylonian Empire'],
	'X-AMT': ['Armenian Kingdom of Cilicia'],
	'X-XTA': ['Empire of Trebizond'],
	'X-XCB': ['Kingdom of Jerusalem'],
	// The Islamic world
	'X-XUD': ['Umayyad Caliphate'],
	'X-XDH': ['Umayyad Caliphate'],
	'X-XAD': ['Abbasid Caliphate'],
	'X-XAH': ['Abbasid Caliphate'],
	'X-EGF': ['Fatimid Caliphate'],
	'X-EGM': ['Ayyubid Sultanate', 'Mamluk Sultanate'],
	'X-EGA': ['Mamluk Sultanate'],
	'X-EGQ': ['Muhammad Ali Dynasty', 'Khedivate of Egypt'],
	'X-XAM': ['Almoravid Dynasty'],
	'X-XAK': ['Almohad Caliphate'],
	'X-TNR': ['Beylik of Tunis'],
	'X-OTA': ['Ottoman Empire'],
	'X-OTK': ['Ottoman Empire'],
	'X-OTL': ['Ottoman Empire'],
	'X-XGH': ['Golden Horde'],
	'X-XHF': ['Hafsid Dynasty', 'Marinid Sultanate'],
	'X-XCO': ['Emirate of Córdoba', 'Caliphate of Córdoba'],
	'X-XNB': ['Nabataeans'],
	'X-XMK': ['Macedonian Empire'],
	'X-XIK': ['Ilkhanate'],
	'X-IRT': ['Safavid Dynasty', 'Afsharid Iran', 'Zand Dynasty', 'Qajar Dynasty'],
	'X-IRQ': ['Qajar Dynasty'],
	'X-UZB': ['Khanate of Bukhara', 'Emirate of Bukhara'],
	'X-UZQ': ['Khanate of Kokand'],
	'X-UZV': ['Khanate of Khiva'],
	'X-AFR': ['Durrani Empire', 'Emirate of Afghanistan'],
	'X-AFS': ['Turk Shahis'],
	// South and South-East Asia
	'X-INK': ['Kushan Empire'],
	'X-ING': ['Gupta Empire'],
	'X-INV': ['Gurjara-Pratihara Dynasty'],
	'X-INT': DELHI,
	'X-INM': ['Mughal Empire'],
	'X-INY': ['Vijayanagara Empire'],
	'X-BDT': ['Sultanate of Bengal', 'Hussain Shahi Dynasty'],
	INR: ['British Raj'],
	'X-LKR': ['Dutch Ceylon', 'British Ceylon'],
	'X-NPM': ['Kathmandu', 'Gorkha Kingdom', 'Kingdom of Nepal'],
	'X-MMS': ['Konbaung Dynasty', 'Burma'],
	'X-THS': ['Ayutthaya Kingdom', 'Thonburi Kingdom', 'Rattanakosin Kingdom'],
	'X-NIG': ['Dutch East Indies'],
	'X-VNQ': ['Nguyễn Dynasty'],
	'X-ICP': ['French Indochina'],
	// East Asia
	'X-CNH': ['Southern Song'],
	'X-CNZ': ['Yuan Dynasty'],
	'X-CNP': ['Ming Dynasty'],
	'X-CNL': ['Qing Dynasty'],
	'X-CNK': ['Qing Dynasty'],
	'X-CNT': ['Qing Dynasty'],
	'X-JPC': ['Ashikaga Shogunate', 'Warring States Japan', ...JAPAN],
	'X-JPM': JAPAN.slice(0, 1),
	'X-JPR': JAPAN,
	'X-JPS': JAPAN.slice(0, 1),
	JPY: JAPAN.slice(1),
	'X-KRJ': ['Joseon'],
	// Africa
	'X-ETA': ['Kingdom of Axum'],
	'X-AOZ': ['Kingdom of Kongo'],
	'X-MLC': ['Mali Empire', 'Songhai Empire'],
	'X-ZAT': ['South African Republic'],
	'X-LRL': ['Republic of Liberia'],
	'X-TZS': ['Sultanate of Zanzibar'],
	// The Americas and the Pacific
	USD: ['United States of America'],
	'X-USC': ['United States of America'],
	'X-USN': ['United States of America'],
	'X-XCD': ['Confederate States of America'],
	'X-TXD': ['Republic of Texas'],
	'X-HIP': ["Kingdom of Hawaï'i"],
	'X-XCA': ['United Provinces of Central America'],
	ARM: ARGENTINA.slice(3),
	'X-ARC': ARGENTINA.slice(2, 3),
	'X-ARE': ARGENTINA,
	BOL: BOLIVIA.slice(0, 1),
	'X-BOS': BOLIVIA,
	'X-BRS': ['Empire of Brazil'],
	'X-CLS': ['Republic of Chile'],
	COP: COLOMBIA,
	'X-COR': COLOMBIA.slice(0, 3),
	'X-CRP': ['Republic of Costa Rica'],
	'X-CRR': ['Republic of Costa Rica'],
	'X-DOR': ['Dominican Republic'],
	'X-DOS': ['Dominican Republic'],
	'X-DOT': ['Dominican Republic'],
	ECS: ['Republic of Ecuador'],
	'X-ECP': ['Republic of Ecuador'],
	'X-GTP': ['Guatemala'],
	'X-HNP': ['Honduras'],
	'X-HNR': ['Honduras'],
	HTG: HAITI.slice(0, 1),
	'X-HTA': HAITI,
	'X-HTB': HAITI.slice(0, 1),
	'X-NIP': ['Republic of Nicaragua'],
	'X-PEB': PERU.slice(0, 1),
	'X-PEI': PERU.slice(0, 1),
	'X-PEP': PERU,
	PES: PERU.slice(0, 1),
	'X-PYP': ['Paraguay'],
	'X-SVO': ['Republic of El Salvador'],
	'X-SVR': ['Republic of El Salvador'],
	'X-UYN': ['Oriental Republic of Uruguay'],
	VEB: VENEZUELA,
	'X-VEP': VENEZUELA,
	'X-VEV': VENEZUELA,
	// The colonies that became the United States (map-colonies.ts)
	'X-CTC': ['Connecticut'],
	'X-DEC': ['Delaware'],
	'X-GAC': ['Georgia (America)'],
	'X-MAC': ['Massachusetts'],
	'X-MDC': ['Maryland'],
	'X-MDT': ['Maryland'],
	'X-NCC': ['North Carolina'],
	'X-NHC': ['New Hampshire'],
	'X-NJC': ['New Jersey'],
	'X-NYC': ['New York'],
	'X-PAC': ['Pennsylvania'],
	'X-RIC': ['Rhode Island'],
	'X-SCC': ['South Carolina'],
	'X-VAC': ['Virginia'],
	'X-VAT': ['Virginia'],
	// States of their time, not today's countries
	'X-CNW': [
		'Han Dynasty',
		'Xin Dynasty',
		'Cao Wei',
		'Western Jin',
		'Northern Wei',
		// The south went on casting coins, from the four-zhu of 430 to the six-zhu of 579
		'Liu Song Dynasty',
		'Southern Qi',
		'Liang Dynasty',
		'Chen Dynasty',
		'Sui Dynasty',
		'Tang Dynasty',
		'Northern Song',
		'Southern Song',
		'Yuan Dynasty',
		'Ming Dynasty',
		'Qing Dynasty'
	],
	'X-XSD': ['Crown of Castile', 'Kingdom of Spain', 'Spanish Empire'],
	'X-SER': ['Kingdom of Sweden'],
	'X-MAM': ['Sharifian Empire'],
	'X-MAR': ['Sharifian Empire'],
	'X-ARF': ['Argentine Confederation', 'Argentine Republic'],
	MXP: [
		'First Mexican Empire',
		'Federated Republic of Mexico',
		'Centralist Republic of Mexico',
		'Second Federal Republic of Mexico',
		'Second Mexican Empire',
		'Mexico'
	],
	// Wampum: New England, New Netherland and New York
	'X-USW': ['Massachusetts', 'Connecticut', 'Rhode Island', 'New Netherland', 'New York']
};
