/**
 * Finds the currencies named in running text, so each can open its details: codes ("GHS"), full
 * names ("Swiss francs", "US dollar"), and the few words and abbreviations that can only mean
 * one currency ("forint", "DM"). A name several currencies share ("Argentine peso", "Brazilian
 * cruzeiro") is left alone, unless the text is known to be about one of them.
 */
import { displayCode, normalize, type CurrencyIndex } from '#lib/data/catalog.js';
import type { CurrencyId } from '#lib/domain/types.js';
import { NAME_YEARS, yearOf } from '#lib/domain/period.js';

export interface TextPart {
	text: string;
	/** The currency this part names. */
	id?: CurrencyId;
}

/** Names in common use that the catalog doesn't have as a currency's name or article title. */
const NAMES: Record<CurrencyId, string[]> = {
	USD: [
		'American dollar',
		'American silver dollar',
		'US silver dollar',
		'United States silver dollar'
	],
	'X-RUA': ['assignat ruble', 'assignation ruble'],
	GBP: ['English pound', 'English pound sterling'],
	// The full unit, of which the later Persian siglos was half.
	'X-XLS': ['Lydian siglos', 'Lydian silver'],
	// What the Parthian drachm's design came from (R-182): the coins of Tarsus.
	'X-XCI': ['Achaemenid satrapal coinage', 'satrapal coinage'],
	// The coins two weight standards are named for (R-184). “Phoenician weight, also known as Ptolemaic
	// weight” (Wikipedia, “Ptolemaic coinage”): a drachm of 3.55 g.
	'X-XAR': [
		'Attic standard',
		'Attic weight',
		'Attic weight standard',
		'Attic drachma',
		'Attic drachmae',
		'Attic obol',
		'Attic tetradrachm'
	],
	'X-EGD': [
		'Phoenician standard',
		'Phoenician weight',
		'Phoenician weight standard',
		'Ptolemaic standard',
		'Ptolemaic weight'
	],
	MXP: ['Mexico dollar', 'Mexican silver dollar', 'Mexican silver peso'],
	// The peso of 8 soles, Bolivia's silver coin before the boliviano.
	'X-BOS': ['Bolivian silver peso'],
	COP: ['Colombian silver dollar'],
	'X-DOS': ['Dominican silver dollar'],
	LUF: ['Luxembourgish franc'],
	'X-ITM': ['Milanese scudo'],
	'X-MMJ': ['Japanese rupee'],
	'X-NLL': ['Lyon dollar'],
	'X-PHJ': ['Japanese peso'],
	'X-IDJ': ['Japanese gulden'],
	// Murat's, which the Two Sicilies' ducat replaced.
	'X-ITQ': ['Napoleonic lira'],
	'X-XFF': ['Florentine fiorino'],
	'X-XOP': ['Japanese pound', 'Oceanian pound'],
	CNY: ['renminbi'],
	DEM: ['Deutsche Mark', 'Deutschmark', 'D-Mark'],
	XEU: ['European Currency Unit'],
	'X-DEG': ['goldmark'],
	'X-DER': ['Reichsmark'],
	// Other forms of a catalog name, as the articles write them.
	AED: ['Emirati dirham', 'UAE dirham'],
	AWG: ['Aruban guilder'],
	BBD: ['Barbados dollar'],
	BIF: ['Burundi franc'],
	BSD: ['Bahamas dollar'],
	BYB: ['Belarussian ruble'],
	BZD: ['Belizean dollar'],
	DKK: ['Danish crown'],
	FKP: ['Falkland Island pound'],
	JMD: ['Jamaica dollar'],
	JOD: ['Jordan dinar'],
	KYD: ['Cayman dollar'],
	LBP: ['Lebanese lira'],
	LKR: ['Ceylon rupee', 'Ceylonese rupee'],
	MVP: ['Maldive rupee'],
	MYR: ['Malaysian dollar'],
	NLG: ['Dutch gulden'],
	NOK: ['Norwegian crown'],
	SEK: ['Swedish crown'],
	UGX: ['Uganda shilling'],
	'X-AFR': ['Kabuli rupee'],
	'X-AHG': ['Austro-Hungarian florin', 'złoty reński', 'Austrian florin', 'Austrian gulden'],
	'X-DEP': ['paper mark'],
	'X-DET': ['Prussian thaler'],
	'X-INM': ['Mogul rupee', 'Moghul rupee'],
	'X-ITV': ['Lombardy-Venetian lira', 'Austrian lira'],
	'X-OTK': ['Ottoman piastre'],
	'X-SKD': ['Sarawakian dollar'],
	'X-TWY': ['Taiwan yen'],
	'X-XBS': ['Babylonian shekel'],
	'X-XRS': ['Roman solidus', 'Byzantine solidus'],
	'X-XSD': [
		// With the head of Charles III or IV.
		'Carolus dollar',
		'Spanish peso',
		'Spanish-American dollar',
		'Spanish silver dollar',
		'Spanish colonial real'
	],
	'X-ICP': ['Indo-Chinese piastre', 'Indochinese piastre'],
	'X-OTL': ['Ottoman pound'],
	'X-PAP': ['Palestinian pound', 'Palestine lira'],
	'X-RUE': ['Imperial rouble'],
	'X-USC': ['Continental dollar'],
	'X-XLT': ['French livre', 'Tours pound'],
	'X-XWP': ['West African pound'],
	ARL: ['peso ley'],
	ARM: ['peso moneda nacional'],
	ARP: ['peso argentino'],
	AOR: ['kwanza reajustado'],
	BOP: ['peso boliviano'],
	BRB: ['cruzeiro novo'],
	BRN: ['cruzado novo'],
	BRR: ['cruzeiro real'],
	PES: ['sol de oro'],
	BAM: ['convertible mark'],
	INR: ["Company's rupee", 'British rupee', 'Indian silver rupee'],
	YDD: ['South Arabian dinar'],
	'X-ARC': ['peso moneda corriente'],
	'X-XRU': ['Rwanda and Burundi franc'],
	'X-ATK': ['Austrian crown'],
	'X-AHK': ['Austro-Hungarian crown'],
	'X-BEB': ['Brabant groat'],
	'X-CLS': ['Chilean dollar'],
	'X-CNG': ['gold yuan'],
	'X-CNT': ['Shanghai tael'],
	'X-GTP': ['Guatemalan dollar'],
	'X-ITN': ['Neapolitan ducat'],
	'X-NIG': ['NICA guilder'],
	'X-PLM': ['Polish mark'],
	'X-PLO': ['Polish gulden'],
	'X-XCA': [
		"Central American Republic's real",
		'Central American Republic real',
		'Central American real'
	],
	GNF: ['franc guinéen']
};

/**
 * Names that more than one currency has carried: the first's unless the text or its page is
 * about another's years ("German mark" in 1900 is the gold mark).
 */
const NAMESAKES: Record<string, CurrencyId[]> = {
	'Finnish mark': ['FIM'],
	'German mark': ['DEM', 'X-DEG', 'X-DEP'],
	'Icelandic crown': ['ISK'],
	'Slovak crown': ['SKK', 'X-SKS'],
	'Syrian lira': ['SYP', 'X-LSP'],
	'Taiwan dollar': ['TWD', 'X-TWL'],
	'Bosnian dinar': ['BAD', 'BAN'],
	'Mexican dollar': ['MXP'],
	// A coin of its own to 1843, then a hundredth of the Ottoman lira and the Turkish.
	kuruş: ['X-OTK', 'X-OTL'],
	'Ottoman kuruş': ['X-OTK', 'X-OTL']
};

/** Names several currencies carried, none of them more than the others: settled only by years. */
const SHARED: Record<string, CurrencyId[]> = {
	'Yugoslav dinar': ['X-YUA', 'X-YUF', 'YUD', 'YUN', 'YUR', 'X-YUO', 'X-YUG', 'YUM'],
	'Argentine peso': ['ARM', 'ARL', 'ARP', 'ARS'],
	'Danish rigsdaler': ['X-DKC', 'X-DKR'],
	// Muscovy's ruble to 1703, the Empire's from Peter's reform of 1704.
	'silver ruble': ['X-RUM', 'X-RUE'],
	// The dollar of account to 1951, the British West Indies dollar after.
	'West Indian dollar': ['X-XWA', 'X-XWD'],
	// Settled by the page's country: Guinea-Bissau's is the West African, Madagascar's its own.
	'CFA franc': ['XOF', 'XAF', 'X-MGC', 'X-REF'],
	// Beside the Italian lira of 1862 (its own name): Napoleon's, Venice's of 1848, Tuscany's of 1859.
	// Rus' reckoned in grivnas of silver and of kuna; "the grivna" on the kuna's page is its own.
	grivna: ['X-RUG', 'X-RUK'],
	'Italian lira': ['X-ITK', 'X-ITE', 'X-ITT']
};

