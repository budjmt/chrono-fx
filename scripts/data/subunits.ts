/**
 * What each currency is divided into (cents, kopecks, fils), for its details: read from the
 * {{Infobox currency}} of its Wikipedia article, or quoted from a source where that says nothing,
 * or speaks of another currency the article covers. Pre-decimal units (shillings and pence) are
 * the catalog's (PRE_DECIMAL in overrides.ts).
 */
import { biPapua, B_YEN_SEN, YEMEN_BUQSHA } from './sources/collector-currencies.js';
import { KEBEK } from './sources/older-money.js';
import type { Currency, CurrencySubunit, Details } from '../../src/lib/domain/types.js';
import { book, doc, factbook, masalsky1913, read, wiki, type Citation } from './cite.js';
import { OLDER_SUBUNITS } from './older-currencies.js';
import { plainWikitext, type Infobox } from './sources/wikimedia.js';

/** "{{frac|1|100}}", "{{Fraction|100}}", "<sup>1</sup>⁄<sub>20</sub>": how many make one. */
export function ratioOf(raw: string | undefined): number | undefined {
	const s = raw?.replaceAll(',', '') ?? '';
	const m =
		/\{\{\s*frac(?:tion)?\s*\|\s*(?:(\d+)\s*\|\s*)?(\d+)\s*\}\}/i.exec(s) ??
		/<sup>(\d+)<\/sup>\s*⁄\s*<sub>(\d+)<\/sub>/.exec(s);
	if (!m) return undefined;
	const per = Number(m[2]) / Number(m[1] ?? 1);
	return per > 1 && Number.isInteger(per) ? per : undefined;
}

/** No longer used, or never: worth saying beside the unit. */
const DISUSED =
	/defunct|obsolete|no longer|discontinued|out of circulation|not in circulation|withdrawn/i;
const NEVER = /never|theoretical|notional/i;