/** Written in capitals, and read as nothing else here. */
const ABBREVIATIONS: Record<string, CurrencyId> = {
	DM: 'DEM',
	ECU: 'XEU',
	RMB: 'CNY'
};

/**
 * Units only one currency ever had, as single words. Left out: those with another sense in
 * English or as a name (real, won, gold, sucre, córdoba, balboa, quetzal, guaraní, dram, zaire)
 * and those of several currencies (cedi, yuan, kwacha).
 */
const UNITS: Record<string, CurrencyId> = {
	afghani: 'AFN',
	ariary: 'MGA',
	baht: 'THB',
	birr: 'ETB',
	dalasi: 'GMD',
	denar: 'MKD',
	dobra: 'STN',
	ekwele: 'GQE',
	euro: 'EUR',
	forint: 'HUF',
	hryvnia: 'UAH',
	hwan: 'KRH',
	inti: 'PEI',
	karbovanets: 'UAK',
	kina: 'PGK',
	kroon: 'EEK',
	kuna: 'HRK',
	lari: 'GEL',
	lats: 'LVL',
	lek: 'ALL',
	lempira: 'HNL',
	lilangeni: 'SZL',
	litas: 'LTL',
	loti: 'LSL',
	metical: 'MZN',
	naira: 'NGN',
	nakfa: 'ERN',
	ngultrum: 'BTN',
	ouguiya: 'MRU',
	papiermark: 'X-DEP',
	pataca: 'MOP',
	pengo: 'X-HUP',
	pula: 'BWP',
	rand: 'ZAR',
	ringgit: 'MYR',
	schilling: 'ATS',
	// Not its singular, siglos: in Spanish titles that is "centuries".
	sigloi: 'X-XPS',
	somoni: 'TJS',
	syli: 'GNS',
	taka: 'BDT',
	talonas: 'LTT',
	tenge: 'KZT',
	tolar: 'SIT',
	vatu: 'VUV',
	yen: 'JPY',
	zloty: 'PLN'
};

/** Article titles about a coin in general, not the currency they are given for. */
const NOT_NAMES = new Set(['Gold dinar', 'Republic of San Marco']);

/** One currency's name, and another's only in a text about that other: Russia's paper ruble. */
const WHERE_ABOUT: Record<string, CurrencyId> = { assignat: 'X-RUA', assignats: 'X-RUA' };

const FUERTE: Record<string, CurrencyId> = {
	'peso fuerte': 'X-ARF',
	'pesos fuerte': 'X-ARF',
	'pesos fuertes': 'X-ARF'
};

/** What a shared name means in a text about the currency given, where other sources settle it. */
const ON_PAGE: Record<CurrencyId, Record<string, CurrencyId>> = {
	// Until 1925.
	MNT: { 'chinese dollar': 'X-CNU' },
	// The tsar's gold ten roubles, not the Soviet note.
	'X-AMR': { chervonets: 'X-RUE' },
	// "1 Daric = 20 Siglos"; and Croesus's gold, whose weight the daric is set against.
	'X-XPD': { siglos: 'X-XPS', 'croesus standard': 'X-XLY' },
	// Croesus's silver beside his gold. The "sigloi" in its text are his own, not the later Persian ones.
	'X-XLS': {
		sigloi: 'X-XLS',
		'achaemenid siglos': 'X-XPS',
		'gold stater': 'X-XLY',
		'gold staters': 'X-XLY'
	},
	// Babylon's measure of grain, not the Gulf rupee's code.
	'X-XBL': { gur: 'X-XBL', GUR: 'X-XBL' },
	// Its notes were French Equatorial Africa's, overprinted.
	'X-PMF': { 'cfa franc': 'XAF' },
	// The lira that passed in Tiflis about 1921.
	'X-GEA': { 'turkish lira': 'X-OTL' },
	// What the first yuan was based on: the earliest of them here.
	'X-XSD': { 'chinese yuan': 'X-CNU' },
	MXP: { 'chinese yuan': 'X-CNU' },
	// Colombia's own paper peso, not Buenos Aires's.
	'X-COB': { 'peso moneda corriente': 'X-COB' },
	// Copernicus's "florins hongrois".
	'X-PLT': { 'florins hongrois': 'X-HUD' },
	// Madras's gold coin, beside the rix-dollar about 1800.
	'X-LKR': { 'star pagoda': 'X-INH' },
	// Spain's dollars in 1741, and the franc of Kelly's Cambist of 1821.
	'X-MUL': { 'spanish piastres': 'X-XSD', 'french franc': 'X-FRR' },
	// Nicaragua's own "peso moneda corriente", not Buenos Aires's. Its handbook of 1893 names Peru's sol of 1863,
	// and "old Spanish reals of 12½ cents": eighths of the dollar, not Spain's reales de vellón.
	'X-NIP': {
		'peso moneda corriente': 'X-NIP',
		'peruvian sol': 'PES',
		'spanish reals': 'X-XSD'
	},
	// Geneva's florin ended in 1838: France's franc is the one of 1795.
	'X-CHG': { 'french franc': 'X-FRR', 'french francs': 'X-FRR', 'le franc': 'X-FRR' },
	// In February 1859 the lira of the Italian standard was Sardinia's; Tuscany's came that spring.
	'X-ITC': { 'italian lire': 'X-ITS' },
	// Elsewhere the word is any copper coin of an Islamic country.
	'X-MAR': { 'copper falus': 'X-MAF' },
	MAD: { falus: 'X-MAF' },
	'X-MAM': { 'mexico dollar': 'X-XSD', 'mexico dollars': 'X-XSD', flous: 'X-MAF' },
	// "Since 1860": the kingdom's lira, not Tuscany's provisional one.
	'X-ITA': { 'italian lira': 'ITL' },
	// In a book of 1809, before Mexico was independent: a Spanish dollar struck at Mexico City.
	// Medieval Hungary's own, not North Macedonia's.
	'X-HUA': { denar: 'X-HUA', denars: 'X-HUA' },
	// Ragusa's own dinar, a twelfth of the perpera.
	'X-XRP': { denar: 'X-XRP', denars: 'X-XRP' },
	// The Periplus's "ancient drachmae" are the Indo-Greek kings' own.
	'X-XIG': { 'ancient drachma': 'X-XIG', 'ancient drachmae': 'X-XIG' },
	// Of 1952: hundredths of the Egyptian pound, not the older piastre.
	'X-LYP': { 'egyptian piastre': 'EGP', 'egyptian piastres': 'EGP' },
	// The Attic one, which the same article sets against the Phoenician.
	'X-XNB': { 'greek drachma': 'X-XAR' },
	'X-NIR': { 'peso moneda corriente': 'X-NIP' },
	NIO: { 'peso moneda corriente': 'X-NIP' },
	// Uruguay's, not Argentina's.
	'X-UYN': { 'peso moneda nacional': 'X-UYN' },
	UYP: { 'peso moneda nacional': 'X-UYN' },
	// Argentina's; elsewhere the words mean any full-weight silver peso.
	'X-ARC': FUERTE,
	'X-ARE': FUERTE,
	ARM: FUERTE,
	// Paraguay's, not Argentina's.
	PYG: { 'peso fuerte': 'X-PYP', 'pesos fuerte': 'X-PYP' },
	// "The austral was replaced by the convertible peso".
	ARA: { 'convertible peso': 'ARS' },
	// The gold coin of the empire, in a Visigothic law and in Cosmas's story of two kings' money.
	'X-XVT': { 'golden solidus': 'X-XRS' },
	'X-XSN': { nomisma: 'X-XRS' }
};

/**
 * Codes that also stand for something else: the Philippines' and the Maldives' central banks, the
 * British Museum Catalogue, Babylonian Boundary-Stones, "standard" in a wage table, the digital asset
 * XRP. Taken only with an amount or in a text about them.
 */
const DOUBTFUL_CODES = new Set(['BSP', 'MMA', 'BMC', 'BBS', 'STD', 'XRP']);

const WORD = /(?:\p{Lu}\.){2,}|\bSt\.|[\p{L}\p{M}\p{N}_]+(?:[.'’ʻ][\p{L}\p{M}\p{N}_]+)*/gu;

interface Word {
	raw: string;
	key: string;
	start: number;
	end: number;
}

const wordsOf = (text: string): Word[] =>
	[...text.matchAll(WORD)].map((m) => ({
		raw: m[0],
		// "U.S." and "US" are one word; "rouble" and "ruble" too.
		key: normalize(m[0])
			.replace(/[.ʻ]/g, '')
			.replace(/^rouble/, 'ruble'),
		start: m.index,
		end: m.index + m[0].length
	}));

/** Plurals not made with -s: "lire", "kroner", "denarii", "dinara". */
const PLURALS: [RegExp, string][] = [
	[/^lire$/, 'lira'],
	[/^leva$/, 'lev'],
	[/^lei$/, 'leu'],
	[/^kroner$/, 'krone'],
	[/^kronor$/, 'krona'],
	[/^kronur$/, 'krona'],
	[/^koruny$/, 'koruna'],
	[/^dinara$/, 'dinar'],
	[/^denarii$/, 'denarius'],
	[/^solidi$/, 'solidus'],
	[/^drachmae$/, 'drachma'],
	[/^(.+)ies$/, '$1y']
];

/** A name's key with its last word in the singular, where that is spelt otherwise. */
const singular = (key: string) => {
	const i = key.lastIndexOf(' ') + 1;
	const last = key.slice(i);
	for (const [re, to] of PLURALS) if (re.test(last)) return key.slice(0, i) + last.replace(re, to);
	return undefined;
};

const keyFor = (name: string) =>
	wordsOf(name)
		.map((w) => w.key)
		.join(' ');

/**
 * How a name came to stand for a currency, strongest first: its own name (or one told by hand),
 * its name without its years or an earlier code's, its article's title, a namesake's (another
 * currency's name or unit, which it also carried), and its article's title where that is another
 * currency's own name (the Andorran peseta's "Spanish peseta").
 */
type Kind = 'own' | 'base' | 'wiki' | 'namesake' | 'title';
const RANK: Record<Kind, number> = { own: 4, base: 3, wiki: 2, namesake: 1, title: 0 };

/** A year written out, 1100–2099, not an amount ("1000 réis", "= 1012 ℳ"). */
const YEAR =
	/(?<![\d.,]|[=×]\s?)(1[1-9]\d{2}|20\d{2})(?![\d.,]\d|\s?[=×]|:\d|\s(?:hundred|thousand|millions?|billions?)\b)/g;

/** Words before a name that say which of several of that name it is, which only years can settle. */
const WHICH = /\b(?:first|second|third|fourth|fifth|old|new|later|earlier|previous)\s+$/i;
const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth'];

/** "First the Trinidad and Tobago dollar, then …": the first of that name. */
const FIRST_THE = /\bfirst\s+the\s+$/i;
/** "… before the Trinidad and Tobago dollar was reintroduced": the one still in use. */
const AGAIN_AFTER = /^\s+(?:was|were)\s+(?:reintroduced|restored)\b/i;

/** Currencies whose own pages use a unit's bare name for their own money: it is left plain there. */
const OWN_UNIT: Record<string, readonly CurrencyId[]> = {
	kuruş: ['X-OTK', 'X-OTL', 'TRL', 'TRY']
};

/** "The Ottoman 20 kuruş coin" is of the Ottoman kuruş: a unit's name with the adjective before its amount. */
const counted = (before: string, key: string): string => {
	const adjective = key.includes(' ') ? undefined : /(\p{Lu}\p{L}+)\s+\d+\s+$/u.exec(before)?.[1];
	return adjective === undefined ? '' : keyFor(`${adjective} ${key}`);
};

/** What came before a name says it is the one a change ended ("replaced the …") or began. */
const BEGAN =
	/\b(?:replaced|succeeded|superseded|followed)(?:\s+(?:at\s+par|in\s+\d{4}))?\s+(?:by|with)\s+(?:the\s+|an?\s+)?$|\bpreceded\s+(?:the\s+)?$/i;
/** After a name: what a change ended ("the Yugoslav dinar ceased to be legal tender"). */
const ENDED_AFTER =
	/^\s+(?:ceased|was\s+(?:withdrawn|abolished|demoneti[sz]ed|replaced)|went\s+out\s+of)\b/i;
/** What replaced it, in "the euro replaced the lev". */
const SUBJECT = /\bthe\s+(?:\p{Lu}\p{L}+\s+)?(\p{L}+)\s+(?:has\s+)?replaced\s+(?:the\s+)?$/iu;
/** What may stand between "Portugal's" or "the old" and a unit: "India's devalued rupee". */
const ADJECTIVES = String.raw`(?:(?:own|paper|silver|gold|devalued|provisional|heavy|new|first)\s+){0,2}`;
/** "Portugal's " before a unit: the owner, and the word before it. */
const OWNED = new RegExp(
	String.raw`(?:^|([\p{L}.,;:]+)\s+)(\p{Lu}[\p{L}\p{M}-]*(?:\s+(?:of\s+)?\p{Lu}[\p{L}\p{M}-]*){0,3})(?:['’]s|(?<=s)['’])\s+(${ADJECTIVES})$`,
	'u'
);
/**
 * After a word: "Seleucid and Achaemenid satrapal coinage" is "Seleucid coinage and …". Only where the
 * sentence itself goes on to the coinage, up to four words later and with nothing between but words.
 */
const AND_COINAGE = /^\s+(?:and|or)\s+(?:[\p{L}\p{M}-]+\s+){1,4}coinage\b/u;
/** "… the Attic standard, … superseded by the Phoenician.": a standard named short, its word said before. */
const THE_STANDARD = /\bthe\s+$/;
const ENDS_THERE = /^\s*(?:[.,;:)]|$)/;
/** Capitals that are no part of the owner's name: "What Colombia's peso". */
const NOT_OWNER = /^(?:What|The|Also|Between|In|When|While|Until|And|But|By|Of|From|To)\s+/;
/** "The old ", "10,000 old ", "the previous gold " before a unit, and "new ". */
const OLDER = /\b(?:old|previous|former|preceding|original)\s+(?:gold\s+)?$/i;
const NEWER = /\bnew\s+$/i;

/** "The second Bolivian " before a unit: which one, and the word that says whose. */
const NTH = /\b(first|second|third|fourth|fifth)\s+(?:((?:\p{Lu}[\p{L}ʻ]+\s+){1,2}))?["“]?$/iu;
/** Ibn Saud's riyal of 1925, before the kingdom's: "the first Saudi riyal had the same specifications as the Hejaz riyal". */
const NTH_NAMES: Record<string, CurrencyId> = {
	'first saudi riyal': 'X-SAN',
	// The South's, on the page of the liberation đồng that replaced it in 1975.
	'X-VNL first đồng': 'X-SVP'
};
/** "… was introduced", "… was issued", "in use from" after a unit, past any code in brackets. */
const BEGAN_AFTER =
	/^["”]?(?:\s*\([^()]*\))?,?\s+(?:(?:was|were)\s+(?:first\s+|re)?(?:introduced|issued|established)|in use from)\b/iu;
/** Not the currency but its money: "the first lempira banknotes". */
const PIECES = /^\s+(?:coins?|coinage|notes?|bank\s?notes?|bills?|mint)\b/i;

/** A unit's name that goes on: "peso fuerte", not "peso at par". */
const LONGER_UNIT =
	/^\s+(?!(?:at|in|as|by|on|for|from|to|and|or|but|which|when|while|until|after|before|during|because|through|under|was|were|is|had|has|the|a|an|also|again|unit|following|between|since)\b)\p{Ll}/u;
/** Another currency's longer name after "Bolivia's peso": not "Portugal's escudo of 1911". */
const COMPOUND_UNIT =
	/^\s+(?:fuertes?|papel|oro|de oro|ley|moneda|argentinos?|bolivianos?|real|signs?|symbols?)\b/iu;
/** "The 1990 version of the Yugoslav dinar": the one that began that year. */
const VERSION = /\b(\d{4})\s+(?:\([^()]*\)\s+)?(?:version|issue|series)\s+of\s+(?:the\s+)?$/i;
/** "The current Brazilian real": the one still in use. */
const CURRENT = /\b(?:current|present|present-day|modern|today['’]s)\s+$/i;
const ENDED =
	/\b(?:replac(?:ed|es|ing)|to\s+replace|succeed(?:ed|s|ing)|supersed(?:ed|es|ing))\s+(?:the\s+|an?\s+)?$/i;

/**
 * The years `text` gives for what it names, where each is written: "until 1813" is 1812, "since
 * 1953" is to this year, and the year something else was founded or born isn't one.
 */
function yearsIn(text: string): { year: number; at: number }[] {
	const other = /\b(?:founded|established|built|born|died)\b[^.;,]*?$/;
	return [...text.matchAll(YEAR)].flatMap((m) => {
		const before = text.slice(Math.max(0, m.index - 40), m.index);
		if (other.test(before)) return [];
		const year = Number(m[1]);
		// Not "until 1944, when the Yugoslav dinar was reintroduced".
		const when = /^\d{4},?\s+when\b/.test(text.slice(m.index));
		if (/\b(?:until|till)\s+$/i.test(before) && !when) return [{ year: year - 1, at: m.index }];
		if (/\bsince\s+$/i.test(before))
			return [
				{ year, at: m.index },
				{ year: NOW, at: m.index }
			];
		return [{ year, at: m.index }];
	});
}
const NOW = new Date().getUTCFullYear();

/** The year written nearest before `at` in `text`, or else nearest after it. */
function nearestYear(text: string, at: number): number | undefined {
	let before: number | undefined;
	let after: number | undefined;
	for (const m of text.matchAll(YEAR)) {
		if (m.index < at) before = Number(m[1]);
		else if (after === undefined) after = Number(m[1]);
	}
	return before ?? after;
}

/** The sentence of `text` around `start`–`end`. */
function sentenceOf(text: string, start: number, end: number): string {
	const before = text.slice(0, start);
	// A full stop before a capital, or "[…]", where a quotation leaves words out.
	const stop = /[.!?;]\s+(?=[\p{Lu}“"([\d])|\s*\[…\]\s*/gu;
	let from = 0;
	for (const m of before.matchAll(stop)) from = m.index + m[0].length;
	stop.lastIndex = end;
	const next = stop.exec(text);
	return text.slice(from, next ? next.index + 1 : text.length);
}

interface Version {
	id: CurrencyId;
	name: string;
	from: number;
	to: number;
}

export class CurrencyNames {
	readonly #names = new Map<string, Map<CurrencyId, Kind>>();
	readonly #codes = new Map<string, CurrencyId>();
	/** This app's own codes that show as another currency's ISO code: X-ZAR, the Cape rix-dollar. */
	readonly #sameCodes = new Map<string, CurrencyId>();
	readonly #entry: (id: CurrencyId) => CurrencyId;
	/** Where each currency was used. */
	readonly #issuers: (id: CurrencyId) => readonly string[];
	/** The common words of each currency's name ("gold" of "German gold mark"), not its places. */
	readonly #words: (id: CurrencyId) => string[];
	/** Every word of a currency's name, without its years. */
	readonly #nameWords: (id: CurrencyId) => Set<string>;
	/** The last word of each currency's name: "escudo", "dinar". */
	readonly #units: ReadonlySet<string>;
	/** Each entry's years, its earlier codes' included. */
	readonly #span = new Map<CurrencyId, [number, number]>();
	#longest = 1;

	/** What replaced what, read on each use: the history can load after the names. */
	readonly #lineage: () => readonly { from: CurrencyId; to: CurrencyId; date?: string }[];
	/** The places each currency is of: its issuers' names, and the places it can be searched by. */
	readonly #places = new Map<CurrencyId, Set<string>>();
	/** Whether a place of that name issued it: of many issuers, only the first counts. */
	readonly #issuedBy: (id: CurrencyId, place: string) => boolean;
	/** Every currency of each unit, earlier codes apart, oldest first. */
	readonly #versions = new Map<string, Version[]>();
	/** The unit each currency's name ends in. */
	readonly #unitOf = new Map<CurrencyId, string>();

	constructor(
		index: CurrencyIndex,
		lineage: () => readonly { from: CurrencyId; to: CurrencyId; date?: string }[] = () => []
	) {
		this.#lineage = lineage;
		// Each name is looked up several times below, and reading its words is most of the work.
		const keys = new Map<string, string>();
		const keyOf = (name: string) => {
			let key = keys.get(name);
			if (key === undefined) keys.set(name, (key = keyFor(name)));
			return key;
		};
		this.#entry = (id) => index.entry(id)?.id ?? id;
		this.#issuers = (id) => index.get(id)?.issuers ?? [];
		this.#nameWords = (id) =>
			new Set(wordsOf((index.get(id)?.name ?? '').replace(NAME_YEARS, '')).map((w) => w.key));
		this.#words = (id) =>
			wordsOf((index.get(id)?.name ?? '').replace(NAME_YEARS, ''))
				.filter((w) => /^\p{Ll}/u.test(w.raw))
				.map((w) => w.key);
		// Not the digital assets: "SOL" and "Tether" in a text about old money are something else.
		const all = index.all.filter((c) => !c.asset);
		const add = (name: string, id: CurrencyId, kind: Kind) => {
			// "Trinidad & Tobago Dollar" is also written with "and".
			for (const n of new Set([name, name.replace(/\s&\s/g, ' and ')])) {
				const key = keyOf(n);
				let ids = this.#names.get(key);
				if (!ids) this.#names.set(key, (ids = new Map()));
				const had = ids.get(id);
				if (had === undefined || RANK[kind] > RANK[had]) ids.set(id, kind);
				this.#longest = Math.max(this.#longest, key.split(' ').length);
			}
		};
		const own = new Set<string>();
		/** The last word of each currency's name, without its years: "dinar" for the Serbian dinars. */
		const unitOf = (name: string) =>
			keyOf(name.replace(NAME_YEARS, '').replace(/\s*\((?:to|before) \d{1,4}\)$/, ''))
				.split(' ')
				.at(-1) ?? '';
		// Worked out once for each: they are compared with every unit below.
		const unitById = new Map(all.map((c) => [c.id, unitOf(c.name)]));
		const units = new Map<string, number>();
		for (const unit of unitById.values()) units.set(unit, (units.get(unit) ?? 0) + 1);
		this.#units = new Set(units.keys());
		const regions = new Intl.DisplayNames(['en'], { type: 'region' });
		const regionOf = (i: string) => (/^[A-Z]{2}$/.test(i) ? (regions.of(i) ?? i) : i);
		this.#issuedBy = (id, place) => {
			const issuers = this.#issuers(id);
			return issuers.length <= 3
				? issuers.some((i) => regionOf(i) === place)
				: regionOf(issuers[0]!) === place;
		};
		for (const c of all) {
			this.#unitOf.set(c.id, unitById.get(c.id)!);
			for (const id of [c.id, ...(c.eras ?? []).map((e) => e.id)]) {
				const v = index.get(id) ?? c;
				const list = this.#versions.get(unitOf(v.name)) ?? [];
				if (list.some((o) => o.id === id)) continue;
				list.push({ id, name: v.name, from: v.validFrom ?? -Infinity, to: v.validTo ?? Infinity });
				this.#versions.set(
					unitOf(v.name),
					list.sort((a, b) => a.from - b.from)
				);
			}
			this.#places.set(c.id, new Set([...(c.issuers ?? []).map(regionOf), ...(c.aliases ?? [])]));
		}
		for (const c of all) {
			const years = [c, ...(c.eras ?? []).map((e) => index.get(e.id))].flatMap((e) =>
				e ? [e.validFrom ?? -Infinity, e.validTo ?? Infinity] : []
			);
			this.#span.set(c.id, [Math.min(...years), Math.max(...years)]);
			if (!NAME_YEARS.test(c.name)) {
				add(c.name, c.id, 'own');
				own.add(keyOf(c.name));
			} else {
				add(c.name, c.id, 'own');
				add(c.name.replace(NAME_YEARS, ''), c.id, 'base');
			}
			// An earlier code's own name ("Indonesian rupiah (1946–1965)") is its currency's too.
			for (const e of c.eras ?? []) add(index.get(e.id)?.name ?? c.name, c.id, 'base');
		}
		// An article's title also names its currency. Where it is another's own name (the Mexican
		// silver peso is told in "Mexican peso"), it is a namesake, the other's unless the years
		// say otherwise. A title of one word that other currencies' names end in is about the
		// coin in general ("Thaler", "Dirham"), not this currency.
		for (const c of all) {
			// Not the article on wages or silver for a day's wage or an ounce of silver.
			if (
				!c.wiki ||
				NOT_NAMES.has(c.wiki) ||
				(c.validFrom === undefined && c.validTo === undefined)
			)
				continue;
			const key = keyOf(c.wiki.replace(/\s*\([^()]*\)$/, ''));
			const others = (units.get(key) ?? 0) - (unitById.get(c.id) === key ? 1 : 0);
			if (!key.includes(' ') && others > 0) continue;
			add(c.wiki, c.id, own.has(keyOf(c.wiki)) ? 'title' : 'wiki');
		}
		const known = (id: CurrencyId) => index.get(id) !== undefined;
		for (const [name, ids] of Object.entries(SHARED))
			for (const id of ids) if (known(id)) add(name, id, 'base');
		for (const [id, names] of Object.entries(NAMES))
			if (known(id)) for (const n of names) add(n, id, 'own');
		for (const [name, ids] of Object.entries(NAMESAKES)) {
			const known_ = ids.filter(known);
			this.#names.set(
				keyOf(name),
				new Map(known_.map((id, i) => [id, i === 0 ? 'own' : ('namesake' as Kind)]))
			);
		}
		// A unit stands for its currency (UNITS), or for an older one of that name where the text
		// or its page is about that one's years: "kuna" in the 1941 kuna's own article.
		for (const [unit, id] of Object.entries(UNITS)) {
			if (!known(id)) continue;
			add(unit, id, 'own');
			for (const c of all)
				if (c.id !== id && unitById.get(c.id) === unit) add(unit, c.id, 'namesake');
		}
		for (const c of all)
			for (const id of [c.id, ...(c.eras ?? []).map((e) => e.id)]) {
				const code = displayCode(id);
				// Two currencies can show the same letters: the ISO code's own comes first.
				if (!/^[A-Z]{3,}$/.test(code)) continue;
				if (code !== id && index.get(code)) this.#sameCodes.set(code, id);
				else this.#codes.set(code, id);
			}
		for (const [a, id] of Object.entries(ABBREVIATIONS)) if (known(id)) this.#codes.set(a, id);
	}

	/**
	 * `text` in parts, each currency named in it apart. `near`: the currencies it is about, to
	 * settle a shared name. `except`: one not to mark (its own details), whose years also settle
	 * a name shared by currencies of different years.
	 */
	split(text: string, near: readonly CurrencyId[] = [], except?: CurrencyId): TextPart[] {
		const words = wordsOf(text);
		const out: TextPart[] = [];
		// What each name was taken as earlier in the text, for where it can't be settled again.
		const earlier = new Map<Map<CurrencyId, Kind>, CurrencyId>();
		let done = 0;
		for (let i = 0; i < words.length;) {
			const hit = this.#at(text, words, i, near, except, earlier);
			if (!hit) {
				i++;
				continue;
			}
			i += hit.count;
			if (except !== undefined && this.#entry(hit.id) === this.#entry(except)) continue;
			const start = words[i - hit.count]!.start;
			let end = words[i - 1]!.end;
			// Not the possessive of "the Deutsche Mark’s rate".
			if (/['’]s$/.test(words[i - 1]!.raw)) end -= 2;
			// The bracket that closes "(1990–1993)".
			if (text[end] === ')' && text.slice(start, end).includes('(')) end++;
			if (start > done) out.push({ text: text.slice(done, start) });
			out.push({ text: text.slice(start, end), id: hit.id });
			done = end;
		}
		if (done < text.length) out.push({ text: text.slice(done) });
		return out;
	}

	/** Whether entry `id` was in use within `slack` years of `year`. */
	#fits(id: CurrencyId, year: number, slack: number): boolean {
		const [from, to] = this.#span.get(id) ?? [-Infinity, Infinity];
		return year >= from - slack && year <= to + slack;
	}

	/**
	 * Whether `year` may still be about entry `id`: a year before it began, or ten after it
	 * ended ("in 2015 … began to demonetise the Zimbabwean dollar", out of use since 2009).
	 */
	#about(id: CurrencyId, year: number): boolean {
		const [from, to] = this.#span.get(id) ?? [-Infinity, Infinity];
		return year >= from - 1 && year <= to + 10;
	}

	/**
	 * The currency a name stands for here. One currency's own name is its own; a name some carry
	 * is settled, in turn, by the currencies the text is about, the page's own currency, the
	 * years in its sentence, the page's years, and the one whose own name it is where the others
	 * had it only as an article's title.
	 */
	#settle(
		ids: Map<CurrencyId, Kind>,
		sentence: () => string,
		near: readonly CurrencyId[],
		except: CurrencyId | undefined,
		context: {
			/** The name as read ("german mark"). */
			name: string;
			nearest: () => number | undefined;
			which: string | undefined;
			change: 'began' | 'ended' | undefined;
			/** The year of "the 1990 version of", and whether it is "the current" one. */
			version: number | undefined;
			current: boolean;
			/** "First the …, then": the first of that name, whatever the sentence's years. */
			firstOf: boolean;
			/** A word explained in brackets ("The złoty (Polish: …"): the page's, or nothing. */
			gloss: boolean;
			/** The sentence's years, the nearest to the name first. */
			closest: () => number[];
		}
	): CurrencyId | undefined {
		const best = new Map<CurrencyId, { id: CurrencyId; kind: Kind }>();
		for (const [id, kind] of ids) {
			const e = this.#entry(id);
			const had = best.get(e);
			if (!had || RANK[kind] > RANK[had.kind]) best.set(e, { id, kind });
		}
		const cands = [...best.entries()];
		const years = () => yearsIn(sentence()).map((y) => y.year);
		const fitting = (e: CurrencyId, slack: number) => {
			const ys = years();
			return !ys.length || ys.some((y) => this.#fits(e, y, slack));
		};
		/**
		 * Not a currency the sentence's years all come long before ("replaced in 1806 by the
		 * Italian lira"). Years in brackets are left out: they are often another's ("the
		 * (post-1953) Japanese yen and the Tajikistani ruble").
		 */
		const begun = (e: CurrencyId) => {
			const ys = [
				...sentence()
					.replace(/\([^()]*\)/g, '')
					.matchAll(YEAR)
			].map(
				// "The late 1840s" runs to 1849.
				(m) =>
					Number(m[1]) + (/^\d{4}s\b/.test(m[0] + (m.input[m.index + m[0].length] ?? '')) ? 9 : 0)
			);
			// No year in the sentence: for a unit's bare name, not "Cape Verdean escudo", the passage's
			// nearest ("In 1380 … new coins. There were gold dobra"), but not in the present tense.
			const bare = !context.name.includes(' ') && !/\b(?:is|are)\b/.test(sentence());
			const near = ys.length || !bare ? undefined : context.nearest();
			if (near !== undefined) ys.push(near);
			// "Since 1905 … then the British West Indies dollar" runs on from its year.
			if (/\bsince\s+\d{4}\b/i.test(sentence())) return true;
			return !ys.length || ys.some((y) => y >= (this.#span.get(e)?.[0] ?? -Infinity) - 30);
		};
		if (cands.length === 1) {
			const [e, { id, kind }] = cands[0]!;
			// A name without its years ("Korean won") isn't that currency in another period's text.
			return (kind === 'base' && !fitting(e, 5)) || !begun(e) ? undefined : id;
		}
		const one = (list: typeof cands) => (list.length === 1 ? list[0]![1].id : undefined);
		const about = new Set(near.map(this.#entry));
		const page = except === undefined ? undefined : this.#entry(except);
		const said = years();
		// Where the sentence gives no year, the nearest in the passage ("…in 1991. At the time,
		// the country was using the Yugoslav dinar"), unless the name says which ("the second").
		const near_ = said.length || context.which !== undefined ? undefined : context.nearest();
		const ys = near_ === undefined ? said : [near_];
		const [from, to] = page === undefined ? [0, 0] : (this.#span.get(page) ?? [0, 0]);
		const overlaps = (e: CurrencyId) => {
			const [a, b] = this.#span.get(e) ?? [-Infinity, Infinity];
			// Strictly: not one that only ends as the page's begins (the renminbi for the yuan).
			return page === undefined || (a < to && b > from);
		};
		// The page's own article, where its title is another's name, is about that other: the
		// Mexican silver peso's page shows "Mexican peso", today's peso.
		const real = cands.filter(([e, c]) => c.kind !== 'title' || e !== page);
		const span = (e: CurrencyId) => this.#span.get(e) ?? [-Infinity, Infinity];
		// "The first South Korean won": the first of that name by its years.
		const nth = context.firstOf
			? 0
			: context.which
				? ORDINALS.indexOf(context.which.toLowerCase())
				: -1;
		const byOrder =
			nth >= 0 && nth < cands.length
				? [...cands].sort(([a], [b]) => span(a)[0] - span(b)[0])[nth]![1].id
				: undefined;
		/**
		 * "Replaced the German mark" in 1914: the one that ended then; "replaced by" one that
		 * began. Without a year, the page's: "it replaced the Guinean franc" ended as it began.
		 */
		const byChange = (year: number | undefined) => {
			if (!context.change) return undefined;
			const at = year ?? (page === undefined ? undefined : context.change === 'ended' ? from : to);
			if (at === undefined) return undefined;
			// What a change ended was in use then; what it began, from about then. The
			// one whose year it is exactly first ("on 30 April 1992 … ceased").
			const edge = (e: CurrencyId) => span(e)[context.change === 'ended' ? 1 : 0];
			return (
				one(cands.filter(([e]) => edge(e) === at)) ??
				one(
					cands.filter(([e]) => {
						const [a, b] = span(e);
						// A currency's first year here can be a year late (the Italian lira's 1862).
						return context.change === 'ended' ? b >= at && b <= at + 1 : a >= at - 1 && a <= at + 1;
					})
				)
			);
		};
		/** The one the page's own currency is known to have replaced, or been replaced by. */
		const byLineage = () => {
			if (!context.change || page === undefined) return undefined;
			const ended = context.change === 'ended';
			const linked = new Set(
				this.#lineage()
					.filter((l) => this.#entry(ended ? l.to : l.from) === page)
					.map((l) => this.#entry(ended ? l.from : l.to))
			);
			return one(cands.filter(([e]) => linked.has(e) && fitting(e, 2)));
		};
		const onlyFitting = (list: number[], slack: number) =>
			one(cands.filter(([e]) => list.some((y) => this.#fits(e, y, slack))));
		const pick = (): CurrencyId | undefined => {
			const closest = said.length ? context.closest()[0]! : undefined;
			// Not where the sentence's years are another's ("in 1995 … one new złoty").
			const own =
				page !== undefined &&
				real.some(([e]) => e === page) &&
				(!said.length || said.some((y) => this.#fits(page, y, 5)));
			return (
				one(cands.filter(([e]) => about.has(e))) ??
				(own ? best.get(page)!.id : undefined) ??
				byLineage() ??
				(context.firstOf ? byOrder : undefined) ??
				(context.version !== undefined
					? (one(cands.filter(([e]) => span(e)[0] === context.version)) ??
						one(cands.filter(([e]) => Math.abs(span(e)[0] - context.version!) <= 1)))
					: undefined) ??
				// "In 1914 … replaced the German mark", not "between 1991 and 1994, replacing".
				(said.length === 1 ? byChange(closest) : undefined) ??
				(said.length ? onlyFitting(said, 0) : undefined) ??
				// The year nearest the name ("In 1945 … replaced … the kuna, … withdrawn in 1945"),
				// then a year or two off ("in 1992 … would be replaced by … the litas", of 1993).
				(closest !== undefined ? onlyFitting([closest], 0) : undefined) ??
				// A currency's first year here can be a year late ("in 1861" for the Italian lira).
				(said.length
					? one(cands.filter(([e]) => said.some((y) => y >= span(e)[0] - 1 && y <= span(e)[1])))
					: undefined) ??
				(said.length ? onlyFitting(said, 2) : undefined) ??
				byOrder ??
				(context.current ? one(cands.filter(([e]) => span(e)[1] === Infinity)) : undefined) ??
				// "Is the base unit … such as the renminbi in the People's Republic": in use today.
				(!said.length &&
				/\b(?:is|are)\b/.test(sentence()) &&
				!/\b(?:was|were|had)\b/.test(sentence())
					? one(cands.filter(([e]) => span(e)[1] === Infinity))
					: undefined) ??
				byChange(undefined) ??
				(near_ !== undefined ? (onlyFitting([near_], 0) ?? onlyFitting([near_], 2)) : undefined) ??
				(ys.length ? one(cands.filter(([e]) => ys.some((y) => this.#about(e, y)))) : undefined) ??
				// A word of one's own name that the sentence also has: "the gold standard at the rate
				// previously used by the German mark" is the German gold mark.
				(() => {
					const words = new Set(keyFor(sentence()).split(' '));
					const named = new Set(context.name.split(' '));
					return one(
						cands.filter(
							([e, c]) =>
								c.kind !== 'title' &&
								e !== page &&
								this.#words(c.id).some((w) => w.length > 3 && !named.has(w) && words.has(w))
						)
					);
				})() ??
				// The one its page's country used ("Guinea-Bissau adopted the CFA franc").
				(page !== undefined && cands.every(([, c]) => c.kind === 'base')
					? one(
							cands.filter(([e]) => this.#issuers(e).some((i) => this.#issuers(page).includes(i)))
						)
					: undefined) ??
				// The nearest in time, a few years off: "in 1803 … 0.84 French francs, 0.84 Italian lira"
				// is Napoleon's lira of 1806, the franc's equal.
				(ys.length
					? (() => {
							const off = (e: CurrencyId) =>
								Math.min(...ys.map((y) => Math.max(span(e)[0] - y, y - span(e)[1], 0)));
							const best = Math.min(...cands.map(([e]) => off(e)));
							return best <= 5 ? one(cands.filter(([e]) => off(e) === best)) : undefined;
						})()
					: undefined)
			);
		};
		// Its owner's, where the others only had it as an article's title and its years fit.
		const owner = () => {
			const owners = cands.filter(([, c]) => c.kind !== 'title');
			return owners.length === 1 && owners[0]![1].kind === 'own' && fitting(owners[0]![0], 5)
				? owners[0]![1].id
				: undefined;
		};
		if (context.gloss)
			return (
				one(cands.filter(([e]) => about.has(e))) ??
				(page !== undefined && real.some(([e]) => e === page) ? best.get(page)!.id : undefined) ??
				owner()
			);
		const picked = pick();
		if (picked !== undefined) return picked;
		// Years in or near the text that none of them fits: not one guessed from the page.
		if (ys.length && !cands.some(([e]) => ys.some((y) => this.#about(e, y)))) return undefined;
		return (
			(page !== undefined && context.which === undefined
				? one(real.filter(([e]) => overlaps(e)))
				: undefined) ??
			owner() ??
			(() => {
				// A unit the others only shared ("yen"), where a year in or near the text fits it.
				const own = cands.filter(([, c]) => c.kind === 'own');
				if (
					own.length !== 1 ||
					!cands.every(([, c]) => c.kind === 'own' || c.kind === 'namesake' || c.kind === 'title')
				)
					return undefined;
				const [o, { id }] = own[0]!;
				// Without a year, where the page's years meet its own ("a system based on the yen"
				// on the ryō's page).
				const [a, b] = span(o);
				return (ys.length && ys.every((y) => this.#fits(o, y, 5))) ||
					(!ys.length &&
						context.which === undefined &&
						page !== undefined &&
						a <= to + 1 &&
						b >= from)
					? id
					: undefined;
			})()
		);
	}

	/**
	 * The currency a unit's bare name stands for where the text says the page's own replaced it, or
	 * was replaced by it: the one the lineage gives, if only one of its neighbours has that unit.
	 */
	#neighbour(
		key: string,
		before: string,
		after: string,
		except: CurrencyId | undefined
	): CurrencyId | undefined {
		const unit = this.#units.has(key) ? key : (singular(key) ?? key.replace(/s$/, ''));
		if (except === undefined || !this.#units.has(unit)) return undefined;
		const ended = ENDED.test(before);
		if (!ended && !BEGAN.test(before)) return undefined;
		// "Replacing the pound with the dollar" is of the page's own, and "the peso fuerte" another's.
		if (/^\s+with\b/i.test(after) || LONGER_UNIT.test(after)) return undefined;
		const page = this.#entry(except);
		// "The euro replaced the lev" is not of what the page's own replaced.
		const subject = ended ? SUBJECT.exec(before)?.[1] : undefined;
		if (subject !== undefined && !this.#nameWords(page).has(keyFor(subject))) return undefined;
		const found = new Set(
			this.#lineage()
				.filter((l) => this.#entry(ended ? l.to : l.from) === page)
				.map((l) => (ended ? l.from : l.to))
				.filter((id) => this.#entry(id) !== page && this.#nameWords(id).has(unit))
		);
		return found.size === 1 ? [...found][0] : undefined;
	}

	/** `key` as the unit some currency's name ends in ("escudos" as "escudo"). */
	#unit(key: string): string | undefined {
		return [key, singular(key), key.replace(/s$/, ''), key.replace(/es$/, '')].find(
			(k) => k !== undefined && k !== 'money' && this.#units.has(k)
		);
	}

	/**
	 * "Portugal's escudo": the currency of that place and unit in use in the sentence's years, or
	 * else in the page's. A place's own comes before one it shared ("Costa Rica's peso", not the
	 * Central American one). Nothing where more than one is left.
	 */
	#owned(
		unit: string,
		before: string,
		sentence: () => string,
		about: readonly CurrencyId[]
	): CurrencyId | undefined {
		const m = OWNED.exec(before);
		// Not "the Federal Reserve Bank of China's yuan".
		if (!m || /^of$/i.test(m[1] ?? '')) return undefined;
		const owner = m[2]!.replace(NOT_OWNER, '');
		const all = [...this.#unitOf]
			.filter(([id, u]) => u === unit && this.#places.get(id)!.has(owner))
			.map(([id]) => id);
		// Its issuer's, before one only found by that place's name: Ireland's pound, not sterling.
		const issued = all.filter((id) => this.#issuedBy(id, owner));
		let left = issued.length ? issued : all;
		if (!left.length) return undefined;
		const years = yearsIn(sentence()).map((y) => y.year);
		if (years.length) left = left.filter((id) => years.some((y) => this.#fits(id, y, 1)));
		const narrow = (keep: (id: CurrencyId) => boolean) => {
			const kept = left.filter(keep);
			if (kept.length) left = kept;
		};
		if (left.length > 1) narrow((id) => this.#issuers(id).length === 1);
		if (left.length > 1 && !years.length)
			narrow((id) => {
				const [a, b] = this.#span.get(id) ?? [-Infinity, Infinity];
				return about.every((p) => {
					const [from, to] = this.#span.get(this.#entry(p)) ?? [-Infinity, Infinity];
					return a <= to && b >= from;
				});
			});
		if (left.length > 1) narrow((id) => about.includes(id));
		return left.length === 1 ? left[0] : undefined;
	}

	/**
	 * "The second Bolivian boliviano": of the currencies of that unit in the country the text is
	 * about, the one the code beside it gives, or that began or ended in the sentence's year. By
	 * counting only for the first, or where the count comes to the last: articles leave some out.
	 */
	#nth(
		unit: string,
		before: string,
		after: string,
		sentence: () => string,
		about: readonly CurrencyId[],
		plural: boolean
	): CurrencyId | undefined {
		const m = NTH.exec(before);
		if (!m || PIECES.test(after)) return undefined;
		const nth = m[1]!.toLowerCase();
		const whose = m[2]?.trim().toLowerCase();
		const phrase = [nth, whose, unit].filter(Boolean).join(' ');
		const told = about.map((id) => NTH_NAMES[`${id} ${phrase}`]).find(Boolean) ?? NTH_NAMES[phrase];
		if (told !== undefined) return told;
		const home = new Set(about.flatMap((id) => this.#issuers(id).slice(0, 1)));
		const list = (this.#versions.get(unit) ?? []).filter((v) =>
			whose ? v.name.toLowerCase().startsWith(whose) : home.has(this.#issuers(v.id)[0] ?? '')
		);
		// "The "fourth dollar" (ZWL)", "ZWD (first dollars)".
		const code =
			/^["”]?\s*\(([A-Z]{3})\)/.exec(after)?.[1] ??
			/\b([A-Z]{3})\s+\($/.exec(before.slice(0, m.index))?.[1];
		const coded = code === undefined ? undefined : list.find((v) => displayCode(v.id) === code);
		if (coded) return coded.id;
		// "The first lei were struck in 1870": coins.
		if (plural) return undefined;
		const pages = about.filter((id) => this.#unitOf.get(this.#entry(id)) === unit);
		if (!list.length || pages.some((id) => !list.some((v) => v.id === id))) return undefined;
		const years = yearsIn(sentence()).map((y) => y.year);
		const edge = (e: 'from' | 'to', slack: number) => {
			const hit = list.filter((v) => years.some((y) => Math.abs(v[e] - y) <= slack));
			return hit.length === 1 ? hit[0]!.id : undefined;
		};
		const lead = before.slice(0, m.index);
		const side =
			ENDED.test(lead) || ENDED_AFTER.test(after)
				? 'to'
				: BEGAN_AFTER.test(after) || BEGAN.test(lead)
					? 'from'
					: undefined;
		const dated = side && (edge(side, 0) ?? edge(side, 1));
		if (dated !== undefined) return dated;
		// Several at once, as Italy's states had: no first or second among them.
		if (list.some((v, k) => k > 0 && v.from < list[k - 1]!.to - 5)) return undefined;
		const n = ORDINALS.indexOf(nth);
		if (n !== 0 && n !== list.length - 1) return undefined;
		const v = list[n]!;
		return !years.length || years.some((y) => y >= v.from - 1 && y <= v.to + 10) ? v.id : undefined;
	}

	/**
	 * "1,000 old dinars to 1 new dinar": the two sides of a changeover the lineage records, near the
	 * currencies the text is about. By the sentence's year, or the only one there is.
	 */
	#turn(
		unit: string,
		before: string,
		sentence: () => string,
		near: readonly CurrencyId[],
		except: CurrencyId | undefined
	): CurrencyId | undefined {
		const older = OLDER.test(before);
		if (!older && !NEWER.test(before)) return undefined;
		// "New" is often only an adjective: not without an "old" beside it.
		const beside = /\b(?:old|previous|original)\s+["“]?(\p{L}+)/giu;
		if (!older && ![...sentence().matchAll(beside)].some((m) => this.#unit(keyFor(m[1]!)) === unit))
			return undefined;
		const about = [...near, ...(except === undefined ? [] : [except])].map(this.#entry);
		const same = this.#lineage().filter(
			(l) => this.#unitOf.get(this.#entry(older ? l.from : l.to)) === unit
		);
		// The changeovers of the currencies named, and along the same unit's line from them.
		const line = new Set(about);
		for (let grew = true; grew;) {
			grew = false;
			for (const l of same) {
				const [a, b] = [this.#entry(l.from), this.#entry(l.to)];
				if (this.#unitOf.get(a) !== this.#unitOf.get(b) || line.has(a) === line.has(b)) continue;
				line.add(a).add(b);
				grew = true;
			}
		}
		const pair =
			near.length === 2 ? same.filter((l) => l.from === near[0] && l.to === near[1]) : [];
		let turns = pair.length
			? pair
			: same.filter((l) =>
					this.#unitOf.get(this.#entry(l.from)) === this.#unitOf.get(this.#entry(l.to))
						? line.has(this.#entry(l.from)) && line.has(this.#entry(l.to))
						: about.includes(this.#entry(older ? l.to : l.from))
				);
		const years = yearsIn(sentence()).map((y) => y.year);
		if (years.length && !pair.length)
			turns = turns.filter((l) =>
				years.some((y) => Math.abs(y - (l.date ? yearOf(l.date) : NaN)) <= 1)
			);
		// The page's own where it covers both sides ("old manats" on the manat's page), so left plain.
		const found = new Map(
			turns.map((l) => (older ? l.from : l.to)).map((id) => [this.#entry(id), id])
		);
		return found.size === 1 ? [...found.values()][0] : undefined;
	}

	#at(
		text: string,
		words: Word[],
		i: number,
		near: readonly CurrencyId[],
		except: CurrencyId | undefined,
		earlier: Map<Map<CurrencyId, Kind>, CurrencyId>
	): { id: CurrencyId; count: number } | undefined {
		// The longest name that starts here.
		let last = i;
		while (
			last + 1 < words.length &&
			last + 1 - i < this.#longest &&
			/^(?:[\s-]|\s?[(–]|\s&\s)$/u.test(text.slice(words[last]!.end, words[last + 1]!.start))
		)
			last++;
		for (let end = last; end >= i; end--) {
			const key = words
				.slice(i, end + 1)
				.map((w) => w.key)
				.join(' ');
			const unit = end === i ? this.#unit(key) : undefined;
			const cut =
				end === i && /^\p{Lu}/u.test(words[i]!.raw) && AND_COINAGE.test(text.slice(words[i]!.end))
					? this.#names.get(`${key} coinage`)
					: undefined;
			if (cut?.size === 1) return { id: [...cut.keys()][0]!, count: 1 };
			const standard =
				end === i &&
				/^\p{Lu}/u.test(words[i]!.raw) &&
				THE_STANDARD.test(text.slice(0, words[i]!.start)) &&
				ENDS_THERE.test(text.slice(words[i]!.end)) &&
				/\bstandard\b/.test(sentenceOf(text, words[i]!.start, words[i]!.end))
					? this.#names.get(`${key} standard`)
					: undefined;
			if (standard?.size === 1) return { id: [...standard.keys()][0]!, count: 1 };
			if (unit !== undefined) {
				const start = words[i]!.start;
				const told = text.slice(Math.max(0, start - 90), start);
				const after = text.slice(words[i]!.end);
				const said = () => sentenceOf(text, start, words[i]!.end);
				const about = [...near, ...(except === undefined ? [] : [except])];
				const id = COMPOUND_UNIT.test(after)
					? undefined
					: (this.#owned(unit, told, said, about) ??
						this.#nth(unit, told, after, said, about, key !== unit) ??
						this.#turn(unit, told, said, near, except));
				if (id !== undefined) return { id, count: 1 };
			}
			// "The second Bolivian boliviano": a full name, but which of its bearers.
			const ends = words[end]!;
			const start = words[i]!.start;
			const whole = end > i && this.#names.has(key) ? this.#unit(ends.key) : undefined;
			if (
				whole !== undefined &&
				/\b(?:first|second|third|fourth|fifth)\s+$/i.test(text.slice(0, start))
			) {
				const id = this.#nth(
					whole,
					text.slice(Math.max(0, start - 90), ends.start),
					text.slice(ends.end),
					() => sentenceOf(text, start, ends.end),
					[...near, ...(except === undefined ? [] : [except])],
					ends.key !== whole
				);
				if (id !== undefined) return { id, count: end + 1 - i };
			}
			const other = WHERE_ABOUT[key];
			const here = [except, ...near]
				.map((id) => (id === undefined ? undefined : ON_PAGE[id]?.[key]))
				.find((id) => id !== undefined);
			const ids =
				(here !== undefined ? new Map<CurrencyId, Kind>([[here, 'own']]) : undefined) ??
				(other !== undefined && (except === other || near.includes(other))
					? new Map<CurrencyId, Kind>([[other, 'own']])
					: undefined) ??
				this.#names.get(counted(text.slice(0, words[i]!.start), key)) ??
				this.#names.get(key) ??
				(key.endsWith('s') ? this.#names.get(key.slice(0, -1)) : undefined) ??
				(key.endsWith('es') ? this.#names.get(key.slice(0, -2)) : undefined) ??
				this.#names.get(singular(key) ?? '');
			if (!ids) continue;
			if (except !== undefined && OWN_UNIT[words[i]!.raw]?.includes(except) && end === i)
				return { id: except, count: 1 };
			// Part of a longer term ("Syro-Lebanese pound", "Indo-Sasanian") is not this name.
			if (
				/\p{L}-$/u.test(text.slice(0, words[i]!.start)) ||
				/^-\p{L}/u.test(text.slice(words[end]!.end))
			)
				return undefined;
			const count = end + 1 - i;
			const sentence = () => sentenceOf(text, words[i]!.start, words[end]!.end);
			const before = text.slice(Math.max(0, words[i]!.start - 40), words[i]!.start);
			const id = this.#settle(ids, sentence, near, except, {
				name: key,
				nearest: () => nearestYear(text, words[i]!.start),
				// "The rate previously used by the German mark" says which no more than its years do.
				which:
					WHICH.exec(before.slice(-12))?.[0].trim() ??
					(/\b(?:previously|formerly)\b/i.test(before) ? 'previously' : undefined),
				change: BEGAN.test(before)
					? 'began'
					: ENDED.test(before) || ENDED_AFTER.test(text.slice(words[end]!.end))
						? 'ended'
						: undefined,
				version: ((v) => (v ? Number(v[1]) : undefined))(VERSION.exec(before)),
				firstOf: FIRST_THE.test(before) && /^,\s+then\b/i.test(text.slice(words[end]!.end)),
				current: CURRENT.test(before) || AGAIN_AFTER.test(text.slice(words[end]!.end)),
				gloss: /^\s*\((?:\p{Lu}[\p{Ll}-]+:|;|alternative|lit\.|sign)/u.test(
					text.slice(words[end]!.end)
				),
				closest: () => {
					const s = sentence();
					const at = s.indexOf(text.slice(words[i]!.start, words[end]!.end));
					return yearsIn(s)
						.sort((a, b) => Math.abs(a.at - at) - Math.abs(b.at - at))
						.map((y) => y.year);
				}
			});
			// Unsettled: nothing shorter inside it is meant either.
			// "… its satellite Italian lira. … the old Tuscan lira and the new Italian lira."
			const taken =
				id ?? earlier.get(ids) ?? this.#neighbour(key, before, text.slice(words[end]!.end), except);
			if (id !== undefined) earlier.set(ids, id);
			return taken === undefined ? undefined : { id: taken, count };
		}
		// A unit that is no currency's name by itself: "it replaced the escudo at par".
		const unit = this.#neighbour(
			words[i]!.key,
			text.slice(Math.max(0, words[i]!.start - 40), words[i]!.start),
			text.slice(words[i]!.end),
			except
		);
		if (unit !== undefined) return { id: unit, count: 1 };
		// The first of a list that shares the last one's noun: "Spanish, Mexican, and Colombian
		// silver dollars". The list's last name gives the noun.
		const list = /^\p{Lu}[\p{L}-]*((?:,\s+\p{Lu}[\p{L}-]*)*),?\s+(?:and|or)\s+(?=\p{Lu})/u.exec(
			text.slice(words[i]!.start)
		);
		if (list) {
			const at = words[i]!.start + list[0].length;
			const k = words.findIndex((w) => w.start === at);
			const tail = k > i ? this.#at(text, words, k, near, except, new Map()) : undefined;
			if (tail && tail.count > 1) {
				const rest = text.slice(words[k + 1]!.start, words[k + tail.count - 1]!.end);
				const alone = `${words[i]!.raw} ${rest}`;
				const hit = this.#at(alone, wordsOf(alone), 0, near, except, earlier);
				if (hit && hit.count === wordsOf(alone).length) return { id: hit.id, count: 1 };
			}
		}
		const w = words[i]!;
		const same = this.#sameCodes.get(w.raw);
		const about = [...near, ...(except === undefined ? [] : [except])];
		// The ISO code's, but in a text about the other alone.
		const code =
			same !== undefined && about.includes(same) && !about.includes(w.raw)
				? same
				: this.#codes.get(w.raw);
		// Part of a longer term ("EUR-Lex") is not a code.
		const joined = /^-\p{L}/u.test(text.slice(w.end)) || /\p{L}-$/u.test(text.slice(0, w.start));
		// Nor is a word of an inscription in capitals ("PRIMUS DEI GRATIA REX").
		const inscribed =
			/\p{Lu}{4,}\s$/u.test(text.slice(0, w.start)) && /^\s\p{Lu}{4,}/u.test(text.slice(w.end));
		const after = text.slice(w.end);
		// Nor is the start of a longer name ("USD Coin") or a volume ("MAD IV").
		const longer = /^\s(?:Coin|[IVX]+)\b/.test(after);
		const doubtful =
			code !== undefined &&
			DOUBTFUL_CODES.has(w.raw) &&
			!about.includes(code) &&
			!/\d\s$/.test(text.slice(0, w.start)) &&
			!/^\s=/.test(after);
		return code && !joined && !inscribed && !longer && !doubtful
			? { id: code, count: 1 }
			: undefined;
	}
}