/** Text of one field: templates that hold words kept, brackets apart. */
function words(raw: string | undefined): { text: string; aside: string } {
	const kept = (raw ?? '')
		.replace(/<!--[\s\S]*?-->/g, '')
		.replace(/<sup>.*?<\/sup>/g, '')
		.replace(/\{\{\s*(?:efn|refn|citation needed|cn)\b(?:[^{}]|\{\{[^{}]*\}\})*\}\}/gi, '')
		.replace(/\{\{\s*(?:native name|lang|langx)\s*\|[^|{}]*\|([^|{}]*)(?:\|[^{}]*)?\}\}/gi, '$1')
		.replace(/<br\s*\/?>/gi, ' / ');
	const s = plainWikitext(kept).replace(/'{2,}/g, '').replace(/\s+/g, ' ').trim();
	const asides = [...s.matchAll(/\(([^()]*)\)/g)].map((m) => m[1]!);
	const text = s
		.replace(/\s*\([^()]*\)/g, '')
		.replace(/[\s/]+$/, '')
		.trim();
	return { text, aside: asides.join('; ') };
}

/** Plurals the infoboxes leave out: English's own, and words that take an "s". */
const TAKES_S = /^(cent|centavo|centime|c[eéê]ntimo|centésimo|kopeck|piastre|shilling|mill?|dime)$/;
const pluralOf = (name: string) =>
	name === 'penny' ? 'pence' : TAKES_S.test(name) ? `${name}s` : undefined;

/**
 * The units of an infobox, largest first. Undefined when it names none, or in a way this can't
 * read as one plain name each (several languages, years): those are in READINGS.
 */
export function infoboxSubunits(box: Infobox | undefined): CurrencySubunit[] | undefined {
	const out: CurrencySubunit[] = [];
	for (const i of [1, 2, 3]) {
		const { text, aside } = words(box?.[`subunit_name_${i}`]);
		if (!text) continue;
		const per = ratioOf(box![`subunit_ratio_${i}`]);
		if (!per || !/^[\p{L}\p{M}’'ʻ -]+$/u.test(text) || /\b(or|none)\b/i.test(text))
			return undefined;
		// Lower case, as words are in English; German nouns keep theirs.
		const name = /^(Pfennig|Reichspfennig)$/i.test(text)
			? text[0]!.toUpperCase() + text.slice(1)
			: text[0]!.toLowerCase() + text.slice(1);
		const inline = words(box![`subunit_inline_note_${i}`]);
		const said = `${aside} ${inline.text} ${inline.aside}`;
		// Not an Arabic plural: in English it is 1000 fils, not 1000 fulūs.
		const p = words(box![`plural_subunit_${i}`]);
		const given = /arabic|note/i.test(p.aside) ? '' : p.text.toLowerCase();
		const plural =
			pluralOf(name) ??
			(given !== name.toLowerCase() && /^[\p{L}\p{M}]+$/u.test(given) ? given : undefined);
		// "s or /–": the first. Some give it in brackets after the name: "cent (c)".
		const symbol = [words(box![`symbol_subunit_${i}`]).text, aside]
			.map((x) => x.split(/,|\s+or\s+/)[0]!.trim())
			.find((x) => /^(?:[\p{L}¢₥₰]{1,2}|[\p{L}]{1,2}\.)$/u.test(x));
		out.push({
			name,
			per,
			...(plural ? { plural } : {}),
			...(symbol ? { symbol } : {}),
			...(NEVER.test(said) ? { use: 'never' } : DISUSED.test(said) ? { use: 'past' } : {})
		});
	}
	return out.length ? out.sort((a, b) => a.per - b.per) : undefined;
}

const unit = (
	per: number,
	name: string,
	plural = pluralOf(name),
	symbol?: string,
	more: Pick<CurrencySubunit, 'use' | 'years'> = {}
): CurrencySubunit => ({
	name,
	per,
	...(plural && plural !== name ? { plural } : {}),
	...(symbol ? { symbol } : {}),
	...more
});
const past = { use: 'past' } as const;

/** Infoboxes read by hand: a name in several languages, with years, or misspelt. */
const READINGS: Record<string, CurrencySubunit[]> = {
	BEF: [unit(100, 'centime', undefined, 'c.')],
	BOL: [unit(100, 'centavo')],
	CHF: [
		unit(100, 'Rappen', undefined, 'Rp.'),
		unit(100, 'centime', undefined, 'c.'),
		unit(100, 'centesimo', 'centesimi', 'ct.'),
		unit(100, 'rap', 'raps', 'rp.')
	],
	CNY: [unit(10, 'jiao', undefined, '角'), unit(100, 'fen', undefined, '分')],
	CSK: [unit(100, 'haléř'), unit(100, 'halier')],
	CUC: [unit(100, 'centavo', undefined, '¢')],
	CYP: [unit(100, 'cent'), unit(1000, 'mil')],
	CZK: [unit(100, 'haléř', undefined, 'h')],
	DDM: [unit(100, 'Pfennig', undefined, 'pf')],
	// The infobox spells it with a Greek omicron.
	GRD: [unit(100, 'lepton', 'lepta', 'λ')],
	GWP: [unit(100, 'centavo')],
	HKD: [unit(100, 'cent'), unit(1000, 'mil', undefined, undefined, past)],
	HUF: [unit(100, 'fillér', undefined, undefined, { years: 'to 1999' })],
	IEP: [unit(100, 'penny', undefined, 'p')],
	ILP: [
		unit(1000, 'mil', undefined, undefined, { years: '1951–1952' }),
		unit(1000, 'pruta', 'prutot', undefined, { years: '1952–1960' }),
		unit(100, 'agora', 'agorot', undefined, { years: '1960–1980' })
	],
	ILR: [unit(100, 'new agora', 'new agorot')],
	ILS: [unit(100, 'agora', 'agorot')],
	ITL: [unit(100, 'centesimo', 'centesimi', undefined, past)],
	JOD: [unit(10, 'dirham'), unit(100, 'qirsh'), unit(100, 'piastre'), unit(1000, 'fils')],
	LTL: [unit(100, 'centas', 'centai', 'ct')],
	LUF: [unit(100, 'centime', undefined, 'Cmes')],
	LVL: [unit(100, 'santīms', 'santīmi', 's')],
	MAD: [unit(100, 'santim', 'santimat')],
	// A dirham in English takes an "s"; the infobox gives the Arabic plural.
	QAR: [unit(100, 'dirham', 'dirhams')],
	PLN: [unit(100, 'grosz', 'groszy', 'gr')],
	PES: [
		unit(5, 'peseta', 'pesetas', undefined, { years: '1880–1882' }),
		unit(10, 'dinero', 'dineros'),
		unit(100, 'centavo')
	],
	PHP: [unit(100, 'sentimo'), unit(100, 'centavo')],
	RSD: [unit(100, 'para', undefined, undefined, past)],
	RUB: [unit(100, 'kopeck', undefined, 'к')],
	SKK: [unit(100, 'halier', undefined, 'h')],
	SOS: [unit(100, 'cent')],
	TND: [unit(1000, 'millime', 'millimes')],
	'X-AHG': [
		unit(60, 'kreuzer', undefined, undefined, { years: 'to 1857' }),
		unit(100, 'kreuzer', undefined, undefined, { years: 'from 1857' })
	],
	'X-AHK': [unit(100, 'heller'), unit(100, 'fillér')]
};

const PARA = 'The dinar was subdivided into 100 para';
const para = (article: string) => ({ units: [unit(100, 'para')], cite: wiki(article, PARA) });
const STOTINKI = {
	units: [unit(100, 'stotinka', 'stotinki', 'ст.')],
	cite: wiki('Bulgarian lev', 'The lev was subdivided into 100 stotinki')
};
const CENTIMES = {
	units: [unit(100, 'centime')],
	cite: wiki('Algerian franc', 'It was subdivided into 100 centimes')
};

/**
 * Quoted, where the article has no infobox, or one about a later currency it also covers (the
 * Angolan kwanza of 1977 had lwei; the infobox gives today's cêntimos).
 */
export const CITED_SUBUNITS: Record<string, { units: CurrencySubunit[]; cite: Citation }> = {
	...Object.fromEntries(
		Object.entries(OLDER_SUBUNITS).map(([id, { units, cite }]) => [
			id,
			{
				units: units.map(({ name, per, plural, years }) =>
					unit(per, name, plural, undefined, years ? { years } : {})
				),
				cite
			}
		])
	),
	// R-171
	'X-YEM': { units: [unit(40, 'buqsha', 'buqsha')], cite: YEMEN_BUQSHA },
	'X-DZB': {
		units: [unit(24, 'mazuna', 'mazunas')],
		cite: book('pamuk-2000', 183, 'twenty-four billon mazunas')
	},
	'X-SDM': {
		units: [unit(20, 'piastre', 'piastres')],
		cite: book('sd-cbos-museum', 25, '(20 piaster) -Minted in Omdurman 1310H-1892 A.D')
	},
	'X-CNC': {
		units: [unit(100, 'cent', 'cents')],
		cite: wiki('Chinese customs gold unit', 'was divided into 100 cents')
	},
	'X-MUL': {
		units: [unit(20, 'sol', 'sols')],
		cite: doc('liganda-re', '3 Mascarenes Livres (= 60 Sols)')
	},
	'X-JPB': { units: [unit(100, 'sen', 'sen')], cite: B_YEN_SEN },
	'X-XTU': {
		units: [unit(100, 'köpejek', 'köpejek')],
		cite: wiki('Tuvan akşa', 'It was subdivided into 100 kɵpejek')
	},
	'X-VNT': {
		units: [unit(10, 'hào', 'hào'), unit(10, 'xu', 'xu')],
		cite: wiki(
			'North Vietnamese đồng',
			'It was subdivided into 10 hào, each itself divided into 10 xu'
		)
	},
	'X-IDB': {
		units: [unit(100, 'sen', 'sen')],
		cite: biPapua(275, 'koin dengan pecahan 1, 5, 10, 25, dan 50 sen')
	},
	'X-IDK': {
		units: [unit(100, 'sen', 'sen')],
		cite: read(
			'Liganda, “Riau Archipelago (Indonesia): currency units”',
			'https://www.liganda.ch/ligmohi/IDRU_ccyunit.html',
			'Rupiah / 100 Sen'
		)
	},
	'X-ETM': {
		units: [
			unit(16, 'gersh', undefined, undefined, { years: 'to 1931' }),
			unit(100, 'metonnya', 'metonnyas', undefined, { years: 'from 1931' })
		],
		cite: wiki('Ethiopian birr', 'the birr becoming equal to 100 metonnyas')
	},
	// The copper coin's rate moved: 44 to 64 to the tenga in Bukhara, 35 to 70 in Khiva (Schuyler, 1876).
	'X-UZB': {
		units: [unit(64, 'pul', 'pul', undefined, { years: 'about 1913' })],
		cite: masalsky1913('въ теньгѣ 64 пулы')
	},
	'X-UZV': {
		units: [unit(32, 'pul', 'pul', undefined, { years: 'about 1913' })],
		cite: masalsky1913('въ теньгѣ содержится 32 мѣдныхъ пулы')
	},
	'X-ITO': {
		units: [unit(30, 'tarì', 'tarì'), unit(600, 'grano', 'grani')],
		cite: book('kelly-cambist-1821', 313, [
			'Accounts are kept in Onzie, of 30 Tari',
			'each Taro being subdivided into 20'
		])
	},
	'X-XLP': {
		units: [
			unit(20, 'sol parisis', 'sols parisis'),
			unit(240, 'denier parisis', 'deniers parisis')
		],
		cite: wiki(
			'Livre parisis',
			'the Paris livre was divided into 20 Paris sols (sols parisis) based on the Roman solidus or 240 Paris deniers (deniers parisis) based on the Roman denarius, 12 deniers to each sol'
		)
	},
	'X-RUK': {
		units: [unit(20, 'nogata', 'nogaty'), unit(25, 'kuna', 'kuny'), unit(50, 'rezana', 'rezany')],
		cite: wiki(
			"Money of Kievan Rus'",
			'The early grivna could be divided into 20 nogatÿ, 25 kunÿ, or 50 rezanÿ.'
		)
	},
	'X-XTB': {
		units: [unit(15, 'skar')],
		cite: wiki('Tibetan tangka', 'It was subdivided into 15 skar')
	},
	// R-138
	'X-ESR': {
		// The décima's ten: the decree of 1848, art. 9 (histories.ts).
		units: [
			unit(34, 'maravedí', 'maravedís', undefined, { years: 'to 1855' }),
			unit(10, 'décima', 'décimas', undefined, { years: 'from 1848' }),
			unit(100, 'céntimo', undefined, undefined, { years: 'from 1854' })
		],
		cite: read(
			'Santacreu Soler, J. M. (1994). “La revolución monetaria española de 1868”. Anales de Historia Contemporánea, 10, p. 513',
			'https://revistas.um.es/analeshc/article/view/89911',
			[
				'Entre 1854 y 1864 se acuñaron monedas de cobre de 5, 10 y 25 céntimos de real',
				'Juan Bruil suprimió definitivamente por decreto el maravedí como unidad de cuenta, sustituyéndolo por el real que se dividía en 100 céntimos de real.',
				'las monedas de medio real valían 17 maravedís'
			]
		)
	},
	'X-ITD': {
		units: [unit(20, 'soldo', 'soldi'), unit(240, 'denaro', 'denari')],
		cite: wiki('Piedmontese scudo', 'each of 20 soldi or 240 denari')
	},
	'X-EGR': {
		units: [unit(7, 'obol')],
		cite: book('harper-2016', 814, '7 obols = 1 drachma')
	},
	// R-137
	'X-XGA': {
		units: [unit(2, 'drachm'), unit(12, 'obol')],
		cite: doc('head-1911-aegina', ['Stater, 194 grs. Drachm, 97 grs.', 'Obol, 16 grs.'])
	},
	'X-XGK': {
		units: [unit(3, 'drachm')],
		cite: doc('head-1911-corinth', 'the Corinthian drachm (1/3 stater) of about 44 grs.')
	},
	// R-130
	'X-CZG': {
		units: [unit(12, 'parvus', 'parvi')],
		cite: wiki('Prague groschen', 'The groschen was subdivided into twelve parvus ("small") coins')
	},
	'X-INY': {
		units: [unit(2, 'pratapa')],
		cite: wiki('Vijayanagara coinage', '1 gold Varaha = 2 Pratapas')
	},
	AOK: {
		units: [unit(100, 'lwei')],
		cite: wiki('Angolan kwanza', 'which was then subdivided into 100 lwei')
	},
	AON: {
		units: [unit(100, 'lwei')],
		cite: factbook(1995, 'Angola', '1 new kwanza (NKz) = 100 lwei')
	},
	ARS: {
		units: [unit(100, 'centavo')],
		cite: wiki('Argentine peso', 'It is subdivided into 100 centavos')
	},
	// R-134: today's currency, in an article shared with older ones, whose infobox doesn't say that
	// the unit is out of use, or was never issued.
	ALL: {
		units: [unit(100, 'qindarkë', 'qindarka', undefined, past)],
		cite: wiki('Albanian lek', 'Historically, it was subdivided into 100 qintars')
	},
	EGP: {
		units: [
			unit(100, 'piastre', undefined, 'PT'),
			unit(1000, 'millieme', 'milliemes', undefined, past)
		],
		cite: wiki('Egyptian pound', [
			'is divided into 100 piastres',
			'Each pound was also historically divided into 1,000 milliemes'
		])
	},
	GYD: {
		units: [unit(100, 'cent', undefined, undefined, past)],
		cite: wiki('Guyanese dollar', [
			'coins were introduced in denominations of 1, 5, 10, 25 and 50 cents',
			'The coins ceased to be legal tender in 1992'
		])
	},
	KMF: {
		units: [unit(100, 'centime', undefined, undefined, { use: 'never' })],
		cite: wiki(
			'Comorian franc',
			'It is nominally subdivided into 100 centimes, although no centime denominations have ever been issued'
		)
	},
	LAK: {
		units: [unit(100, 'att', undefined, undefined, past)],
		cite: wiki(
			'Lao kip',
			'one kip was divided into 100 att (ອັດ) which are no longer in regular use'
		)
	},
	UYU: {
		units: [unit(100, 'centésimo', undefined, undefined, past)],
		cite: wiki(
			'Uruguayan peso',
			'is subdivided into 100 centésimos, although centésimos are not currently in use'
		)
	},
	// Early Irish law's units of value (R-089): the sét and the scruple of silver.
	'X-IEB': {
		units: [unit(2, 'sét', 'séts'), unit(24, 'scruple', 'scruples')],
		cite: read(
			'Kelly, F. (1997). Early Irish Farming. Dublin Institute for Advanced Studies, p. 587',
			'https://archive.org/details/earlyirishfarmin0000kell',
			'1 ungae or ounce (of silver) = 24 scruples = 2 séts = ⅓ cumal'
		)
	},
	BAD: {
		units: [unit(100, 'para')],
		cite: factbook(1995, 'Bosnia and Herzegovina', '1 dinar = 100 para')
	},
	BAN: {
		units: [unit(100, 'para')],
		cite: factbook(1995, 'Bosnia and Herzegovina', '1 dinar = 100 para')
	},
	BBD: {
		units: [unit(100, 'cent')],
		cite: factbook(1995, 'Barbados', '1 Barbadian dollar (Bds$) = 100 cents')
	},
	BGL: STOTINKI,
	BGM: STOTINKI,
	BGO: STOTINKI,
	BUK: {
		units: [unit(100, 'pya', 'pyas')],
		cite: factbook(1990, 'Burma', '1 kyat (K) = 100 pyas')
	},
	CLP: {
		units: [unit(100, 'centavo')],
		cite: factbook(1995, 'Chile', '1 Chilean peso (Ch$) = 100 centavos')
	},
	HNL: {
		units: [unit(100, 'centavo')],
		cite: factbook(1990, 'Honduras', '1 lempira (L) = 100 centavos')
	},
	JPY: {
		units: [unit(100, 'sen', undefined, undefined, past)],
		cite: factbook(1990, 'Japan', '1 yen (Y) = 100 sen')
	},
	MAF: {
		units: [unit(100, 'centime')],
		cite: wiki('Moroccan franc', 'It was divided into 100 centimes')
	},
	MOP: {
		units: [unit(100, 'avo', 'avos')],
		cite: wiki('Macanese pataca', 'It is subdivided into 100 avos')
	},
	MXP: {
		units: [unit(100, 'centavo')],
		cite: factbook(1990, 'Mexico', '1 Mexican peso (Mex$) = 100 centavos')
	},
	SDP: {
		units: [unit(100, 'piastre', undefined, 'PT'), unit(1000, 'millim', 'millims', 'mm')],
		cite: wiki(
			'Sudanese pound',
			'the post 1956 Sudanese pound was divided into 100 PT, each subdivided into 10 mms'
		)
	},
	UGX: {
		units: [unit(100, 'cent', undefined, undefined, { years: 'to 2013' })],
		cite: factbook(1995, 'Uganda', '1 Ugandan shilling (USh) = 100 cents')
	},
	'X-ATC': {
		units: [unit(100, 'groschen')],
		cite: wiki('Austrian schilling', 'The schilling was divided into 100 Groschen')
	},
	'X-BCF': {
		units: [unit(100, 'centime')],
		cite: wiki('Congolese franc', 'In the past, it was subdivided into 100 centimes')
	},
	'X-DZF': CENTIMES,
	'X-DZR': CENTIMES,
	'X-RUE': {
		units: [unit(100, 'kopeck')],
		cite: wiki('Russian ruble', 'when it was divided into 100 kopecks')
	},
	'X-YUF': para('Yugoslav dinar'),
	'X-YUG': para('Yugoslav dinar in Serbia and Montenegro'),
	'X-YUO': para('Yugoslav dinar in Serbia and Montenegro'),
	YUD: para('Yugoslav dinar'),
	YUM: para('Yugoslav dinar in Serbia and Montenegro'),
	YUN: para('Yugoslav dinar'),
	YUR: para('Yugoslav dinar in Serbia and Montenegro'),
	ZRN: {
		units: [unit(100, 'new likuta', 'new makuta', 'NK')],
		cite: wiki('Zaire (currency)', 'It was subdivided into 100 new makuta (symbol: "NK")')
	},
	ZRZ: {
		units: [unit(100, 'likuta', 'makuta', 'K'), unit(10000, 'sengi', undefined, 's')],
		cite: wiki('Zaire (currency)', [
			'The zaire was subdivided into 100 makuta (singular: likuta, symbol: "K"',
			'each of 100 sengi (symbol: "s"'
		])
	},
	// R-139
	'X-CNH': {
		units: [unit(1000, 'wén', 'wén')],
		cite: wiki('Huizi (currency)', 'dào (道, equal to a guàn or 1000 wén)')
	},
	'X-CNP': {
		units: [unit(1000, 'wén', 'wén')],
		cite: book(
			'peng-1994',
			537,
			'Each string was equated with 1,000 copper cash or 1 ounce of silver.'
		)
	},
	// R-139
	'X-DEB': {
		units: [unit(72, 'grote', 'grote'), unit(360, 'schwaren', 'schwaren')],
		cite: wiki('Bremen thaler', 'It was divided into 72 Grote, each of 5 Schwaren.')
	},
	'X-CHG': {
		units: [unit(12, 'sol', 'sols'), unit(144, 'denier', 'deniers')],
		cite: doc('liganda-chge', 'Florin / 12 Sols / 12 Deniers')
	},
	// R-139
	'X-MMS': {
		units: [unit(16, 'pe', 'pe'), unit(64, 'pya', 'pyas')],
		cite: wiki(
			'Myanmar kyat',
			'It was divided into 16 pe, each of 4 pya, with the mu and mat worth 2 and 4 pe, respectively.'
		)
	},
	// R-139
	'X-SEM': {
		units: [unit(8, 'öre', 'öre'), unit(24, 'örtug', 'örtugar'), unit(192, 'penning', 'penningar')],
		cite: book('edvinsson-2010-ch3', 70, [
			'The following relation: 1 mark = 8 öre = 24 örtug, held everywhere in Sweden.',
			'one mark was equal to 192 Swedish pennies or penning'
		])
	},
	'X-PTL': {
		units: [unit(20, 'soldo', 'soldos'), unit(240, 'dinheiro', 'dinheiros')],
		cite: wiki(
			'Portuguese dinheiro',
			'For accounting purposes, twelve dinheiros equalled one soldo and twenty soldos equal one libra (pound).'
		)
	},
	// R-139
	'X-AMT': {
		units: [unit(10, 'denaro', 'denari'), unit(40, 'follaro', 'folleri')],
		cite: doc(
			'pegolotti-evans-1936',
			'Il bisante di Romania si conta 10 taccolini d’argento, e il taccolino vale denari 10 d’Erminia, e ’l denaro vale 4 folleri.'
		)
	},
	// R-024
	'X-INB': {
		units: [unit(24, 'dokda', 'dokda'), unit(48, 'trambiya', 'trambiya')],
		cite: read(
			'Gazetteer of the Bombay Presidency, vol. V: Cutch, Pálanpur, and Mahi Kántha (1880), p. 111',
			'https://archive.org/details/in.ernet.dli.2015.546999',
			'the dokda equal to 1/24th of a kori, and the trámbia equal to 1/48th of a kori'
		)
	},
	'X-INL': {
		units: [
			unit(7, 'fanam', 'fanams'),
			unit(28, 'chuckram', 'chuckrams'),
			unit(448, 'cash', 'cash')
		],
		cite: read(
			'Nagam Aiya, V. (1906). The Travancore State Manual, vol. III. Trivandrum: Government Press, p. 540',
			'https://archive.org/details/india.history.resource.117312',
			['16 cash = 1 chuckram', '4 chs. = 1 fanam', '7 fs. (28 chs.) = 1 Travancore Rupee']
		)
	},
	'X-XRP': {
		units: [unit(12, 'dinar', 'dinars'), unit(360, 'follaro', 'follari')],
		cite: book('zivkovic-1985', 36, [
			'denar — grossos = 30 folara',
			'perpera — yperperus = 12 groša (denara)'
		])
	},
	'X-ITA': {
		units: [unit(20, 'soldo', 'soldi'), unit(100, 'centesimo', 'centesimi')],
		cite: wiki('Parman lira', 'it was subdivided into 20 soldi or 100 centesimi')
	},
	'X-ITC': {
		units: [unit(100, 'centesimo', 'centesimi')],
		cite: read(
			'Noback, C. and Noback, F. (1858). Münz-, Maass- und Gewichtsbuch. Leipzig: Brockhaus, p. 489, “Modena”',
			'https://archive.org/details/10291470bsb',
			'zu 100 Centesimi'
		)
	},
	// R-140
	'X-MAM': {
		units: [unit(10, 'ounce', 'ounces'), unit(40, 'blanquil', 'blanquils')],
		cite: read(
			'The Statesman’s Year-Book, 1913, p. 1182, “Morocco: Money, Weights, and Measures”',
			'https://en.wikisource.org/wiki/Page:Statesman%27s_Year-Book_1913.djvu/1182',
			['The Ounce or Okia = 4 Blankeels', 'The Mitkal = 10 Ounces']
		)
	},
	'X-LRL': {
		units: [unit(100, 'cent', 'cents')],
		cite: wiki('Liberian dollar', 'It is divided into 100 cents.')
	},
	'X-ZAT': {
		units: [unit(20, 'shilling', 'shillings'), unit(240, 'penny', 'pence')],
		cite: wiki(
			'South African pound',
			'Between 1869 and 1872, the ZAR in Transvaal issued notes for 6d, 1/–, 2/6, 5/–, 10/–, £1, £5 and £10.'
		)
	},
	'X-CHZ': {
		units: [unit(40, 'Schilling', 'Schilling'), unit(60, 'Kreuzer', 'Kreuzer')],
		cite: book(
			'kelly-cambist-1821',
			374,
			'Florins of 60 Creutzers, or 480 Hellers; or in Florins of 40 Shillings'
		)
	},
	'X-XKB': {
		units: [unit(6, 'dirham', 'dirhams')],
		cite: KEBEK('silver sixth dinar (or dirham)')
	},
	'X-XIK': {
		units: [unit(6, 'dirham', 'dirhams')],
		cite: book('iranica-dinar', 4, 'defined as the equivalent of six silver dirhams')
	},
	'X-CNQ': {
		units: [unit(1000, 'wén', 'wén')],
		cite: wiki('Jiaozi (currency)', 'which was equal to one thousand coins')
	},
	'X-VNH': {
		units: [unit(10, 'hào', 'hào'), unit(100, 'xu', 'xu')],
		cite: wiki(
			'North Vietnamese đồng',
			'It was subdivided into 10 hào, each itself divided into 10 xu.'
		)
	}
};

/**
 * The one currency an infobox speaks of, where the article covers several and `isInfoboxAbout`
 * can't tell by its ISO code.
 */
export const INFOBOX_IS_ABOUT = new Set(
	'AOA ATS BGN CDF CNY ESP IEP MMK MTL MVR MXN RUB SDG X-HUP X-ZWF'.split(' ')
);

/**
 * Whether an infobox shared by several currencies speaks of `c`: the one in use whose ISO code it
 * gives (the złoty's is PLN's, not that of 1832), or one named above.
 */
export const isInfoboxAbout = (c: Currency, box: Infobox | undefined): boolean =>
	INFOBOX_IS_ABOUT.has(c.id) || (c.validTo === undefined && !!c.iso && box?.iso_code === c.iso);

/** Every currency's sub-units, for `Details.subunits`. */
export function subunitsByCurrency(
	currencies: readonly Currency[],
	boxes: ReadonlyMap<string, Infobox | undefined>
): NonNullable<Details['subunits']> {
	const entries = currencies.filter((c) => !c.familyOf);
	const readers = Map.groupBy(entries, (c) => c.wiki);
	const out: NonNullable<Details['subunits']> = {};
	for (const c of entries) {
		const cited = CITED_SUBUNITS[c.id];
		if (cited) {
			const { citation, url } = cited.cite;
			out[c.id] = { units: cited.units, source: { citation, url } };
			continue;
		}
		// Never decimal: its units are the catalog's.
		if (!c.wiki || (c.preDecimal?.length && c.preDecimal.at(-1)!.until === undefined)) continue;
		const box = boxes.get(c.wiki);
		if (readers.get(c.wiki)!.length > 1 && !isInfoboxAbout(c, box)) continue;
		const units = READINGS[c.id] ?? infoboxSubunits(box);
		if (units) out[c.id] = { units };
	}
	return out;
}
