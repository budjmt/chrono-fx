/**
 * Passages quoted from the sources, for currencies whose Wikipedia article is missing, about
 * something else (a neighbour's coin) or short on this currency, shown first in their details (Details.histories). None of
 * the text is the app's: each excerpt is its source's own words, in its own language, checked
 * against the source by `pnpm data:citations`. Parts of one excerpt are shown joined by "[…]",
 * where a footnote mark or some words are left out.
 */
import {
	DALRYMPLE_CLOTH,
	DAMPIER_TRAFFIC,
	DAVIS_MAS,
	FORREST_CASH,
	FORREST_CLOTH,
	GOLD_AND_TIN,
	HOUSE_TAX,
	MAKASSAR_CLOTH,
	MAKASSAR_KING,
	MAKASSAR_RICE,
	MALACCA_COINS,
	PASAI_COINS,
	PEDIR_COINS,
	TAVERNIER_COIN,
	TIN_PIECES
} from './malay-coins.js';
import {
	BASE_SILVER,
	COINS_FROM_1595,
	HAMILTON_GALLS,
	KINGS_ORDER,
	MINT_MASTER,
	MOURA_COINS,
	PLOT_OF_1642,
	SAN_ANTONIO
} from './khmer-coins.js';
import { COD_1701, COD_1702, POPE } from './newfoundland-cod.js';
import { ANU_SIGLOS, ELAYI_DEVALUED, PHOENICIAN_COINS, TARSUS_EGYPT } from './ancient.js';
import { CATTLE_MONEY_PASSAGES } from './cattle-money.js';
import { cigManchuria, slatin } from './collector-currencies.js';
import { bechhofer, NORTH_NOTES, NORTH_OLD } from './civil-war-roubles.js';
import { SYMES_END, SYMES_ISSUE, SYMES_PAR } from './biafra.js';
import { pogrebetsky } from './far-east-roubles.js';
import { BROCK, HARIGAMI } from './crop-units.js';
import { CHACON, WORLD_TODAY } from './missing-currencies.js';
import { MASAKI, PALLAVER_2015, PASQUIER } from './africa-money.js';
import {
	AXES,
	AXES_1528,
	AXES_IXTLILXOCHITL,
	AXES_MOTOLINIA,
	AXES_TETIQUIPA,
	BEAD_MAKING,
	CARATO_1604,
	CARATO_END,
	CARATO_MARKET,
	CARATO_UNIT,
	CARATO_WORTH,
	CHAQUIRA_ENDED,
	CHAQUIRA_FIRST,
	CHAQUIRA_MARKET,
	CHAQUIRA_PRICE,
	CHAQUIRA_TRIBUTE,
	SAGUIER
} from './american-goods.js';
import { ERCKMANN, FALUS_MATHEWS, GODARD, LEARED, NASIRI, WINDUS } from './missing-currencies.js';
import { CHUMASH_TRADE, DENTALIUM_MONEY, DENTALIUM_STRINGS } from './american-goods-more.js';
import { IMMIGRATION_1911, LETTER_1890, MLR_1935 } from './coal-scrip.js';
import { HILTON_1960, SULLIVAN, TAN_2011 } from './truck-tickets.js';
import {
	CARANDIRU,
	LOPES_2025,
	KALINICH_1978,
	SAN_QUENTIN,
	CAPSULE_DIARY,
	CAPSULE_TRIALS,
	DULUTH,
	MORGANTOWN,
	PJP_2022,
	STAMPS_2024,
	WSJ_2008
} from './prison-money.js';
import { HANSEN_WANG, TAN_HORSES } from './rice-silk.js';
import { GOODS_HISTORIES } from './goods-histories.js';
import { OLDER_HISTORIES, OLDER_LANGUAGES } from './older-money.js';
import type { Currency, CurrencyHistory, CurrencyId } from '../../../src/lib/domain/types.js';
import {
	armas2001,
	little2017,
	becker1968,
	book,
	bookText,
	daiIchi1909,
	doc,
	lemkin,
	logofet1911,
	masalsky1913,
	read,
	sapequesPress,
	schroeder1905,
	wiki,
	type Citation,
	butlin1953,
	dargent2021,
	commercialRelations,
	commercialRelations1856,
	garciaCompendio,
	garciaModerna,
	schoenrich1918,
	eckfeldt1852,
	flatt1988,
	simons1868,
	casarino1922,
	gouge1852,
	mccullough1983,
	mulhall1869,
	shortt1925,
	wolbers1861,
	surinaamscheAlmanak1827
} from '../cite.js';

interface Excerpt {
	cite: Citation;
	/** BCP 47 language of the passage, when not English. */
	lang?: string;
	/**
	 * The passage follows straight on from the one before in the source (a footnote mark aside),
	 * so nothing between them is left out. Without it, "[…]" marks the gap.
	 */
	follows?: true;
}

interface History {
	id: CurrencyId;
	excerpts: Excerpt[];
}

const LOCATELLI = (page: number, quote: string | string[]) => book('locatelli-2025', page, quote);
const MERO = (page: number, quote: string | string[]) => book('blet-lemarquand-2010', page, quote);
const PAMUK = (page: number, quote: string | string[]) => book('pamuk-2000', page, quote);
const DOC5 = (page: number, quote: string | string[]) => book('grierson-doc5-1999', page, quote);
const DEVROEY = (page: number, quote: string | string[]) => book('devroey-2015', page, quote);
const PENG = (page: number, quote: string | string[]) => book('peng-1994', page, quote);
const HAIDER = (page: number, quote: string | string[]) => book('haider-2024', page, quote);
const CHALMERS = (page: number, quote: string | string[]) => book('chalmers-1893', page, quote);
/** Chalmers where the scan's text is garbled: read on the page image (2026-12-31). */
const CHALMERS_SEEN = (page: number, quote: string | string[]) =>
	read(
		`Chalmers, R. (1893). A History of Currency in the British Colonies. London: HMSO, p. ${page}`,
		'https://archive.org/details/historyofcurrenc00chaluoft',
		quote
	);
const DINAR = (page: number, quote: string | string[]) => book('iranica-dinar', page, quote);
const DIRHAM = (page: number, quote: string | string[]) => book('iranica-dirham', page, quote);
const BACHARACH = (page: number, quote: string | string[]) => book('bacharach-1973', page, quote);
const MUNRO = (page: number, quote: string | string[]) => book('munro-2009', page, quote);
const PENG_EARLY = (page: number, quote: string | string[]) => book('peng-1994-early', page, quote);
const SEEGER = (page: number, quote: string | string[]) => book('seeger-1978', page, quote);
const FRAGNER = (page: number, quote: string | string[]) => book('fragner-1987', page, quote);
const ACHAEMENID = (quote: string | string[]) => wiki('Achaemenid coinage', quote);
const DEBEN = (quote: string | string[]) => wiki('Deben (unit)', quote);
const GUILDER = (quote: string | string[]) => wiki('Dutch guilder', quote);
const RIKSDALER = (quote: string | string[]) => wiki('Swedish riksdaler', quote);
const en = (cite: Citation): Excerpt => ({ cite });
const fr = (cite: Citation): Excerpt => ({ cite, lang: 'fr' });
const de = (cite: Citation): Excerpt => ({ cite, lang: 'de' });
const ja = (cite: Citation): Excerpt => ({ cite, lang: 'ja' });
const tr = (cite: Citation): Excerpt => ({ cite, lang: 'tr' });
const ca = (cite: Citation): Excerpt => ({ cite, lang: 'ca' });
const ro = (cite: Citation): Excerpt => ({ cite, lang: 'ro' });
const nl = (cite: Citation): Excerpt => ({ cite, lang: 'nl' });
const pt = (cite: Citation): Excerpt => ({ cite, lang: 'pt' });
const es = (cite: Citation): Excerpt => ({ cite, lang: 'es' });
const zh = (cite: Citation): Excerpt => ({ cite, lang: 'zh' });
const it = (cite: Citation): Excerpt => ({ cite, lang: 'it' });
const ru = (cite: Citation): Excerpt => ({ cite, lang: 'ru' });
const sl = (cite: Citation): Excerpt => ({ cite, lang: 'sl' });
const sq = (cite: Citation): Excerpt => ({ cite, lang: 'sq' });
const sk = (cite: Citation): Excerpt => ({ cite, lang: 'sk' });
const cs = (cite: Citation): Excerpt => ({ cite, lang: 'cs' });
const hu = (cite: Citation): Excerpt => ({ cite, lang: 'hu' });
const pl = (cite: Citation): Excerpt => ({ cite, lang: 'pl' });
const hr = (cite: Citation): Excerpt => ({ cite, lang: 'hr' });

/** The Leeward Islands' common dollar of 1800 on, and the date an island's pound became sterling. */
const leeward = (sterling: string): Excerpt[] => [
	en(
		CHALMERS(76, [
			'With the dawn of the nineteenth century the doubloon, as 16 dollars, came to be the standard coin of the Leeward Islands',
			'Antigua, Montserrat, Nevis, and St. Kitts agreed in having a common rating of the dollar at 9s., or 12 bits'
		])
	),
	en(CHALMERS(78, ['The next step was to assimilate the money of account to sterling', sterling]))
];
/** The end of the Continental bills, on the pages of the colonies that issued them. */
const FUNDING_ACT = en(
	read(
		'An Act making provision for the [payment of the] Debt of the United States, 4 August 1790, ch. 34, § 3, 1 Stat. 138, 140',
		'https://www.govinfo.gov/content/pkg/STATUTE-1/pdf/STATUTE-1-Pg138.pdf',
		[
			'a loan to the full amount of the said domestic debt be, and the same is hereby proposed',
			'the sums which shall be subscribed thereto, be payable in certificates issued for the said debt',
			'And in the bills of credit issued by the authority of the United States in Congress assembled, at the rate of one hundred dollars in the said bills, for one dollar in specie.'
		]
	)
);

/** A passage's language, by its script where that tells: one page may quote Russian and English. */
export const olderLanguage = (id: string, cite: Citation): string | undefined => {
	if (cite.lang) return cite.lang;
	if (cite.article) return undefined;
	const words = [cite.quote ?? ''].flat().join(' ');
	if (/\p{Script=Cyrillic}/u.test(words)) return 'ru';
	const lang = OLDER_LANGUAGES[id];
	return lang === 'ru' || (lang === 'zh' && !/\p{Script=Han}/u.test(words)) ? undefined : lang;
};

const GHANA_BANK = (quote: string) =>
	read(
		'Bank of Ghana, “Evolution of Currency in Ghana”',
		'https://www.bog.gov.gh/bank-notes-coins/evolution-of-currency-in-ghana/',
		quote
	);

/** The article leaves out who did it, and has two facts wrong (R-188): the first rate was 8 francs, not 4
 * (BIS 1941, p. 30), and the last step was on 29 January 1941 (p. 34, and the Nuremberg record). */
const LUXEMBOURG_1940: Citation = {
	...wiki(
		'Luxembourg franc',
		'In May 1940, the franc was pegged to the German Reichsmark at a rate of 4 francs = 1 Reichsmark. This was changed to 10 F = 1 Reichsmark in July 1940. On 26 August 1940, the Reichsmark was declared legal tender in Luxembourg and on 20 January 1941, the Reichsmark was declared the only legal tender, and the franc was abolished. The Luxembourg franc was reestablished in 1944, once more tied to the Belgian franc at par.'
	),
	context:
		'Germany invaded Luxembourg on 10 May 1940 and set the franc’s rate to the Reichsmark, at first 8 francs, not 4; the occupiers then abolished the franc by an ordinance of 29 January 1941, not on 20 January.'
};

export const HISTORIES: History[] = [
	// R-191
	{
		id: 'X-USG',
		excerpts: [
			en(
				SAN_QUENTIN(114, [
					'Although the denominations of cigarette monetary units do not directly accord with those of United States legal tender, the conversion is easily accomplished by prisoners.',
					'Possession of cash (legal tender) is illegal inside.'
				])
			),
			en({
				...KALINICH_1978(61, [
					'In addition, scrip can purchase cigarettes which in turn can be used as money to deal in the contraband market.',
					'However, "green" and cigarettes are the primary internal medium of exchange in the contraband market.'
				]),
				context: '“Green” is cash. The scrip is the prison’s own, issued for use at its shop.'
			})
		]
	},
	{
		id: 'X-USR',
		excerpts: [
			en(
				WSJ_2008([
					"There's been a mackerel economy in federal prisons since about 2004, former inmates and some prison consultants say. That's when federal prisons prohibited smoking and, by default, the cigarette pack, which was the earlier gold standard.",
					"Prisoners need a proxy for the dollar because they're not allowed to possess cash."
				])
			),
			en(
				read(
					'The Takeout, “Why Prisoners Pay Each Other In Fish”, 28 November 2023 (an inmate’s words, from a video)',
					'https://www.thetakeout.com/why-mackerel-fish-is-prison-currency-sam-bankman-fried-1851049253',
					[
						"A certain amount of macks came into circulation every day. Every inmate can only buy 14 mackerels per week. 14 times 500 inmates times 52 weeks is the amount of mackerels that are coming into circulation every year, and that's why it was a pretty good stable value of currency."
					]
				)
			),
			en(
				MORGANTOWN([
					'This usually runs for 1 mack per garment with some sort of volume discount for large orders.',
					'In FPC Morgantown, that is pouches of Mackerel, and they are worth roughly $1.00'
				])
			)
		]
	},
	{
		id: 'X-USP',
		excerpts: [
			en(
				DULUTH(
					'stamps were in circulation like dollar bills circulate on the streets. A lot of them were older, many had been on the compound for years.'
				)
			),
			en(
				STAMPS_2024([
					'the federal Bureau of Prisons does not provide us with sufficient food, toilet paper and other necessities of daily life. The rest we must buy.',
					'We can’t get dollars easily here, so we use stamps.',
					'Then came April 2007, when the U.S. Postal Service converted to “FOREVER” stamps; we found our new currency.'
				])
			),
			en(
				PJP_2022([
					'Stamps, mackerel and soups — they are all prison currency that is the most commonly used in the Bureau of Prisons',
					'Their exact values vary, but in the end, the idea is based on stamps.'
				])
			)
		]
	},
	{
		id: 'X-BRC',
		excerpts: [
			pt(
				CARANDIRU(143, [
					'As compras são à base de troca, pagas com maços de cigarro ou, disfarçadamente, com dinheiro mesmo.',
					'O comércio interno é fundamental para a vitalidade da economia; por intermédio dele os bens são redistribuídos, as mercadorias circulam e as dívidas podem ser liquidadas.'
				])
			)
		]
	},
	{
		id: 'X-PTT',
		excerpts: [
			en(
				LOPES_2025(9, [
					'Even so, it is always possible to convert a surplus of packs of cigarettes or ounces of tobacco back to their (more or less) equivalent price in euros.',
					'It can therefore be concluded that the tobacco used in prison is divisible and can also be accumulated and lent, generating a credit system with very high interest rates in which the value of both debts and interest is established in units of tobacco (normally packs).',
					'Therefore, despite being easily exchangeable and convertible into various other things, tobacco appears insufficient to support a stabilised and autonomous price system in each of the five prisons I visited.'
				])
			)
		]
	},
	{
		id: 'X-GBT',
		excerpts: [
			en({
				...SULLIVAN([
					"Between the draw-days were the lie-days when money already earned lay in the company's books.",
					'Cash could never be drawn on lie-days.',
					"Instead you were given tommy tickets, usable only in the company's overpriced store."
				]),
				context:
					'A colliery in South Wales, as the Truck Commission of 1871 found it. On a draw-day miners could take some of their wages in cash.'
			}),
			en(
				TAN_2011([
					'Scrip–promissory notes payable in goods at company stores–was issued by employers to pay workers, and was an important component of British money during the industrial revolution.',
					'In some areas, scrip was 38 per cent of the total wages paid.'
				])
			),
			en(
				HILTON_1960(26, [
					'These estimates are generally confirmed by the discount at which tickets for goods at truck shops were bought and sold.',
					'In 1829 such tickets were said to circulate at discounts of 15 to 20 per cent.'
				])
			)
		]
	},
	{
		id: 'X-UST',
		excerpts: [
			en({
				...LETTER_1890([
					'A coal operator employs several hundred miners.',
					'He issues checks, or what is called in mining parlance pasteboard or scrip.',
					'A miner earning $1.50 per day or more cannot afford to wait for the pay day and is in a manner forced to deal in the company stores.',
					'The checks are only good at the company store, consequently the system permits the employer to charge him extortionate prices for the goods.'
				]),
				context:
					'The writer was a declared opponent of company stores. “He” is the mine’s operator. The survey of 1934 found food 2 to 10 percent dearer at company stores, on average.'
			}),
			en(
				IMMIGRATION_1911([
					'This scrip is issued between pay days to cover the whole or part of the working time which the employee may have to his credit.',
					'This scrip is always worth its face value in trade at the company store, and it is the only form of payment made between pay days.'
				])
			),
			en(
				MLR_1935([
					'Some of the employees are in perpetual debt to the commissary.',
					'In order to secure funds for services which the company store does not supply, such as medical services, insurance, premiums, union dues, etc., employees customarily discount scrip for cash at a loss of from 15 to 25 percent and sometimes more.',
					'The committee found but few cases of direct and indirect pressure being exerted on the employees to trade at the company store.'
				])
			)
		]
	},
	{
		id: 'X-GBV',
		excerpts: [
			en(
				doc('jayes-2023', [
					'Our findings suggest that e-cigarette capsules have replaced tobacco as a form of currency in English prisons.',
					'As other jurisdictions with complete smoke-free policies have found, removing tobacco from a penal system does not eliminate its use as a currency and the associated issues altogether, instead a monetary value is placed upon something else deemed useful or desirable to prisoners'
				])
			),
			en(CAPSULE_TRIALS),
			en(
				CAPSULE_DIARY([
					'They serve as the basic unit of currency for almost all transactions in a jail.',
					'An innocent transaction would be a box (three vape caps) for a haircut.'
				])
			)
		]
	},
	// R-138
	{
		id: 'X-ESR',
		excerpts: [
			en(
				wiki('Spanish real', [
					'The various financial crises under King Philip II gave rise starting in 1600 to the real de vellón (made of billon, or less than half silver).',
					'The monetary confusion would not be resolved until the real de vellón was fixed at 20 reales to the dollar in 1737.'
				])
			),
			en(
				book('kelly-cambist-1821', 316, [
					'The most general mode of keeping accounts in Spain is in Reals of 34 Maravedis',
					'there are nine different Reals, four of which are of general application, and five of local use.'
				])
			),
			es(
				read(
					'Royal decree of 15 April 1848, Gaceta de Madrid no. 4963, 16 April 1848, p. 1, art. 1 (read on the page image)',
					'https://www.boe.es/datos/pdfs/BOE//1848/4963/A00001-00001.pdf',
					'En todos los dominios españoles la unidad monetaria será el real, moneda efectiva de plata, á la talla de 175 en el marco de 4608 granos. Art. 2.º La ley de todas las monedas de plata y oro que se acuñen en lo sucesivo será de 900 milésimos de fino y 100 de liga'
				)
			),
			es(
				read(
					'Santacreu Soler, J. M. (1994). “La revolución monetaria española de 1868”. Anales de Historia Contemporánea, 10, p. 513',
					'https://revistas.um.es/analeshc/article/view/89911',
					'Juan Bruil suprimió definitivamente por decreto el maravedí como unidad de cuenta, sustituyéndolo por el real que se dividía en 100 céntimos de real. El maravedí, no obstante, continuó circulando como moneda efectiva y se le dió una equivalencia oficial de 3 céntimos de real para las monedas de 1 maravedí, mientras que las monedas de medio real valían 17 maravedís.'
				)
			)
		]
	},
	{
		id: 'X-PLK',
		excerpts: [
			en(
				wiki(
					'Kraków grosz',
					'the coin was introduced in 1367 during the reign of King Casimir III of Poland.'
				)
			),
			en(
				book('paszkiewicz-2025', 128, [
					'Finds and coin collections show that the early years of King Casimir II Jagiellon (1447–1492) reign were a long period of very modest emission of silver half-groschen.'
				])
			)
		]
	},
	{
		id: 'X-ITD',
		excerpts: [
			en(
				wiki('Piedmontese scudo', [
					'It was subdivided into 6 lire (singular: lira), each of 20 soldi or 240 denari.',
					'During the Subalpine Republic and French occupation (1800–1814), the French franc circulated, supplemented by a small number of locally produced coins.'
				])
			),
			en(
				read(
					'Young, A. (1915). Travels in France & Italy during the Years 1787, 1788 and 1789. London: Dent, pp. 220 and 301 (read on the page images)',
					'https://archive.org/details/travelsinfrancei00younuoft',
					[
						'Take a post-chaise to Nice: cross the Var, and bid adieu for the present to France.',
						'Arrive in time for dinner at the table d’hôte, hotel de quatre nations, and agree with the master of it for my apartment, which is exceedingly good, and dinner and supper at 5 Piedmontese livres a-day, that is 5s. Here I am, then, in the midst of another people, language, sovereignty, and country',
						'We had arranged our journey to arrive early at Chambery, for an opportunity to see what is most interesting in a place that has but little. It is the winter residence of almost all the nobility of Savoy. The best estate in the duchy is not more than 60,000 Piedmontese livres a year (£3000), but for 20,000 livres they live en grand seigneur here.'
					]
				)
			),
			en(
				book('kelly-cambist-1821', 339, [
					'Accounts are kept here in Lire, Soldi, and Denari, Piedmontese currency.',
					'The Carlino passes for 120 Lire, and the Doppia for 24 Lire, Piedmontese currency.',
					'French coins not only pass here, but pieces have been coined of the value of the French Franc, which are called Nuove Lire.'
				])
			)
		]
	},
	{
		id: 'X-EGR',
		excerpts: [
			en(
				book('howgego-2010', 3, [
					'The coinage in use in Roman Egypt is routinely, but misleadingly, described as Alexandrian. It is not in fact a civic coinage of Alexandria.',
					'Rather, it is a Roman provincial coinage for Egypt, in continuity with Ptolemaic royal coinage.'
				])
			),
			en(
				book('howgego-2010', 3, [
					'In the Antonine period the coinage produced in Egypt consisted of base silver tetradrachms, equivalent in value to one denarius each, and fractional coinages in bronze.'
				])
			),
			en(
				book('howgego-2010', 3, [
					'Again in continuity with Ptolemaic coinage practice, Roman Egypt operated a closed currency system, with the important proviso that imperial gold may have circulated there too'
				])
			),
			en(
				book('howgego-2010', 8, [
					'Egyptian tetradrachms from Tiberius onwards were composed mainly of copper with silver added.',
					'Between Nero and Hadrian the standards varied between about 12% and 20% fine.'
				])
			)
		]
	},
	// R-137: older currencies whose fineness was found later.
	{
		id: 'X-XGA',
		excerpts: [
			en(
				doc('head-1911-aegina', [
					'The island of Aegina was the earliest state in European Greece to adopt the use of coined money.'
				])
			),
			en(
				doc('head-1911-aegina', [
					'Throughout Peloponnesus the coinage of Aegina was, down to the time of the Peloponnesian war, the only universally recognized medium of exchange.'
				])
			),
			en(
				doc('head-1911-aegina', [
					'In B.C. 456 Aegina was made tributary to Athens; and in B.C. 431 the inhabitants were expelled en masse, and the island was occupied by Athenian kleruchs. During this period of semi-independence it would seem that no staters were issued.'
				])
			),
			en(
				doc('head-1911-aegina', [
					'In B.C. 404, after the great defeat of the Athenians, Lysander restored the remnant of the Aeginetan population to their old homes, when they seem to have begun again to strike money. For some unexplained reason, however, the Sea-turtle, the obverse type of all previous coins, was at this time replaced by the Land-tortoise'
				])
			)
		]
	},
	{
		id: 'X-XGK',
		excerpts: [
			en(
				doc('head-1911-corinth', [
					'The Pegasos staters of Corinth',
					'were the principal medium of exchange along all the coasts of the Corinthian Gulf, and even beyond the seas in Italy and Sicily, where the largest hoards of them have been brought to light.'
				])
			),
			en(
				doc('head-1911-corinth', [
					'In its divisional system the Corinthian coinage possessed a practical advantage over both the Attic and the Aeginetic, which enabled it to pass current in the territories of its great rivals. Thus the Corinthian stater of about 130 grs. would pass as a didrachm side by side with the tetradrachms of Athens, while the Corinthian drachm (1/3 stater) of about 44 grs. was practically equivalent to an Aeginetic hemidrachm.'
				])
			),
			en(
				doc('head-1911-corinth', [
					'Corinth, although occupied by a Macedonian garrison from B.C. 338-243, when it was delivered by Aratus, does not seem to have been deprived of the right of coinage, for its Pegasos staters continued to be struck, though much less plentifully than of old, until it became a member of the Achaean League.'
				])
			)
		]
	},
	{
		id: 'X-XTY',
		excerpts: [
			en(
				book(
					'ajdler-metrology-4',
					8,
					'The tradition of the Phoenician shekel was adopted by the city of Tyre when it gained its independence in 126 BCE and began to issue shekels.'
				)
			),
			en(
				book(
					'ajdler-metrology-4',
					8,
					'The Tyrian shekels were issued without discontinuity from 125-126 BCE until 65-66 CE, with a constant weight, quality and fineness during a period of 191 years.'
				)
			),
			en(
				book('ajdler-metrology-4', 26, [
					'One side of the Tyrian shekel depicts the head of Herakles, the most celebrated heir of Greek mythology',
					'An eagle standing on the prow of a ship is represented on the reverse.'
				])
			),
			en(
				book(
					'ajdler-metrology-4',
					8,
					'In particular, the yearly obligation of payment of the half shekel was expressed in the Tyrian shekel.'
				)
			),
			en(
				book('ajdler-metrology-4', 8, [
					'The need for high quality silver coinage was thus based on a religious rather than an economic reason.'
				])
			),
			en(
				wiki('Tyrian shekel', [
					'In ancient Tyre, the weekly wage of a skilled laborer was about 1 shekel.',
					'They were replaced by the First Jewish Revolt coinage in 66 AD.'
				])
			)
		]
	},
	{
		id: 'X-XAK',
		excerpts: [
			en(
				LOCATELLI(
					42,
					'The Almoravid dinars, although in use until the end of the twelfth century or shortly after, ceased to be issued between 1147 and 1172, when the Almohads succeeded in conquering the Almoravid territories and introduced their own gold dinars.'
				)
			),
			en(
				doc(
					'bkam-gold-empires',
					'Unlike the Almoravids who tolerated the circulation of other currencies in the territories they invaded, the first Almohad Monarch “Abd Al-Moumin Ibn Ali” (1130-1163) only permitted the use of his own currency. This monetary unification made it easier to collect taxes and to pay the army salaries.'
				)
			),
			en(
				wiki('Almohad dinar', [
					'Abd al-Mumin fixed the weight at 2.3 g instead of the 4.72 g then in force according to the Abbasid standard.',
					"the weight was simply halved. This policy of monetary reform was continued by Abd al-Mumin's successors."
				])
			),
			en(
				LOCATELLI(
					33,
					'The Almohad dinars, also known as masmudini or massamutini in Christian Europe, weighed only 2.30 g and were made of nearly pure gold (99 per cent), although not quite 24 carats.'
				)
			)
		]
	},
	{
		id: 'X-XCB',
		excerpts: [
			en(
				wiki('Bezant', [
					'the gold coins minted in the Kingdom of Jerusalem and County of Tripoli were termed "Saracen bezants" (besantius saracenatus), or "fake dinars" (dīnār ṣūrī), since they were modelled on the Fatimid dinar.'
				])
			),
			en(
				LOCATELLI(43, [
					'Saracen bezants continued to be produced in the Crusader states with the same fineness of 16.27 carats (67.8 per cent) up to c. 1270'
				])
			)
		]
	},
	{
		id: 'X-XVT',
		excerpts: [
			en(
				wiki('Visigothic coinage', [
					'Only tremisses were minted in this period, and the purity of the gold used diminished over time. The coins bear the name of the king and also the name of the mint where they were struck.'
				])
			),
			en(
				wiki('Visigothic coinage', [
					'Following his marriage, Hermenegild abandoned Arianism, rebelling against his father',
					'The struggle between Liuvigild and Hermenegild is thought to have resulted in the striking of coinage bearing the names of the two claimants to the crown.'
				])
			),
			en(
				read(
					'The Visigothic Code (Forum Judicum), translated by S. P. Scott (1910), Boston, p. 262: book VII, title VI, law V, marked “ancient law”',
					'https://archive.org/details/cu31924072483419',
					[
						'No one shall dare to refuse to accept a golden solidus of legal weight, provided it is genuine; nor demand other money in exchange for the same, unless it should be of short weight. Whoever shall act contrary to this law, and refuse to accept a golden solidus of legal weight, or shall demand a premium, in exchange for the same, as aforesaid; shall be compelled by the judge to pay three solidi to him from whom he refused to accept the coin. This law shall also apply to tremisæ.'
					]
				)
			),
			en(
				book('yoon-2026', 48, [
					'At moments of royal attention, they could achieve highly controlled results, but most of the time the standards of weight and fineness were variable and prone to gradual decay.'
				])
			)
		]
	},
	// R-130: currencies from before 1800.
	{
		id: 'X-CNZ',
		excerpts: [
			en(
				PENG(477, [
					'If there were too many notes on the market, they would immediately put out silver to redeem them.',
					'Southern Song, however, still had copper cash in circulation, whereas Yuan used paper money exclusively.'
				])
			),
			en(
				PENG(
					474,
					'One string of Treasure Certificates was equal to 1 ounce of Exchange Certificates, and 2-strings was equal to 1 ounce of silver.'
				)
			),
			en(
				wiki(
					'Jiaochao',
					'In 1350 the final series of banknotes, the Zhizheng Jiaochao (至正交鈔) was issued. Unlike earlier notes, this was a fiat currency and was widely rejected.'
				)
			),
			en(
				PENG(523, [
					'during the last eighteen years of Yuan, paper money’s purchasing power fell to',
					'one-eightieth of that of silver. During the century of the Yuan Dynasty, prices had risen by nearly a thousand fold.'
				])
			)
		]
	},
	{
		id: 'X-DEI',
		excerpts: [
			en(
				wiki('Reichsthaler', [
					'a standard thaler silver coin introduced by the Holy Roman Empire in 1566 for use in all German states, minted in various versions for the next 300 years, and containing 25–26 grams fine silver.',
					'referring to the full-valued coin as the Reichsthaler specie and the lower-valued currency unit as the Reichsthaler currency (courant, kurant).'
				])
			)
		]
	},
	{
		id: 'X-DEL',
		excerpts: [
			de(
				doc('dewiki-luebische-mark', [
					'war ab 1502 eine einheitliche Münzregelung für die wendischen (slawischen) Hansestädte Lübeck, Hamburg, Wismar, Lüneburg, Rostock, Stralsund, Anklam',
					'Im Laufe der Zeit verringerte sich der Wert einer Mark lübisch. Waren 1403 noch fast 42 g Feinsilber in einer Mark vorhanden, verringerte sich dieser Wert bis 1502 bereits um mehr als die Hälfte auf ca. 18 g.'
				])
			),
			en(
				book('shaw-1895', 384, [
					'The Wendish standard was established by the adoption in 1325 of the Hamburg-Lübeck treaty by Wismar and Lüneburg.'
				])
			),
			en(
				book('shaw-1895', 384, [
					'The Mint Union of the Wendish states continued until the beginning of the seventeenth century, when it expired unperceived.'
				])
			),
			en(
				read(
					'Moryson, F. (1617). An Itinerary, on 1597 and his other journeys. Reprint, Glasgow: MacLehose, 1907, vol. 1, pp. 114 and 144 (read on the page images)',
					'https://archive.org/details/cu31924028119950',
					[
						'In the middle Provinces of Germany, each of us paid for each meale commonly sixteene creitzers, that is, foure batzen, and in the parts upon the Northerne sea some foure Lubeck shillings.',
						'Seven Lubecke shillings and a halfe, made an English Shilling sterling, and sixe Lubecke shillings made a Flemmish Shilling, and likewise a shilling of Hamburg. The Hamburgers coyned a peece of Gold called a Portegue, which was worth foure pounds and eight shillings of Hamburg, or three and thirty Markes of Lubecke, (a Marke being esteemed for two shillings eight pence of Hamburg).'
					]
				)
			)
		]
	},
	{
		id: 'X-NLL',
		excerpts: [
			nl(
				doc('nlwiki-leeuwendaalder', [
					'Hij werd ingevoerd met een resolutie van 25 augustus 1575. Het portret van koning Philips II ontbrak, evenals diens wapen en zijn lijfspreuk.',
					'De munt had een koers van 32 stuivers, drie stuivers boven de intrinsieke waarde van het zilver. Het verschil, dat in de staatskas vloeide, werd beschouwd als een belasting ten bate van de oorlogvoering.',
					'In de zeventiende eeuw werd hij vooral gebruikt in de overzeese handel, speciaal in de Levant.',
					'De aanmaak van leeuwendaalders werd gestaakt in 1713.',
					'De namen van de Bulgaarse lev en de Roemeense en Moldavische leu zijn afgeleid van de leeuwendaalder.'
				])
			),
			en(
				read(
					'Tournefort, J. P. de (1718). A Voyage into the Levant, vol. I. London, p. 19, with its marginal note (on Crete, where he landed in 1700; “abouquel” was a local name for the lion dollar, and “parats” are paras; read on the page image)',
					'https://archive.org/details/voyageintolevant01tour/page/19',
					[
						"In 1700, the Oils were worth but 36 to 40 Parats a Measure, or at most but an Abouquel, which is worth 44 Parats at Canea, and but 42 at Retimo. The Eagerness of our Merchants, notwithstanding your Lordship's Orders that no Ship should go out of its turn, rais'd the Market to 60 or 66 Parats the Measure",
						'A Crown Dutch, which answers to one of our Crown-Pieces French. The Abouquel has also another Name, Aslani, from the Figure of a Lion, which the Turks call Aslan.'
					]
				)
			)
		]
	},
	{
		id: 'X-PLT',
		excerpts: [
			de(
				doc('foltz-1912', [
					'Rechnungseinheit der preußischen Mark',
					'Diese wurde gleich 4 Vierdung (fertones) oder gleich 24 Skot gerechnet. Alle drei waren aber bloße Rechnungsmünzen; ausgeprägt wurden im 14. und 15. Jahrhundert vom Orden hauptsächlich Schillinge und Pfennige'
				])
			),
			de(
				doc('foltz-1912', [
					'In den Kriegsjahren 1520 und 1521 sank der Wert einer preußischen Mark bis auf 8 Reichspfennig.',
					'daß seitdem die polnischen und die preußischen Münzen nach einerlei Schrot und Korn geschlagen wurden. Die Mark wurde von nun an auch in Polen gleich 20 Groschen zu 3 Schillingen gerechnet, während 30 Groschen einen polnischen Gulden ausmachten'
				])
			),
			fr(
				read(
					'Copernicus, N. (1526). Monetae cudendae ratio, in Wolowski, L., ed. and trans. (1864). Traictie de la première invention des monnoies. Paris: Guillaumin, pp. 49, 65 (he names debased money among the four plagues of states, with discord, mortality and barren land; read on the page images)',
					'https://archive.org/details/traictiedelapre00wologoog',
					[
						"Mais, pour le quatrième, qui concerne la monnaie, excepté quelques hommes d'un très-grand sens, peu de gens s'en occupent. Pourquoi ? parce que ce n'est pas d'un seul coup, mais petit à petit, par une action en quelque sorte latente, qu'il ruine l'Etat.",
						"La Prusse, elle aussi, était florissante, alors qu'un marc pruthénien valait 2 florins hongrois (ducats), et que, comme nous l'avons dit plus haut, 2 marcs pruthéniens et 8 scotes s'échangeaient contre une demi-livre, c'est-à-dire contre un marc d'argent pur. Mais l'avilissement croissant de notre monnaie amène l'abaissement de la patrie"
					]
				)
			)
		]
	},
	{
		id: 'X-INY',
		excerpts: [
			en(
				read(
					'Abd-er-Razzak, who was there in 1443, in Major, R. H., ed. (1857). India in the Fifteenth Century. London: Hakluyt Society, p. 26 (read on the page image)',
					'https://archive.org/details/indiainfifteenth00majorich',
					[
						'In this country they have three kinds of money, made of gold mixed with alloy: one called varahah weighs about one mithkal, equivalent to two dinars, kopeki; the second, which is called pertab, is the half of the first; the third, called fanom, is equivalent in value to the tenth part of the last-mentioned coin. Of these different coins the fanom is the most useful.',
						'According to the practice adopted in this empire, all the provinces, at a fixed period, bring their gold to the mint. If any man receive from the divan an allowance in gold, he has to be paid by the darab-khâneh. The soldiers receive their pay every four months, and no payment is ever made by a draft upon the revenues of any province.'
					]
				)
			),
			en(
				read(
					'Domingo Paes, about 1520, in Sewell, R. (1900). A Forgotten Empire (Vijayanagar). London: Swan Sonnenschein, pp. 282–283 (read on the page image)',
					'https://archive.org/details/aforgottenempir00paesgoog',
					[
						'And if any one does not know what a pardao is, let him know that it is a round gold coin, which coin is not struck anywhere in India except in this kingdom; it bears impressed on it on one side two images and on the other the name of the king who commanded it to be struck; those which this king ordered to be struck have only one image. This coin is current all over India. Each pardao, as already said, is worth three hundred and sixty reis.',
						'There are men of the guard who have a thousand pardaos pay, and others eight hundred, others six hundred and more, and a little more or less; there is a difference, and also a difference in the persons.'
					]
				)
			),
			en(
				wiki('Vijayanagara coinage', [
					'The standard unit of coin issued by the Karnata Empire was the gold Pagoda or Varaha of 3.4g.'
				])
			)
		]
	},
	{
		// R-079 (2026-12-17): the colonial moneys R-097 added, from Chalmers.
		id: 'X-GHA',
		excerpts: [
			en(
				read(
					'Bosman, W. (1705). A New and Accurate Description of the Coast of Guinea. London, pp. 84–86, in the reprint of 1907 (read on the page images)',
					'https://archive.org/details/newaccuratedescr00bosm',
					[
						'we have a tolerable way of distinguishing the Coarse from the Fine; which is done by putting it into a Copper Bason, and winnowing it with the Fingers, and blowing it very strongly; by which means the false Gold will fly away, and the true fall into and continue in the Bason',
						'We use here another kind of Weights, which are a sort of Beans; the least of which are red spotted with black, and are called Damba’s; twenty four of them amounting to an Angel'
					]
				)
			),
			en(
				book('chalmers-1893', 212, [
					'there was in practice a marked difference, arising out of the prevalence of uncoined gold in the latter Colony and its customary use as money by weight.',
					'the ounce being subdivided into sixteen "ackies"'
				])
			),
			en(
				book(
					'chalmers-1893',
					213,
					'Prior to 1846 the Dutch Government had been in the habit of paying all salaries, &c., in goods ; but in 1846, as the result of complaints, it was decided to make such payments in gold dust, the accepted medium of circulation.'
				)
			),
			en(
				read(
					'Cruickshank, B. (1853). Eighteen Years on the Gold Coast of Africa. London: Hurst and Blackett, vol. 2, p. 45 (read on the page image)',
					'https://archive.org/details/india.history.resource.53176',
					[
						'As yet, cowries are only in use throughout a comparatively small portion of the Gold Coast; and where they are not already introduced, a strong prejudice exists against them. In Ashantee it is forbidden to sell or pass them at all, under very severe penalties; the impression being, that their introduction and use might have an injurious effect in diminishing the extent of the collections of gold-dust.'
					]
				)
			),
			en(
				book(
					'chalmers-1893',
					215,
					'with the knowledge that a practice was growing up of adulterating trade gold-dust, the Colonial Government proceeded to purge their currency by passing on 12th April 1889'
				)
			)
		]
	},
	{
		id: 'X-ZAR',
		excerpts: [
			en(
				read(
					'Burchell, W. J. (1822). Travels in the Interior of Southern Africa, vol. I. London: Longman, pp. 78–79 (on Cape Town, where he arrived in 1810; read on the page images)',
					'https://archive.org/details/travelsininterio11822burc',
					[
						'The only money in general circulation, is small printed and countersigned pieces of paper, bearing value from the trifling sum of one schelling, or sixpence currency, upwards to five hundred rix-dollars each. The only current coin, are English penny-pieces, which here pass for the value of two pence, and are called dubbeltjes.',
						'the value of this currency is excessively reduced by the rate of exchange, which, in 1810, was 33 per cent. in favour of England; and has, since that time, gradually risen to above 120. This enormous premium for bills on England, is attributable to the want of exportable colonial produce; wine being the only staple commodity, excepting a few hides, some whale-oil, and an inconsiderable quantity of ivory, ostrich feathers, gum-aloës, argol'
					]
				)
			),
			en(
				book(
					'chalmers-1893',
					230,
					'It was in 1782, during the war, that Governor Joachim Van Plettenberg issued the first paper-money in the colony. The denomination adopted was not the ducatoon, which was the standard coin, but the "rix-dollar," a money of account, equal to 8 skillings or 48 stivers'
				)
			),
			en(
				book(
					'chalmers-1893',
					234,
					'By the beginning of 1825 the total amount of paper afloat was Rds. 3,096,204 in notes of from 1 to 500 rix-dollars'
				)
			),
			en(
				book('chalmers-1893', 235, [
					'A new era had now begun for the paper rix-dollar. It had received a sterling rating at which it was readily exchangeable into sterling bills',
					'would not be paid or exchanged after 31st March 1841.'
				])
			),
			en(
				book(
					'chalmers-1893',
					236,
					'after nearly 60 years, the currency of the Cape of Good Hope was finally purged of the paper rix-dollar.'
				)
			)
		]
	},
	{
		id: 'X-GYG',
		excerpts: [
			en(
				book('chalmers-1893', 126, [
					'as was the case in all Dutch Colonies, accounts were kept in guilders and stivers.',
					'in 1798 the Portuguese johannes was the standard of value, and indeed practically the sole circulating medium.'
				])
			),
			en(
				book(
					'chalmers-1893',
					127,
					'In 1806, owing to the dearth of silver money, the Court of Policy issued "goods" to the amount of 73,000 florins, ranging in denomination from 1 to 100 guilders.'
				)
			),
			en(
				read(
					'Bolingbroke, H. (1807). A Voyage to the Demerary. London: R. Phillips, pp. 70–71 (read on the page images)',
					'https://archive.org/details/voyagetodemerary00boli/page/70',
					[
						'The paper money which is in circulation in Essequebo and Demerary amounts to about one hundred thousand guilders. The smallest amount is 5d. sterling, or one bit, and the largest 5s. viz. three guilders.',
						"They are current all over the colonies, and were made to obviate the difficulty of obtaining small change; when a person has got a quantity of them, he may turn them into gold by applying at the receiver's office for colonial taxes, whence they are issued again. The colonial currency is like that of Holland, and consists of pennings, stivers, and guilders, though the coin in circulation is various. Guineas are worth twenty-five per cent more here than in England."
					]
				)
			),
			en(
				book('chalmers-1893', 133, [
					'Within the next two years the exchange rose to 18 guilders per pound',
					'a new system of denominations, introduced under Ordinance No. 3 of 1839. Under this Ordinance the money of account was changed to dollars and cents, the currency dollar being equal to 3 guilders of the old reckoning.'
				])
			)
		]
	},
	{
		id: 'X-INH',
		excerpts: [
			en(
				book(
					'love-1913-early',
					193,
					'the charges framed by the Company against Andrew Cogan, in which the Agent is alleged to have expended on the Fort, between the 1st March, 1640, and the 30th June, 1643, ‘the some of pagodas new 9250.’ It is inferred that the new pagoda, which was worth considerably less than the old, was coined at Madras almost from the outset.'
				)
			),
			en(
				book('thurston-1890', 14, [
					'consignments of bullion despatched to Fort St. George on the appointment of Sir George Winter as Governor in 1661 were coined into pagodas in the Fort mint, of what denomination, however, is not stated.',
					'in 1688 a proclamation was issued forbidding the introduction into the factory of a counterfeit pagoda, fabricated at the Dutch mint of Pulicat'
				])
			),
			en(
				book(
					'chalmers-1893',
					337,
					'Government ordered the pagoda to pass for either 3½ Arcot rupees or 45 fanams.'
				)
			),
			en(
				book(
					'chalmers-1893',
					338,
					'it was not until 7th January 1818 that a proclamation was issued in Madras giving currency to the new standard coin, in lieu of the gold pagoda, at the rate of 350 rupees to 100 pagodas.'
				)
			)
		]
	},
	{
		// R-079 (2026-12-17): Kolchak's Siberian notes (R-096), from Pogrebetsky's OCR text.
		id: 'X-RUS',
		excerpts: [
			ru(
				doc(
					'pogrebetsky-1924',
					'Пр-во широко использовало право эмиссии и залило всю Сибирь и Дальний Восток потоком бумажных денег.'
				)
			),
			ru(
				doc('pogrebetsky-1924', [
					'Средний курс иены на сибзнаки был: В первой половине апреля 1919 года 10 руб. 80 коп.',
					'Курс на сибзнаки в течение 1919 года упал в двадцать раз.'
				])
			),
			ru(
				doc('pogrebetsky-1924', [
					'на территории от Урала до Байкала судьба их проста',
					'постановлением советской власти они в феврале 1920 года',
					'аннулированы, без какой-либо компенсации держателей.'
				])
			),
			ru(
				doc('pogrebetsky-1924', ['А с апреля началось и катастрофическое падение курса сибзнаков.'])
			),
			ru(
				pogrebetsky('37–38', [
					'Кроме того рынок наводнялся фальшивками.',
					'постановление Осакского (Япония) Кассационного Департамента, который 11 июня 20 года по делу двух японских коммерсантов',
					'привлеченных к ответственности за фабрикацию 10.000 штук 250 руб. знаков сибирского пр-ва — вынес оправдательный вердикт.',
					'обвиняемые не могут быть привлечены к ответственности за подделку иностранных денег'
				])
			)
		]
	},
	// The quality sweep of 2026-12-25: entries that had neither an article nor a quotation.
	{
		id: 'X-TTS',
		excerpts: [
			en(
				CHALMERS_SEEN(116, [
					'“Loud complaints,” continued the Committee, “were constantly made as to the exportation of all the dollars; and these complaints at last became so importunate as to induce the Government to adopt certainly one of the most singular devices for the prevention of the evil which could be imagined.”'
				])
			),
			en(
				CHALMERS_SEEN(117, [
					'The central disc cut out of the dollar under the above Proclamation of 1811 was circular with a crenated edge, and with the colony’s initial “T” stamped upon it. Hence it was known as the “T Bit”'
				])
			),
			en(
				CHALMERS_SEEN(117, [
					'Many persons, not content with the extraction of a regular or moderate proportion of the dollar, as practised at the Colonial Treasury, employed the blacksmiths, who cut out one half of the metal in holes of all sizes and all dimensions.'
				])
			)
		]
	},
	{
		id: 'X-BRU',
		excerpts: [
			en(
				wiki(
					'Unidade real de valor',
					'Its main purpose was to establish a parallel currency to the cruzeiro real, free from the effects of inertial inflation on the latter, which exceeded 1,200% per year prior to the implementation of the new currency, the real.'
				)
			),
			en(
				wiki(
					'Unidade real de valor',
					'URVs were quoted in cruzeiros reais and its intrinsic value was pegged to three price indices and had a fixed parity of 1-to-1 to the daily U.S. dollar exchange rate. The exchange rate of URVs to cruzeiros reais was recalculated and published daily by the government.'
				)
			),
			en(
				read(
					'Kepp, M. (28 March 1994). Price Index Spawns a Real Crisis. Supermarket News',
					'https://www.supermarketnews.com/grocery-operations/price-index-spawns-a-real-crisis',
					[
						'In the last few weeks, supermarkets have been raising prices at such a pace that food products feature an array of outdated price tags.',
						'some suppliers and wholesalers have been selling goods to supermarkets in URVs, which the supermarkets convert into real cruzeiros. Since the URV-real cruzeiro relationship changes daily, supermarkets have to mark up the suppliers’ price in real cruzeiros to reflect the changing price relationship.'
					]
				)
			),
			pt(
				read(
					'Westin, R. (2 February 2024). Antes do Plano Real, inflação no Brasil chegou a 2.500% ao ano. Senado Notícias, Arquivo S 108',
					'https://www12.senado.leg.br/noticias/especiais/arquivo-s/antes-do-plano-real-inflacao-no-brasil-chegou-a-2-500-ao-ano',
					[
						'Nunca existiram cédulas dela. A URV não substituiu o cruzeiro real, mas conviveu com ele por quatro meses. Os preços no Brasil passaram a aparecer nas duas moedas.',
						'Em 1º de março, o primeiro dia, uma URV equivalia a CR$ 647,50. Em 30 de junho, o último dia, correspondia a CR$ 2.750.'
					]
				)
			)
		]
	},
	{
		id: 'X-BZH',
		excerpts: [
			en(
				CHALMERS(142, [
					'On 21st February 1855 the Colony passed the Act',
					'Public accounts were to be kept in dollars and rials.'
				])
			),
			en(
				CHALMERS(144, [
					'By 1878 it was stated that there was not in the Colony a single doubloon or other gold coin of full weight.',
					'all half and quarter dollars should continue to pass as 50 and 25 cents respectively. Hence, in a very little time, the unfortunate Colony was flooded with fractions of Guatemalan and other dollars of the five-franc type.'
				])
			),
			en(
				CHALMERS_SEEN(145, [
					'By Royal Proclamation under Order in Council of 15th September 1887',
					'the Guatemalan dollar was made the standard of value'
				])
			),
			en(
				wiki(
					'Belize dollar',
					'In the wake of the international silver crisis of 1873 the silver peso of neighbouring Guatemala drove the British currency out of circulation. In an attempt to return British Honduras to the gold standard, and influenced by the fact that most imports were coming from New Orleans in the United States, a new currency was introduced into British Honduras based on the US dollar, bringing British Honduras into line with Canada.'
				)
			)
		]
	},
	{
		id: 'X-IDV',
		excerpts: [
			en(
				wiki(
					'Netherlands Indies guilder',
					'As the silver Indian rupee was a popular coin locally (reduced in value from 30 to 27 stuivers in 1735), a local version of it was issued in 1747'
				)
			),
			en(
				wiki(
					'Netherlands Indies guilder',
					'The Batavian mint once again struck the silver rupee from 1764 to 1767, valued at 30 stuivers, but in early 1768 production ceased as enough silver coinage had been produced.'
				)
			),
			en(
				wiki('Netherlands Indies guilder', [
					'Subsequently, the British minted silver rupees (of the same weight as previous issues, and still worth 30 stuivers or 120 duit) and half rupees, the latter seen as a convenient new denomination for payment, from 1811 to 1817 bearing Javanese and Arabic text and dates, as well as gold half mohurs (rupees) of 1813–1816, this activity continuing for a couple of years after return to Netherlands authority.'
				])
			)
		]
	},
	{
		id: 'X-ITF',
		excerpts: [
			en(
				wiki('Principality of Lucca and Piombino', [
					'Elisa was the effective ruler; her husband, Felice Pasquale Baciocchi, was formally appointed Prince of Lucca at the request of the population, who hoped to maintain at least a semblance of independence from France.',
					'The principality adopted the French franc as its currency, though few special local coins were minted.'
				])
			),
			it(
				doc('itwiki-franco-lucca', [
					'Aveva lo stesso valore del franco francese, accanto al quale circolava, ed era diviso in 100 centesimi.',
					"Nel 1808 la lira italiana del Regno d'Italia di Napoleone sostituì il franco alla pari.",
					'Furono emesse le monete da 5 ed 1 franco in argento e quelle da 5 e 3 centesimi in rame.'
				])
			)
		]
	},
	{
		id: 'X-MYC',
		excerpts: [
			en(
				read(
					'The Commentaries of the Great Afonso Dalboquerque, vol. III (1774 edition, trans. W. de G. Birch, Hakluyt Society, 1880), pp. 77–78 (on Malacca’s second king, “Xaquendarxa”, and the tin cash he had made after a visit to China)',
					'https://archive.org/details/commentariesgre01bircgoog',
					[
						'became his vassal, and brought back with him a half seal in sign of vassalage, and obtained permission to coin small money of pewter, which money he ordered to be made as soon as he reached Malaca; and to it he gave the name of Caixes, which are like our ceitils, and a hundred of them go to the calaim',
						'Silver and gold was not made into money, but only used by way of merchandise.'
					]
				)
			),
			en(MALACCA_COINS),
			en(TIN_PIECES)
		]
	},
	{
		id: 'X-IDS',
		excerpts: [
			en(
				read(
					'Ibn Battúta, Travels in Asia and Africa, 1325–1354 (trans. H. A. R. Gibb, 1929). London: Routledge, p. 273 (on reaching Sumatra in the 1340s, before the years shown here)',
					'https://archive.org/details/the-travels-of-ibn-battuta-1929',
					[
						"We saw the island when we were still half a day's journey from it. It is verdant and fertile",
						'The commerce of its inhabitants is carried on with pieces of tin and native Chinese gold, unsmelted.',
						'When we reached the harbour its people came out to us in small boats with coconuts, bananas, mangoes, and fish. Their custom is to present these to the merchants, who recompense them, each according to his means.'
					]
				)
			),
			en(PASAI_COINS),
			en(GOLD_AND_TIN),
			en(PEDIR_COINS)
		]
	},
	{
		id: 'X-IDM',
		excerpts: [en(DAVIS_MAS), en(DAMPIER_TRAFFIC), en(HOUSE_TAX)]
	},
	{
		id: 'X-IDC',
		excerpts: [en(MAKASSAR_KING), en(MAKASSAR_RICE), en(MAKASSAR_CLOTH), en(TAVERNIER_COIN)]
	},
	{
		id: 'X-PHK',
		excerpts: [en(DALRYMPLE_CLOTH), en(FORREST_CLOTH), en(FORREST_CASH)]
	},
	{
		id: 'X-KHM',
		excerpts: [
			fr(SAN_ANTONIO),
			nl(MINT_MASTER),
			nl(KINGS_ORDER),
			nl(BASE_SILVER),
			nl(PLOT_OF_1642),
			en(HAMILTON_GALLS)
		]
	},
	{
		id: 'X-KHT',
		excerpts: [fr(COINS_FROM_1595), fr(MOURA_COINS)]
	},
	{
		id: 'X-NFC',
		excerpts: [
			en(
				read(
					'Smith, A. (1776). An Inquiry into the Nature and Causes of the Wealth of Nations, book I, chapter IV',
					'https://www.gutenberg.org/ebooks/3300',
					'Salt is said to be the common instrument of commerce and exchanges in Abyssinia; a species of shells in some parts of the coast of India; dried cod at Newfoundland; tobacco in Virginia; sugar in some of our West India colonies; hides or dressed leather in some other countries'
				)
			),
			en(
				POPE(470, [
					'The original credit arrangements and the settlement imposed by the Committee through the Royal Navy enforced the custom that indebted planters were to supply "merchantable Newfoundland Fish" to their creditors'
				])
			),
			en(
				POPE(386, [
					'Here debits for the New England goods are generally offset by credits for fish, although in a few cases supplies are balanced by cash or a bill of exchange.',
					"Generally, however, Buckley's vessels took payment in fish."
				])
			),
			en(COD_1701),
			en(COD_1702),
			en(
				read(
					'Carson, W. (1813). Reasons for Colonizing the Island of Newfoundland, in a Letter Addressed to the Inhabitants',
					'https://archive.org/details/cihm_20985',
					'A numerous population has arisen, who carry on the principal part of the fishery, who have no immediate connection with the United Kingdom, and who purchase from the merchants in Newfoundland, every thing necessary for their comforts, and even their luxuries, paying in fish, oil, and bills of exchange.'
				)
			),
			en(
				read(
					'Gamble, J. (2015). Cod Currency. Hakai Magazine',
					'https://hakaimagazine.com/article-short/cod-currency/',
					[
						'For centuries in Newfoundland, the primary unit of currency was salted cod.',
						'Finally, in 1944, the Newfoundland government passed legislation prohibiting payment in kind.'
					]
				)
			)
		]
	},
	{
		id: 'X-VAT',
		excerpts: [
			en(
				wiki('Tobacco in the American colonies', [
					'From the 1640s to the 1690s the value of tobacco would be highly unstable, government officials would help stabilize tobacco by reducing the amount of tobacco produced, standardizing the size of a tobacco hogshead, and prohibiting shipments of bulk tobacco.'
				])
			),
			en(
				wiki('Tobacco in the American colonies', [
					'In 1713, the General Assembly (under the leadership of Governor Alexander Spotswood) passed a Tobacco Act requiring the inspection of all tobacco intended for export or for use as legal tender.',
					'In 1730, the Virginia House of Burgesses standardized and improved quality of tobacco exported by establishing the Tobacco Inspection Act of 1730, which required inspectors to grade tobacco at 40 specified locations.'
				])
			),
			en(
				read(
					'Jones, H. (1724). The Present State of Virginia. London: J. Clarke, p. 71 (Sabin’s reprint of 1865; he was minister at Jamestown; read on the page image)',
					'https://archive.org/details/presentstateofvi00jone',
					[
						'The Salary of the Minister is yearly 16000, and in some Parishes 20000 l. of Tobacco; out of which there is a Deduction for Cask, prizing, collecting, &c. about which Allowance there are sometimes Disputes, as are also Differences often about the Place, Time, and Manner of delivering it; but all these Things might easily be regulated.',
						'Tobacco is more commonly at 20 s. per Cent. than at 10; so that certainly (communibus annis) it will bring 12 s. 8 d. a hundred, which will make 16000 (the least Salary) amount to 100 l. per Ann.'
					]
				)
			)
		]
	},
	{
		id: 'X-XRP',
		excerpts: [
			en(
				wiki('Ragusan perpera', [
					"The Ragusan perpera (Croatian: Dubrovačka perpera) or perpero was a type of silver coin issued and used in the Republic of Ragusa (Dubrovnik). It was minted between 1683 and 1803 and depicted the image of Saint Blaise (Croatian: Sveti Vlaho), the patron of the Republic, on the obverse, carrying a model of the city of Ragusa (modern Dubrovnik) as well as a bishop's crosier in his left hand and giving a blessing with his right one."
				])
			),
			en(
				wiki(
					'Ragusan perpera',
					'The subunits were Ragusan denars (one perpera equalled 12 denars) and Ragusan soldi (72 soldi for one perpera).'
				)
			),
			en(
				book('kelly-cambist-1821', 284, [
					'Accounts are kept in Ducats of 40 Grossetti, each Grossetto being divided into 6 Soldi.',
					'The principal Silver coins are, the Tallaro',
					'the Perpero, of 12 Grossetti, worth 4d. nearly ; the half Perpero, and the Grossetto in proportion.'
				])
			)
		]
	},
	{
		// R-096: the money of the governments of 1918–1920 without an article of their own.
		id: 'X-RUN',
		excerpts: [
			en(NORTH_NOTES),
			en(NORTH_OLD),
			en(
				doc('hansard-1919-11-19', [
					'Arrangements were made for roubles issued as pay to be exchanged locally before the troops left North Russia. I am not aware that the troops were informed that the roubles could be exchanged on ship or at home. If in any cases soldiers had no opportunity of exchanging their roubles before embarkation, the exchange can be carried out at the War Office.'
				])
			)
		]
	},
	{
		id: 'X-RUV',
		excerpts: [
			ru(
				doc('ruwiki-yug-rossii', [
					'масштабная эмиссия новых добровольческих денег — так называемых деникинских «колокольчиков». Денежные знаки Юга России печатались в Ростове-на-Дону в здании бывшей конторы Государственного банка.',
					'К концу года колокольчики, однако, начали существенно обесцениваться из-за высоких темпов инфляции при лавинообразной эмиссии'
				])
			),
			en(
				bechhofer(
					'100',
					'All ‘Kerensky’ money disappeared from the shops, because people were hoarding it against the coming of the Bolsheviks, who accepted it as currency, whereas Denikin money was not accepted.'
				)
			),
			en(
				bechhofer(
					'209',
					'General Denikin’s latest issue of notes was no longer accepted by anybody; the Don roubles also went out of use, except in payment of small accounts'
				)
			)
		]
	},
	{
		id: 'X-RUP',
		excerpts: [
			ru(
				doc('pogrebetsky-1924', [
					'Все эти знаки были заказаны в Америке, Правительством адм. Колчака, подтвердившим заказ Пр-ва Керенского.'
				])
			),
			ru(
				pogrebetsky('61–62, 90, 125', [
					'в связи с возможным бойкотом новых русских денежных знаков иностранными резидентами вплоть до закрытия ими торговых помещений, Торгово-Промышленная Палата и Биржевой Комитет об‘являют, что нормальное течение жизни нашей русской торговли отнюдь не должно быть этим нарушено и призывают торгово-промышленный класс во имя сохранения русского денежного знака на всемерную поддержку выпущенных новых кредитных билетов',
					'9-го июня в виде протеста против денежной реформы японцы и китайцы на несколько часов закрыли магазины и лавки.',
					'Средний курс за август был равен 84 руб. 22 коп., а за первые 9 дней сентября курс упал до 173 руб.',
					'Средний курс частного рынка за ноябрь составлял 1938 рублей, за декабрь—1760 рублей.'
				])
			)
		]
	},
	{
		id: 'X-NGB',
		excerpts: [en(SYMES_ISSUE), en(SYMES_PAR), en(SYMES_END)]
	},
	{
		id: 'X-RUC',
		excerpts: [
			ru(
				pogrebetsky('254–262, 277–278, 290', [
					'Впоследствии боны эти получили общеизвестное название: купюры по пятьсот рублей — «голубки» и купюры по 100 руб. — «воробьи».',
					'Выпуск этих бон производился Читинск. Отд. Госбанка с 18-го февраля по 17-ое августа 1920 года.',
					'семеновские боны котировались уже в 350-400 рублей',
					// The first half of June: the press outran its ink, so the notes changed colour.
					'В первой половине июня курс на читинские боны упал до 5.000 рублей. Между тем, эмиссии не предвиделось и конца, печатный станок работал без устали, не хватало лишь краски и это вынуждало менять цвет выпускаемых бон.',
					'Денежные знаки, выпущенные правительством Семенова всех достоинств, а также денежные знаки всех видов и достоинств Сибирского Правительства к обращению не допускаются.',
					'Закон этот не оказал никакого влияния на хождение семеновских бон, ибо еще много ранее опубликования его, как отметили мы, знаки эти перестали приниматься рынком.',
					'Следовательно, оказалось из‘ятым лишь около 15% общей суммы эмиссии'
				])
			)
		]
	},
	{
		id: 'X-RUF',
		excerpts: [
			ru(
				pogrebetsky('283', [
					'Прибайкальская власть распорядилась — чернилами — „от руки“ переделать об‘явленное соотношение 1:10 на 1:100 и дополнительно дала по провинции телеграфное распоряжение об этом изменении. С 1-го июля начался обмен сибзнаков.'
				])
			),
			en(
				read(
					'Declaration by the Council of Ministers [1921], in A Short Outline of the History of the Far Eastern Republic. Washington: Special Delegation of the Far Eastern Republic, 1922, pp. 66–68 (read on the page images)',
					'https://archive.org/details/shortoutlineofhi00dalniala',
					[
						'But the main task before the Council of Ministers, upon the performance of which depends the future of our young Republic, is the re-establishment and organization of a sound financial and industrial system.',
						'Being anxious to create favorable conditions for normal trade in the country, the Council of Ministers considers it necessary to annul all currency which is not guaranteed and to adopt a stable monetary unit.'
					]
				)
			),
			ru(
				pogrebetsky('302', [
					'к началу 1922 года бумажные денежные знаки в пределах Д. В. Р., без особых на этот предмет узаконений, нулифицировались в естественном процессе денежного обращения',
					'С момента введения правительством Д. В. Р. в обращение звонкой монеты (май 1921 г.) бумажных, буферных денег никто не стал брать и их стали употреблять на завертку валюты'
				])
			)
		]
	},
	{
		// R-079 (2026-12-17): the occupation currencies of R-095, from their articles.
		id: 'X-HKJ',
		excerpts: [
			en(
				wiki('Japanese military currency (1937–1945)', [
					'After the Hong Kong Government surrendered to the Japanese Imperial Army on 25 December 1941, the Japanese authorities decreed the military yen to be the legal tender of Hong Kong the following day.',
					'The Japanese occupation also outlawed any use of Hong Kong dollar and set a deadline for exchanging dollars into yen.',
					'When the military yen was first introduced on 26 December 1941, the exchange rate between the Hong Kong dollar and the military yen was 2 to 1. However, by October 1942, the rate was changed to 4 to 1.',
					'As Japan became more desperate in the war effort in 1944, the Japanese military authorities in Hong Kong circulated more military yen, resulting in hyperinflation.',
					'On 6 September 1945, the Japanese Ministry of Finance announced that all military yen became void, reducing the military yen to useless pieces of paper.'
				])
			)
		]
	},
	{
		id: 'X-PHJ',
		excerpts: [
			en(
				wiki(
					'Japanese government–issued Philippine peso',
					'During World War II in the Philippines, the occupying Japanese government issued a fiat currency in several denominations; this is known as the Japanese government–issued Philippine peso'
				)
			),
			en(
				wiki(
					'Economic history of the Philippines',
					'The first issue in 1942 consisted of denominations of 1, 5, 10 and 50 centavos and 1, 5, and 10 Pesos.'
				)
			),
			en(
				wiki('Japanese government–issued Philippine peso', [
					'According to one witness, 75 "Mickey Mouse" pesos, or about 35 U.S. dollars at that time, could buy one duck egg. In 1944, a box of matches cost more than 100 Mickey Mouse pesos.',
					'Towards the end of the war, the currency underwent hyperinflation, causing a rapid increase of the denomination value of notes put into circulation.',
					'Inflation also forced the Japanese to issue notes for 100, 500 and 1000 pesos in 1944.'
				])
			),
			en(
				book('gibbs-1949', 431, [
					'ordered that these military notes be accepted at par with Philippine pesos',
					'This currency had absolutely no backing whatsoever and was issued by the Japanese army in payment for goods and property which it requisitioned.',
					'toward the end of the year, this money was practically worthless.'
				])
			),
			en(
				read(
					'Jose, R. T. (1998). The Problem of Food and Inflation: A Case Study from the Japanese Occupation. Transactions of the National Academy of Science and Technology (Philippines) 20, p. 537',
					'https://nast.dost.gov.ph/images/pdf%20files/Publications/NAST%20Transactions/NAST%201998%20Transactions%20Volume%2020/SSD%204%20%20The%20Problem%20of%20Food%20and%20Inflation,A%20Case%20Study%20from%20the%20Japanese%20Occupation-Ricardo%20T.%20Jose%201998.pdf',
					[
						'When inflation became so bad that the Japanese-printed money had almost no value, those who needed rice bartered furniture, jewelry, clothes, and anything of value just to survive. Others stole rides aboard the few trains and jumped off with their rice sacks before reaching Tutuban station where the checkpoints were.'
					]
				)
			)
		]
	},
	{
		id: 'X-CNJ',
		excerpts: [
			en(
				wiki(
					'History of Chinese currency',
					'With the formation of Mengjiang puppet state, the authorities established the Bank of Mengjiang which amalgamated the Channan Commercial Bank with three other smaller regional banks. The Bank of Mengjiang issued Mengjiang yuan from 1937 which was pegged to the Japanese military yen and Japanese yen at par.'
				)
			),
			en(
				wiki('Mengjiang Bank', [
					'The Chanan Bank turned out to be short-lived, however, and was soon reorganized as the Mengjiang Bank, established on 23 November 1937 and opened on 1 December 1937, on Gulou West Street in Kalgan.',
					'In addition to banknotes, the Mengjiang Bank minted coins, which had a face partly written in Mongolian script with dating referring to the number of years since the era of Genghis Khan.',
					'By 1945, the Mengjiang Bank had issued over 4.2 billion yuan in banknotes and coins.'
				])
			)
		]
	},
	{
		id: 'X-CNM',
		excerpts: [
			en(
				wiki('Manchukuo yuan', [
					'The Manchukuo yuan was the official unit of currency of Manchukuo, from June 1932 to August 1945.',
					'The monetary unit was based on one basic pure silver patron of 23.91 grams.',
					'Due to worldwide fluctuations in the price of silver during the 1930s, Manchukuo took the yuan off the silver standard in 1935 and subsequently pegged the yuan to, and later reached approximate exchange parity with, the Japanese yen.',
					'To keep up with the inflationary pressures typically experienced by Japanese-controlled areas towards the end of World War II, a 1,000 yuan note was issued in 1944.',
					'In 1948, after the end of World War II, approximately 12 billion yuan of Central Bank of Manchukou notes were redeemed by the Tung Pei Bank.'
				])
			),
			en(
				wiki('History of Chinese currency', [
					'The currency lasted until the end of World War II.',
					'It was replaced by the Northeastern Provinces Yuan issued by the Central Bank of China.'
				])
			)
		]
	},
	{
		id: 'X-USN',
		excerpts: [
			en(
				doc('bullock-1895', [
					'In payment of this tax, silver and gold were made receivable at a ratio of one dollar in specie to forty in currency. As soon as paid in, the old money was to be destroyed, and replaced by bills of a new emission.',
					'Six-tenths of these new emissions were to go to the States, and the rest were to be at the disposal of the United States.'
				])
			),
			en(
				doc(
					'bullock-1895',
					'they continued to circulate until after 1790, when they were received in subscription to the stocks created in order to fund the national debt.'
				)
			),
			en(
				doc(
					'felt-1839',
					'bills of the new emission, which began to circulate in 1780. The last paper is to be settled for at the rate of four for one of specie.'
				)
			)
		]
	},
	{
		// No article on Merovingian gold as such: "Tremissis" is a neighbour's (R-079).
		id: 'X-XMS',
		excerpts: [
			fr(
				MERO(
					179,
					'Les Mérovingiens continuèrent à frapper en Provence aux noms des empereurs byzantins Justin II, Tibère, Maurice, Phocas et Héraclius. Après 613, au moment où le roi Clotaire II réunifie l’ensemble des royaumes mérovingiens, les fabrications continuent avec les mêmes types, mais cette fois-ci aux noms des rois mérovingiens.'
				)
			),
			fr(
				MERO(
					179,
					'La fabrication au nom des empereurs byzantins se maintient à un titre élevé, autour de 95 % (avec des titres un peu plus bas pour les ateliers de Viviers ou de Valence). On observe un léger décrochage pour Clotaire II (615-629) d’environ 4 % et à nouveau une légère baisse (encore 4 %) pour les émissions de Dagobert (629-639), puis une plongée rapide du titre, doublée d’une augmentation de la dispersion des valeurs.'
				)
			),
			fr(
				MERO(
					179,
					'Les deux frères frappent respectivement à Arles et Marseille, avec Eligius d’abord, pour un bref moment jusque vers 640, puis seuls, eux et leurs successeurs jusqu’à l’arrêt des frappes d’or vers 675.'
				)
			)
		]
	},
	{
		id: 'X-XFD',
		excerpts: [
			fr(
				DEVROEY(
					181,
					'Les premiers deniers mérovingiens ont une masse théorique de 1,35 g, soit une taille de 240 deniers à la livre. Pour la période de frappe des deniers mérovingiens de 675 à 750, les titres d’argent varient de 40 à 100%.'
				)
			),
			fr(
				DEVROEY(181, [
					'dès l’accession au trône de Pépin III qui remplaça les petits deniers d’argent mérovingiens de facture et de poids irréguliers',
					'par des pièces plus lourdes renvoyant au nom et au titre du nouveau roi'
				])
			),
			fr(
				DEVROEY(
					197,
					'L’introduction du denier lourd par Charlemagne durant l’hiver 793/4 marque un véritable tournant dans la standardisation de la monnaie. La masse du denier est relevée de 30% de 1,3 g à 1,7 g'
				)
			),
			{
				lang: 'la',
				cite: read(
					'Charles the Bald, Constitutio Carisiacensis de moneta (861), in Capitularia regum Francorum II, ed. A. Boretius & V. Krause (1897). Hannover: Hahn, p. 302 (on peasants and serfs who refuse a penny at market: a bad one is to be changed; if it is good, the officer weighs the person’s age, health and sex, “for women too are used to haggling”; a repeat offender is branded on the forehead with a heated penny; read on the page image)',
					'https://archive.org/details/capitulariaregum02bore',
					[
						'si in civitatibus vel mercatis aliis deprehensus aliquis fuerit denarium reicere, missus rei publicae provideat, ut, si non invenerit illum denarium merum et bene pensantem, ut cambiare illum mercanti iubeat. Si autem illum denarium bonum invenerit, consideret aetatem et infirmitatem et sexum hominis, quia et feminae barcaniare solent',
						'habeat missus rei publicae in civitatibus et in mercatis denarium sic affectatum, ut deprehensum in fronte denario calefacto salvis venis taliter coquat, ut ipse homo et ceteri castigentur et homo non pereat'
					]
				)
			}
		]
	},
	{
		// German Wikipedia's article; the English "Florin" is about Florence's coin.
		id: 'X-XRG',
		excerpts: [
			de(
				doc(
					'dewiki-rheinischer-gulden',
					'Der Rheinische Gulden (lat.: florenus Rheni) war im Spätmittelalter die regionale Goldwährung im Geltungsbereich des Rheinischen Münzvereins.'
				)
			),
			de(
				doc(
					'dewiki-rheinischer-gulden',
					'Als Vorläufer dieses Rheinischen Guldens mögen die Einzelprägungen der vier Kurfürsten gelten, die spätestens ab 1354 begannen. Diese waren nach Gewicht und Gepräge noch echte Florine: 66 von ihnen gingen auf die Kölner Mark von 233,856 g, das Raugewicht betrug also 3,543 g, der Feingehalt von 23½ Karat bedeutete ein Feingewicht von 3,469 g.'
				)
			),
			{
				// After the last, with only the footnote mark "a" between.
				follows: true,
				lang: 'de',
				cite: doc(
					'dewiki-rheinischer-gulden',
					'Aber schon mit Gründung des Münzvereines wurde der Feingehalt auf 23 Karat reduziert (= 3,396 g Gold); bis 1417 blieb zumindest das Raugewicht konstant, der Goldanteil wurde jedoch über 22½ Karat 1399 (= 3,322 g), 22 Karat 1409 (= 3,248 g) bis auf 20 Karat (= 2,952 g) abgesenkt.'
				)
			},
			de(
				doc(
					'dewiki-rheinischer-gulden',
					'Die Goldgulden des Rheinischen Münzvereines wurden überall als Handelsmünze akzeptiert und bis ins 17. Jahrhundert als Rechnungsmünze verwendet.'
				)
			)
		]
	},
	{
		id: 'X-XBT',
		excerpts: [
			en(
				DOC5(
					42,
					'The basic silver coin, much heavier than any previous Byzantine silver coin, and thus taking over some of the functions of the gold, was the stavraton of ca. 8.5 g, falling in due course to ca. 7.4 g, created probably in 1367 with a value of half the debased hyperpyron of the mid-century.'
				)
			),
			en(
				DOC5(
					11,
					'A silver coin equal in value to even a debased hyperpyron would have had to weigh some 18 g, and this was apparently thought something too revolutionary to contemplate in a world where, for centuries, no silver coin had weighed much above 4 g and most had been much below this figure. Instead a coin known as a stavraton was struck having the value of a half hyperpyron, and with it fractions of a half and an eighth, but there was no quarter, for this would have weighed ca. 2 g and the Venetian silver grosso of nearly this weight still circulated widely in the empire.'
				)
			),
			en(
				DOC5(
					11,
					'The stavraton had the virtue of being a coin of high-quality silver, but its slovenly appearance contrasts sadly with the Gothic designs and elegant lettering of the contemporary coinage of almost every country in western Europe.'
				)
			)
		]
	},
	{
		id: 'X-OTA',
		excerpts: [
			en(
				PAMUK(
					34,
					'Until the minting of gold coins in the last quarter of the fifteenth century, Ottoman coinage consisted of the small silver akçe and the copper mangır. The basic unit of account was the akçe or akça, which has the connotation of “white.” Western sources also refer to it as asper which has the same connotation.'
				)
			),
			en(
				PAMUK(
					58,
					'From 1481 until 1585, its weight and silver content remained unchanged except for the relatively small debasement of 7 percent undertaken in 1566.'
				)
			),
			en(
				PAMUK(
					135,
					'The growing fiscal difficulties culminated in the largest debasement to date and one of the largest in Ottoman history that reduced the silver content of the akçe by 44 percent. Whereas 450 akçes had been legally struck from 100 dirhams of “pure” silver, the mints were now ordered to strike 800 akçes from the same amount of silver.'
				)
			),
			en(
				PAMUK(
					19,
					'From the 1580s until the 1640s, however, was an unusually turbulent period with frequent debasements and major fluctuations in the value of the currency which eventually led to the cessation of mint activity in the Balkans and Anatolia. The akçe was reduced to an invisible unit of account while actual exchanges were often undertaken with European coinage.'
				)
			),
			tr(
				doc(
					'trwiki-akce',
					"1687'de Osmanlı para sistemindeki akçe birimi kaldırılıp paralar, kuruş usulüne göre basıldı. Bu tarihten sonra akçe adıyla para basılmayıp, sadece hesaplarda kullanılan bir birim haline geldi."
				)
			)
		]
	},
	{
		// "Mughal currency" is about all the empire's coins; Haider (2024) is CC BY 4.0.
		id: 'X-INM',
		excerpts: [
			en(
				wiki(
					'Rupee',
					'During his reign from 1538/1540 to 1545, Sher Shah Suri of the Sur Empire set up a new civic and military administration and issued a coin of silver, weighing 178 grains, which was also termed the Rupiya.'
				)
			),
			en(
				HAIDER(
					36,
					'The Mughal state issued multiple metallic money consisting of the silver rūpiya or rupee (178 grains), the gold muhr (169 grains) and a heavy copper coin called paisa or dām (323 grains), as well as their fractions (juz), namely one-sixteenth of the rupee (āna), adhela (half paisa), pā’ula (quarter paisa), damrī (one eighth).'
				)
			),
			en(
				HAIDER(
					49,
					'the rupee was struck to very high fineness (99.54 percent) in the sixteenth century. Numismatic and textual evidence suggests that the alloy content of the rupee marginally increased, and its fineness declined, in the next century.'
				)
			),
			en(
				HAIDER(
					50,
					'When the fineness of the rupee declined in the eighteenth century, its circulation was localized'
				)
			)
		]
	},
	{
		// Peng's translation calls the tael (liang) an ounce.
		id: 'X-CNL',
		excerpts: [
			en(
				PENG(
					668,
					'Though the coinage of Qing was on a standard under which silver and coins were to be circulated with equal emphasis, from the government’s point of view, the important thing was silver'
				)
			),
			en(
				PENG(
					668,
					'The Qing Dynasty’s use of silver may be divided into three stages. The first stage comprises the first hundred years, during which most places in the country used only lumps of silver. Though these were cast into the shape of ingots, they were still reckoned by the ounce.'
				)
			),
			en(
				PENG(668, [
					'The first is the Original Treasure, generally called Treasure Silver, or Horse-hoof Silver because it resembled a horse’s hoof',
					'A large Original Treasure weighed 50 ounces.'
				])
			),
			en(
				PENG(
					669,
					'Such standard silver ounces of account were adopted because there was no standard money actually in the market, which made commercial calculations very inconvenient.'
				)
			),
			en(
				PENG(
					670,
					'Nevertheless, each locality had its own money of account, and from a national perspective, this amounted to not having any unit of account at all.'
				)
			),
			en(
				PENG(
					681,
					'At the end of xianfeng 6 [1856], there were several silver establishments in Shanghai which issued silver cakes'
				)
			)
		]
	},
	{
		// Japanese Wikipedia's "Koban"; the English "Ryō (Japanese coin)" is two sentences.
		id: 'X-JPR',
		excerpts: [
			en(
				wiki(
					'Ryō (Japanese coin)',
					'The ryō was originally a unit of weight from China, the liang or tael. It came into use in Japan during the Kamakura period. By the Azuchi–Momoyama period it had become nearly uniform throughout Japan, about 4.4 monme as a unit of weight (about the same as 16.5 grams).'
				)
			),
			en(
				wiki(
					'Ryō (Japanese coin)',
					'The Tokugawa shogunate attempted to create a central currency, based on gold, silver and copper units all exchangeable at fixed rates. Oblong gold coins, called koban, were minted with one koban containing about one ryō of gold, so that koban carried a face value of one ryō. The official rate was set in 1609 at one ryō equal to 50 monme (approx 187 grams) of silver, or 4000 brass coins. However, in reality the relative values between gold, silver and brass currencies fluctuated on an almost daily basis throughout the Edo period.'
				)
			),
			ja(
				doc(
					'jawiki-koban',
					'江戸幕府を開くに先立ち、徳川家康は大判より小型のものとし、墨書を極印に改め一般流通を想定した通貨を発行する構想を持っており、慶長6年（1601年）に徳川家康が後藤家に命じて鋳造させた慶長小判を嚆矢とし、万延元年（1860年）発行の万延小判まで10種が発行された。'
				)
			),
			ja(
				doc(
					'jawiki-koban',
					'後世に金銀産出の衰退、幕府の支出拡大による慢性的な財政難の補填のため、正徳･享保期を除き、時代ごとに主に出目（改鋳利益）の収得を目的とした品位（金含有率）・量目ともに改悪されることが多かった。'
				)
			),
			en(
				wiki(
					'Ryō (Japanese coin)',
					'On June 27, 1871, with the introduction of currency reforms after the Meiji Restoration, the ryō was abolished, and replaced one-for-one with the Yen.'
				)
			)
		]
	},
	{
		// Japanese Wikipedia's "Chōgin": the silver money the monme counted.
		id: 'X-JPM',
		excerpts: [
			ja(
				doc(
					'jawiki-chogin',
					'丁銀（ちょうぎん）とは、日本国内において主に商取引用として室町時代後期から明治維新まで流通した銀貨である。'
				)
			),
			ja(
				doc(
					'jawiki-chogin',
					'額面は天秤による量目の実測値で、商取引において銀何貫、銀何匁と表記される銀目取引の通貨単位であった。'
				)
			),
			ja(
				doc(
					'jawiki-chogin',
					'慶応4年5月（1868年）に、明治維新政府は銀目廃止令の布令を出し、丁銀は豆板銀と共に流通停止となった'
				)
			),
			en(
				read(
					'Thunberg, C. P. (1795). Travels in Europe, Africa, and Asia, made between the years 1770 and 1779, vol. 4. London: Rivington, pp. 115–116, on Japan in 1775–76 (read on the page images; the long s is printed as s)',
					'https://archive.org/details/b28775582_0004',
					[
						'most of them without any determined value. For this reason they are almost always weighed by the Merchants, who, at the same time, likewise set a mark upon them, to signify that the coin is standard weight and unadulterated.',
						'Among their Silver coins the Kodama is the most variable, as well with respect to its shape and size, as to the impression which is stamped upon it.',
						'Sometimes they are stamped with more and sometimes fewer letters, and at other times with the image of Daikokf. By Daikokf is meant the God of Riches, or the Merchant’s God, in this country. He is represented sitting upon two barrels of rice, with a hammer in his right hand, and a sack at his left.'
					]
				)
			),
			en(
				read(
					'Munro, N. G. (1904). Coins of Japan. Yokohama, pp. 202–204 (read in the scan’s text)',
					'https://archive.org/details/coinsofjapan00munr_1',
					[
						'owing to uncouth form and rough casting, these “Cho Gin” or “Long Silver” pieces frequently fell short of this amount. To correct the deficiency, pieces of silver of various weights',
						'were added',
						'they were weighed and corrected to one ryo of silver, then wrapped up and stamped as a guarantee of weight. In this form they could be used as money.'
					]
				)
			)
		]
	},
	// Added with R-079's follow-up (2026-12-15): currencies added since whose History was empty.
	{
		id: 'X-BBC',
		excerpts: [
			en(
				CHALMERS(50, [
					'In the year 1700 and till the 1st day of January 1704',
					'a great deal of the forreign coins passing here were clipp’d and made very light, and there was then no complaint made of the want of cash in this Island.'
				])
			),
			en(
				CHALMERS(52, [
					'which bills were then directed to pass as current cash and be received and allowed in payments accordingly.',
					'but these bills being of little or no credit, and occasioning all the gold and silver coin to be sent off the Island, and greatly discouraging the trade thereof, her late Most Excellent Majesty Queen Anne, by her Order in Council dated the twenty-first day of October 1706, was pleased to declare her disallowance of the said Act'
				])
			),
			en(
				CHALMERS(52, [
					'The money’d men were generally against this project, for they found their debtors were glad of an opportunity to pay them in paper.'
				])
			),
			en(
				CHALMERS(57, [
					'ten years’ experience of the new system led to the passing of the local Act of 21st August 1848 (No. 195) for the assimilation of the Colonial currency and moneys of account to sterling'
				])
			)
		]
	},
	{
		id: 'X-JMC',
		excerpts: [
			// The want of money in 1671, the plenty of 1682 after the piece of eight was raised, and where it came from.
			en(
				CHALMERS(98, [
					'dated 10th March 1671 (i.e., only 16 years after the capture of the island)',
					'In the autumn of the same year the Council took the matter up, and passed the following Order',
					'the great Want of mony in this Island, meerly occasioned by makeing it currant below the Intrinsick value'
				])
			),
			en(
				CHALMERS_SEEN(97, [
					'Account of Jamaica, by Francis Hanson, written in 1682',
					'in Port Royal there is more plenty of running cash (proportionably to the number of its inhabitants) than is in London, which (among other worthy acts) we chiefly owe to the provident care of his Excellency Sir Thomas Lynch, our present & former governour, who about ten years ago (by advise of his majesties council there) raised the value of our current coyns about one fifth more than they will yield in any part of Christendom, so that none care to carry money off, but bring great quantities thither.'
				])
			),
			en(
				CHALMERS(97, [
					'The Island began to abound in Money, which was brought thither by the Buccaneers',
					'yet winked at them, in consideration of the Treasures they brought thither and squandered away there.'
				])
			),
			en(
				CHALMERS(111, [
					'But instead of retaining the needless complications of "currency," Jamaica, in 1839, passed an Act (3 Vic. cap. 39) enacting',
					'That, as from 31st December 1840, the currency of the United Kingdom should be that of Jamaica.'
				])
			)
		]
	},
	{
		id: 'X-BMC',
		excerpts: [
			en(
				CHALMERS(
					150,
					'has the distinction of having been the first of existing Colonies to strike a separate coin for its own exclusive use.'
				)
			),
			en(
				CHALMERS(
					151,
					'From 1658 onwards coin tended to supplant tobacco for external, if not for internal, payments'
				)
			),
			en(
				CHALMERS(
					152,
					'like Barbados and Jamaica, the Bermudas based their first "denominational currency" on a sixpenny rating for the Real'
				)
			),
			en(
				CHALMERS(
					152,
					'Yt was herevpon ordered that all peeces of eight wch formerly passed current for 4 s. per peece shold henceforward pass current betweene party and party at 5 s. per peece, provided they are silver'
				)
			),
			en(
				CHALMERS(
					159,
					'the colony in 1841 wisely dispensed with its old system of denominational currency by enacting that on and after 1st January 1842 the currency of the United Kingdom'
				)
			),
			en(
				CHALMERS(
					159,
					'the Bermudas have never allowed themselves to be drawn into the U.S. currency area.'
				)
			)
		]
	},
	{
		id: 'X-AGC',
		excerpts: [
			en(
				CHALMERS(66, [
					'Consequently, five years later, Antigua passed the quaint local Act of 26th March 1699.',
					'is notable as first introducing in the Leeward Islands (i) a rating of silver coins by weight, and (ii) a concurrent rating of gold coins'
				])
			),
			en(
				read(
					'Luffman, J., letters from Antigua of 31 May 1786 and 27 January 1788, in Oliver, V. L. (1894). The History of the Island of Antigua, vol. 1. London: Mitchell and Hughes, pp. cxxix and cxxxv (read on the page images)',
					'https://archive.org/details/historyofislando01oliv',
					[
						'I have taken a house in the best situation this town affords',
						'For the hire of this rus in urbe I have agreed to pay eighty-five pounds per year, this currency, equal to about fifty pounds sterling: it is money enough for a palace of timber, where you can see every beam and scantling',
						'We begin to feel somewhat alive here, a theatre is established, the performers gentlemen of the island',
						'The house is divided into boxes and pit only; the price of admission into the first, is two dollars (about nine shillings sterling); and to the latter a dollar and a half.'
					]
				)
			),
			...leeward('Antigua, 13th January 1847')
		]
	},
	{
		id: 'X-KNC',
		excerpts: [
			en(
				CHALMERS_SEEN(72, [
					'Respecting these “Barbary Ducats” Mr. Wavell Smith wrote to his deputy about 1740 warning him against taking them',
					'When I first discovered the introduction of these Barbary ducats in my office at St. Kitt’s, I soon put a stop to their currency by refusing them in my office; and afterwards talking with some gentlemen, they were desirous to give them a common name. Upon which I reply’d :— ‘Christen them as sons after their fathers’ name: so let them be called ‘Toby’s and Jerry’s,’ for they were introduced by a rich man at Nevis, Tobias Wall, and Jeremiah Brown, another very rich man at St. Christopher.'
				])
			),
			en(
				CHALMERS(63, [
					'Still later evidence of the internal circulation of commodities as money is afforded by a Revenue Act passed in St. Christopher in 1784',
					'And whereas it may be burthensome and oppressive to the Inhabitants of this Island to pay the amount in specie, be it enacted that the payment of the taxes aforesaid may be in cash, sugar, or rum, at the option of the person or persons liable to pay the same.'
				])
			),
			...leeward('St. Kitts, 20th August 1849')
		]
	},
	{
		id: 'X-KNN',
		excerpts: [
			en(
				CHALMERS(
					62,
					'there would appear to have been for some unexplained cause an influx of metallic money, and the Islands proceeded to raise their denominational ratings of current coins. This step deposed sugar from being the standard, as is shown in the case of Nevis.'
				)
			),
			...leeward('Nevis, 18th November 1858')
		]
	},
	{
		id: 'X-MSC',
		excerpts: [
			en(
				CHALMERS(76, [
					"as regards Montserrat, it is stated in Porter's Tables that",
					'dollars and other Spanish coin were cut by order of the Legislature',
					'many of the coins stamped in the Virgin Islands are stated to have been previously cut and stamped in Montserrat.'
				])
			),
			...leeward('Montserrat, 1st December 1864')
		]
	},
	{
		id: 'X-VGC',
		excerpts: [
			en(
				CHALMERS(75, [
					'On 3rd February 1801, the Assembly of the Virgin Islands passed',
					'for stamping half dollars, quarter dollars, and shillings, pistreens, bitts, half bitts, also the coin commonly called black dogs, and rendering the same current at their accustomed values.'
				])
			),
			en(
				CHALMERS_SEEN(79, [
					'There were no troops in the Islands to attract sterling coins, and the commerce of the little community was mainly with St. Thomas and the neighbouring Danish Islands.',
					'Although in 1852 the Virgin Islands duly passed an Act to assimilate their currency to sterling',
					'they simply halved the latter figure, and accordingly rated at half their old currency values the familiar Spanish and Mexican coins.',
					'This anomalous result was convenient to a community which reckoned mainly by “dogs,” 66 to the dollar.'
				])
			),
			en(
				CHALMERS_SEEN(80, [
					'Sixteen “dogs” weighed 283 grains, each coin being worn as thin as a sheet of writing paper',
					'Lastly, in 1892, it was decided to do away with the circulation of cut-money altogether'
				])
			)
		]
	},
	{
		id: 'X-SVR',
		excerpts: [
			en(
				read(
					'Dunlop, R. G. (1847). Travels in Central America. London: Longman, pp. 322–323',
					'https://archive.org/details/travelsincentral00dunl',
					[
						'The current money of Central America, with the exception of Honduras, is nearly the same as the Spaniards left it',
						'It consists principally of pieces of silver rudely cut and stamped, of the value of from one half to four reals; it is rather finer than the current hard dollars, but from long use the coin, especially the smaller pieces, have lost a great part of their weight',
						'It is also most embarrassing for a stranger to count any large amount, or even distinguish the different values.'
					]
				)
			)
		]
	},
	{
		id: 'X-DMC',
		excerpts: [
			en(
				read(
					'Chalmers, R. (1893). A History of Currency in the British Colonies. London: HMSO, pp. 73–78',
					'https://archive.org/details/historyofcurrenc00chaluoft',
					[
						'In the autumn of 1798 Dominica likewise passed a Currency Act',
						'an ingenious silversmith',
						'for the purpose of having a piece not exceeding 2 dwts. cut out of the centre of each dollar.',
						'The piece cut out is a scolloped round; on one side of each the letter D is stamped within a circle.',
						'Dominica, following the lead of the Windward Islands, adopted for the uncut, or “round” dollar, the enhanced rating of 10s. 6d.'
					]
				)
			),
			en(
				read(
					'Chalmers, R. (1893). A History of Currency in the British Colonies. London: HMSO, pp. 73–74',
					'https://archive.org/details/historyofcurrenc00chaluoft',
					[
						'The action taken by Martinique and Dominica was severely censured from home, and the Governors were instructed to restore the original currency. The Governor of Dominica, misunderstanding his instructions, issued on 30th January 1799 a proclamation in which, with fancy weights, he embodied the earlier ratings of the common coins of the Island',
						'On 20th February a strong remonstrance was addressed to the Governor by the Assembly',
						'The merchants went further; two days after the Assembly’s remonstrance they agreed in public meeting to pay and receive money at the rates prescribed not by the Governor’s Proclamation, but by the Island Act; and the “Dominica Journal” counselled the vigorous boycott of dissentients (as having “sinister motives in view”). Thus the Proclamation became a dead letter.'
					]
				)
			)
		]
	},
	{
		id: 'X-VCC',
		excerpts: [
			en(
				CHALMERS(85, [
					'A plan was adopted a few years ago of taking out from the centre of each Dollar a circular piece equal to half its weight and stamping both the ring and the central piece'
				])
			),
			en(
				CHALMERS(85, [
					'By the various regulations adopted, the money of one Island is not current in another, each Government having affixed a particular stamp.'
				])
			),
			en(
				CHALMERS(87, [
					'St. Vincent was not the first to establish a Windward, as opposed to a Leeward, currency, yet it is to St. Vincent that the dubious credit attaches of priority in raising the dollar to the ultimate Windward rating of 10'
				])
			),
			en(
				CHALMERS(90, [
					'The next step was to dispense with the inconveniences of',
					'and adopt sterling denominations of account.',
					'was readily carried out by the passing of a local Act on 16th December 1839 by St. Vincent'
				])
			)
		]
	},
	{
		id: 'X-LCC',
		excerpts: [
			en(
				CHALMERS(87, [
					'The currency of St. Lucia is complicated by the fact that the denominations used were the French livre, sol, and denier'
				])
			),
			en(
				CHALMERS(88, [
					'the Act of 1817 gave to the Spanish dollar in St. Lucia a currency value',
					'a rating which marked the first rise of a Windward, as opposed to a Leeward, currency.'
				])
			),
			en(
				CHALMERS(88, [
					'St. Lucia had established by 1823 the final Windward Islands rating of the dollar at 10'
				])
			),
			en(
				CHALMERS(91, [
					'on 5th June 1840 Governor Everard took the matter into his own hands, dispensed with livres by Proclamation'
				])
			),
			en(
				CHALMERS(91, [
					"the Imperial Government disallowed the Governor's Proclamation, and passed an Order in Council on 1st April 1841, which abolished the French denominations of account (livres, sous, and deniers), and ordered that the currency of the United Kingdom, known under the denominations of pounds, shillings, and pence sterling, should be the sole and exclusive currency and money of account to be recognised as legal within the Island of St. Lucia."
				])
			)
		]
	},
	{
		id: 'X-TTC',
		excerpts: [
			en(
				CHALMERS(115, [
					'With the first few years of British occupation, the denomination of the money of account was assimilated to that of other British colonies in the West Indies',
					'for the local rating of the dollar, Trinidad adopted the convenient " Leeward Islands currency," which prevailed at this time throughout the British West Indies, with the exception of Jamaica and Barbados. This change was introduced in 1804'
				])
			),
			en(
				CHALMERS(117, [
					'a great scarcity of current silver specie prevails in this colony, arising from the large exportations of dollars made from hence'
				])
			),
			en(
				CHALMERS(
					118,
					"It was not till 1814 that Sir Ralph Woodford's Proclamation of 14 September of that year fixed the legal value of the silver dollar at 10 s. currency."
				)
			),
			en(
				CHALMERS(121, [
					'In 1838',
					'the Imperial Government introduced its remedial measures, whereby the dollar was rated at 4 s. 2 d., and the doubloon at 64 s., for concurrent circulation with sterling coins in the West Indies.'
				])
			)
		]
	},
	{
		id: 'X-BSC',
		excerpts: [
			en(
				book('chalmers-1893', 161, [
					'Wrecks and Pirates were the only hope of Providence, there being no product to trade with except brasiletto wood and salt, which the people exported to the continent and other islands.',
					"From 1703 to 1717 the Bahamas were a pirates' stronghold"
				])
			),
			en(
				CHALMERS(161, [
					'Prior to the year 1750 there is little evidence of the state of the currency in these islands'
				])
			),
			en(CHALMERS(161, ['a peice of eight in the Bahamy Islands being about five shillings.'])),
			en(
				CHALMERS(162, [
					'It is, however, certain that these troubled years witnessed that change from a silver to a gold standard of value, which was characteristic of the currency history of all the West Indian Colonies in the early part of the eighteenth century.'
				])
			),
			en(
				CHALMERS(164, [
					'A supply of these pence',
					"was ordered in 1806, and was struck in the same and the following years at Boulton's Mint at Birmingham."
				])
			),
			en(
				CHALMERS(164, [
					'In 1816 the Colonial Agent stated that the current silver coins were dollars and their fractional parts'
				])
			),
			en(
				CHALMERS(165, [
					'When, on 7th September 1838, the Imperial Government passed the remedial measures',
					'the Bahamas legislature, recognising that the day of Spanish currency was over, hastened to enact in November of the same year, that sterling should thenceforth be the local money of account, and that old debts should be paid at the rate of 4',
					'The Bahamas have the credit of being the first among the Colonies to take this sensible step.'
				])
			)
		]
	},
	{
		id: 'X-GDC',
		excerpts: [
			en(
				CHALMERS_SEEN(82, [
					'the currency of the three Windward Islands (Grenada, St. Vincent, and St. Lucia) was derived from, and identical with, that of the Leewards',
					'the words of the Grenada Act of 21st March 1787',
					'a certain piece of silver called a “Bitt” (being the eleventh part of a dollar, marked with the letter G)',
					'a practice hath lately prevailed amongst divers evil-disposed persons of cutting, for wicked gain’s sake, dollars into a greater number of parts than eleven, and marking each of such parts with a G, and then imposing the same on the public for a Bitt'
				])
			),
			en(
				CHALMERS(90, [
					'The next step was to',
					'adopt sterling denominations of account. This measure (which Grenada had been anxious to adopt since 1825, and St. Vincent since 1834) was readily carried out by the passing of a local Act on 16th December 1839 by St. Vincent, and on 24th August 1840 by Grenada.'
				])
			)
		]
	},
	{
		id: 'X-GPF',
		excerpts: [
			en(
				doc('liganda-gp', [
					'Royal ordinance (for Guadeloupe and Martinique) on the adoption of the French Franc as unit of account and import of subsidiary coins of 10, 5 Centimes (issued for general colonial use) and of 10 Centimes from French Guiana; effective 27.10.1826.',
					'British Sovereign at 25.20 French Francs - Silver: Spanish Dollar (8 Spanish Reals in silver) at 5.40 French Francs'
				])
			),
			fr(
				book('schnakenbourg-1991', 35, [
					'les différentes monnaies coloniales sont complètement indépendantes de celui-ci et',
					'entre elles.'
				])
			),
			fr(
				book(
					'schnakenbourg-1991',
					31,
					"Le Franc guadeloupéen s'effondre, perdant en quelques mois le tiers de sa valeur par rapport au Franc métropolitain."
				)
			),
			fr(
				book(
					'schnakenbourg-1995',
					22,
					"A partir du sommet de Mars 1897, il faut plus de sept ans, jusqu'en Décembre 1904, pour que la prime des traites redescende à 3%."
				)
			),
			fr(
				book(
					'buffon-2002',
					59,
					'C’est donc à cette Caisse centrale que l’ordonnance du 27 juin 1944 du Gouvernement provisoire de la République française va transférer, à dater du 1er juillet 1944, le privilège de l’émission précédemment exercé par les vieilles banques coloniales dans les colonies de la Réunion, la Martinique et la Guadeloupe.'
				)
			)
		]
	},
	{
		id: 'X-REF',
		excerpts: [
			en(
				doc('liganda-re', [
					'Local ordinance on the introduction of the Franc accounting; effective immediately',
					'The ordinance was informally applied to Réunion, as well, although the colonial status ended with becoming a French oversees department on 16.03.1946.'
				])
			),
			fr(
				book(
					'renaud-1899',
					206,
					"le change monta à 7, puis à 16 0/0, et la monnaie disparut de l'île"
				)
			),
			fr(
				book(
					'banques-coloniales-1904',
					26,
					"La prime d'achat des traites du commerce à 90 jours a varié de 9 p. % à 16 p. %."
				)
			),
			fr(
				book('mingot-1912', 171, [
					'Depuis 1901-02 le change a été en diminuant; il a cependant encore connu des taux élevés à la Réunion.'
				])
			),
			en(
				doc('liganda-re', [
					'paper money was issued for Réunion with overprinted denominations in "New Franc" at 50 Réunion Francs.',
					'01.01.1975: Start of issuance of French banknotes and coins',
					'31.03.1975: End of exchange period and demonetization of the former currency.'
				])
			)
		]
	},
	{
		id: 'X-MQF',
		excerpts: [
			en(
				doc('liganda-mq', [
					'Royal ordinance (for Guadeloupe and Martinique) on the adoption of the French Franc as unit of account and import of subsidiary coins of 10, 5 Centimes (issued for general colonial use) and of 10 Centimes from French Guiana; effective 27.10.1826.',
					'British Sovereign at 25.20 French Francs - Silver: Spanish Dollar (8 Spanish Reals in silver) at 5.40 French Francs'
				])
			),
			fr(
				book(
					'festre-raybaut-2009',
					12,
					'Le franc métropolitain est une monnaie d’argent, tandis que le franc créole est une monnaie d’or. Il s’agit en fait principalement de doublons espagnols et mexicains dont le cours légal a été autorisé en 1826'
				)
			),
			fr(
				book(
					'basiege-1860',
					3,
					"La crise monétaire s'est fait sentir, pour la première fois, à la Martinique, dans le courant de l'année 1853."
				)
			),
			fr(
				book(
					'basiege-1860',
					10,
					"avant la création de ces établissements, les Antilles n'ont jamais éprouvé de crises monétaires, sauf des pénuries de menue monnaie"
				)
			),
			fr(
				book(
					'buffon-2002',
					59,
					'C’est donc à cette Caisse centrale que l’ordonnance du 27 juin 1944 du Gouvernement provisoire de la République française va transférer, à dater du 1er juillet 1944, le privilège de l’émission précédemment exercé par les vieilles banques coloniales dans les colonies de la Réunion, la Martinique et la Guadeloupe.'
				)
			)
		]
	},
	{
		// R-104: no live article is read; archived copies, and the latest history's author.
		id: 'X-PTI',
		excerpts: [
			pt(
				doc('acoriano-oriental-2023', [
					'Entre 1750 e 1932, a moeda insulana vigorou como forma de transação, diferente do Real que circulava no continente.',
					'“O que se pretendia era uma moeda diferente”, explica, quer no seu corpo metálico (peso, diâmetro, espessura), quer no seu rosto numismático (gravuras).',
					'No continente, por exemplo, uma moeda de prata girava por 240 reis, aqui, a mesma moeda, girava por 300.',
					'Os primeiros registos datam de 1750, mas com mais vigor a partir 1794.'
				])
			),
			pt(
				doc('ptwiki-moeda-insulana', [
					'A moeda insulana era a moeda portuguesa em uso nas Ilhas Adjacentes, isto é, nos arquipélagos dos Açores e da Madeira.',
					'Nos Açores circulou até 1931, com um ágio médio (desconto) de 25% em relação à moeda portuguesa.'
				])
			),
			en(
				doc('enwiki-azorean-real', [
					'In the late 18th century, copper 5, 10 and 20 réis and silver 75, 150 and 300 réis coins were issued. Production of silver coins ceased in 1798.',
					'In this context, a decree-law (19869, 2 June 1931) was published to unify the currency'
				])
			)
		]
	},
	{
		// An English Wikipedia stub, from an Internet Archive copy: the details can't fetch it.
		id: 'X-MZR',
		excerpts: [
			en(
				doc('enwiki-mz-real', [
					'The real (plural: réis) was the currency of Portuguese Mozambique until 1914. It was equivalent to and circulated alongside the Portuguese real.',
					'Coins specific for Mozambique were issued until 1853, whilst the first banknotes appeared in 1877. The real was replaced by the escudo at a rate of 1 escudo = 1000 réis.'
				])
			),
			en(
				doc(
					'enwiki-mz-real',
					'Between 1835 and 1851, crude, rectangular coins were issued. There were silver onca, worth 2880 réis, and gold 1¼ and 2½ meticais. Various foreign coins were countermarked in 1889 for use in Mozambique.'
				)
			),
			en(
				doc(
					'enwiki-mz-real',
					'The Banco Nacional Ultramarino issued notes for 5000 and 20,000 réis in 1877. Additional denominations of 1000, 2000, 2500 and 10,000 réis were issued in 1878, followed by 50,000 réis in 1897. In 1909, notes were also issued denominated in libra esterlina (pound sterling).'
				)
			)
		]
	},
	{
		id: 'X-STR',
		excerpts: [
			en(
				doc(
					'enwiki-st-real',
					'The real was the currency of Portuguese São Tomé and Príncipe until 1914. It was equivalent to the Portuguese real. Coins were issued specifically for São Tomé and Príncipe until 1825 and banknotes were issued for the colony beginning in 1897. The real was replaced by the escudo at a rate of 1000 réis = 1 escudo.'
				)
			),
			en(
				doc(
					'enwiki-st-real',
					'In 1897, the Banco National Ultramarino introduced notes for 1000, 2000, 2500, 5000, 10,000 and 20,000 réis. Denominations of 50,000 réis notes were added in 1909.'
				)
			),
			pt(
				read(
					'Almada Negreiros (1895). Historia ethnographica da ilha de S. Thomé. Lisbon: Bastos, p. 321, note 2 (read on the page image)',
					'https://archive.org/details/historiaethnogr00negrgoog',
					[
						'E’ curiosa a maneira como o indigena conta o dinheiro, porque aportugueza a designação da moeda, para melhor se fazer comprehender, e então diz — duzentu légi (ou léi) tlêzentu légi, ũa miléi (1$000).'
					]
				)
			)
		]
	},
	{
		id: 'X-ESB',
		excerpts: [
			ca(
				doc(
					'cawiki-lliura-barcelonina',
					'La lliura barcelonina era una unitat monetària encunyada a Barcelona i utilitzada a l’edat mitjana i l’edat moderna a Catalunya.'
				)
			),
			{
				follows: true,
				lang: 'ca',
				cite: doc(
					'cawiki-lliura-barcelonina',
					'Va ser la moneda oficial de la República Catalana l’any 1641 però ja s’hi usava a l’edat mitjana. A la baixa edat mitjana va arribar a ser una de les monedes més fortes a la Mediterrània i a Europa, malgrat que a partir de finals del segle xiv va anar reculant fora del país en front d’altres monedes. Tot i així, va continuar funcionant com a moneda de compte.'
				)
			},
			ca(
				doc(
					'cawiki-diner',
					"L'arribada del diner a la regió geogràfica que posteriorment serà Catalunya, es va produir durant el període carolingi, en què Carlemany, Lluís el Piadós i Carles el Calb van encunyar diners i òbols a Barcelona, Girona, Empúries i Roses, essent aquestes les primeres emissions cristianes de la península Ibèrica des de la conquesta musulmana"
				)
			),
			en(
				doc(
					'enwiki-croat-coin',
					'The croat was a silver coin of Catalonia introduced by the king Peter III in 1285 and minted at Barcelona, Perpignan and Tortosa.'
				)
			),
			en(
				doc(
					'enwiki-croat-coin',
					'The croat was originally worth twelve terns of 25% silver billon. In 1340 the gold florín was introduced at a value of eleven croats. The purity of the florín was fixed at eighteen carats (75% gold) in 1365. As the popularity of the florín and the croat grew, the Aragonese empire settled into bimetallism. The Catalan croat was equivalent in value to the Aragonese ral (which went by many names: grosso, real, alfonsino, anfusinus). It was the most stable of all the Aragonese coinage and widely used in the Mediterranean trade.'
				)
			),
			ca(
				doc(
					'cawiki-moneda-catalana',
					"A partir del 1612, com que el diner valia poc, es generalitza l'encunyació de múltiples superiors com el sou i la lliura, que al Principat van estar en circulació fins a prou més enllà del 1714."
				)
			),
			ca(
				doc(
					'cawiki-croat',
					"Es van encunyar croats durant segles, encara que la quantitat de plata que duien va anar variant. Els darrers croats es van fer a Barcelona els anys 1705 i 1706, primer a nom de Felip V de Borbó, i després per al pretendent Carles III d'Àustria."
				)
			),
			en(
				doc('enwiki-catalan-peseta', [
					'The Catalan peseta (in Catalan: peceta; pl. pecetes) was a unit of currency in Catalonia until 1850, when the whole of Spain decimalized.',
					'In Catalonia, the peseta was subdivided into six sous, each of four quarts (also spelled cuartos in Spanish), eight ochavos or twelve dineros.'
				])
			)
		]
	},
	{
		// Catalan Wikipedia's article on Barcelona's pound, on the two derived from it.
		id: 'X-ESV',
		excerpts: [
			ca(
				doc('cawiki-lliura-valenciana', [
					"La lliura valenciana era una unitat monetària referencial pertanyent a un sistema monetari valencià basat en monedes efectives encunyades des del segle xiii al xviii al País Valencià. La lliura valenciana s'encunyava a la ciutat de València i equivalia a 240 diners (diners valencians), és a dir, a vint sous (sous valencians).",
					"El sistema monetari valencià, igual que el mallorquí, derivava del sistema barceloní, que a la vegada tenia el seu origen en el carolingi i es fonamentava en el pes de l'argent, de manera que una lliura corresponia a 327 grams de plata."
				])
			),
			ca(
				doc(
					'cawiki-sistema-monetari-mallorqui',
					"Finalment, el 1247, el rei va crear el ral de València, moneda de billó de llei ternal que va assignar expressament als regnes de València i de Mallorca. Així que el diner i l'òbol del ral de València varen ser les primeres monedes cristianes de curs obligatori a les Illes Balears."
				)
			)
		]
	},
	{
		id: 'X-ESY',
		// The article's opening, that the lliura never had a coin, is left out: Feliu has a gold real of
		// one lliura from 1343 (docs/research/m0-data-sources.md, 2026-12-29).
		excerpts: [
			ca(
				doc('cawiki-lliura-mallorquina', [
					'Els seus divisors eren 20 sous o també 240 diners.',
					"Amb independència de la seva correlació amb la moneda circulant, la lliura i els seus divisors no varen perdre en cap moment la seva funció d'unitat de compte, de manera que s'utilitzà, gaire bé exclusivament, per fixar el valor de les coses entre els segles xiii al xix."
				])
			),
			ca(
				doc(
					'cawiki-sistema-monetari-mallorqui',
					"El sistema monetari mallorquí és l'organització monetària de que es va dotar el Regne de Mallorca a partir de l'any 1300, en que fou creat per Jaume II de Mallorca fins que fou definitivament abolit el 1858, tot i que des de finals del regnat de Felip V s'havien deixat de batre els seus valors a conseqüència de la Guerra de Successió, tot i dos breus períodes de batiments excepcionals en temps de Ferran VII."
				)
			),
			ca(
				book('feliu-1991', 464, [
					"El ral mallorquí fou creat per Jaume II de Mallorca l'any 1300 i valorat en 16 diners, que el 1343 serien ja 24.",
					"la seva unitat bàsica era el ral d'or, creat el 1343, amb una talla de 60 per marc, igual que la de la moneda de plata, una llei de 958.33 mil-lèsimes i valor d'una lliura. El ral d'or tot just si va arribar a l'Edat Moderna, donat que el 1508 fou substituït pel ducat, de talla 67 per marc, llei de 989.58 millèsimes i valorat a 32 sous."
				])
			)
		]
	},
	{
		id: 'X-ROW',
		excerpts: [
			ro(
				book('arcus-jantovan-2020', 72, [
					'În Principate leul apare în ultimul sfert al secolului al XVI-lea.'
				])
			),
			ro(
				book('arcus-jantovan-2020', 73, [
					'În prima jumătate a secolului al XVIII-lea am putea spune că are loc procesul de trecere de la moneda metalică la cea de calcul, ca spre jumatatea secolului al XVIII-lea să aibă loc trecerea definitivă la leul cu rol de monedă fictivă și să nu mai existe în circulație și în calitate de monedă reală.'
				])
			),
			ro(
				book('arcus-jantovan-2020', 75, [
					'Astfel, unui leu îi era atribuită valoarea de 40 de parale, ca și piastrului'
				])
			),
			ro(
				book(
					'arcus-jantovan-2020',
					40,
					'descoperirile monetare din a doua jumatate a secolului al XVIII-lea și începutul secolului al XIX-lea reprezentate de monedele otomane de argint din ambele Principate reprezintă cele mai importante emisiuni monetare din circulație.'
				)
			),
			ro(
				doc(
					'rowiki-leu',
					'În secolul al XVII-lea în statele românești circulau printre alte monede, taleri-leu olandezi (în neerlandeză Leeuwendaalder, iar în germană Löwentaler și, până în 1901, Löwenthaler), denumiți astfel deoarece aveau gravat pe revers un leu rampant. Chiar și după ieșirea din uz a talerilor, numele de „leu” a fost păstrat ca termen generic pentru monede.'
				)
			),
			ro(
				doc(
					'rowiki-romanat',
					'Prima încercare de a reglementa politica monetară a fost redactată în Regulamentul Organic, o lege cvasi-constituțională adoptată în 1830. Legea a introdus o nouă unitate de cont, numită leu, după talerul de leu olandez, care circulase de multă vreme în principatele dunărene. Ducatul de aur era echivalent cu 31 de lei și 20 de parale, iar moneda de argint austriacă de 20 de creițari era echivalentă cu 2 lei și 10 parale. Mai multe încercări de a introduce o moneda fizică au eșuat înainte de 1867.'
				)
			)
		]
	},
	{
		id: 'X-XAD',
		excerpts: [
			en(
				DINAR(1, [
					'In 132/750, when the Omayyad caliphate was overthrown by the ʿAbbasids, the caliphal mint for gold was removed to Iraq, the former territory of the Sasanian empire, where the ʿAbbasids established their capital.',
					'About 146/763-64 the capital and the mint were settled in Madīnat-al-Salām (i.e., Baghdad). This is known only indirectly, because early ʿAbbasid dinars, like those of the Omayyads, had no mint name on the coin'
				])
			),
			en(
				DINAR(2, [
					'A second ʿAbbasid dinar mint was established in Egypt in 170/786. Dinars were occasionally issued at other places in the western caliphate, but no dinars were issued in Persia until, apparently, the year 220/835 in Marv.',
					'These ʿAbbasid dinars of Persia were all struck after the coinage standardization carried out in the caliphate of al-Maʾmūn (198-201/813-17). They carried uniform inscriptions which were continued by all dynasties that recognized the ʿAbbasid caliphate until the 13th century'
				])
			),
			en(
				DINAR(
					3,
					'Another development of the 11th century was the abandonment of fixed weight standard for coined dinars.'
				)
			)
		]
	},
	{
		id: 'X-XAH',
		excerpts: [
			en(
				DIRHAM(
					2,
					'Commencing with the ʿAbbasid caliphate (132/750), a series of changes in the appearance and weight standard of the dirham were made, ending with the beginning of the reign of al-Moʿtaṣem (218/833), when the dirham, as well as the gold dinar, was fixed in the form it would retain until the 11th century.'
				)
			),
			en(
				DIRHAM(3, [
					'The weight standard of the dirham continued to be defined as 7/10 of this meṯqāl of 4.25 grams, and the 7:10 ratio between the weight of the silver dirham and the gold dinar became a tenet of Muslim Šarīʿa law. The value of the two coins was, however, never fixed. The dinar and dirham were two separate currencies, with their relative value set in the marketplace.',
					'Around the beginning of the 11th century, dirhams in Persia became increasingly debased in alloy and scarce, finally disappearing completely.'
				])
			)
		]
	},
	{
		id: 'X-EGM',
		excerpts: [
			en(
				BACHARACH(84, [
					'The traditional Muslim coin was the dinar with a canonical weight standard, the mithqal, of 4.25 grams.',
					"With the advent of Saladin's rule in Egypt (566/1171) this traditional weight standard for individual dinars was dropped and stamped pieces of coined gold of varying weight were issued. This policy was continued under Saladin's descendants, the Ayyubids (566-648/1171-1250), then during the first period of Mamluk rule, the Bahri, and finally into the Circassian period. While the weight of individual pieces varied from under 5 to over 15 grams, almost all the issues had a very high degree of fineness."
				])
			),
			en(
				BACHARACH(
					80,
					'When the Mamluks became rulers of Egypt in 648/1250, they continued the monetary policies of their predecessors, the Ayyubids, by minting dinars (gold), dirhams (silver) and fulus (copper).'
				)
			),
			en(
				BACHARACH(
					85,
					'As the harja could not be traded by number, it had to be traded by weight, and exchange rates were announced as if each coin weighed one mithqal.'
				)
			)
		]
	},
	{
		id: 'X-BEG',
		excerpts: [
			en(
				MUNRO(
					2,
					'The money-of-account system of Burgundian Flanders, the pond groot Flemish, and the prevailing systems used in medieval and early modern western Europe, were all based on one devised by Charlemagne’s government, ca. 790-802: in which one pound weight of fine silver was then valued at one libra or pound of money of account, consisting of 20 shillings, each of which contained 12 pence (d), so that one pound = 240d.'
				)
			),
			en(
				MUNRO(
					16,
					'in 1300, the Flemish silver penny groot, then 11 deniers 12 grains argent-le-roy (95.667 per cent commercially fine), contained 3.794 grams pure silver'
				)
			),
			en(
				GUILDER(
					'The most notable version of the latter, the Flemish grote, subsequently depreciated faster than its counterparts in France, from its initial fine silver content of 4.044 g, to around 2.5 g by 1350, and to just 0.815 g before the reforms of 1434.'
				)
			),
			en(
				GUILDER(
					'And finally, the pound Flemish (pond Vlaams), equal to 240 Flemish grote or 6 gulden'
				)
			)
		]
	},
	{
		id: 'X-BEB',
		excerpts: [
			fr(
				// The OCR's slips left out: the quote is in three clean pieces.
				doc('engel-serrure-1891-3', [
					"L'origine de la grosse monnaie remonte, en Brabant, au règne de",
					'Jean I (1268-1294) sous lequel nous voyons successivement apparaître',
					'enfin le gros et le demi-gros copiés sur le gros tournois de France.'
				])
			),
			nl(
				doc(
					'nlwiki-groot',
					'In de 14e eeuw begon men de munt ook in Vlaanderen te slaan. De munt verspreidde zich snel en werd in Noordwest-Europa een van de standaardmunten. Een munt ter waarde van twee groten duikt er op onder Filips de Stoute (1384-1404), de dubbelgroot of specifiek voor Vlaanderen de botdrager. In de 15e eeuw wordt in de Nederlanden een munthervorming doorgevoerd. De waarde van de dubbelgroot wordt vastgesteld op een twintigste deel van een Rijnlandgulden. In 1496 wordt de laatste enkelgroot geslagen. Rond deze periode komt ook een nieuwe benaming in omloop voor de dubbelgroot, de (Brabantse) stuiver.'
				)
			),
			en(
				GUILDER([
					'Philip the Good devised a monetary system in 1434 relating the new Dutch currency to that of its neighbors',
					'The stuiver of 1.63 g fine silver, equal to 2 Flemish grote or 3 Brabant grote'
				])
			)
		]
	},
	{
		id: 'X-SED',
		excerpts: [
			en(
				RIKSDALER(
					'The daler was introduced in 1534. It was initially intended for international use and was divided into 4 marks and then a mark is further subdivided into 8 öre and then an öre is further subdivided into 24 pennings. In 1604, the name was changed to riksdaler ("daler of the realm", cf. Reichsthaler). In 1609, the riksdaler rose to a value of 6 mark when the other Swedish coins were debased but the riksdaler remained constant.'
				)
			),
			en(
				RIKSDALER(
					'From 1624, daler was issued in copper as well as silver. Because of the low value of copper, large plate money (plåtmynt) was issued.'
				)
			),
			en(
				RIKSDALER(
					'The cumbersome size and weight of plate money eventually prompted Sweden to become the first country in Europe to issue banknotes. These were issued by Stockholms Banco in 1661. The notes lost much of their value due to overproduction but succeeded in alleviating the immediate problem. They were issued until 1667.'
				)
			),
			en(
				RIKSDALER(
					'In 1681, the silver daler was debased, so that one riksdaler became equal to two silver dalers. A further debasement in 1712 resulted in one riksdaler equalling three silver daler.'
				)
			)
		]
	},
	{
		id: 'X-DEA',
		excerpts: [
			en(
				doc('enwiki-albus-coin', [
					'From the Late Middle Ages the albus was a common currency in parts of the Holy Roman Empire, especially in the Rhineland. The name albus is Latin and means "white". Because of its higher silver content, this lighter coin differed in colour from the other inferior coins.',
					'The albus was introduced around the middle of the 14th century by the Archbishop of Trier, Kuno II of Falkenstein and is first documented in the coinage treaty between Cologne and Trier in 1372. Over time, the albus became the currency of the coin union of the Electors of Trier, Mainz and Cologne, and was adopted by numerous adjacent territories.'
				])
			),
			en(
				doc(
					'enwiki-albus-coin',
					"In the Thirty Years' War (1618-1648), the coin lost its importance, but was still minted regionally as a low denomination coin in the 18th century (e.g. in Hesse)."
				)
			)
		]
	},
	{
		id: 'X-AFS',
		excerpts: [
			en(
				doc('enwiki-hindu-shahis', [
					'The Hindu Shahis issued silver jital coinage which underwent wide circulation from nearby Sindh',
					'These coins exhibit progressive debasement with time, with a regular decrease of silver content, allowing for the sequencing of the coinage.',
					'The characteristic motif of a horseman on the reverse with a bull on the obverse goes back to the Indo-Scythian ruler Azes I.'
				])
			),
			en(
				doc(
					'enwiki-hindu-shahis',
					'The Samantadeva series prototype was followed by all future Hindu Shahi rulers and even the Muslim Ghaznavids, who succeeded Hindu Shahis'
				)
			),
			en(
				doc(
					'enwiki-hindu-shahis',
					'Non-debased Spalapati series (Kabul mint) — weighs between 3.1 and 3.5 g with a uniform content of 70% silver.'
				)
			),
			en(
				doc(
					'enwiki-hindu-shahis',
					'The gold coins of Bhīmadeva who reigned c. 921–964 CE contain the legend brāhmaṇa śāhi (Brahman Shahi) on obverse, along with Brahmanical motifs.'
				)
			),
			en(
				doc('enwiki-hindu-shahis', 'The reign of Bhimadeva saw conflict with the Samanid dynasty,')
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-hindu-shahis',
					'while his successor Jayapala struggled against the newly formed Ghaznavid dynasty. He was defeated and lost territories west of Indus in 1001 CE.'
				)
			}
		]
	},
	{
		id: 'X-INC',
		excerpts: [
			en(
				doc('enwiki-indo-sasanian-coinage', [
					'Indo-Sasanian coinage was major type of coinage of the post-Gupta Empire period, in the areas of Gujarat and Rajasthan in western India and in the Gangetic region, from the 6th century to the 12th century CE.',
					'This coinage was current among the various polities of Western India succeeding the collapse of the Gupta Empire, such as the Rashtrakuta, Chaulukya and Palas from circa 530 CE to 1202 CE. In the case of the Chaulukyas, these are also often called "Gadhaiya Paise".'
				])
			),
			en(
				doc(
					'enwiki-indo-sasanian-coinage',
					'Typically, the bust of the king on the obverse is highly simplified and geometric, and the design of the fire altar, with or without the two attendants, appears as a geometrical motif on the reverse of this type of coinage.'
				)
			),
			en(
				read(
					'P. Brancaccio, “Views from the Black Mountain” (RINDAS Working Papers), pp. 79–80',
					'https://unora.unior.it/bitstream/11574/237960/1/PDF%20Views%20From%20the%20Black%20Mountain%20-%20The%20Rock-Cut%20Mahavihara%20at%20Kanheri-Krishnagiri.pdf',
					[
						'commemorates the gift of 20 drammas for the worship of Bhagavat, three drammas for repairs in the vihāra, and five drammas for books in addition to a larger perpetual endowment totaling 160 drammas',
						'a permanent endowment of 100 drammas for the construction of meditation rooms and clothing for the monks'
					]
				)
			),
			en(
				doc('enwiki-chaulukya-dynasty', [
					'The Chaulukya dynasty (IAST: Caulukya), also Solanki dynasty, was a dynasty that ruled parts of what are now Gujarat and Rajasthan in north-western India, between c. 940 CE and c. 1244 CE. Their capital was located at Anahilavada (modern Patan).',
					'Mularaja, the founder of the dynasty, supplanted the last ruler of the Chavda dynasty around 940 CE.'
				])
			)
		]
	},
	{
		id: 'X-IND',
		excerpts: [
			en(
				doc('enwiki-tomara-dynasty', [
					'The writings of the medieval Muslim historians suggest that a king named Mahipala was ruling Delhi in the 11th century.',
					'Some coins featuring crude depictions of a horseman and a bull, and bearing the name "Mahipala", have been attributed to this king. These coins are similar to those of Mawdud of Ghazni (r. 1041-50 CE), confirming that Mahipala must have ruled in the 11th century. The horseman-and-bull were a characteristic of the Kabul Shahi coinage; Mawdud probably adopted this style after capturing the Shahi territories.'
				])
			),
			en(
				doc('enwiki-tomara-dynasty', [
					'Three Tomara kings seem to have shared the name "Anangapala" (IAST: Anaṅgapāla).',
					'His coins also feature the horseman-and-bull figure, and bear the title "Shri Samanta-deva". These coins are very similar to those of the Shakambhari Chahamana kings Someshvara and Prithviraja III, indicating that Anangapala was a contemporary of these 12th century kings.'
				])
			),
			en(
				doc('enwiki-chahamanas-of-shakambhari', [
					"Arnoraja's younger son Vigraharaja IV greatly expanded the Chahamana territories, and captured Delhi from the Tomaras.",
					"Ajayadeva's queen Somalladevi was one of the few Indian queens who issued her own coinage. According to the Pṛithvīrājavijaya, like her husband, she issued coins everyday."
				])
			),
			en(
				wiki(
					'History of the taka',
					'Sultan Shams al-Din Iltutmish (r. 1210–1235) established the currency of the Delhi Sultanate drawing on Muslim settler and native Indian elements. The basic units were the silver tanka having the weight of one tola of 96 rattis (11.2 grams). The tanka was made up of 48 billon jitals containing 2 rattis of silver, mixed with copper, weighing about 3.5 grams in total.'
				)
			)
		]
	},
	{
		id: 'X-INV',
		excerpts: [
			en(
				doc(
					'enwiki-indo-sasanian-coinage',
					'Indo-Sasanian coinage was major type of coinage of the post-Gupta Empire period, in the areas of Gujarat and Rajasthan in western India and in the Gangetic region, from the 6th century to the 12th century CE.'
				)
			),
			en(
				doc(
					'enwiki-indo-sasanian-coinage',
					'Around the beginning of the 9th century, coin designs derived from the Sasanians were adopted in the Gangetic region: the Vigrahapala drammas of a certain ruler named Vigrahapala, and later the Adivaraha drammas of the Gurjara-Pratihara ruler Bhoja I (c. 836–886 CE).'
				)
			),
			en(
				doc(
					'enwiki-indo-sasanian-coinage',
					'Adivaraha drammas: Gurjara-Pratihara coinage of Mihira Bhoja, King of Kanauj, 850–900 CE. Obv: Boar, incarnation of Vishnu, and solar symbol. Rev: "Traces of Sasanian type". Legend: Srímad Ādi Varāha "The fortunate primaeval boar".'
				)
			),
			en(
				doc(
					'enwiki-gurjara-pratihara',
					'The power of the Pratihara dynasty was weakened by dynastic strife, and further diminished as a result of a great raid led by the Rashtrakuta ruler Indra III who, in about 916, sacked Kannauj. Under a succession of rather obscure rulers, the dynasty never regained its former influence. Their feudatories became increasingly powerful, throwing off their allegiance until, by the end of the tenth century, the dynasty controlled little more than the Gangetic Doab.'
				)
			)
		]
	},
	{
		id: 'X-CNB',
		excerpts: [
			en(
				PENG_EARLY(
					20,
					'Ancient Yunnan may have formed a single monetary region with the Bay of Bengal coast of India and Burma, and so its use of cowry may have derived from South Asian rather than from ancient Chinese practice.'
				)
			),
			en(
				PENG(
					490,
					'Marco Polo also noted the use of cowry in southwest China: "They use white porcelain, namely the shells one finds in the sea, such as are hung around a dog’s neck. Eighty of them are worth a silver saggio, that is to say, two Venetian grossi'
				)
			),
			en(
				PENG(
					556,
					'At the beginning of Ming, 1 string was worth 0.01 ounce of silver. Evidently the price of haiba had fallen considerably from the early Yuan level. At the beginning of Yuan a string of cowry was worth 0.12 ounce of silver. Over the course of a century it had fallen to one-twelfth of its former level. During the middle years of Ming, a string was only worth 0.006 ounce of silver. By the end of Ming it had fallen to 0.0025.'
				)
			),
			en(
				PENG(
					556,
					'The distinctive position in Chinese monetary history of Yunnan’s coinage does not merely rest in its use of haiba sea-cowry, but also in the circumstances of cowry’s abolition. This probably happened after Sun Kewang entered Yunnan.'
				)
			),
			en(PENG(556, 'he prohibited use of the bazi cowry by the people'))
		]
	},
	{
		id: 'X-NGC',
		excerpts: [
			// Read on the page: the scan's text has the long s as f.
			en(
				read(
					'Barbot, J. (1732). A Description of the Coasts of North and South-Guinea. London, p. 339, on Fida (Ouidah)',
					'https://archive.org/details/descriptionofcoa00barb',
					[
						'At Fida the natives bore a little hole through each Boejie, with an iron tool, made for that purpose, and thread them, forty Boejies in a string, which they call Toques in Portuguese; and in their natural language Cenre. Five such strings, or Cenres, of forty Boejies each, make a certain small measure, called a Galinha',
						'With these strings, or Toques, or Cenres, of forty Boejies, they buy and sell all sorts of goods among themselves, as if they were silver or gold money'
					]
				)
			),
			en(
				CHALMERS(
					217,
					'Cowries are in general use as currency at 6d. per "head" of 2,000 cowries. Within the colony they are used in procuring articles of less value than the silver unit (3d.); in the interior they still form the recognised currency, though silver is preferred.'
				)
			),
			en(CHALMERS(213, 'In 1859 Governor Bird stated that 16,000 cowries were worth a sovereign.')),
			en(
				CHALMERS(
					213,
					'It was further stated in 1870 that at that date cowries were very little used, except in the eastern districts, and no further imports of cowries were being made.'
				)
			)
		]
	},
	{
		id: 'X-EGA',
		excerpts: [
			en(
				FRAGNER(797, [
					'The original coin weighed about 3.45 gm and corresponded in standard and fineness to the Venetian ducat (zecchino) or Florentine fiorino. The Italian coins had gained favor because of their constant weight and fineness, and so equivalent issues came to be struck in the Islamic world. The Egyptian ašrafī',
					'was disseminated to the Islamic east along with the ducat'
				])
			),
			en(
				BACHARACH(
					88,
					'Unfortunately, the Muslim sources do not give any specific background information as to why Barsbay on 15 Safar 829/27 December 1425 called a meeting of the leading amīrs, judges and traders and announced that the ducat was not to be used and that it was to be replaced by the ashrafi.'
				)
			),
			en(
				BACHARACH(88, [
					'Eleven days later the ducat was again outlawed, but this time the weight of the ashrafi was given as equal to the ducat.',
					"Therefore, in a completely free market, the ashrafi should have been worth 97 per cent of the ducat's (3.51 grams) value."
				])
			),
			en(
				BACHARACH(
					89,
					'During the long reign of Qayitbay (872-901/1468-96) the weights of the ashrafi were all below 3.40 g, and the percentage of gold dropped to below 95 per cent; it was debased.'
				)
			)
		]
	},
	{
		id: 'X-MXC',
		excerpts: [
			en(
				doc('enwiki-history-of-chocolate', [
					'Chocolate was used in official ceremonies and religious rituals, at feasts, weddings, and festivals, as funerary offerings and for medicinal purposes.',
					'Both cocoa beans and the vessels and instruments used for preparing and serving chocolate were given as gifts and tributes.',
					'Cocoa beans were also used as a currency by at least 400 BC.'
				])
			),
			en(
				SEEGER(
					170,
					'More than anything else, cacao was the commodity most generally used as a medium of exchange and a standard of value in New Spain.'
				)
			),
			en(
				SEEGER(
					172,
					'Cacao beans were sold by count, a process both difficult and liable to fraud. The beans were counted according to the Aztec base of twenty. Four hundred cacaos (20 times 20) made up a zontle, and 20 zontles or 8000 beans, was a xiquipilli.'
				)
			),
			en(
				SEEGER(172, [
					'Viceroy Velasco, on June 17, 1555, ordered that one hundred forty cacao beans were to be valued at one Spanish real',
					'Cacao continued to use as money to the end of the colonial period',
					'even, according to Riva Palacio, until the first years of the nineteenth century.'
				])
			)
		]
	},
	{
		id: 'X-XSN',
		excerpts: [
			en(
				DIRHAM(
					1,
					'Under the Sasanian emperors, numerous mints throughout Persia issued large quantities of silver drahms (Plate XXIX.a), while scarcely any silver coins were issued elsewhere in the world. These coins have the image and name of the Sasanian emperor on the obverse and on the reverse a Zoroastrian fire altar with two attendants and inscriptions in Pahlavi giving the date and mint. Since the Arabs knew and used Sasanian coins, it was natural that they allowed minting of silver coins like those of the Sasanians to continue when they conquered Persia in the mid-7th century.'
				)
			),
			en(
				DIRHAM(2, 'The weight standard of the new dirhams was 7/10 of the old Sasanian standard.')
			),
			en(
				read(
					'Cosmas Indicopleustes, The Christian Topography, book XI, translated by J. W. McCrindle (1897), London: Hakluyt Society, p. 369 (about 547; a Roman and a Persian merchant before the king of Ceylon, told to Cosmas by the Roman)',
					'https://archive.org/details/christiantopogr00cosmgoog',
					[
						'You have, replied Sopatrus, the money of both — the nomisma of the one, and the drachma, that is, the miliarision of the other. Examine the image of each, and you will see the truth. The king thought well of the suggestion, and, nodding his consent, ordered both the coins to be produced. Now the Roman coin had a right good ring, was of bright metal and finely shaped, for pieces of this kind are picked for export to the island. But the miliarision, to say it in one word, was of silver, and not to be compared with the gold coin.'
					]
				)
			)
		]
	},
	{
		id: 'X-XLY',
		excerpts: [
			en(
				wiki(
					'Electrum',
					'The earliest known electrum coins, Lydian coins and East Greek coins found under the Temple of Artemis at Ephesus, are currently dated to the first half of the 7th century BC (c.650 BC).'
				)
			),
			en(
				ACHAEMENID([
					'Cyrus the Great introduced coins to the Persian Empire after 546 BCE, following his conquest of Lydia and the defeat of its king Croesus, whose father Alyattes had put in place the first coinage in history. With his conquest of Lydia, Cyrus acquired a region in which coinage was invented, developed through advanced metallurgy, and had already been in circulation for about 50 years, making the Lydian Kingdom one of the leading trade powers of the time.',
					'It seems that Cyrus initially adopted the Lydian coinage as such, and continued to strike Lydia\'s lion-and-bull Croeseid coinage. The stater coins had a weight of 10.7 grams, a standard initially created by Croesus, which was then adopted by the Persians and became commonly known as the "Persic standard".',
					'Under Darius I, the minting of Croeseids in Sardis was progressively replaced by the minting of Darics and Sigloi.'
				])
			)
		]
	},
	{
		id: 'X-XLS',
		excerpts: [
			en(
				read(
					'Herodotus, The Histories, book I, chapter 94 (trans. G. C. Macaulay), on the Lydians',
					'https://www.gutenberg.org/ebooks/2707',
					[
						'they were the first of men, so far as we know, who struck and used coin of gold or silver; and also they were the first retail-traders. And the Lydians themselves say that the games which are now in use among them and among the Hellenes were also their invention.'
					]
				)
			),
			en(
				wiki('Croeseid', [
					'The silver coins also were issued in 10.7 grams, together with many smaller denominations, from 1/3 to 1/48.',
					'1 gold stater of 8.1 grams corresponded precisely in value to 10 silver staters of 10.7 grams',
					'20 silver coins of 5.35 grams (weight of the future Achaemenid Siglos)'
				])
			),
			en(ANU_SIGLOS)
		]
	},
	{
		id: 'X-XPD',
		excerpts: [
			en(
				ACHAEMENID(
					"Darius introduced the reformed currency system from about 510–500, consisting of gold Darics and silver Sigloi. The rate of exchange was 1 Daric = 20 Siglos. A Daric was between 8.10 and 8.50 grams in weight, based on the Babylonian shekel of 8.33 grams, slightly heavier than the Croesus standard of 8.06 grams. The purity of gold was between 98 and 99%. 1 Daric = 25 Attic Drachmae. It represented initially about 1 month of a soldier's wage. This new coin became popular throughout all of the ancient world for more than 150 years."
				)
			),
			en(
				ACHAEMENID(
					'The first important competition against the prestigious Daric, as a means of storing wealth and making large payments on an international scale, came later from Philip II of Macedon (ruled 359–336), when he issued his own gold coinage, pointedly called Dareikos Philippeios by the Greeks.'
				)
			)
		]
	},
	{
		id: 'X-XCI',
		excerpts: [
			en(TARSUS_EGYPT),
			en(
				read(
					'Hill, G. F. (1900). Catalogue of the Greek Coins of Lycaonia, Isauria, and Cilicia. London: British Museum, p. lxxx (on the satrap Datames’s staters, and one of Tarsus with knucklebones, “astragali”)',
					'https://archive.org/details/in.ernet.dli.2015.279810',
					[
						'if the inscription (אנא) beside the figure on the left hand be supposed to give his name, then the figure on the right hand must be Datames, since that name is written beside him. True, he has not the satrapal dress; but neither has he any of the attributes of a deity',
						'At this point may be mentioned two remarkable coins struck at Tarsus in the first half of the fourth century',
						'Athena seated l., r. resting on spear, l. elbow on shield beside her; behind, olive-tree',
						'Girl kneeling l., playing with astragali; behind, plant'
					]
				)
			)
		]
	},
	{
		id: 'X-XLC',
		excerpts: [
			en(
				doc('head-1911-lycia', [
					'Although the majority of the early coins represent individual dynasts, it is clear that there existed some sort of federation between these rulers, more or less under Persian suzerainty.',
					'The abundant coinage testifies to the great prosperity of the country in the fifth and fourth centuries B.C.'
				])
			),
			en(
				read(
					'Hill, G. F. (1897). Catalogue of the Greek Coins of Lycia, Pamphylia, and Pisidia. London: British Museum, p. xxi',
					'https://archive.org/details/bub_gb_F2wCAAAAYAAJ',
					[
						'Pericles was apparently the last of the dynasts of Lycia. It was probably under him that the Lycians took part in the great revolt of the Satraps which came to an end in B.C. 362. Lycia then fell under the power of Maussollus, and remained under Caria until the middle of the century.',
						'Lycia lost the right of coinage'
					]
				)
			)
		]
	},
	{
		id: 'X-XKN',
		excerpts: [
			en(
				read(
					'Herodotus, The Histories, book I, chapter 172 (trans. G. C. Macaulay), on the people of Caunus',
					'https://www.gutenberg.org/ebooks/2707',
					[
						'They have customs however in which they differ very much from all other men as well as from the Carians; for example the fairest thing in their estimation is to meet together in numbers for drinking, according to equality of age or friendship, both men, women, and children',
						'the whole body of Caunian young men put on their armour and made pursuit as far as the borders of the Calyndians, beating the air with their spears; and they said that they were casting the foreign gods out of the land.'
					]
				)
			),
			en(
				wiki('Kaunos', [
					'the Persians were gradually withdrawn from the western Anatolian coast, Kaunos joined the Delian League',
					'an obelisk has been found, which is also depicted on old Kaunian coins'
				])
			)
		]
	},
	{
		id: 'X-XHE',
		excerpts: [
			en(
				doc('head-1911-caria', [
					'On the death of Tissaphernes, Hecatomnus of Mylasa became Satrap of Caria',
					'his widow Artemisia succeeded him, and erected to his memory the famous Mausoleum'
				])
			),
			en(
				read(
					'Head, B. V. (1897). Catalogue of the Greek Coins of Caria, Cos, Rhodes, &c. London: British Museum, p. lxiii (on Zeus Labraundos, whose temple stood near Mylasa; the labrys is a double axe)',
					'https://archive.org/details/ldpd_11897691_000',
					[
						'on the coins of Hecatomnus, the earliest coins struck at Mylasa, he is represented as walking, and clothed in a long chiton and himation, holding the labrys over his right shoulder and a long spear in his left hand. From the time when Mausolus removed the royal residence from Mylasa to Halicarnassus no coins were struck at Mylasa until after the age of Alexander the Great.'
					]
				)
			)
		]
	},
	{
		id: 'X-XTP',
		excerpts: [
			en(
				PHOENICIAN_COINS([
					'Early Tyrian coins show a dolphin leaping over waves on the obverse and an owl',
					'with a crook and flail–symbols of the Egyptian god Osiris',
					'Later coins of Tyre replace the dolphin, or supplement it, with an image of the city’s patron deity Melkart (or Melqarth) holding a bow and riding on a hippocamp'
				])
			),
			en(ELAYI_DEVALUED)
		]
	},
	{
		id: 'X-XSI',
		excerpts: [
			en(
				PHOENICIAN_COINS([
					'In the fourth century BCE, Sidon issued heavy double-shekels (about 26 grams; nearly an ounce of silver) retaining the warship over zig-zag waves but bearing a new reverse design of the Persian king riding in a chariot with a driver, followed closely behind by a smaller figure of the king of Sidon–on foot.',
					'During this period, Sidonian coins begin to carry a date, with numerals expressing the king’s year of reign.'
				])
			),
			en(ELAYI_DEVALUED)
		]
	},
	{
		id: 'X-XBY',
		excerpts: [
			en(
				PHOENICIAN_COINS([
					'One of the commodities that Byblos traded throughout the Mediterranean world was Egyptian papyrus. The name of the city became so closely associated with the writing material that the Greek word for “book” became biblion',
					'In the fourth century BCE, the kings of Byblos issued magnificent two-shekel pieces (dishekels) showing a warship manned by helmeted warriors above a hippocamp on the obverse. Near the bottom, an inconspicuous snail shell appears, symbolizing one of the most famous Phoenician exports'
				])
			),
			en(
				doc(
					'arrian-chinnock',
					'About this time Gerostratus, King of Aradus, and Enylus, King of Byblus, ascertaining that their cities were in the possession of Alexander, deserted Autophradates and the fleet under his command, and came to Alexander'
				)
			)
		]
	},
	{
		id: 'X-XAW',
		excerpts: [
			en(
				PHOENICIAN_COINS([
					'On the obverse of its coinage is a sea god, half man and half fish',
					'holds a dolphin in each hand. On the reverse, we see the familiar warship and hippocamp. The later coinage of the city shows the bearded head of the god–now with a Greek-style laurel crown–on the obverse, and a warship with an abbreviated inscription and date on the reverse.'
				])
			),
			en(
				doc(
					'arrian-chinnock-13',
					'When Strato fell in with Alexander, he placed a golden crown upon his head, promising to surrender to him both the island of Aradus and the great and prosperous city of Marathus, situated on the mainland right opposite Aradus'
				)
			),
			en(
				read(
					'Strabo, Geography, book XVI, chapter 2, section 13 (trans. H. C. Hamilton and W. Falconer), on Aradus, which is Arwad',
					'https://www.gutenberg.org/ebooks/44886',
					[
						'It is a rock, surrounded by the sea, of about seven stadia in circuit, and covered with dwellings. The population even at present is so large that the houses have many stories.',
						'In war time they obtain water a little in front of the city, from the channel (between the island and the mainland), in which there is an abundant spring. The water is obtained by letting down from a boat, which serves for the purpose, and inverting over the spring (at the bottom of the sea), a wide-mouthed funnel of lead'
					]
				)
			)
		]
	},
	{
		id: 'X-XPS',
		excerpts: [
			en(
				ACHAEMENID(
					'The Siglos was 5.40-5.60 grams each, based on the 0.5 Lydian Siglos of 10.73-10.92 grams for the full unit. Purity was at first issue 97-98% but by the middle 4th century was 94-95%. 1 Siglos = 7.5 Attic Obols.'
				)
			),
			en(
				ACHAEMENID(
					'Although the gold Daric became an international currency which was found throughout the Ancient world, the circulation of the silver Sigloi remained very much limited to Asia Minor: important hoards of Sigloi are only found in these areas, and finds of Sigloi beyond are always very limited and marginal compared to Greek coins, even in Achaemenid territories.'
				)
			),
			en(
				read(
					'Xenophon, Anabasis, book I, chapter 5 (trans. H. G. Dakyns), on a march along the Euphrates in 401 BCE',
					'https://www.gutenberg.org/ebooks/1170',
					[
						"Corn failed the army, and was not to be got for money, except in the Lydian market open in Cyrus's Asiatic army; where a kapithe of wheat or barley cost four shekels; the shekel being equal to seven and a half Attic obols",
						'the soldiers subsisted on meat alone for the whole period.'
					]
				)
			)
		]
	},
	{
		id: 'X-RUK',
		excerpts: [
			en(
				wiki("Money of Kievan Rus'", [
					'The early grivna could be divided into 20 nogatÿ, 25 kunÿ, or 50 rezanÿ. It has been thought that these names derived from various types of fur that these coins could be exchanged for, as the word kuna (Church Slavonic: кѹна́, modern Russian and Ukrainian: ку́на) originally meant a marten-skin.',
					"Kuna is a weight and monetary unit, as well as the name of the coins used in Kievan Rus' and the Russian lands from the 10th to 15th centuries. The circulation of money in Rus' arose at the beginning of the 9th century due to the massive penetration into the Rus' lands of the eastern dirham weighing 2.73 g which gets the name \"Kuna\".",
					"As the currency of Kievan Rus', kuna was 1/25 grivna in the 10th–11th centuries, 1/50 grivna before the beginning of the 13th century. A “Kuna system” has taken shape: 1 kuna = 2 g of silver = 1/25 grivna = 2 rezanas = 6 vekshas."
				])
			)
		]
	},
	{
		id: 'X-RUG',
		excerpts: [
			en(
				doc('enwiki-grivna', [
					"The grivna (Old East Slavic: гривьна) was a currency as well as a measure of weight used in Kievan Rus' and other states in Eastern Europe from the 11th century.",
					'The grivnas that have been found at various archaeological sites are not necklaces but bullions of precious metals, usually silver. The weight and the shape of grivnas were not uniform, but varied by region. The grivnas of Novgorod and Pskov were thin long round-edged or three-edged ingots, while Kievan grivnas have rather the shape of a prolonged rhombus. The material was either gold or silver, but silver was predominant.'
				])
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-grivna',
					"Originally the weight of a grivna was close to the Roman or Byzantine pound. The weight of the Kievan grivna was around 140–165 g (0.309–0.364 lb). The Novgorod grivna had the weight 204 grams (0.450 lb) and became the basis for monetary systems in northeastern Rus', including the emerging Grand Duchy of Moscow."
				)
			},
			en(
				doc('enwiki-grivna', [
					'Alongside the "grivna of silver" there was the "grivna of kuna". The latter originally signified a certain amount of marten furs (куна kuna was the word for "marten" in Church Slavonic).',
					"Since the 14th century, when coins started to be minted in northeastern Rus' (firstly in Moscow), the currency system of silver bullions and furs was becoming obsolete. The grivna became to mean not a weight but rather a particular number of silver coins called then denga."
				])
			),
			en(
				wiki('Russian ruble', [
					'According to one version, the word "ruble" is derived from the Russian verb рубить (rubit), "to cut, to chop, to hack", as a ruble was considered a cutout piece of a silver grivna.',
					'Others say the ruble was never part of a grivna but a synonym for it. This is attested in a 13th-century birch bark manuscript from Novgorod, where both ruble and grivna referred to 204 grams (6.6 troy ounces) of silver.'
				])
			),
			en(
				wiki(
					'Russian ruble',
					'The coinage system in medieval Russia was connected to a system of weights. The grivna was used in Russia as the basic monetary unit, but during the 14th and 15th centuries, it was replaced by the ruble as the primary accounting unit. The first chronicle mention of the ruble as an accounting unit is found under the year 1316.'
				)
			)
		]
	},
	{
		id: 'X-EGB',
		excerpts: [
			en(
				wiki(
					'Ancient Egypt',
					'Although the ancient Egyptians did not use coinage until the Late period, they did use a type of money-barter system, with standard sacks of grain and the deben, a weight of roughly 91 g (3 oz) of copper or silver, forming a common denominator.'
				)
			),
			en(
				DEBEN(
					'From the Middle Kingdom date deben weight units used for particular metals, referred to as copper deben and gold deben, the former being about twice as heavy (27 g (0.95 oz; 0.87 ozt)) as the latter.'
				)
			),
			en(
				DEBEN(
					"From the New Kingdom one deben was equal to about 90 g (3.2 oz; 2.9 ozt) to 95 grams (3.4 oz; 3.1 ozt). It was divided into ten kidet (alt. kit, kite or qedet) of c. 9.0 grams (0.32 oz; 0.29 ozt) to 9.5 grams (0.34 oz; 0.31 ozt), or into what is referred to by Egyptologists as 'pieces', one twelfth of a deben weighing 7.6 g (0.27 oz; 0.24 ozt). It was frequently used to denote value of goods, by comparing their worth to a weight of metal, generally silver or copper. The value of the metal artefacts was expressed by deben, and the weight equalled the value."
				)
			),
			en(
				wiki(
					'Ancient Egypt',
					'Workers were paid in grain: A simple laborer might earn 5+1⁄2 sacks or ca. 200 kg (440 lb) of grain per month, while a foreman might earn 7+1⁄2 sacks or roughly 250 kg (550 lb). Prices were fixed across the country and recorded in lists to facilitate trading; for example a shirt cost five copper deben, while a cow cost 140 deben. Grain could be traded for other goods, according to the fixed price list.'
				)
			),
			en(
				DEBEN(
					'In the 19th Dynasty, a slave girl priced four deben and one kite of silver was paid for with various goods: 6 bronze vessels, 10 deben of copper, 15 linen garments, a shroud, a blanket, and a pot of honey.'
				)
			)
		]
	},
	{
		id: 'X-EGG',
		excerpts: [
			en(
				DEBEN(
					'Stone weights from the Old Kingdom have been found, weighing about 13.6 g (0.48 oz; 0.44 ozt), giving presumed value of the gold deben, e.g. the weighing stone of king Userkaf. The same unit was used for the jasper weighing stone of the First Intermediate Period king Nebkaure Khety. From the Middle Kingdom date deben weight units used for particular metals, referred to as copper deben and gold deben, the former being about twice as heavy (27 g (0.95 oz; 0.87 ozt)) as the latter.'
				)
			),
			en(
				DEBEN([
					'On the',
					'Juridical stela from the reign of the Sixteenth Dynasty king Nebiryraw I, debt of 60 gold deben (consisting in fact of gold, copper, grain, and clothes as listed on the stela) was worth the governorship of el-Kab.'
				])
			)
		]
	},
	{
		id: 'X-EGD',
		excerpts: [
			en(
				doc(
					'enwiki-ptolemaic-coinage',
					'During Ptolemaic rule, Egypt transformed from a widely currency-free society to a largely monetized one by the course of the third century BC. King Ptolemy II Philadelphus had a marked influence in the process. Greek rule monetized Egyptian taxation, and this was one of the key reasons for the success of the Ptolemaic state.'
				)
			),
			en(
				doc('enwiki-ptolemaic-coinage', [
					'As it became increasingly difficult to obtain silver for the Ptolemaic kingdom, bronze coinage largely replaced silver in Egypt.',
					"Early Ptolemaic silver coinage was struck from pure silver, but by the time of Cleopatra VII it had suffered a very large degree of debasement. Despite the economic difficulties in the Ptolemaic realm, economically notable debasement began in 136 BC. After Cleopatra VII's economic reform in 51 BC a type of stater that was only one third silver was issued."
				])
			),
			en(
				wiki(
					'Ancient Egypt',
					'Egypt became a province of the Roman Empire in 30 BC, following the defeat of Mark Antony and Ptolemaic Queen Cleopatra VII by Octavian (later Emperor Augustus) in the Battle of Actium.'
				)
			)
		]
	},
	{
		id: 'X-TNC',
		excerpts: [
			en(
				doc(
					'enwiki-carthaginian-currency',
					'The first Carthaginian coinage seems to have been minted in 410 or 409 BC, to pay for the massive Carthaginian military intervention in Sicily that led to the Second Sicilian War (410-404 BC) and it continued through until the end of the Third Sicilian War (398-393 BC). This coinage consisted solely of Attic weight silver tetradrachms (17.26 g), known as Series I (c. 410-390 BC), containing five separate chronological sub-groups (A-F).'
				)
			),
			en(
				doc(
					'enwiki-carthaginian-currency',
					'During the Second Punic War, the Carthaginians minted coinage in electrum, silver, bronze and billon in several different theatres. In North Africa, coinage was minted throughout the war. Coinage was minted in Spain until it was lost to the Romans in 205 BC.'
				)
			),
			en(
				read(
					'Eryxias, trans. B. Jowett (a Greek dialogue handed down among Plato’s works, but not thought to be his; it describes sealed leather money at Carthage, not the silver shekel)',
					'https://www.gutenberg.org/ebooks/1681',
					[
						'the Carthaginians use money of this sort. Something which is about the size of a stater is tied up in a small piece of leather: what it is, no one knows but the makers. A seal is next set upon the leather, which then passes into circulation, and he who has the largest number of such pieces is esteemed the richest and best off. And yet if any one among us had a mass of such coins he would be no wealthier than if he had so many pebbles from the mountain.'
					]
				)
			)
		]
	},
	{
		id: 'X-XSE',
		excerpts: [
			en(
				doc(
					'enwiki-seleucid-coinage',
					'Seleucid regulations on coinage different from Achaemenid Persia on several aspects. Achaemenid rulers did not try to unify standards for the coinage, and they allowed local satraps to strike coins in their own name. While the Seleucids preserved the system of satraps, they banned local rulers from striking coins in their own name. Some cities had their own mints for bronze coinage, while gold coins and large silver denominations were made only at the royal mints.'
				)
			),
			en(
				doc('enwiki-seleucid-coinage', [
					'Anchor was the symbol of Seleucid dynasty starting from the reign of Seleucus I Nicator in 305 BC, and it was used by his successors.',
					"Origins of the anchor as a symbol is obscure, but there are several theories about the origin. For instance, it may commemorate Seleucus' career under Ptolemaic rule between 315 BC and 312 BC."
				])
			),
			en(
				doc(
					'enwiki-seleucid-coinage',
					'After Antiochus III was defeated in a war against Rome and a large war indemnity had to be paid, silver coinage became scarcer and lighter. There were few new silver coins struck for two decades after the defeat. Bronze mostly replaced silver in mints between 173 BC and 171 BC.'
				)
			)
		]
	},
	{
		id: 'X-ING',
		excerpts: [
			en(
				doc('enwiki-coinage-of-india', [
					'The Gupta Empire produced large numbers of gold coins depicting the Gupta kings performing various rituals, as well as silver coins',
					'The gold coinage of Guptas, with its many types and infinite varieties and its inscriptions in Sanskrit, are examples of pure Indian art.',
					"Their era starts from around 320 with Chandragupta I's accession to the throne."
				])
			),
			// Sanchi, Gupta year 93 (412–13): a follower of Chandragupta II endows a monastery.
			en(
				read(
					'Bhandarkar, D. R. (1981). Inscriptions of the Early Gupta Kings. Corpus Inscriptionum Indicarum III, revised. New Delhi: Archaeological Survey of India, pp. 251–252 (inscription of 412–413)',
					'https://zenodo.org/records/1210438',
					[
						'and twenty-five dīnāras (as a permanent endowment);',
						'with the (first) half of which, let five (Buddhist) mendicants be fed, and let a lamp burn in the jewel house, as long as the moon and the sun (endure)',
						'Whosoever breaks up that same arrangement, shall become infected with the killing of a cow or of a Brāhmaṇa and with the five sins that cause immediate retribution.'
					]
				)
			)
		]
	},
	{
		id: 'X-XSK',
		// In order of time: the edict of 221, silk in daily dealings, the Tang's three
		// moneys, a soldier's accounts, the horse trade, the poem, and Japan.
		excerpts: [
			en(
				book('peng-1994', 209, [
					'In huangchu 2, Emperor Wen of Wei abolished the Five-grainer coin, causing the masses to use grain and silk for exchange.',
					'fraud had gradually increased among the people. They competed in watering grain to gain profit, and making silk thin',
					'Though strict punishments were enforced, these practices could not be eliminated.'
				])
			),
			en(
				book('peng-1994', 211, [
					'someone gave Rou several hundred boots, and Rou gave them to his son Shanming to sell in the market. Someone bought them from Rou for 20 bolts of plain thick silk. A merchant realized this was cheap, and offered Rou 30 bolts. Shanming wanted to accept this offer, but Rou said',
					'A man’s word is his bond. How can you let profit move your heart!',
					'He gave them to the first man.'
				])
			),
			en(
				HANSEN_WANG('155–160', [
					'the government of China, governing an empire of some 60 million people during the Tang dynasty (618–907), implemented a complex financial system that recognised grain, coins and textiles as money.',
					'for most of the dynasty’s history, coins constituted only a tenth of the money supply.'
				])
			),
			en(
				HANSEN_WANG('155–160', [
					'the dimensions of a bolt of silk held remarkably steady from the third to the tenth century: 56 cm wide and 12 m long',
					'In certain situations involving large amounts of money, purchasers preferred bolts of cloth to coins since they were lighter and held their value better.'
				])
			),
			en(
				HANSEN_WANG('155–160', [
					'The tomb of a militia soldier named Zuo Chongxi (d. 673) contains two sections of an account book listing expenses in coins and silk. Tang law prescribed that bolts of silk be used for larger transactions, such as purchases of slaves and animals, and the account book documents that Zuo Chongxi followed this practice when he bought a horse for two bolts and a sheep for one.',
					'He used bolts of silk to buy commodities such as animal feed, rugs and husked millet but paid in coins for a vegetarian feast'
				])
			),
			// The emperor's letter to the Uighur khan, 808, drafted by the poet Bai (Bo) Juyi.
			en(
				TAN_HORSES(66, [
					'Bo’s “Yu Huihu kehan shu” 與迴鶻可汗書 (A Letter to the Uighurs Khan) that he composed on behalf of Xianzong in 808, indicates an exchange rate of twenty-five',
					'the number of horses arrived and branded with our seals was 20,000. All together, they cost 500,000 bolts of silk. Due to floods and droughts in recent years, regrettably there have not been enough provisions for the army and the state. We have only managed to assemble 250,000 bolts at present'
				])
			),
			en(
				doc('waley-170-poems', [
					'An old charcoal-seller Cutting wood and burning charcoal in the forests of the Southern Mountain.',
					'A whole wagon of charcoal, More than a thousand pieces! If officials choose to take it away, the woodman may not complain. Half a piece of red silk and a single yard of damask, The Courtiers have tied to the oxen’s collar, as the price of a wagon of coal!'
				])
			),
			en(
				read(
					'A history of money in Japan (course reader, University of Delaware)',
					'https://www1.udel.edu/History-old/figal/Hist138/Text/er/rjh4.pdf',
					[
						'eastern Japan—where until the twelfth and thirteenth centuries silk and cloth had circulated as currency—took to coins earlier than western Japan. Since “a bolt” is a unit of measure for silk or cloth, the saying from the time that “ten copper coins will get you a bolt,” suggests that silk and cloth were traded directly for coins.'
					]
				)
			)
		]
	},
	{
		id: 'X-UGC',
		excerpts: [
			en(
				PALLAVER_2015(
					476,
					'Cowries reached Buganda during the reign of Semakookiro (ca. 1800–1812)'
				)
			),
			en(PALLAVER_2015(483, 'cowries would cease to be accepted for the payment of taxes')),
			en(
				PALLAVER_2015(485, 'people everywhere continued to use cowries in their daily transactions')
			),
			en(
				read(
					'Pallaver, K. (2016). Monetary practices and currency transitions in early colonial Uganda. African Economic History Network blog, 18 July 2016',
					'https://aehnetwork.substack.com/p/monetary-practices-and-currency-transitions-in-early-colonial-uganda',
					[
						'Even after the British introduced a ban on cowrie shells in 1901, the Baganda courts continued to levy fines and taxes in both shells and colonial currency through at least the first decade of the twentieth century. Peasants generally paid fines in shells, whereas chiefs paid in rupees.',
						'when Chief Kamugoro of Buddu in the Buganda Kingdom died in 1902, he left 30 cows, 300,000 shells, five loads of cloth, and 10 goats.'
					]
				)
			),
			// The district commissioner of Bunyoro, 21 July 1910 (Uganda National Archives, A 46/331), by her footnote 187
			en(PALLAVER_2015(498, 'traders in town and in the market were refusing to accept cowries')),
			en(PALLAVER_2015(498, 'Shells were still circulating well into the 1910s'))
		]
	},
	{
		id: 'X-MXH',
		excerpts: [
			es(AXES_1528),
			es(AXES_MOTOLINIA),
			en(AXES[0]!.cites[0]!),
			es(AXES_TETIQUIPA),
			es(AXES_IXTLILXOCHITL)
		]
	},
	{
		// Ortegón's words of 1577 on the market and the unit first; then its worth.
		id: 'X-ECQ',
		excerpts: [
			es(CARATO_MARKET),
			es(CARATO_UNIT),
			es(CARATO_WORTH),
			es(CARATO_1604),
			en(CARATO_END)
		]
	},
	{
		id: 'X-COQ',
		excerpts: [
			es(CHAQUIRA_FIRST),
			es(CHAQUIRA_MARKET),
			es(CHAQUIRA_TRIBUTE),
			es(CHAQUIRA_PRICE),
			en(CHAQUIRA_ENDED)
		]
	},
	{
		id: 'X-PYH',
		excerpts: [
			es(
				SAGUIER('3–4', [
					'a la moneda de la tierra Felipe II le fijó por Real Cédula de Octubre de 1618 un valor en pesos huecos, equivalentes a seis reales de plata',
					'Cada peso hueco, o seis reales de plata, se componía o bien de 6 1/4 libras [un cuarto de arroba] de algodón, o de 6 1/4 libras de tabaco, o de 12 1/1 libras [media arroba] de yerba.',
					'Como los deudores eran libres de satisfacer las costas judiciales, los derechos reales y los aranceles eclesiásticos en cualquier especie monetizada',
					'Pagándose los aranceles y derechos incluso con gallinas también se obtenían jugosas diferencias.'
				])
			),
			en(
				read(
					'Dobrizhoffer, M. (1822). An Account of the Abipones, an Equestrian People of Paraguay (trans. from Latin, Vol. 1). London: John Murray, pp. 216–217 (read on the page images; the author was a Jesuit missionary there in 1749–67)',
					'https://archive.org/details/accountofabipone01dobr_0',
					[
						'Horses, mules, oxen, sheep, tobacco, cotton, the herb of Paraguay, sugar, salt, various kinds of grain, fruits, vegetables, the skins of animals, &c. are used instead of money in Paraguay; with these all necessaries are purchased, and the usual stipends and taxes paid to the bishops, priests and governours, especially in the district of Asumpcion. The prices of all natural productions are regulated by the magistrates, and are diligently learnt and observed both by the seller, and the purchaser.',
						'The Indians in the towns entrusted to our charge are entirely unprovided with money, and the Jesuits likewise, except that we had fourteen silver pieces, or as many rials, or medios reales de plata, in every town. For these pieces of money, according to the custom of the Spanish church, in public weddings, are given by the parish priest to the bridegroom, and by him to the bride, as a dowry, but are afterwards returned again to the priest, that the same money, and the same nuptial rings, may serve over and over again.'
					]
				)
			)
		]
	},
	{
		id: 'X-USB',
		excerpts: [en(BEAD_MAKING)]
	},
	{
		id: 'X-USY',
		excerpts: [en(DENTALIUM_STRINGS), en(DENTALIUM_MONEY)]
	},
	{
		id: 'X-USM',
		excerpts: [en(CHUMASH_TRADE)]
	},
	{
		id: 'X-USF',
		excerpts: [
			en(
				read(
					'Ramsey, J. G. M. (1853). The Annals of Tennessee, pp. 297–298',
					'https://archive.org/details/annalsoftennesse00rams',
					[
						'good, clean beaver skin, six shillings; cased otter skins, six shillings',
						'rackoon and fox skins, one shilling and three pence',
						'good distilled rye whiskey, at two shillings and six pence per gallon',
						'And all the salaries and allowances hereby made, shall be paid',
						'in specific articles as collected, and at the rates allowed by the state for the same; or in current money of the State of Franklin.',
						'The rapidity of wit, which never stops to be informed, and which delights by its oddities, established it as an axiom, that the salaries of the governor, judges, and other officers, were to be paid in skins absolutely; and to add to their merriment, had them payable in mink skins.'
					]
				)
			),
			en(
				wiki('State of Franklin', [
					'Federal or foreign currencies were accepted.',
					'the lack of hard currency and economic infrastructure slowed development and often created confusion.'
				])
			)
		]
	},
	{
		id: 'X-SNG',
		excerpts: [
			fr(
				read(
					'Golberry, S. M. X. (1802). Fragmens d’un voyage en Afrique, vol. I. Paris: Treuttel et Würtz, pp. 249–250 (on Senegal in 1785–87: Moorish gum sellers took only guinée cloth made in India, and told it from French copies by smell)',
					'https://archive.org/details/fragmensdunvoyag11802golb',
					[
						'La gomme se paie aux Maures avec des pièces de toile de coton, teintes en bleu indigo, qui se fabriquent aux Indes, et qui portent, dans le commerce de l’Afrique occidentale, le nom de pièces de Guinée.',
						'On a essayé en France de contrefaire ces pièces de Guinée',
						'Les Maures ne s’y trompaient pas ; ils avaient à cet égard un tact qui leur faisait reconnaître sur le champ si une pièce de Guinée avait été fabriquée en France ou dans l’Inde ; ils ne s’en rapportaient ni au toucher, ni à la couleur ; ils portaient une pièce de Guinée au nez, et c’est par l’odorat qu’ils s’assuraient de sa véritable qualité.'
					]
				)
			),
			fr(
				PASQUIER(
					1,
					258,
					"la principale marchandise échangée aux escales et l'unité monétaire au Sénégal"
				)
			),
			fr(
				PASQUIER(
					1,
					288,
					'La pièce de guinée et la barrique de mil constituent les unités de valeur'
				)
			),
			fr(
				doc('mage-1868', [
					'La guinée, dans le haut Sénégal, est une véritable monnaie ; c’est pour cela que j’en avais fait provision ; mais elle a relativement peu de valeur à Ségou.',
					'J’allai examiner les chevaux, quelques-uns étaient très-beaux. Je cherchai à en marchander un',
					'J’achetai alors un joli mouton pour 10 coudées de guinée, et deux bouteilles de beurre pour 6 coudées.'
				])
			),
			en(MASAKI(77, 'In 1907, the use of commodity currency for tax payments was prohibited'))
		]
	},
	{
		id: 'X-MLC',
		excerpts: [
			fr(
				read(
					'Al-ʿUmarī (c. 1340). Masālik el abṣār, translated by M. Gaudefroy-Demombynes (1927), pp. 75–76, from an emir who was with Mansa Musa at Cairo in 1324; “Tekrūr” is Mali',
					'https://archive.org/details/india.history.resource.91094/page/n150',
					'au pays de Tekrūr, les transactions se font au moyen de cauries : les marchands, dont les cauries sont la principale importation, tirent de ce commerce un profit considérable.'
				)
			),
			en(
				doc('enwiki-shell-money', [
					'In West Africa the cowrie shell was widely used, including regions far from the coast. By the early 16th century European traders were importing thousands of kilograms of cowries to trade for cloth, food, wax, hides, and other goods as well as slaves.',
					'Around 1850 the German explorer Heinrich Barth found it fairly widespread in Kano, Kuka, Gando, and even Timbuktu.'
				])
			),
			en(
				doc('gibb-1929', [
					'I saw them being sold at',
					'at the rate of 1,150 for a gold dinar.',
					'fifty-three [28th June 1352] and of my departure from it 22nd Muharram of the year fifty-four [27th February 1353].'
				])
			),
			en(
				read(
					'Caillié, R. (1830). Travels through Central Africa to Timbuctoo, vol. 2. London: Colburn & Bentley, p. 7 (read on the page image)',
					'https://archive.org/details/travelsthroughce21830cail',
					[
						'The inhabitants hold a little market, to which they bring milk and dried fish',
						'cowries, the only money current on the banks of the river as far as Timbuctoo. People came from all sides with earthen pots, calabashes, mats, and various other kinds of merchandise.'
					]
				)
			),
			en(
				read(
					'Barth, H. (1858). Travels and Discoveries in North and Central Africa, vol. 5. London: Longman, p. 17, on Timbuktu in January 1854 (read on the page image)',
					'https://archive.org/details/travelsdiscoveri51858bart',
					[
						'being rather short of cash, and not being able to procure a loan from the people to whom I had been recommended, I was glad to obtain from a friendly Ghadámsi merchant, of the name of Mohammed ben ‘Alí ben Táleb, about 50,000 shells'
					]
				)
			),
			en(
				read(
					'Dubois, F. (1896). Timbuctoo the Mysterious. New York: Longmans, Green, p. 179, on the market of Djenné (read on the page image)',
					'https://archive.org/details/timbuctoomysteri00duborich',
					[
						'The money-changer is stationed here also',
						'For native gold (in rings like the moneys of the Pharaohs) and silver coins, varying from five-franc pieces to fifty centimes, he gives and takes hundreds and thousands of these little shells.'
					]
				)
			)
		]
	},
	{
		id: 'X-HUD',
		excerpts: [
			en(
				doc(
					'enwiki-hungarian-forint',
					"In Hungary, the florentinus (later forint), also a gold-based currency, was used from 1325 under Charles Robert, with several other countries following Hungary's example."
				)
			),
			en(
				PAMUK(
					65,
					'The Hungarian gold pieces were minted with gold from the mines in Hungary which had been the principal source of gold for most of Europe since the thirteenth century. They were produced primarily for use outside the country and as straightforward imitations of the Florentine florin. In time, their appearance changed but their weight and fineness remained the same as those of the Italian coins.'
				)
			),
			en(
				PAMUK(
					147,
					'The Venetian ducat together with the Hungarian gold piece in the Balkans remained the most important gold coins.'
				)
			),
			en(
				read(
					'Moryson, F. (1617). An Itinerary, vol. 4 (reprint, Glasgow: MacLehose, 1908), p. 295 (on the law of Saxony, where the Hungarian ducat measured a theft; read on the page image)',
					'https://archive.org/details/itinerarycontain04moryuoft',
					[
						'But the law of Saxony expressely condemnes a thiefe to be hanged, if he steale above the value of five Hungarian Ducates of gold, or under that value to bee beaten with rods, and to be marked with a burning iron, in the eares or cheekes and forehead, and so to be banished.'
					]
				)
			)
		]
	},
	{
		id: 'X-IEB',
		excerpts: [
			en({
				...doc('joyce-1913-2-cattle', [
					'A full-grown cow, or ox, was in ancient times a very general standard of value, not only in Ireland, but all over the civilised world',
					'a cow was in Ireland generally called a sed [shade]. Cows or seds were very often used both in actual payments and in estimating amounts. Next above the sed was the cumal, which was originally applied to a bondmaid : but the word came to be used very generally to signify the'
				]),
				context:
					'Cumal was the word for an enslaved woman (a “bondmaid”) before it became the name of a sum worth three cows.'
			}),
			{
				...en(doc('joyce-1913-2-cattle', 'value of a bondmaid, which was counted as three seds.')),
				follows: true
			},
			en(
				doc(
					'joyce-1913-2-cattle',
					'For general convenience it was laid down that where the payment for anything was half a cumal or less, it might be legally made in one kind of goods — cows, or horses, or silver : from half a cumal to a cumal, it should be in two kinds : above a cumal, in three.'
				)
			),
			en(
				read(
					'Kelly, F. (1997). Early Irish Farming. Dublin Institute for Advanced Studies, p. 598',
					'https://archive.org/details/earlyirishfarmin0000kell',
					'The reference in the Annals of Ulster of the year 1497 to a milch cow worth a shilling (an loilgech . . . ar sgilling) belongs therefore to the period before the shilling coin.'
				)
			)
		]
	},
	{
		id: 'X-XOX',
		excerpts: [
			en(
				read(
					'Homer, Iliad, book 2 (trans. A. Lang, W. Leaf and E. Myers), on Athena’s aegis as the Greeks are marshalled for battle',
					'https://www.gutenberg.org/ebooks/3059',
					[
						'bright-eyed Athene in the midst, bearing the holy aegis that knoweth neither age nor death, whereon wave an hundred tassels of pure gold, all deftly woven and each one an hundred oxen worth.'
					]
				)
			),
			en(
				doc(
					'ridgeway-1892',
					'in Homer, all values are expressed in so many oxen, as “golden arms for brazen, those worth one hundred beeves, for those worth nine beeves'
				)
			),
			en(
				doc(
					'ridgeway-1892',
					'in the laws of Draco there is the expression, to pay back the price of twenty kine'
				)
			),
			en(
				doc(
					'perrin-solon',
					'the man who brought in a wolf, was given five drachmas, and for a wolf’s whelp, one; the former sum, according to Demetrius the Phalerian, was the price of an ox, the latter that of a sheep. For although the prices which Solon fixes in his sixteenth table are for choice victims, and naturally many times as great as those for ordinary ones, still, even these are low in comparison with present prices.'
				)
			)
		]
	},
	{
		id: 'X-ITB',
		excerpts: [
			en(
				read(
					'Kelly, P. (1821). The Universal Cambist, and Commercial Instructor (2nd ed.), vol. I. London, p. 243',
					'https://archive.org/details/b22012060_0001',
					[
						'Accounts are kept in Lire of 20 Soldi or 240 Denari',
						'The coins of Lucca are gold Pistoles, of 22 Lire; silver Scudi, of 7 Lire 10 Soldi, halves, thirds, and fifths, in proportion; Lire; Barboni, of 12 Soldi, halves and quarters in proportion; and copper Bolognini, Soldi, and Quattrini.',
						'All the Florentine coins are current here; but they are 10 per cent. higher in value.'
					]
				)
			)
		]
	},
	{
		id: 'X-PLE',
		excerpts: [
			en(
				read(
					'United States Holocaust Memorial Museum, “Łódź (Litzmannstadt) ghetto scrip, 1 mark note”, on the notes’ designer, the architect Ignacy Gutman, a prisoner of the ghetto who survived it',
					'https://collections.ushmm.org/search/catalog/irn22',
					[
						'Ignacy was tasked by his friend, Judenrat Chairman, Chaim Mordechai Rumkowski, to design the paper scrip (currency) that would be used in the ghetto. He completed his designs in early 1940. The scrip was printed in May and issued in the ghetto in June. The Germans ordered the Jews to exchange their remaining valuables for ghetto currency, and used it as a modest payment for their forced labor.'
					]
				)
			)
		]
	},
	{
		id: 'X-HRN',
		excerpts: [
			{
				lang: 'hr',
				cite: read(
					'Index.hr, “U NDH uvedena kuna” (the first sentence is from a newspaper of 1941, under the Ustaše; the second is Index.hr’s own)',
					'https://www.index.hr/clanak.aspx?id=2585810',
					[
						'Hrvatska državna banka stavlja počevši od 26. srpnja 1941. u kolanje novčanicu Nezavisne Države Hrvatske od 100 kuna, s nadnevkom izdanja 26. svibnja 1941. i novčanicu od 1000 kuna, s nadnevkom izdanja 26. svibnja 1941.',
						'Kune su se tiskale već u svibnju, a u opticaj su puštene nešto kasnije.'
					]
				)
			},
			en(
				wiki('Independent State of Croatia kuna', [
					'The kuna replaced the Yugoslav dinar at par and was fixed to the Reichsmark with dual exchange rates, one fixed at 20 kuna = 1 RM, the other a state-stimulated rate of:\n31 December 1941 - 25.00 Kn = 1 ℛℳ\n31 December 1942 - 37.50 Kn = 1 ℛℳ\n31 December 1943 - 40.00 Kn = 1 ℛℳ\n31 December 1944 - 80.00 Kn = 1 ℛℳ\n6 May 1945 - 120.00 Kn = 1 ℛℳ\nThe kuna was withdrawn from circulation from 30 June to 9 July 1945 and replaced by the 1944 issue of the Yugoslav dinar at a rate of 40 kuna = 1 dinar.'
				])
			)
		]
	},
	{
		id: 'X-CRR',
		excerpts: [
			{
				lang: 'de',
				cite: read(
					'Wagner, M. & Scherzer, C. (1856). Die Republik Costa Rica in Central-Amerika. Leipzig: Arnold, p. 241 (on the market of Cartago, where cacao beans served as change for the medio, or half real; 30–40 beans were given for one, and oranges and bananas were mostly bought with beans; read on the page image)',
					'https://archive.org/details/dierepublikcosta00wagn',
					[
						'Um nun für Artikel des täglichen Lebens, welche einen geringern Werth haben, einen noch kleinern Theilungsbetrag zu erzielen, benutzt man die Cacaokörner als Münze, und zwar erhält man je, nachdem gerade größere oder geringere Quantitäten auf dem Markte vorhanden sind, 6—8 Manos (Handvoll) oder 30—40 Körner für einen Medio. Früchte wie Orangen, Bananen, Anonen u. s. w., die sehr billig sind, werden meistentheils nicht gegen Baargeld, sondern gegen Cacaokörner gekauft.'
					]
				)
			}
		]
	},
	{
		id: 'X-ARE',
		excerpts: [
			en(
				wiki('Argentine real', [
					'Spanish colonial reales circulated alone until 1813, when Argentina began issuing its own coins. From 1820, paper money was also issued. In 1826, the peso moneda corriente and peso fuerte were introduced in paper money only. In 1854, coins were issued denominated in centavos. However, decimalization did not occur until in 1881, when the real was replaced by the peso moneda nacional at a rate of 8 reales to 1 peso.'
				])
			),
			en(
				read(
					'Beaumont, J. A. B. (1828). Travels in Buenos Ayres, and the Adjacent Provinces of the Rio de la Plata. London: Ridgway, p. 35 (a rial is a real; read on the page image)',
					'https://archive.org/details/travelsinbuenosa00beau/page/35',
					[
						'half a rial per head, or three pence a-piece, was many years back the current price of sheep; four thousand sheep were bought in 1825, for the Rio de la Plata Agricultural Association, at the rate of four rials a head; and when I left Buenos Ayres in the summer of 1827, sheep were selling there at a dollar each.'
					]
				)
			)
		]
	},
	{
		id: 'X-HNR',
		excerpts: [
			en(
				read(
					'Wells, W. V. (1857). Explorations and Adventures in Honduras. New York: Harper, pp. 210–211 (at the mint of Tegucigalpa in the 1850s, with its director; Francisco Morazán led the Central American federation in the 1830s; read on the page images)',
					'https://archive.org/details/explorationsadve00inwell',
					[
						'On a table near the coining apparatus were heaped up several thousand bright pieces of copper money, in which, as Don Jose informed me, was a considerable percentage of silver, the exact amount of which he is prohibited from divulging.',
						'In an adjoining room were the remnants of some valuable coining machinery, of English manufacture, made under the direction of Morazan. Amid the turmoils of the country, the mule-train bearing it to Tegucigalpa from Omoa was waylaid by the opposite party, and the apparatus thrown upon the road, where it lay for months subjected to the weather. Some years afterward it was brought to its place of destination, but utterly ruined.',
						'“Ah!” said he, “I well remember when this machinery was first landed at Omoa: you might have shaved yourself by it, it was so beautifully polished.”'
					]
				)
			)
		]
	},
	{
		id: 'X-LRL',
		excerpts: [
			en(
				read(
					'Johnston, H. (1906). Liberia, vol. I. London: Hutchinson, pp. 160, 234 (on the colony’s notes before independence in 1847, and President Roberts’s visit to England in 1854; read on the page images)',
					'https://archive.org/details/liberiaj01johnuoft',
					[
						'A system of paper money had been adopted to facilitate trade with the natives. These first notes were of a most original nature. Writing, which would have been unintelligible to the natives, was replaced by pictures, generally of natural objects akin to the value of the note, which was also transcribed in figures.',
						'During this visit, however, Liberian coins were struck in England with the financial assistance of Mr. Samuel Gurney (after whom Roberts had named a settlement in the Gallinhas country).'
					]
				)
			)
		]
	},
	{
		id: 'X-NJC',
		excerpts: [
			en(
				read(
					'Franklin, B. Autobiography (on printing New Jersey’s bills at Burlington about 1728, for his employer Samuel Keimer)',
					'https://www.gutenberg.org/ebooks/20203',
					[
						"The New Jersey jobb was obtained, I contriv'd a copperplate press for it, the first that had been seen in the country; I cut several ornaments and checks for the bills. We went together to Burlington, where I executed the whole to satisfaction; and he received so large a sum for the work as to be enabled thereby to keep his head much longer above water.",
						'Several of them had been appointed by the Assembly a committee to attend the press, and take care that no more bills were printed than the law directed. They were therefore, by turns, constantly with us, and generally he who attended, brought with him a friend or two for company.'
					]
				)
			)
		]
	},
	...['X-XRB', 'X-GBB', 'X-GBK', 'X-ISG', 'X-INX', 'X-IRO', 'X-DEY'].map((id) => ({
		id,
		excerpts: CATTLE_MONEY_PASSAGES[id]!.map((c) => (c.lang ? { lang: c.lang, cite: c } : en(c)))
	})),
	{
		id: 'X-INW',
		excerpts: [
			en(
				doc('hobson-jobson-1903', [
					'When the Mahommedans conquered Bengal, early in the 13th century, they found the ordinary currency composed exclusively of cowries, and in some remote districts',
					'this continued to the beginning of the last century.'
				])
			),
			en(
				doc('bowrey-1905', [
					'Cowries',
					'Small Shells, brought from the Islands of Malldiva',
					'A great quantitie passe for one Rupee, not lesse then 3200, as shall be shewed more largely in the moneys of this Kingdome.'
				])
			),
			en(
				read(
					'Robert Lindsay, “Anecdotes of an Indian Life”, in Lord Lindsay, Lives of the Lindsays (1858), vol. III, London, pp. 169–170 (on Sylhet, where he was the East India Company’s resident)',
					'https://archive.org/details/livesoflindsayv31858craw',
					[
						'There was little silver or copper in circulation, and the circulating medium was carried on entirely in cowries, or small shells, such as are used in the African trade as ornaments for the women.',
						'How they became the only circulating medium of a country three hundred miles distant from the sea, is a question neither I nor any other person has been able fully to explain.',
						'You may imagine then how troublesome it was to manage this ponderous circulation, when received as the revenues of the country. It required, in fact, many large cellars or warehouses to contain them, and, when finally collected for the year, a large fleet of boats to transport them to Dacca.'
					]
				)
			),
			en(
				doc('hobson-jobson-1903', [
					'The cowry table given by Mr. Lindsay at Silhet, circa 1778, exactly agrees with that given by Milburn as in Calcutta use in the beginning of last century, and up to 1854 or thereabouts it continued to be the same',
					'This gives about 5120 cowries to the Rupee.'
				])
			)
		]
	},
	{
		id: 'X-ESN',
		excerpts: [
			es(
				doc(
					'eswiki-sanchete',
					'«El sistema monetario se hallaba basado en el sueldo y la libra, común a toda la Europa del siglo XI, como recuerdo del sistema carolingio. La base del sueldo era el dinero, moneda efectiva, de vellón, con un divisor, su mitad, llamado óbolo o miaja; la suma de doce dineros integraban el sueldo, unidad de cuenta, llamado sueldo jaqués; la suma de 20 sueldos jaqueses era la libra, unidad también de cuenta, la mayor.»'
				)
			),
			es(
				book(
					'ibanez-navarra-2',
					176,
					'Sancho VII acuña abundantes monedas (dineros y óbolos) de un único tipo (S-X) con dos variantes de leyenda: NAVARRE (S-X.A) y NAVARRORVM (S-X.B), estas monedas fueron denominadas «sanchetes».'
				)
			),
			es(
				book(
					'ibanez-navarra-2',
					178,
					'con la llegada al trono de Carlos II apodado «el malo», se preparan las cecas de Pamplona y Saint Palais que comienzan a emitir los dineros carlines que sustituyen los dineros torneses franceses que circulaban con anterioridad'
				)
			),
			es(
				book('ibanez-navarra-2', 178, [
					'Desde el primer momento se ordena el empleo exclusivo del carlín',
					'En 1352 se prohíbe el uso de moneda de vellón de reinos extranjeros, debiéndose usar solamente la moneda del rey.'
				])
			),
			es(
				book('ibanez-navarra-2', 179, [
					'el carlín prieto acuñado en esta época tenía una ley del 18.75%, con un peso de 1.09 g. (225 piezas por marco). Debido a la orden real, se acuñaron carlines de mejor ley, llamados blancos',
					'Estos carlines comenzaron a circular oficialmente a partir del día uno de junio de 1355'
				])
			),
			es(
				book('ibanez-navarra-2', 180, [
					'A partir de 1362 debieron desaparecer (o bajaron sustancialmente de ley) los carlines blancos',
					'quedando durante este tiempo en circulación únicamente el carlín prieto.',
					'La moneda de referencia en Navarra durante la mayor parte del reinado de Carlos II fue el Carlín prieto o negro.'
				])
			)
		]
	},
	{
		id: 'MVP',
		excerpts: [
			en(
				wiki(
					'Maldivian rufiyaa',
					'Following the end of coin production specifically for the Maldives, the Sultanate came to use the Ceylonese rupee. This was supplemented in 1947 by issues of banknotes denominated in rufiyaa, equal in value to the rupee. In 1960, coins denominated in laari, now worth one hundredth of the rufiyaa, were introduced.'
				)
			),
			en(
				wiki(
					'Maldivian rufiyaa',
					'In 1945, the Majlis of the Maldives (Parliament) passed bill number 2/66 on the "Maldivian Bank Note". Under this law, banknotes for Rf. 1⁄2, Rf. 1, Rf. 2, Rf. 5 and Rf. 10 were printed and put into circulation on 5 September 1948. In 1951, Rf. 50 and Rf. 100 banknotes were introduced.'
				)
			)
		]
	},
	{
		id: 'X-INT',
		excerpts: [
			en(
				wiki(
					'History of the taka',
					'Sultan Shams al-Din Iltutmish (r. 1210–1235) established the currency of the Delhi Sultanate drawing on Muslim settler and native Indian elements. The basic units were the silver tanka having the weight of one tola of 96 rattis (11.2 grams). The tanka was made up of 48 billon jitals containing 2 rattis of silver, mixed with copper, weighing about 3.5 grams in total.'
				)
			),
			en(
				wiki(
					'History of the taka',
					"Under the monetary reforms of Muhammad bin Tughluq, the tanka was modeled as representative money, a concept pioneered as paper money by the Mongols in China and Persia. Tughluq's tanka was minted in copper and brass. Its value was exchanged with gold and silver reserves in the imperial treasury. The currency was introduced due to the shortage of metals. Over time, the tanka was minted in silver."
				)
			)
		]
	},
	{
		id: 'X-XBS',
		excerpts: [
			en(
				wiki(
					'Shekel',
					'The earliest shekels were a unit of weight, used as other units such as grams and troy ounces for trading before the advent of coins. The shekel was common among western Semitic speakers.'
				)
			),
			en(
				wiki(
					'Shekel',
					'Use of the word was first attested in c. 2150 BC under the reign of Naram-Sin of Akkad, and later in c. 1700 BC in the Code of Hammurabi.'
				)
			),
			en(
				wiki(
					'Shekel',
					'As with many ancient units, the shekel had a variety of values depending on the era, government and region; weights between 7 and 17 grams and values of 11, 14, and 17 grams are common.'
				)
			)
		]
	},
	{
		id: 'X-XDH',
		excerpts: [
			en(
				wiki(
					'Gold dinar',
					'By the year 695 CE (AH 75) Abd al-Malik had decided on changes to the coinage. A scattering of patterned pieces in silver exist from this date, based on Sassanian prototypes but with distinctive Arabic reverses. This experiment, which maintained the Sassanian weight standard of 3.5–4.0 grams was not proceeded with, and in AH 79 (698 CE) a completely new type of silver coin was struck at 14 mints to a new nominal weight of 2.97 grams. Unlike the contemporary gold coinage, this figure does not seem to have been achieved in practice.'
				)
			)
		]
	},
	{
		id: 'X-XUD',
		excerpts: [
			en(
				wiki(
					'Gold dinar',
					'Towards the end of the 7th century CE, Arabic copies of solidi – dinars issued by the caliph Abd al-Malik (685–705 CE), who had access to supplies of gold from the upper Nile – began to circulate in areas outside of the Byzantine empire.'
				)
			),
			en(
				wiki(
					'Gold dinar',
					'In the year 692 CE, the shahada or profession of faith was added onto the obverse and in 694 CE it was added to the reverse. In the year 696–697 CE, images were almost completely removed from coins and were replaced by coins exclusively decorated with inscriptions.'
				)
			),
			en(
				wiki(
					'Gold dinar',
					'This type was used without appreciable change for the whole of the Umayyad period, the coins being struck to a new and carefully controlled standard of 4.25 grams. This weight was reputed to be based on the average of the Byzantine solidi circulating at the time, was called a Mithqal'
				)
			)
		]
	},
	{
		id: 'GRD',
		excerpts: [
			en(
				wiki(
					'Modern drachma',
					'On 9 April 1953, in an effort to halt inflation, Greece joined the Bretton Woods system. On 1 May 1954, the drachma was revalued at a rate of 1,000 old drachmas to 1 new drachma, and small change notes were abolished for the last time. The third drachma assumed a fixed exchange rate of 30 drachmas per dollar until 20 October 1973: over the next 25 years, the official exchange rate gradually declined, reaching 400 drachmas per dollar. On 1 January 2002, the Greek drachma was officially replaced as the circulating currency by the euro, and it has not been legal tender since 1 March 2002.'
				)
			)
		]
	},
	{
		id: 'X-ALF',
		excerpts: [
			sq(
				book('bank-of-albania-history', 23, [
					'Në vitin 1925 kur u krijua banka, në Shqipëri qarkullonin një mori monedhash të vendeve të ndryshme',
					'Si njësi monetare zyrtare u caktua frangu ar.',
					'në Shqipëri qarkullonin monedha prej ari dhe argjendi dhe populli nuk i preferonte kartëmonedhat.'
				])
			),
			sq(
				book('bank-of-albania-history', 34, [
					'frangu shqiptar dha shenjat e para të zhvleftësimit në masën 5-6 për qind. Kjo u bë shkas për alarm në radhët e tregtarëve dhe të industrialistëve. Firma të ndryshme kapitaliste u turrën në sportelin e bankës për të këmbyer kartëmonedhat me monedha prej ari të Shtetit Shqiptar.'
				])
			),
			en(
				wiki(
					'Albanian lek',
					"From 1926 to 1939, the Albanian leke adhered to the gold standard de jure, with leke banknotes being convertible to gold. The leke's conversion to gold was guaranteed and the issue of gold francs was limited to three million units. Due to the gold standard, until 1939, the leke did not undergo significant inflation, and the amount of currency in circulation remained relatively constant."
				)
			),
			en(
				read(
					'International Court of Justice, Monetary Gold Removed from Rome in 1943 (Italy v. France, United Kingdom and United States), overview of the case',
					'https://www.icj-cij.org/case/19',
					'A certain quantity of monetary gold was removed by the Germans from Rome in 1943. It was later recovered in Germany and found to belong to Albania.'
				)
			)
		]
	},
	{
		id: 'X-DKC',
		excerpts: [
			en(
				wiki(
					'Danish rigsdaler',
					'The Danish rigsdaler used in the 18th century was a common system shared with the silver reichsthalers of Norway, Hamburg and Schleswig-Holstein.'
				)
			),
			en(
				wiki(
					'Danish rigsdaler',
					'In 1713, the government introduced notes for 1, 2 and 3 mark, 1, 5, 10, 25, 50 and 100 rigsdaler. The Copenhagen Assignation, Exchange and Loans Bank issued notes between 1737 and 1804 for 10, 20, 30, 40, 50 and 100 rigsdaler courant.'
				)
			),
			en(
				wiki(
					'Danish rigsdaler',
					'Following the Danish state bankruptcy of 1813, Denmark dropped out of the currency system above, in favor of a new rigsbankdaler reduced to 1⁄2 a Rigsdaler specie. The new rigsbankdaler was exchanged for 6 rigsdaler courant in banknotes which were severely devalued during the Napoleonic Wars.'
				)
			)
		]
	},
	{
		id: 'X-GBP-AU',
		excerpts: [
			en(
				read(
					'Cunningham, P. (1827). Two Years in New South Wales, vol. II. London: Henry Colburn, pp. 53–54 (by a naval surgeon, on settlers’ children born in the colony; read on the page images)',
					'https://archive.org/details/twoyearsinnewso03cunngoog',
					[
						'Our colonial-born brethren are best known here by the name of Currency, in contradistinction to Sterling, or those born in the mother-country. The name was originally given by a facetious paymaster of the seventy-third regiment quartered here,—the pound currency being at that time inferior to the pound sterling.',
						"it is most laughable to see the capers some of our drunken old Sterling madonnas will occasionally cut over their Currency adversaries in a quarrel. It is then, “You saucy baggage, how dare you set up your Currency crest at me? I am Sterling, and that I'll let you know!”"
					]
				)
			),
			en(
				wiki('Australian pound', [
					'In 1855, gold full and half sovereigns (worth, respectively, £1 and 10/– sterling) were first minted by the Sydney Mint. These coins were the only non-Imperial denominations issued by any of the Australian mints until after Federation'
				])
			),
			en(
				wiki(
					'Australian pound',
					'The Deakin government\'s Coinage Act 1909 distinguished between "British coin" and "Australian coin", giving both status as legal tender of equal value.'
				)
			),
			en(
				wiki(
					'Australian pound',
					'In the same year the Bank Notes Tax Act 1910 was passed imposing a prohibitive tax of 10% per annum on "all bank notes issued or re-issued by any bank in the Commonwealth after the commencement of this act, and not redeemed", which effectively ended the use of private currency in Australia.'
				)
			)
		]
	},
	{
		id: 'X-IRT',
		excerpts: [
			en(
				read(
					'Chardin, J. (1720). Sir John Chardin’s Travels in Persia, vol. II. London, pp. 325 and 330 (read on the page images; long s modernised)',
					'https://archive.org/details/bim_eighteenth-century_sir-john-chardins-trave_chardin-john-sir_1720_2',
					[
						'Their Money Bags hold fifty Tomans a-Piece,',
						'those Silver Bags are long and narrow, and made of Leather, for the Conveniency of Carriage; they do not tell their Silver, but weigh it by the Weight of a Toman, worth fifty Abassis,',
						'I was mightily taken with that Method, because ’tis safe, and saves time, but chiefly, because it prevents taking of bad Money',
						'They reckon by Dinar Bisty, and Tomans, tho’ they have no Coin so called, they being only Denominations.'
					]
				)
			),
			en(
				wiki('Iranian toman', [
					'Iranian gold coins were denominated in toman, with copper and silver coins denominated in dinar, rial or qiran.',
					'The last gold toman were issued in 1965, well after the toman had ceased to be an official Iranian currency.'
				])
			),
			en(
				FRAGNER(
					798,
					'In 1768 the mohr ašrafī of 11.016 gm was valued at 10,000 silver dinars and thus was made equivalent to a tūmān.'
				)
			)
		]
	},
	{
		id: 'X-LSP',
		excerpts: [
			en(
				wiki(
					'Syrian pound',
					'The pound (or livre in French) was introduced in 1919 and was set at a value of 20 francs. As the political status of Lebanon evolved, the Banque de Syrie, which was to act as the official bank for Lebanon and Syria, was renamed the Banque de Syrie et du Grand-Liban (BSL). BSL issued the Syro-Lebanese pound for 15 years, starting in 1924. Two years before the expiration of the 15-year period, BSL split the Lebanese-Syrian currency into two separate currencies that could still be used interchangeably in either state.'
				)
			),
			en(
				wiki(
					'Syrian pound',
					'In 1941, the peg to the French franc was replaced by a peg to sterling of LS 8.83125 = £1, as a consequence of the occupation of Syria by British and Free French forces.'
				)
			),
			en(wiki('Syrian pound', 'The Lebanese and Syrian currencies split in 1948.'))
		]
	},
	{
		id: 'X-RUM',
		excerpts: [
			en(
				wiki(
					'Russian ruble',
					'In the second half of the 14th century, Dmitry Donskoy issued the ruble and a smaller coin known as the denga (pl. dengi). The relative value of the ruble differed between regions in the country. In the Sudebnik of 1497, the ruble was equal to 200 dengi and the altyn was equal to 6 dengi.'
				)
			),
			en(
				wiki(
					'Russian ruble',
					'Since the monetary reform of 1534, one Russian accounting ruble became equivalent to 100 silver Novgorod denga coins or smaller 200 Moscow denga coins or even smaller 400 polushka coins.'
				)
			),
			en(
				wiki(
					'Russian ruble',
					'Silver ruble coins entered circulation in 1654 but it was not until during the reign of Peter the Great did Russia completely shift to domestically minted silver ruble coins. In 1704, he reformed the old monetary system and ordered mintage of a 28 g (0.90 ozt) silver ruble coin equivalent to 100 new copper kopeck coins.'
				)
			)
		]
	},
	{
		id: 'X-THS',
		excerpts: [
			en(
				wiki(
					'Thai baht',
					'The baht was originally known to foreigners by the term tical, which was used in English language text on banknotes until the series 2 1925.'
				)
			),
			en(
				wiki(
					'Thai baht',
					'Its currency value was originally expressed as that of silver of corresponding weight (now defined as 15 grams), and was in use probably as early as the Sukhothai period in the form of bullet coins known in Thai as photduang.'
				)
			),
			en(
				wiki(
					'Thai baht',
					'Until 27 November 1902, the baht was fixed on a purely silver basis, with 15 grams of silver to the baht. This caused the value of the currency to vary relative to currencies on a gold standard. From 1856 to 1864, the values of certain foreign silver coins were fixed by law, with 5 baht = 3 Spanish dollar = 7 Indian rupees. Before 1880 the exchange rate was fixed at 8 baht per £, falling to 10 to the £ during the 1880s.'
				)
			)
		]
	},
	{
		id: 'X-XAR',
		excerpts: [
			en(
				wiki(
					'Ancient drachma',
					'The 5th century BC Athenian tetradrachm ("four drachmae") coin featured the helmeted profile bust of Athena on the obverse (front) and an owl on the reverse (back).'
				)
			),
			en(
				book(
					'kroll-1993-agora26',
					5,
					'Scholarship now connects this coinage with the Peisistratid tyranny, placing it between Peisistratos’ return to power in 546 and the adoption of the static Athena head/Owl types, probably in the teens of the 6th century under Hippias.'
				)
			),
			en(
				wiki(
					'Ancient drachma',
					"The valuable silver used in Athenian coins was gathered from Athens's Laurium Mines in Attica, which were subject to large-scale use and exploitation beginning in the 6th century BCE."
				)
			),
			en(
				wiki(
					'Ancient drachma',
					'The tetradrachm ("four drachmae") coin was perhaps the most widely used coin in the Greek world prior to the time of Alexander the Great (along with the Corinthian stater). Athenian coinage was especially attractive due to the purity of the silver used to create each coin.'
				)
			),
			en(
				book('kroll-1993-agora26', 15, [
					'It is, in fact, the fundamental modification of the bronze coinage after the Battle of Philippi in 42/1 B.C. that enables us to place the formal end of the New Style silver in that year.',
					'the decision was taken to abandon the drachm for the denarius'
				])
			)
		]
	},
	{
		id: 'X-XBH',
		excerpts: [
			en(
				wiki(
					'Hyperpyron',
					'Consequently, in 1092, Emperor Alexios I Komnenos (r. 1081–1118) undertook a drastic overhaul of the Byzantine coinage system and introduced a new gold coin, the hyperpyron (meaning "super-refined"). This was of the same standard weight (4.45 grams) as the solidus, but only 20.5 carat purity (0.854 fineness) instead of the standard 24 carat'
				)
			),
			en(
				wiki(
					'Hyperpyron',
					'The hyperpyron remained the standard gold coin until gold coins ceased to be minted by the Byzantines in the mid-14th century. It too, however, was subject to gradual debasement: under the Empire of Nicaea (1204–1261), its gold content fell gradually to 18 carats, under Michael VIII Palaiologos (r. 1259–1282) to 15 and under his son and successor Andronikos II Palaiologos (r. 1282–1328) to 12 carats. At the same time, the quality of the coins declined as well, and in the 14th century, their weight was far from uniform. The last hyperpyra, and thus the last Byzantine gold coins, were struck by Emperor John VI Kantakouzenos (r. 1347–1352). The name remained in use thereafter solely as a money of account, divided into 24 keratia.'
				)
			)
		]
	},
	{
		id: 'X-XRD',
		excerpts: [
			en(
				wiki(
					'Denarius',
					"Rome overhauled its coinage shortly before 211 BC, and introduced the denarius alongside a short-lived denomination called the victoriatus. The denarius contained an average of 4.5 grams of silver, or 1⁄72 of a Roman pound, and was at first tariffed at ten asses, hence its name, which means 'tenner'. It formed the backbone of Roman currency throughout the Roman Republic and the early Empire."
				)
			),
			en(
				wiki(
					'Denarius',
					'The denarius began to undergo slow debasement toward the end of the republican period. From about 200 BC its weight was 3.9 grams (a theoretical weight of 1⁄84 of a Roman pound). It remained at nearly this weight until the time of Nero (AD 54–68), when it was reduced to 1⁄96 of a pound, or 3.4 grams.'
				)
			),
			en(
				wiki(
					'Denarius',
					'The denarius continued to be the main coin of the Roman Empire until it was replaced by the antoninianus under Gordian III (AD 238–244). The coin was last issued, in bronze, under Aurelian between 270 and 275 AD, and in the first years of the reign of Diocletian.'
				)
			)
		]
	},
	{
		id: 'X-YUO',
		excerpts: [
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					'Yugoslavia re-denominated the dinar for the fourth time on 1 October 1993, at a ratio of 1 million to 1. This did not mitigate the hyperinflation, and the 1993 dinar (ISO 4217 code: YUO) lasted for only three months.'
				)
			),
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					'Coinage became redundant. The 1993 dinar had the largest denomination out of all incarnations of Yugoslav currency: the banknote featuring Jovan Jovanović Zmaj had a face value of 500 billion (5×10¹¹) dinara (pictured). Wages became worthless; if paid in cash, workers had to rush out and spend their wages before they lost their value overnight. Many businesses started to pay wages in goods instead, and a simple barter system developed.'
				)
			)
		]
	},
	{
		id: 'X-EGF',
		excerpts: [
			en(
				doc(
					'enwiki-fatimid-coinage',
					'When Abdallah al-Mahdi assumed the throne in 910, he put his name and claimed titles on the coins: al-Imam al-Mahdi bi\'llah Abdallah Amir al-Mu\'minin, "The Imam rightly guided by God Abdallah, Commander of the Faithful".'
				)
			),
			en(
				doc(
					'enwiki-fatimid-coinage',
					'Despite the severe crises of the late 11th and 12th centuries, the fineness of Fatimid gold coinage is generally reported to have remained exceptionally high throughout most of their history.'
				)
			),
			en(
				doc(
					'enwiki-fatimid-coinage',
					'The very quality of Fatimid dinars made it a ready target for imitation by the Crusader states installed in the Levant during the turn of the 12th century. These "Saracen bezants" were mostly imitations of the coins of al-Mustansir and al-Amir.'
				)
			),
			fr(
				read(
					'Nasir-i Khusraw, Safarnama, trans. C. Schefer (1881). Sefer nameh. Paris: Leroux, pp. 111, 113 (on Tinnis, a weaving town in the Nile delta he saw in the 1040s; “dinars maghreby” are the Fatimids’ gold dinars; read on the page images)',
					'https://archive.org/details/sefernamehrelati01nasiuoft',
					[
						"Les ouvriers qui travaillent pour le prince sont d'une grande habileté. L'un d'eux, me fut-il dit, avait tissé une pièce d'étoffe destinée à faire le turban du sultan; il reçut pour ce travail la somme de cinq cents dinars maghreby. J'ai vu ce turban; on l'estimait quatre mille dinars maghreby.",
						"Des personnes dignes de foi m'ont affirmé que cette ville rapportait chaque jour mille dinars maghreby au trésor du sultan. L'impôt est prélevé en une seule fois, un jour déterminé."
					]
				)
			)
		]
	},
	{
		id: 'X-ETA',
		excerpts: [
			en(
				doc(
					'enwiki-aksumite-currency',
					'Aksumite currency were first minted in the later stages of the growth of the empire, when its Golden Age had already begun. The minting of coins began around 270, beginning with the reign of Endybis.'
				)
			),
			en(
				doc(
					'enwiki-aksumite-currency',
					'The quality of the Aksumite coins were also closely controlled, usually of high purity. For example, the lowest purity of gold recorded thus far for Aphilas is 90 percent.'
				)
			),
			en(
				doc('enwiki-aksumite-currency', [
					'Aksumite coins used a number of mottoes throughout the period in which they were minted, beginning in the early 4th century.',
					'The coins bore the first example of an Aksumite motto on the reverse',
					'"may this please the country"',
					'Similar mottoes were used by other kings.'
				])
			),
			en(
				read(
					'Cosmas Indicopleustes, about 550, The Christian Topography, tr. J. W. McCrindle (1897). London: Hakluyt Society, pp. 52–53 (read on the page images)',
					'https://archive.org/details/christiantopogr00cosmgoog',
					[
						'The King of the Axômites accordingly, every other year, through the governor of Agau, sends thither special agents to bargain for the gold, and these are accompanied by many other traders—upwards, say, of five hundred—bound on the same errand as themselves. They take along with them to the mining district oxen, lumps of salt, and iron',
						'Then come the natives bringing gold in nuggets like peas, called tancharas, and lay one or two or more of these upon what pleases them—the pieces of flesh or the salt or the iron, and then they retire to some distance off. Then the owner of the meat approaches, and if he is satisfied he takes the gold away, and upon seeing this its owner comes and takes the flesh or the salt or the iron. If, however, he is not satisfied, he leaves the gold'
					]
				)
			)
		]
	},
	{
		id: 'X-INK',
		excerpts: [
			en(
				book('bracey-kushan-2016', 4, [
					'Wima’s reign also marked the introduction of gold coinage',
					'this was initially a prestige issue too small to serve any economic purpose and produced at discrete moments. Only with the end of Wima’s reign',
					'did a mint begin to produce a regular coinage'
				])
			),
			en(
				book(
					'bracey-kushan-2016',
					5,
					'The coins of Kanishka I (127-150 CE), Huvishka (150-190 CE), and Vasudeva (190-230 CE) use a wide variety of types but retain the gold dinar/stater of about 8 g and a copper tetradrachm, initially of about 16 g, as the two principle denominations.'
				)
			),
			en(
				book('bracey-kushan-2016', 7, [
					'the gold coinage, which had remained stable throughout the 2nd century, begins to show signs of debasement.',
					'the debasement begins in the reign of Kanishka II and continues under Vasishka. It is temporarily reversed by their successors before the gold content falls again rapidly.'
				])
			),
			en(
				book('bracey-kushan-2016', 9, [
					'the remaining mint making Kipunadha coins rapidly debases the coins until they have virtually no gold content',
					'probably in the third quarter of the 4th century.'
				])
			),
			en(
				wiki(
					'Kushan coinage',
					'Towards the end of Kushan rule, the first coinage of the Gupta Empire was also derived from the coinage of the Kushan Empire, adopting its weight standard, techniques and designs, following the conquests of Samudragupta in the northwest.'
				)
			)
		]
	},
	{
		id: 'X-ESM',
		excerpts: [
			en(
				doc(
					'enwiki-maravedi',
					'In Castile, the maravedí de oro soon became the accounting unit for gold, alongside the sueldo (from solidus) for silver and the dinero (from [denarius]) for billon (vellón in Spanish).'
				)
			),
			en(
				doc(
					'enwiki-maravedi',
					'The gold content of the maravedí fell to a gram during the reign of James I of Aragon (1213–1276), and it kept falling, eventually becoming a silver coin under Alfonso X of Castile (1252–1284). By this time the word maravedí was being used for a specific coin officially, for any coin colloquially, and as a synonym for money itself, resulting in a certain confusion in interpreting 13th-century references to money, values, and coinage.'
				)
			),
			en(
				doc(
					'enwiki-maravedi',
					'His basic silver coin of 1258–1271 was also called a maravedí (maravedí de plata). It weighed 6.00 g and contained 3.67 g of fine silver. It was worth 30 dineros. At that time, the money of account was the Maravedí of 15 Sueldos or 180 Dineros, so that one maravedí as an accounting unit was worth six silver maravedí coins.'
				)
			)
		]
	},
	{
		id: 'X-NPM',
		excerpts: [
			en(
				read(
					'Walsh, E. H. C. (1908). The Coinage of Nepal. Journal of the Royal Asiatic Society, July 1908, pp. 683–684',
					'https://archive.org/details/coinageofnepal00wals',
					[
						'The value of the mohar was eight annas, and two of them were equivalent to the Mogul rupee.',
						'The mohar was first coined by Mahendra Malla, King of Kathmandu, who reigned in 1566 A.D.',
						'“He went to Dihli with a present of a swan and hawks for the Emperor, who, being much pleased therewith, granted him permission to strike coin in his own name, in weight six mashas. He struck this coin, and called it Mohar, and made it current in every part of his country.”',
						'Professor Lévi thinks that this story of Mahendra Malla’s visit to the Emperor of Delhi is open to suspicion',
						'what made it possible for Mahendra Malla to strike a silver coinage was the fact that he made a treaty with Tibet, by which he supplied the coinage of that country, and obtained from Tibet the silver for the purpose.'
					]
				)
			),
			en(
				read(
					'Rhodes, N. G., Gabrisch, K., & Valdettaro, C. (1989). The Coinage of Nepal from the Earliest Times until 1911. London: Royal Numismatic Society, p. 64',
					'https://archive.org/details/coinageofnepalfr0000ngrh',
					[
						'After AD 1728 the fineness reduced slightly to 92.5 per cent, but about AD 1735 all the Malla silver coins were dramatically debased to about 67 per cent fine',
						'After AD 1753, all coins struck in the Valley once again reverted to about 95 per cent fine.'
					]
				)
			),
			en(
				doc(
					'enwiki-nepalese-mohur',
					'The mohur was the currency of the Kingdom of Nepal from the second half of the 17th century until 1932.'
				)
			)
		]
	},
	{
		id: 'GEK',
		excerpts: [
			en(
				read(
					'Curtis, G. E. (ed.) (1995). Georgia: A Country Study. Washington: Library of Congress, as reproduced by countrystudies.us',
					'https://countrystudies.us/georgia/40.htm',
					[
						'Rubles and United States dollars continued to circulate widely, however, especially in large transactions. After the National Bank of Georgia had been establishing weekly exchange rates for two months, the coupon’s exchange rate against the United States dollar inflated from 5,569 to 12,629. In September all salaries were doubled, setting off a new round of inflation. By October the rate had reached 42,000 coupons to the dollar.'
					]
				)
			),
			en(
				read(
					'Moscow Times, “Georgia Coupon Falls”, 11 August 1994',
					'https://www.themoscowtimes.com/archive/georgia-coupon-falls',
					[
						'Georgia’s coupon currency lost half its value on the Tbilisi Interbank Currency Exchange on Wednesday, tumbling to 1.51 million to the dollar from 1.00 million last week. Bankers said expectations of a vast injection of cash in circulation were behind the collapse of the coupon, which is used in state shops and to pay rent and bills for fuel and services. Rubles and dollars are used to buy other goods.'
					]
				)
			),
			en(
				doc(
					'enwiki-georgian-kuponi',
					'The kuponi (Georgian: კუპონი k’up’oni, "coupon"; ISO 4217: GEK) was the currency of Georgia. It was introduced on 5 April 1993, replacing the Russian ruble at par. This currency was temporary, with no coins nor subdivisions. It also suffered from hyperinflation.'
				)
			),
			en(
				doc('enwiki-georgian-kuponi', [
					'On 2 October 1995,',
					'the government of Eduard Shevardnadze replaced the provisional coupon currency with the lari, at a rate of one million to one.'
				])
			)
		]
	},
	{
		id: 'X-ATP',
		excerpts: [
			en(
				read(
					'AEIOU Österreich-Lexikon, “Geldwesen” (English version), in the Austria-Forum',
					'https://austria-forum.org/af/AEIOU/Geldwesen/Geldwesen_english',
					[
						'The medieval pfennigs were silver coins of different weight and fineness, which were counted or weighed when used for payment. Units of account were the "Pfund" (pound, for 240 pfennigs)',
						'the pfennig was the only stamped coin.'
					]
				)
			),
			en(
				doc(
					'enwiki-pfennig',
					'The pfennigs of the Schinderling period, the black pfennigs, were minted from 1457 mainly in southern Germany, especially in Austria and Bavaria, with almost no silver. The so-called Böse Halser ("Evil Halser") of this time essentially consisted of a copper-tin alloy. The period of the so-called Schinderling ended with the phasing out of the 5-lot pfennigs in 1460. The black pfennigs undermined confidence in Austria\'s silver currency for a long time.'
				)
			)
		]
	},
	{
		id: 'X-LRK',
		excerpts: [
			en(
				wiki(
					'Lao kip',
					'On 10 October 1958, the kip\'s peg switched to the US dollar, and was officially devalued from ₭35 to ₭80 per US dollar: however, the official exchange rate did not reflect market conditions at the time, with the parallel rate reaching ₭600 per dollar by the end of 1963. Laos devalued the kip again on 1 January 1964, and adopted an official rate of ₭240 per dollar and a "free market" rate of about ₭505 per dollar: the free market rate then fell to ₭600 per dollar on 8 November 1971, with the official rate being abolished on 4 April 1972.'
				)
			),
			en(
				wiki(
					'Lao kip',
					'In 1976, the new communist Laotian government replaced the royal kip with the liberation kip. The exchange rate was 20 royal kip per liberation kip. A currency confiscation was carried out, where individuals could exchange up to 100,000 royal kip for liberation kip, and businesses up to one million royal kip; they had to deposit the rest in state-owned banks.'
				)
			)
		]
	},
	{
		id: 'LAK',
		excerpts: [
			en(
				wiki(
					'Lao kip',
					'The Pathet Lao introduced the "liberation kip" on 12 October 1968, for circulation in the areas that the group controlled.'
				)
			),
			en(
				wiki(
					'Lao kip',
					'In 1976, the new communist Laotian government replaced the royal kip with the liberation kip. The exchange rate was 20 royal kip per liberation kip.'
				)
			),
			en(
				wiki(
					'Lao kip',
					'On 16 December 1979, the former Pathet Lao "liberation kip" was replaced by the new Lao kip at a rate of 100 to 1.'
				)
			),
			en(
				read(
					'Savada, A. M. (ed.) (1995). Laos: A Country Study. Washington: Library of Congress, pp. 186–187',
					'https://archive.org/details/laoscountrystudy00sava',
					[
						'In June 1976, the "liberation kip" replaced the old kip at a rate of twenty to one. Three years later, following a massive collapse of the value of the currency, a "new kip," or National Bank kip, was introduced, worth 100 liberation kip, and the official exchange rate was fixed at thirty-five new kip to one United States dollar.',
						'In September 1990, Decree 53 ordered that all transactions within the country be conducted exclusively in kip; in practice, however, foreign currencies remain in daily use because consumers do not have enough confidence in their own currency. The kip, Thai baht, and United States dollar are used interchangeably.'
					]
				)
			)
		]
	},
	{
		id: 'X-DKM',
		excerpts: [
			{
				lang: 'da',
				cite: read(
					'Galster, G. (1965). Mønt, pp. 23–43, as transcribed by Dansk Mønt',
					'https://www.danskmoent.dk/artikler/galshist.htm',
					[
						'Omved 1377 ophører udmøntningen efter gammel nordisk mark-øre regning.',
						'Dronning Margrethe genopretter møntvæsenet i Erik af Pommerns navn 1397 efter lybsk regning'
					]
				)
			},
			en(
				wiki(
					'Danish rigsdaler',
					'Several different currency systems have been used by Denmark from the 16th to 19th centuries. The krone (lit. "crown") first emerged in 1513 as a unit of account worth 8 marks. The more generally used currency system until 1813, however, was the Danish rigsdaler worth 1½ krone (or schlecht daler), 6 marks, or 96 skilling.'
				)
			),
			{
				lang: 'no',
				cite: read(
					'Norges Bank, “Om myntforringelser i Norge-Danmark etter oppløsningen av Kalmarunionen”',
					'https://www.norges-bank.no/tema/Om-Norges-Bank/historie/norges-banks-historie/Epoke1-teaser/1537-/1537-utdyping/',
					[
						'Forholdet mellom lybsk og dansk-norsk mynt lå etter dette stabilt på nivået 1:2. Hver dansk-norsk daler tilsvarte 2 mark (32 skilling) lybsk mynt eller 4 mark (64 skilling) dansk mynt. Småmynt i Danmark-Norge hadde lavt sølvinnhold og ble bare regnet for å ha halvparten av verdien til tilsvarende lybsk småmynt.'
					]
				)
			}
		]
	},
	{
		id: 'X-XPA',
		excerpts: [
			en(
				read(
					'Book of Han (Qian Hanshu), chapter 96, 1st century CE, trans. F. Hirth (1885). China and the Roman Orient. Shanghai: Kelly & Walsh, p. 139 (on “An-hsi”, which is Parthia; read on the page image)',
					'https://archive.org/details/chinaandromanor01hirtgoog',
					[
						"They also make coins of silver, which have the king's face on the obverse, and the face of his consort on the reverse. When the king dies, they cast new coins."
					]
				)
			),
			en(
				doc('head-1911-parthia', [
					'The coinage of the Arsacid dynasty of the Parthian Empire covers a period of more than 450 years',
					'The coins are of silver and bronze, the former struck at first on the Attic standard, which was afterwards reduced, or, it may be, superseded by the Phoenician. The chief denomination is the drachm (67-58 grains).'
				])
			),
			en(
				doc('head-1911-parthia', [
					'The principal type (found, throughout, on the drachms) consists of a Parthian warrior in mail-armour',
					'seated, at first on an omphalos, afterwards on a throne, and holding a bow, the pride of the Parthian soldier.'
				])
			),
			en(
				doc('head-1911-parthia', [
					'The legends are in Greek, which becomes almost unintelligible on the later drachms. From the time of Volagases I the king’s name is sometimes written in Pehlvi characters.'
				])
			)
		]
	},
	{
		id: 'X-CNT',
		excerpts: [
			en(
				read(
					'Kann, E. (1926). The Currencies of China. Shanghai: Kelly & Walsh, p. 256 (read on the page image)',
					'https://archive.org/details/currenciesofchin00kann_0',
					[
						'We have heard it said that 98 Chauping taels weight of silver will settle an account of 100 Shanghai money taels. Why?—convention, popularly known as “old custom.”',
						'“Once upon a time, before Shanghai was open to foreign trade, the bean merchants used small, round pieces of sycee, of a value of about one tael, as medium of currency. The quality of the silver making up the grain merchants’ sycee […] is said to have been 2% below the standard of the sycee as assayed by the Kung-ku office.',
						'Regarding the period of origin of the Shanghai money tael it can be stated with accuracy that this currency was adopted in A.D. 1856. Until that year the banks used to keep books in Carolus dollars.'
					]
				)
			),
			en(
				book('morse-1908', 152, [
					'The proper name for the Shanghai tael is "Convention Currency," referring to the convention, or understanding, by which 98 taels on the scale settle a liability of 100 taels in money of account.',
					'taels of Shanghai convention currency, then the latter will contain 525 grains of pure silver of Kuping standard.'
				])
			),
			zh(
				doc(
					'zhwiki-feiliang',
					'1933年3月正式颁布《废两改元令》，先从上海开始废两改元，最后又在4月提前在全国施行废两改元。'
				)
			),
			zh(
				doc(
					'zhwiki-feiliang',
					'本部为准备废两先从上海开始实施，特规定上海市面通用银两与银本位币一元，或旧有一元银币之合原定成色者，以规元七钱一分五厘合银币一元为一定之换算率，并自本年三月十日起施行。'
				)
			)
		]
	},
	{
		id: 'X-HTL',
		excerpts: [
			// McCusker, read by hand in the user's borrowed copy: the quotes the data already records
			// (older-currencies.ts, SAINT_DOMINGUE), not checked again when the data is built.
			en(
				read(
					'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 282',
					'https://archive.org/details/moneyexchangeine0000mccu',
					'The par of exchange between France and her American colonies was 133⅓ livres colonial currency (monnaie du pays) per 100 livres tournois (monnaie de France) from perhaps as early as the 1640s to 1727.'
				)
			),
			en(
				read(
					'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 282',
					'https://archive.org/details/moneyexchangeine0000mccu',
					'This was the origin of the one-quarter discount or one-third advance, which was made law for all the French colonies by the arrêt of 18 November 1672'
				)
			),
			en(
				read(
					'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 282',
					'https://archive.org/details/moneyexchangeine0000mccu',
					'From 1727 till 1775, and well beyond that year, the par of exchange for the French colonies (other than Canada) was 150 livres colonial currency per 100 livres tournois.'
				)
			),
			fr(
				read(
					'Moreau de Saint-Méry, Loix et constitutions des colonies françoises de l’Amérique sous le Vent, vol. 6, p. 143: the administrators’ ordinance of 10 July 1781',
					'https://archive.org/details/loixetconstituti06fran/page/n162',
					[
						'Étant informés qu’il s’introduit journellement dans les différens Quartiers de la Colonie un grand nombre de petite monnoie d’argent sous le nom d’Escalins ou demi-Escalins coupés, qui n’ont ni poids ni forme régulière',
						'Que toutes les pièces d’argent coupées et désignées sous le nom de Piastres, demi-Piastres, double-Escalins, Escalins et demi-Escalins, n’auront plus cours dans cette Colonie, à commencer du jour de la publication de la présente, et ne seront réputées que comme matière ou marchandises.'
					]
				)
			),
			fr(
				read(
					'Moreau de Saint-Méry, Loix et constitutions des colonies françoises de l’Amérique sous le Vent, vol. 6, p. 148: the ordinance of 13 July 1781, three days later',
					'https://archive.org/details/loixetconstituti06fran/page/n167',
					[
						'Il sera de plus frappé sur le bord de chacune de ces pièces ainsi arrondies, le Poinçon de la Colonie par le Garde-Poinçon des Orfèvres.',
						'Ces Escalins et demi-Escalins ainsi arrondis, et mis à leur véritable valeur, auront cours dans la Colonie, de manière cependant que personne ne pourra donner ou recevoir plus de quatre de chacune de ces pièces dans toute espèce de payemens ou d’achats, à quelque prix qu’ils se montent.'
					]
				)
			),
			en(
				wiki(
					'Haitian gourde',
					'The first gourde was introduced in 1813 and replaced the livre at a rate of G 1 = 8 livres and 5 sous.'
				)
			)
		]
	},
	{
		id: 'X-CNF',
		excerpts: [
			en(
				wiki('United Reserve Bank', [
					'The United Reserve Bank, sometimes referred to as Federal Reserve Bank or Federated Reserve Bank (Chinese: 中國聯合準備銀行), was the central bank of the Japan-supported Provisional Government of the Republic of China (1937–1940) that governed North China in the early years of the Second Sino-Japanese War, and then of its successor the North China Political Council led by Wang Kemin.',
					'Based in Peiping, it operated between March 1938 and August 1945.'
				])
			),
			en(
				wiki(
					'United Reserve Bank',
					'The bank was created on 10 March 1938 under the authority of Governor Wang Shijing, after a loss of confidence in the notes of the Bank of Chōsen which had previously been distributed by the Japanese occupation forces. It issued currency known as United Reserve Bank notes (lianyin-quan), which had the same value as the Chinese National Currency (fabi) and was pegged to the Japanese yen in the foreign exchange market.'
				)
			),
			en(
				wiki(
					'United Reserve Bank',
					'In its early years, the bank issued notes featuring Confucius making a rude hand gesture, an act of sabotage by the bank\'s own staff. The issuance of "rude Confucius" notes was only terminated by the Japanese occupation forces between mid-1940 and early 1941.'
				)
			),
			en(
				wiki(
					'History of Chinese currency',
					'The FRB issued notes in 1938 at par with Kuomintang fabi. Although initially equivalent, the Japanese banned the use of Nationalist currency in 1939 and set arbitrary exchange rates in favour of the FRB yuan. The FRB yuan was replaced by Kuomintang fabi in 1945 at 5 FRB yuan = 1 fabi.'
				)
			)
		]
	},
	{
		id: 'X-CNN',
		excerpts: [
			en(
				wiki('Central Reserve Bank of China', [
					'The Central Reserve Bank (Chinese: 中央儲備銀行) was the central bank of the Wang Jingwei regime that governed much of China during the Second Sino-Japanese War. Based in Nanjing and Shanghai, it operated between January 1941 and August 1945.',
					'The bank was formally created on 21 December 1940 and started operations on 6 January 1941 in Nanjing.'
				])
			),
			en(
				wiki(
					'Central Reserve Bank of China',
					'The intent was to bring an end to the monetary chaos that afflicted China under Japanese occupation and to make it part of the yen zone, as had been done in Taiwan with the Bank of Taiwan, Korea with the Bank of Chōsen, and Manchukuo with the Central Bank of Manchou.'
				)
			),
			en(
				wiki(
					'Central Reserve Bank of China',
					'Banknotes issued by the Central Reserve Bank bear a portrait of Sun Yat-sen, as did the earlier notes issued by the Central Bank of the Republic of China under Chiang Kai-shek.'
				)
			),
			en(
				wiki(
					'Central Reserve Bank of China',
					'Confidence in the bank started to collapse in 1942, together with the prospects for Japanese victory in the Pacific War, leading to hyperinflation.'
				)
			),
			en(
				wiki('History of Chinese currency', [
					'reorganized into the Nanjing National Government (南京國民政府) in 1940. They established the Central Reserve Bank of China (中央儲備銀行, pinyin: Zhōngyāng Chǔbèi Yínháng) which began issuing CRB yuan in 1941. Although initially set at par with the Nationalist fabi, it also was arbitrarily changed to equal 0.18 Japanese military yen.',
					"In 1945, the collaborationist regime's currency was also replaced by the Nationalist fabi at 200 CRB yuan = 1 fabi."
				])
			)
		]
	},
	{
		id: 'X-XWT',
		excerpts: [
			en(
				bookText(
					'rathbone-vonreden-2015',
					'Particularly in Egypt we have much evidence that wheat was used as a currency to pay rents and taxes, and to buy labour and commodities in the market.'
				)
			),
			en(
				bookText('rathbone-vonreden-2015', [
					'For grain was not just a medium of exchange, but the artaba of wheat functioned also as a standard of value and an accounting unit with a stable relationship of value to other grains and metal. Under the Ptolemies it was tariffed at an official relationship to the value of Ptolemaic coin units.'
				])
			),
			en(
				CHALMERS(175, [
					'alike in Canada and in the New England Colonies, dearth of coin led to the prevalence of barter in early years. The commodities used as currency were mainly furs and grain in both cases',
					'In 1669 the Council declared wheat a legal tender at four francs'
				])
			)
		]
	},
	{
		id: 'X-XWG',
		excerpts: [
			en(
				doc('enwiki-wage', [
					'Wages were paid in the Middle Kingdom of ancient Egypt',
					'Codex Hammurabi Law 234 (c. 1755–1750 BC) stipulated a 2-shekel prevailing wage for each 60-gur (300-bushel) vessel constructed in an employment contract between a shipbuilder and a ship-owner.'
				])
			),
			en(
				wiki('Shekel', [
					'When used to pay labourers, recorded wages in the ancient world range widely. The Code of Hammurabi (circa 1800 BC) sets the value of unskilled labour at approximately ten shekels per year of work',
					'Later, records within the Achaemenid Empire (539–333 BC) give ranges from a minimum of two shekels per month for unskilled labour, to as high as seven to ten shekels per month in some records.'
				])
			),
			en(
				wiki(
					'Ancient drachma',
					'In the heyday of ancient Greece (the fifth and fourth centuries) the daily wage for a skilled worker or a hoplite was one drachma, and for a heliast (juror) half a drachma since 425 BC. Before the Peloponnesian War (beginning in 431), which caused significant inflation, a laborer might earn one-third of a drachma per day.'
				)
			),
			en(
				wiki(
					'Denarius',
					'By the late Roman Republic and early Roman Empire (c. 27 BC), a common soldier or unskilled laborer would be paid 1 denarius/day (with no tax deductions), around 300% inflation compared to the early period.'
				)
			),
			en(
				wiki(
					'Denarius',
					"In the New Testament, the gospels refer to the denarius as a day's wage for a common laborer (Matthew 20:2, John 12:5)."
				)
			),
			en(
				wiki(
					'Statute of Labourers 1351',
					'Item that carpenters masons and tilers and other workmen of houses shall not take by the day further work except in the manner as they were wont to do, that is to say, a master carpenter 3 d and other carpenters 2 d; a master mason 4 d and other masons 3 d and their servants 1½ d;'
				)
			)
		]
	},
	{
		id: 'X-ITP',
		excerpts: [
			en(
				read(
					'Herlihy, D. (1954). “Pisan Coinage and the Monetary Development of Tuscany, 1150–1250”. American Numismatic Society Museum Notes 6, p. 151',
					'https://archive.org/details/ANSMusNotes1954Vols6to8',
					'On August 25, 1151, for the first time in the sources of the period there occurs the phrase “the money of Pisa,” and hence it was probably shortly before the year 1151 that Pisa first struck money in her own name.'
				)
			),
			en(
				LOCATELLI(57, [
					'Starting in the 1150s, due to the increasing demand for money and the progressive debasement of the circulating denari, other Tuscan centres began to produce their own coinage: new mints were opened first in Pisa in 1155, followed by Siena and Volterra between 1186 and 1189, and eventually Arezzo and Florence in the second and third decades of the thirteenth century.',
					'Between the late twelfth and early thirteenth centuries, in particular, it was the Pisan denaro that dominated the Florentine currency, as attested by the above-mentioned treaty with Pisa of 1171 and by later evidence from the Florentine archives.'
				])
			),
			en(
				LOCATELLI(
					91,
					'Generally, the standard money of account for contracts redacted in Florence and its contado between 1171 and 1181 was the denari of Lucca and Pisa, and from the middle of 1181 onwards, it was the Pisan coinage alone.'
				)
			),
			en(
				LOCATELLI(
					96,
					'On Friday, 18 September 1243, the Florentine Brocardo son of Ricovero acknowledged that he owed Maffeo d’Afflitto of Scala (near Amalfi) the sum of £465 in denari of Lucca or Pisa for 100 ounces of gold of the weight of Naples, which he promised to pay in a week in the city of Pisa.'
				)
			),
			it(
				book('zanetti-1779', 416, [
					'per molto tempo la Zecca di Pisa, e Lucca batterono monete di egual valore',
					'In appresso però qualche leggier mutazione si andò facendo ; mentre trovo che negli anni 1319. 1348. e 1355 la Moneta Lucchese era deteriorata dal valore della Pisana per circa una settima parte'
				])
			),
			it(
				book(
					'carli-1754',
					345,
					'Per dir poi qualche cosa delle monete Pisane prima di detto tempo, in corrispondenza di quelle di Lucca ; osservaremo, che nel MCCCXL il Fiorino valeva in Pisa lire tre ; come nel MCCCXXXVIII in Lucca ne valeva due, e Soldi diciotto. La notizia si ricava da Paolo Tronci'
				)
			),
			{
				// After the last, with only the footnote mark 1 between.
				follows: true,
				lang: 'it',
				cite: book(
					'carli-1754',
					345,
					"; ove dice, che il famoso Giureconsulto Bartolo si chiamò a leggere in quella Università con Salario di CL Fiorini , di Lire III l'uno di moneta Pisana."
				)
			}
		]
	},
	{
		id: 'X-GRP',
		excerpts: [
			en(
				wiki(
					'Phoenix (currency)',
					"The creation of a national currency was one of the most pressing issues for the newborn Greek state, so that the monetary chaos reigning in the country could subside. Prior to the Phoenix's introduction, transactions were settled with a wide variety of coins, including the kuruş; coins from major European states, such as France, Britain, Russia and Austria, were also popular. Therefore, minting the phoenix was one of Governor Kapodistrias' greatest priorities, and he signed a decree authorising it on 12 April 1828. The Russian Imperial government lent Kapodistrias' administration 1.5 million roubles to start the project."
				)
			),
			en(
				wiki(
					'Phoenix (currency)',
					'On 30 June 1829 the National Mint was founded, and production of coins continued. 1 October 1829 was set as the official launch date for the new currency. All phoenixes were minted at the National Mint of Aegina, which continued to operate until 1833.'
				)
			),
			en(
				wiki(
					'Phoenix (currency)',
					'Only a small number of coins were minted, estimated to just under twelve thousand and most transactions in Greece continued to be carried out in foreign currency at a rate fixed by the newly established Committee of Economy. Lacking precious metals to mint more coins, the government in 1831 issued an additional 300,000 phoenixes as paper currency with no underlying assets to back them. As a result, the paper notes were universally rejected by the public. In 1832, with the arrival of King Otto as King of Greece, the currency system was reformed and the Drachma was introduced to replace the Phoenix at par - 1 Drachma = 1 Phoenix.'
				)
			)
		]
	},
	{
		id: 'X-ESE',
		excerpts: [
			es(
				read(
					'Law of 26 June 1864, Gaceta de Madrid no. 180, 28 June 1864, p. 1',
					'https://www.boe.es/datos/pdfs/BOE//1864/180/A00001-00001.pdf',
					'En todos los dominios españoles será la unidad monetaria el escudo, moneda efectiva de plata, peso de 12 gramos 980 miligramos á la ley de 900 milésimas de fino.'
				)
			),
			en(
				wiki(
					'Spanish escudo',
					'The second escudo was the currency of Spain between 1864 and 1869. It was subdivided into 100 céntimos de escudo. The escudo replaced the real at a rate of 10 reales = 1 escudo. It was itself replaced by the peseta, at a rate of 2+1⁄2 pesetas = 1 escudo, when Spain joined the Latin Monetary Union. The later silver escudo was worth one quarter of the earlier, gold escudo.'
				)
			),
			es(
				read(
					'Order of 23 March 1869, Gaceta de Madrid no. 85, 26 March 1869, p. 1 (read on the page image)',
					'https://www.boe.es/datos/pdfs/BOE//1869/085/A00001-00002.pdf',
					[
						'Nuestros anales monetarios no registran más refundición general que la dispuesta en Pragmática de 25 de Agosto de 1772, que tampoco se realizó por completo, como atestigua la cantidad no insignificante de monedas de años anteriores que todavía hay en circulación; y desde aquella época hasta la promulgación de la ley de 26 de Junio de 1864 se han sucedido siete sistemas monetarios diferentes, sin que á ninguna de tales reformas hayan acompañado las refundiciones propias del caso. Nuestra circulación, por esta causa, léjos de ser un conjunto homogéneo, se compone de 97 clases de monedas diferentes'
					]
				)
			),
			es(
				read(
					'Santiago Fernández, J. de. “Antecedentes del sistema monetario de la peseta”. Universidad Complutense de Madrid, p. 388',
					'https://www.ucm.es/data/cont/docs/446-2013-08-22-13%20antecede.pdf',
					[
						'el político Vicente Ortí y Brull, cuando en 1893 afirmó que “los sencillos y fáciles cargos de cajero y cobrador” eran “una especie de ciencia oculta que muy pocos conocían y que no podía adquirirse sino después de largos años de experiencia y práctica en el mostrador”'
					]
				)
			)
		]
	},
	{
		id: 'X-MGC',
		excerpts: [
			en(
				wiki(
					'Comorian franc',
					'When the Comoros became a separate French territory in 1945, the name of the issuing bank was changed to the Banque de Madagascar et des Comores (still headquartered in Paris). A branch office opened in Comoros in 1953. While the banknotes were changed to reflect the new status of Comoros, the coins were not changed and bore only the name Madagascar. On 26 December 1945, the Madagascar-Comores CFA franc was established and its value was fixed at 1.7 French francs. Old Madagascar coins and banknotes continued to circulate as this new currency. On 17 October 1948, the CFA franc was revalued to 2 French francs.'
				)
			),
			en(
				wiki(
					'Comorian franc',
					'In 1950, the French government took over majority ownership of the Banque de Madagascar et des Comores. On 1 January 1960, the French franc was redenominated, with 100 old francs becoming 1 new franc.'
				)
			),
			en(
				wiki(
					'Comorian franc',
					'The new exchange rate was 1 Madagascar-Comores CFA franc = 0.02 French francs (50 Madagascar-Comores CFA francs = 1 French franc).'
				)
			),
			en(
				wiki(
					'Malagasy franc',
					"After independence from France, the privilege to issue banknotes was transferred to the Institut d'Émission Malgache on 31 December 1961. The CFA franc was replaced by the Malagasy franc on 1 July 1963. It was pegged to the French franc with the same value as the CFA franc (1 FRF = 50 MGF), guaranteed by the French treasury."
				)
			)
		]
	},
	{
		id: 'X-RUA',
		excerpts: [
			en(
				wiki(
					'Russian ruble',
					'In 1768, during the reign of Catherine the Great, the Russian Assignation Bank was instituted to issue the government paper money. It opened in Saint Petersburg and in Moscow in 1769.'
				)
			),
			en(
				wiki(
					'Russian ruble',
					'In 1769, Assignation rubles were introduced for 25, 50, 75 and 100 rubles, with 5 and 10 rubles added in 1787 and 200 rubles in 1819. The value of the Assignation rubles fell relative to the coins until, in 1839, the relationship was fixed at 1 silver ruble = 3+1⁄2 assignat rubles.'
				)
			),
			en(
				wiki(
					'Russian ruble',
					'In 1843, the Assignation Bank ceased operations, and state credit notes (Russian: государственные кредитные билеты, gosudarstvenniye kreditniye bilety) were introduced in denominations of 1, 3, 5, 10, 25, 50 and 100 rubles.'
				)
			)
		]
	},
	{
		id: 'AON',
		excerpts: [
			en(
				wiki(
					'Angolan kwanza',
					'In 1990, the novo kwanza was introduced, with the ISO 4217 code AON. Although it replaced the kwanza at par, Angolans could only exchange 5% of all old notes for new ones; they had to exchange the rest for government securities. This kwanza suffered from high inflation.'
				)
			),
			en(
				wiki(
					'Angolan kwanza',
					'The first banknotes issued in 1990 were overprints on earlier notes in denominations of 50 (report not confirmed), 500, 1000 and 5000 novos kwanzas (5000 novos kwanzas overprinted on 100 kwanzas). In 1991, the word novo was dropped from the issue of regular banknotes for 100, 500, 1000, 5000, 10,000, 50,000, 100,000 and 500,000 kwanzas.'
				)
			)
		]
	},
	{
		id: 'AOR',
		excerpts: [
			// The law's own reason for the new unit.
			pt(
				read(
					'Angola, Lei n.º 4/95, de 1 de Julho, Diário da República, I série, n.º 26, preamble',
					'https://files.lex.ao/assembleia-nacional/1995/lei-n-o-4-95-de-01-de-julho/download/lei-n-o-4-95-de-01-de-julho_assembleia-nacional_lex-ao.pdf',
					[
						'Os elevados índices de inflacção registados no nosso País têm provocado dificuldades nas transacções comerciais, pela necessidade de movimentação de grandes quantidades de massa monetária na realização das diversas operações'
					]
				)
			),
			en(
				wiki(
					'Angolan kwanza',
					'In 1995, the kwanza reajustado (plural kwanzas reajustados) replaced the previous kwanza at a rate of 1,000 to 1. It had the ISO 4217 code AOR. The inflation continued and no coins were issued.'
				)
			),
			en(
				wiki(
					'Angolan kwanza',
					'Despite the exchange rate, such was the low value of the old kwanza that the smallest denomination of banknote issued was 1000 kwanzas reajustados.'
				)
			),
			en(
				read(
					'Angola Peace Monitor, vol. II, no. 10, 14 June 1996',
					'https://reliefweb.int/report/angola/angola-peace-monitor-issue-no10-volii-14-jun-1996',
					[
						'President Dos Santos drew a grim picture of the social crisis, pointing out that "most salaries have become virtually symbolic, notably salaries in the civil service"'
					]
				)
			),
			en(
				wiki(
					'Angolan kwanza',
					'In 1999, a second currency was introduced simply called the kwanza. It replaced the kwanza reajustado at a rate of 1,000,000 to 1.'
				)
			)
		]
	},
	{
		id: 'BAD',
		excerpts: [
			en(
				wiki(
					'Bosnia and Herzegovina dinar',
					'The Republic of Bosnia and Herzegovina declared independence from SFR Yugoslavia in March 1992. The first Bosnian dinar was issued in July 1992, replacing the 1990 version of the Yugoslav dinar at the rate of 1 Bosnia dinar = 10 Yugoslav. Consequently, the Bosnian dinar was at par with the 1992 version of the Yugoslav dinar when it was introduced.'
				)
			),
			en(
				wiki(
					'Bosnia and Herzegovina dinar',
					'The first issues were overprinted on Yugoslav banknotes. In November 1992, 10 dinar banknotes were overprinted with denominations of 100,000 dinars.'
				)
			)
		]
	},
	{
		id: 'BAN',
		excerpts: [
			en(
				wiki(
					'Bosnia and Herzegovina dinar',
					'After suffering from high inflation, a second dinar was introduced in August 1994, replacing the first at a rate of 1 "new" dinar = 10,000 "old" dinara. Both these dinars were restricted in their circulation to the areas under Bosniak control. The Croat areas used the Croatian dinar and kuna, whilst the Serb areas used the Republika Srpska dinar.'
				)
			),
			{
				lang: 'bs',
				cite: book('sulejmanagic-2004', 67, [
					'Ovakvo monetarno šarenilo na teritorijima pod kontrolom Armije RBiH i vlade u Sarajevu, kreirano u vrijeme najžešćih ratnih razaranja, privedeno je kraju u periodu od oktobra 1994. do novembra 1995. godine.',
					'Vlada RBiH je od januara 1994. razmatrala, a u julu iste godine uvela i proglasila bivalutni monetarni sistem kojim je uz BH dinar i njemačka marka postala legalno sredstvo plaćanja.'
				])
			},
			{
				lang: 'sr',
				cite: read(
					'Klotz, J. (2004). “Mostarski most”. Dinar (Belgrade) 22, pp. 69–70',
					'https://www.serbianmedievalcoins.com/resources/Numizmaticki%20Casopis%20Dinar%20(22).pdf',
					[
						'Stari most je razrušen u bosanskom ratu',
						'Narodna banka je 1994. godine pustila u opticaj novu seriju novčanica. Na njoj se opet našao motiv starog mosta u Mostaru, koji, nasuprot novčanicama iz 1992. godine nije predstavljao simbol već opomenu.'
					]
				)
			},
			en(
				wiki(
					'Bosnia and Herzegovina dinar',
					'The convertible mark replaced the dinar in 1998. As the name indicated, the mark was convertible into the Deutsche Mark until the latter was replaced by the euro in 2002.'
				)
			)
		]
	},
	{
		id: 'X-CNG',
		excerpts: [
			en(
				wiki(
					'History of Chinese currency',
					'In response to hyperinflation, the Nationalist government issued the gold yuan in August 1948. The Gold Yuan Certificate replaced the fabi at the rate of 1 gold yuan = 3 million yuan fabi = US$0.25. The gold yuan was nominally set at 222.17 milligrams (1⁄140 ozt) of gold. Despite the implication of "gold" yuan, the currency was not backed by gold.'
				)
			),
			en(
				wiki(
					'Gold yuan',
					"After the failure of the issuance of the Golden Yuan, the government of the Republic of China immediately issued the silver yuan, but it was soon rejected in circulation, and the Chinese golden yuan was recalled by Central People's Government with the RMB; the People's Government announced from June 1949 to stop the circulation of the golden yuan, and its replacement for the modern-day yuan at a rate of 100,000 yuan to 1 yuan."
				)
			)
		]
	},
	{
		id: 'X-DZF',
		excerpts: [
			en(
				wiki(
					'Algerian franc',
					'The franc replaced the budju when France conquer the country. It was equivalent to the French franc and was revalued in 1960 at a rate of 100 old francs = 1 new franc to maintain the equivalence.  Thus, 1 old franc = 1 new centime, and prices popularly quoted in centimes are equivalent to old francs. The new franc was replaced at par by the dinar in 1964 following Algerian independence in 1962.'
				)
			),
			en(
				wiki(
					'Algerian franc',
					'The notes were overprinted with denominations of 5, 10, 50 and 100 new francs in 1960. The Bank of Algeria resumed note production with the introduction of the new franc and produced a final series of notes for 5, 10, 50 and 100 new francs until 1961.'
				)
			)
		]
	},
	{
		id: 'X-RUE',
		excerpts: [
			en(
				wiki(
					'Russian ruble',
					"In 1704, Peter the Great finally reformed the old Russian monetary system, minting a silver ruble coin of weight 28.1 g (0.90 ozt) and 72% fineness; hence 20.22 g fine silver. The decision to subdivide it primarily into 100 copper kopecks, rather than 200 Moscow denga, made the Russian ruble the world's first decimal currency."
				)
			),
			en(
				wiki(
					'Russian ruble',
					'On 17 December 1885, a new standard was adopted which did not change the silver ruble but reduced the gold content to 1.161 grams, pegging the gold ruble to the French franc at a rate of 1 ruble = 4 francs. This rate was revised in 1897 to 1 ruble = 2⅔ francs (17.424 dolya or 0.77424 g fine gold). This ruble was worth about US$0.5145 in 1914.'
				)
			),
			en(
				wiki(
					'Russian ruble',
					'With the outbreak of World War I, the gold standard peg was dropped and the ruble fell in value, suffering from hyperinflation in the early 1920s. With the founding of the Soviet Union in 1922, the Russian ruble was replaced by the Soviet ruble.'
				)
			)
		]
	},
	{
		id: 'X-SVP',
		excerpts: [
			en(
				wiki(
					'South Vietnamese đồng',
					'In 1955, an independent issue of đồng banknotes was produced by the National Bank of Vietnam.'
				)
			),
			en(
				wiki(
					'South Vietnamese đồng',
					'In 1960, 1 đồng were added, followed by 10 đồng in 1964, 5 đồng in 1966 and 20 đồng in 1968. 50 đồng were minted dated 1975 but they were never shipped to Vietnam due to the fall of the South Vietnamese government.'
				)
			),
			en(
				read(
					'“South Viet Nam: C-Day”. Time, 1 November 1968',
					'https://time.com/archive/6633711/south-viet-nam-c-day/',
					[
						'Although scrip was not supposed to be tendered off the base, G.I.s who were short of Vietnamese piastres often used it to pay bills',
						'generally exchanging it near the official rate of 118 piastres to the dollar.',
						'“Green” dollars',
						'brought about 200 piastres in illicit dealing.'
					]
				)
			),
			en(
				wiki(
					'South Vietnamese đồng',
					'Following the defeat of South Vietnam by North Vietnamese forces, the first đồng was replaced by a new currency, known as the "liberation đồng", at a rate of 1 liberation đồng = 500 first đồng on September 22, 1975. The liberation đồng circulated until May 2, 1978, when the two Vietnamese currencies merged'
				)
			)
		]
	},
	{
		id: 'X-XFL',
		excerpts: [
			en(
				book(
					'shaw-1895',
					37,
					'The monetary history of Europe begins in the thirteenth century, and in the Italian peninsula. Its starting-point is the era of the reintroduction of gold into the coinages of the Western nations, and is definitely marked for us by the minting of the gold florin of Florence in 1252.'
				)
			),
			en(
				book(
					'shaw-1895',
					353,
					'the lira came to be looked on as a fractional part of the gold piece or florin. This usage grew up in Florence from the beginning of the twelfth century, and so continued till the days of Cosimo I., who in 1534 coined the first lira, i.e. an actual silver coin. This imaginary lira of mediaeval Florence was itself divided, like the florin, into soldi and denari, similar aliquot parts.'
				)
			),
			en(
				wiki(
					'Tuscan lira',
					'In 1803 the Tuscan lira was equivalent to 0.84 French francs, 0.84 Italian lira, or 3.78 grams of fine silver. In 1826 it was replaced by the Tuscan fiorino worth 100 quattrini or 1+2⁄3 lira.'
				)
			)
		]
	},
	{
		id: 'X-YUF',
		excerpts: [
			en(
				wiki(
					'Yugoslav dinar',
					'In 1945, as Yugoslavia began to be reconstituted, the Yugoslav dinar replaced the Serbian dinar, Independent State of Croatia kuna and other occupation currencies, with the rates of exchange being 1 Yugoslav dinar for 20 Serbian dinara or 40 kuna.'
				)
			),
			en(
				wiki(
					'Yugoslav dinar',
					'The dinar was initially pegged to the US dollar at a rate of 50 dinara to the dollar. By 1955, the peg had been depreciated to 300 dinars to the dollar, but this was only applicable to a limited number of transactions.'
				)
			),
			en(
				read(
					'“Yugoslavia: Dinar Devalued”, Time, 7 January 1952',
					'https://time.com/archive/6618097/yugoslavia-dinar-devalued',
					[
						'Marshal Tito’s government took a step toward making its money honest. It announced last week that the Yugoslav dinar, pegged at a phony rate of 50 to $1 while its free market value dropped as low as 700 to $1, was being devalued to a rate of 300 to $1.'
					]
				)
			)
		]
	},
	{
		id: 'YUD',
		excerpts: [
			en(
				wiki(
					'Yugoslav dinar',
					'On 1 January 1966, the first of several revaluations took place, at a ratio of 100 to 1.'
				)
			),
			en(
				wiki(
					'Yugoslav dinar',
					'The revalued currency was initially pegged to the US dollar at a rate of 12.50 dinara to the dollar. In late 1971, this was revised to 17 dinara to the dollar.'
				)
			),
			en(
				wiki(
					'Yugoslav dinar',
					'This allowed the dinar to float (or perhaps more accurately, sink) more or less freely. Under this system, the exchange rate reached about 29 dinara to the dollar in 1981, 127 dinara to the dollar by 1984, and 457 dinara to the dollar by 1987.'
				)
			),
			en(
				wiki('Yugoslav dinar', [
					"Yugoslavia's chronic inflation was poorly managed. Its central bank monetized the debt by growing the money supply. The hyperinflation in the Socialist Federal Republic of Yugoslavia became a serious problem in the 1980s. Between 1971 and 1991, Yugoslavia's annualized inflation was 76%. Only Brazil and Zaire had higher levels of inflation."
				])
			)
		]
	},
	{
		id: 'YUN',
		excerpts: [
			en(
				wiki(
					'Yugoslav dinar',
					'The second revaluation took place on 1 January 1990, at a ratio of 10,000 to 1. During this period, the constituent republics began to leave the Socialist Federal Republic of Yugoslavia.'
				)
			),
			en(
				wiki(
					'Yugoslav dinar',
					'This was the last dinar that bore the coat of arms and the name of the "Socialist Federal Republic of Yugoslavia" in multiple languages.'
				)
			),
			en(
				read(
					'Curtis, G. E. (ed.) (1992). Yugoslavia: A Country Study. Washington: Library of Congress, p. 156',
					'https://archive.org/details/yugoslaviacountr00curt_0',
					[
						'After massive devaluations in the dinar in 1989, that currency was pegged to the West German deutsche mark and declared convertible in January 1990. Set at seven dinars to the deutsche mark, the dinar was to move parallel with the DM against other Western currencies. This provision allowed citizens as well as enterprises to convert dinars to Western currency upon demand.',
						'in the early stages of the reform, the "new" dinar proved more stable than most economists had expected.'
					]
				)
			)
		]
	},
	{
		id: 'YUR',
		excerpts: [
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					"In the Federal Republic of Yugoslavia, which consisted of the former Yugoslav republics of Serbia and Montenegro, a revaluation took place on 1 July 1992, at a ratio of 10 to 1. Hyperinflation in the country began during this currency's period of circulation."
				)
			),
			en(
				wiki('Yugoslav dinar in Serbia and Montenegro', [
					'The sanctions against the Federal Republic of Yugoslavia, instituted over the course of 1992, seriously impacted its economy. People started to use foreign hard currency, such as Deutsche Marks, to mitigate some of the problems of hyperinflation.'
				])
			),
			en(
				read(
					'Jelicic, Z. (19 July 1993). Abolition of Money. Vreme News Digest Agency, no. 95',
					'https://serbiandigest.libraries.rutgers.edu/95/abolition-money',
					[
						'If you look into Belgrade stores, you will find a wasteland; the only goods available are the ones which eluded the Government’s price control, but you will also see throngs of crazed shoppers trying to rid themselves of the dinar, since the value of the national currency now drops nearly eight percent a day.',
						'citizens, with average salaries amounting to 15 marks and people with even lower pensions, wait in banks for hours every day to withdraw minute doses of their earnings at a time.'
					]
				)
			)
		]
	},
	{
		id: 'X-YUG',
		excerpts: [
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					'Yugoslavia re-denominated the dinar for the fifth time on 1 January 1994, at a ratio of 1 billion (10⁹) to 1.'
				)
			),
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					'The 1994 dinar (ISO 4217 code: YUG) was the shortest-lived out of all incarnations of Yugoslav currency, as hyperinflation continued to intensify, and only one coin (1 dinar) was issued for it.'
				)
			),
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					'Towards the end of the 1994 dinar, the National Bank overprinted and reissued 10 million dinara banknotes from the 1992 dinar'
				)
			),
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					'On the day of the introduction of the novi dinar, the exchange rate of the previous dinar to the Deutsche Mark, and, hence, to the novi dinar, was approximately 1 DM or 13 million dinara. Despite not being pegged to the newest currency, the previous dinar did not fall further in value, remaining at about 12 million "1994" dinar to the novi dinar.'
				)
			)
		]
	},
	{
		id: 'YUM',
		excerpts: [
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					'On 24 January 1994, the novi dinar (nominative plural: novi dinari, Cyrillic script: нови динар, нови динари; genitive plural: novih dinara, Cyrillic: нових динара; novi means new) was introduced. This was not merely a revaluation of the dinar. Instead, the novi dinar was pegged at par to the Deutsche Mark.'
				)
			),
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					'In 2003, after the creation of Serbia and Montenegro, the dinar, by then only used in Serbia, was replaced by the Serbian dinar.'
				)
			),
			en(
				read(
					'Debusmann, B., “Belgrade’s New Hero: Economist Avramovic”, The Moscow Times, 24 March 1994',
					'https://www.themoscowtimes.com/archive/belgrades-new-hero-economist-avramovic',
					[
						'The expected rush failed to materialize, partly because the first new banknotes were issued to pensioners, a group not given to currency speculation, who also received an increase in their payments.',
						'A Belgrade housewife had another explanation: "I think the superdinar works because people want to believe in it. Yes, we used the German mark as our real currency but no one liked doing that. It\'s a matter of pride."'
					]
				)
			)
		]
	},
	{
		id: 'X-BCF',
		excerpts: [
			en(
				wiki(
					'Congolese franc',
					"Currency denominated in centimes and francs (called frank in Dutch) was first introduced in 1887 for use in the Congo Free State (1885–1908). After the Free State's annexation by Belgium, the currency continued in the Belgian Congo. The francs were equal in value to the Belgian franc. From 1916, the Congolese franc also circulated in Ruanda-Urundi (present day Rwanda and Burundi) and, from 1952, the currency was issued jointly in the names of the Belgian Congo and Ruanda-Urundi."
				)
			),
			en(
				wiki(
					'Congolese franc',
					'A decree in 1911 authorised the private Bank of the Belgian Congo (Banque du Congo Belge, BCB) to issue banknotes for the Belgian Congo payable to the bearer. They could be converted into the gold or silver currency of the Latin Union or into foreign currencies at the prevailing gold exchange rate. Convertibility was suspended during World War I and was only restored in 1927. Although the Congolese franc had appreciated during the conflict, it was restored to parity with the Belgian franc in 1919.'
				)
			),
			en(
				wiki(
					'Congolese franc',
					"The franc remained Congo's currency after independence in 1960. Afterwards, its value relative to the Belgian franc fell. In 1967, when the zaire was introduced, at a rate of 1 zaïre = 1,000 francs."
				)
			)
		]
	},
	{
		id: 'MNT',
		excerpts: [
			en(
				read(
					'Forbáth, L. (1936). The New Mongolia, as related by J. Geleta. London, pp. 218 and 235',
					'https://archive.org/details/TheNewMongolia',
					[
						'The Chinese dollar went out in 1925, when Parliament sanctioned the establishment of the Mongolian Bank of Trade and Industry',
						'The Government at first found it extremely difficult to persuade the population to accept the gold standard, as the Mongolians were used to silver as currency and knew gold purely as merchandise.',
						'Loads of silver had to be carried for thousands of miles by camel or bullock caravan, so that bargains of any importance took many weeks to complete.',
						'The Mongolian’s standard of value is still, in spite of the introduction of a stabilised national currency, the sheep, bullock or horse, and when he makes a profit on a transaction his concern is not with the number of tugriks he has made but with the number of animals he can buy with the proceeds of the deal.'
					]
				)
			),
			en(
				wiki(
					'Mongolian tögrög',
					'The tögrög was introduced on December 9, 1925, at a value equal to one Soviet ruble, where one ruble or tögrög was equal to 18 grams (0.58 ozt) of silver. It replaced the Mongolian dollar and other currencies and became the sole legal currency on April 1, 1928.'
				)
			),
			en(
				wiki(
					'Mongolian tögrög',
					'In 2010, the tögrög  rose 15% against the US dollar, due to the growth of the mining industry in Mongolia. However, its exchange rate eroded by 24% from early 2013 to June 2014 due to falling foreign investment and mining revenue.'
				)
			)
		]
	},
	{
		id: 'PYG',
		excerpts: [
			es(
				book('py-regimen-1943', 15, [
					'La única objeción real a un tipo de uno a 100 es el peligro de que durante el período transitorio que seguirá inmediatamente a la reforma, el público paraguayo, que está acostumbrado ahora a calcular precios y salarios en miles de pesos, se encuentre en cierto modo desorientado por el cambio a una unidad más fuerte.',
					'El nombre de Guaraní deriva del origen racial de la nación paraguaya.'
				])
			),
			en(
				wiki(
					'Paraguayan guaraní',
					'The law creating the guaraní was passed on 5 October 1943, and replaced the peso fuerte at a rate of ₲1 = 100 pesos fuertes. Guaraníes were first issued in 1944. Between 1960 and 1985, the guaraní was pegged to the United States dollar at ₲126 = US$1.'
				)
			),
			en(
				wiki(
					'Paraguayan guaraní',
					'In 2011, plans were released under which the Paraguayan guaraní would be revalued as the Nuevo guaraní ("New guaraní") (PYN) at the rate of 1,000:1.'
				)
			),
			en(
				wiki(
					'Paraguayan guaraní',
					'However, due to possible confusion and problems with the projects, it is currently suspended.'
				)
			)
		]
	},
	{
		id: 'BAM',
		excerpts: [
			en(
				doc(
					'enwiki-bam',
					'The convertible mark was established by the 1995 Dayton Agreement. It replaced the Bosnia and Herzegovina dinar, Croatian kuna and Yugoslav novi dinar as the single currency of Bosnia and Herzegovina in 1998. Mark refers to the Deutsche Mark, the currency to which it was pegged at par.'
				)
			),
			en(
				doc('enwiki-bam', [
					'The three official languages of Bosnia and Herzegovina, Bosnian, Serbian and Croatian, have adopted the German nouns Mark and Pfennig as loanwords marka and pfenig.',
					'Most, however, consider the "pf" cluster in "pfenig" to be nigh unpronounceable, so the pronunciation was practically immediately reduced to "fenig", which eventually gave rise to the "fening" misspelling.',
					'The misspelling fening/фенинг has never been corrected, and it took such a hold that it was officially adopted and not recognised as incorrect.'
				])
			)
		]
	},
	{
		id: 'BWP',
		excerpts: [
			en(
				doc(
					'enwiki-botswana-pula',
					'The pula was introduced on 23 August 1976, subsequently known as "Pula Day", replacing the rand at par. One hundred days after the pula was introduced, the rand ceased to be legal tender in Botswana.'
				)
			),
			en(
				doc(
					'enwiki-botswana-pula',
					"At its introduction, the pula was pegged to the US dollar. In January 1979, the pula was changed to a floating, unpegged currency. Since June 1980, it has been pegged to a basket of currencies that reflects the country's trading patterns, comprising the South African rand and the International Monetary Fund's special drawing rights."
				)
			),
			en(
				read(
					'Hudson, D. (2018). “My Recollections of the Introduction of Botswana’s Pula Currency on 23 August 1976”. Botswana Notes and Records 50, p. 310',
					'https://journals.ub.bw/index.php/bnr/article/view/1402/900',
					[
						'A very elderly resident went to his bank in Lobatse and asked if they would accept his Cape Colony bank notes, which had ceased to be legal tender upon the creation of the Union of South Africa in 1910. He had held this money for 66 years, as part of his life savings, without earning any interest on it.'
					]
				)
			),
			en(
				read(
					'Hudson, D. (2018). “My Recollections of the Introduction of Botswana’s Pula Currency on 23 August 1976”. Botswana Notes and Records 50, p. 312',
					'https://journals.ub.bw/index.php/bnr/article/view/1402/900',
					[
						'Part of Phopi’s brief was to explain the need to burn soiled bank notes. At the end of Phopi’s talk, he asked the students if they had any questions. A girl put her hand up.',
						'Instead of going through the above elaborate and time consuming procedure, why didn’t the BoB simply give the soiled bank notes to the poor?'
					]
				)
			)
		]
	},
	{
		id: 'ALL',
		excerpts: [
			en(
				wiki(
					'Albanian lek',
					'In 1965, a confiscatory monetary reform was carried out at a rate of 10:1.'
				)
			),
			en(
				wiki(
					'Albanian lek',
					"In 1965, notes (dated 1964) were introduced by the Banka e Shtetit Shqiptar in denominations of 1 Lek, 3 Lek, 5 Lek, 10 Lek, 25 Lek, 50 Lek and 100 Lek. A second series of notes was issued in 1976 when the country changed its name to the People's Socialist Republic."
				)
			)
		]
	},
	{
		id: 'AOA',
		excerpts: [
			en(
				wiki(
					'Angolan kwanza',
					'In 1999, a second currency was introduced simply called the kwanza. It replaced the kwanza reajustado at a rate of 1,000,000 to 1. Unlike the first kwanza, this currency is subdivided into 100 cêntimos. The introduction of this currency saw the reintroduction of coins. Although it suffered early on from high inflation, its value became stable until 2016, when the currency started devaluing again. The currency suffered a devaluation of nearly 40% against the US dollar between May and June 2023 to a record low of 825 kwanzas to the US dollar.'
				)
			)
		]
	},
	{
		id: 'AOK',
		excerpts: [
			en(
				wiki(
					'Angolan kwanza',
					"The kwanza was introduced following Angolan independence. It replaced the escudo at par, which was then subdivided into 100 lwei. The 1977 kwanza's ISO 4217 code was AOK. Following a change in currency, a confiscation took place. Individuals could convert only up to 200,000 escudos for kwanzas, and corporations could convert only up to 1,500,000 escudos."
				)
			),
			en(
				wiki(
					'Angolan kwanza',
					'On 8 January 1977, banknotes dated 11 DE NOVEMBRO DE 1975 were introduced by the Banco Nacional de Angola (National Bank of Angola) in denominations of 20, 50, 100, 500, and 1000 kwanzas. The 20 kwanza note was replaced by a coin in 1978.'
				)
			)
		]
	},
	{
		id: 'BGM',
		excerpts: [
			en(
				wiki(
					'Bulgarian lev',
					'In 1952, following wartime inflation, a new lev replaced the original lev at a rate of 1 "new" lev = 100 "old" leva. However the rate for banking accounts was different, ranging from 100:3 to 200:1. Prices for goods were replaced at a rate of 25:1. The new lev was pegged to the U.S. dollar at a rate of 6.8 leva = 1 dollar'
				)
			),
			en(
				book('csii-2023', 241, [
					'it seized wealth from the few remaining private enterprises and the richer households.',
					'For individuals’ cash, the ratio of 100:1 was used. For personal bank deposits, the conversion rates followed a steep scale and effectively played the role of progressive taxation.',
					'A rough estimate shows that the quantity of money dropped abruptly (by approximately 50%) within a week in May 1952.'
				])
			)
		]
	},
	{
		id: 'BMD',
		excerpts: [
			en(
				wiki(
					'Bermudian dollar',
					'The pound sterling remained the official currency of Bermuda until 1970, though the Government of Bermuda did issue its own pound banknotes. With US and Canadian coins regularly appearing in circulation in Bermuda and the possibility of the devaluation of the pound sterling, Bermuda was compelled to adopt its own decimal currency. On 6 February 1970, Bermuda introduced a new decimal currency in the form of a dollar. The nascent Bermudian dollars circulated in conjunction with the new British decimal coinage a year before it was introduced in the United Kingdom. By adopting decimalisation early, Bermuda was also able to place orders for the coinage from the Royal Mint before other Commonwealth countries seeking to decimalise could. The link between the Bermudian dollar and the pound sterling was not broken until 31 July 1972, which allowed Bermuda to align to a one-to-one exchange rate with the US dollar. The decision for Bermuda to peg its dollar to the US dollar added convenience for the multitude of American tourists and businesses upon whom Bermuda largely relied.'
				)
			)
		]
	},
	{
		id: 'BOL',
		excerpts: [
			en(
				wiki(
					'Boliviano (1864–1963)',
					'The first boliviano was introduced in 1864. It was equivalent to eight soles or half a scudo in the former currency. Initially, it was subdivided into 100 centécimos but this was altered to centavos in 1870. The name bolivar was used for an amount of ten bolivianos.'
				)
			),
			en(
				wiki(
					'Boliviano (1864–1963)',
					'In 1873, the first boliviano banknotes were issued by the Banco Nacional de Bolivia in denominations of 1, 5, 10, 20, 50 and 100 bolivianos. 20 and 40 centavo notes were added in 1875. Notes were also issued by the Banco Agricola, the Banco de Bolivia y Londres, the Banco del Comercio, the Banco Francisco Argandoña, the Banco Industrial de La Paz (later the Banco Industrial), the Banco Mercatil and the Banco Potosi, with denominations of 1, 5, 10, 20, 50 and 100 bolivianos. The last issue of these private banks was made in 1911.'
				)
			),
			en(
				wiki(
					'Boliviano (1864–1963)',
					'In 1940, multiple exchange rates to the U.S. dollar were established (40 and 55 bolivianos = 1 dollar). However, the boliviano continued to fall in value. In 1963, it was replaced by the peso boliviano (ISO 4217: BOP) at a rate of one thousand to one.'
				)
			)
		]
	},
	{
		id: 'BUK',
		excerpts: [
			en(
				wiki(
					'Myanmar kyat',
					'The present kyat was introduced on 1 July 1952. It replaced the rupee at par. Decimalisation also took place, with the kyat subdivided into 100 pyas.'
				)
			),
			en(
				wiki('Myanmar kyat', [
					'The Ks. 50/- and Ks. 100/- notes were demonetised on 15 May 1964. This was the first of several demonetisations, ostensibly carried out with the aim of fighting black marketeering.'
				])
			),
			en(
				wiki('Myanmar kyat', [
					"On 10 November 1985, Ks. 75/- notes were introduced, the odd denomination possibly chosen because of dictator general Ne Win's predilection for numerology; the Ks. 75/- note was supposedly introduced to commemorate his 75th birthday.",
					"Only two years later, on 5 September 1987, the government demonetised the Ks. 25/-, Ks. 35/-, and Ks. 75/- notes without warning or compensation, rendering some 75% of the country's currency worthless and eliminating the savings of millions of Burmese people. On 22 September 1987, banknotes for Ks. 45/- and Ks. 90/- were introduced, both of which incorporated Ne Win's favourite number, nine. The resulting economic disturbances led to serious riots and eventually a coup d'état in 1988 by General Saw Maung."
				])
			)
		]
	},
	{
		id: 'CNY',
		excerpts: [
			en(
				wiki(
					'Renminbi',
					"The renminbi was introduced by the People's Bank of China in December 1948, about a year before the establishment of the People's Republic of China. It was issued only in paper form at first, and replaced the various currencies circulating in the areas controlled by the Communists. One of the first tasks of the new government was to end the hyperinflation that had plagued China in the final years of the Kuomintang (KMT) era. That achieved, a revaluation occurred in 1955 at the rate of 1 new yuan = 10,000 old yuan."
				)
			),
			en(
				wiki(
					'Renminbi',
					'In 1953, aluminium ¥0.01, ¥0.02, and ¥0.05 coins began being struck for circulation, and were first introduced in 1955. These depict the national emblem on the obverse (front) and the name and denomination framed by wheat stalks on the reverse (back). In 1980, brass ¥0.1, ¥0.2, and ¥0.5 and cupro-nickel ¥1 coins were added, although the ¥0.1 and ¥0.2 were only produced until 1981, with the last ¥0.5 and ¥1 issued in 1985. All jiǎo coins depicted similar designs to the fēn coins while the yuán depicted the Great Wall of China.'
				)
			)
		]
	},
	{
		id: 'CRC',
		excerpts: [
			en(
				wiki(
					'Costa Rican colón',
					'The colón was introduced in 1896, replacing the peso at par. The colón is divided into 100 céntimos, although, between 1917 and 1919, coins were issued using the name centavo for the 1/100 subunit of the colón. Colones were issued by a variety of banks in the first half of the twentieth century, but since 1951 have been produced solely by the Central Bank of Costa Rica. The currency was subject to a crawling peg against the United States dollar from 2006 to 2015, but has been floating within a band allowed by the Costa Rican central bank since then.'
				)
			),
			en(
				wiki(
					'Costa Rican colón',
					'Because the colón replaced the peso at par, there was no immediate need for new coins in 1896. In 1897, gold 2, 5, 10 and 20 colones were  issued, followed by silver 50 centimos, and followed by cupro-nickel 2 centimos in 1903 and silver 5 and 10 centimos in 1905. The 5 and 10 centimos bore the initials G.C.R., indicating that they were issues of the government.'
				)
			)
		]
	},
	{
		id: 'X-RSM',
		excerpts: [
			en(
				read(
					'National Bank of Serbia, “History of money in Serbia”',
					'https://nbs.rs/en/novac-i-placanja/numizmatika_str/istorijat-novca/',
					'The “Serbian dinar” was mentioned for the first time in documents from late 1214, at the time of Stefan the First-Crowned, though the first Serbian ruler who minted own coins is considered King Radoslav (1227–1234).'
				)
			),
			en(
				read(
					'National Bank of Serbia, “History of money in Serbia”',
					'https://nbs.rs/en/novac-i-placanja/numizmatika_str/istorijat-novca/',
					'Those were silver and copper coins, modelled upon those minted by contemporary Byzantine emperors.'
				)
			),
			// The document of 1214 counts in perpers, not dinars.
			en(
				read(
					'Serbian coins, “Medieval Serbian coins” (2010)',
					'https://serbiancoins.blogspot.com/2010/11/medieval-serbian-coins-period-of.html',
					'The earliest written record of a Serbian unit currency dates from the time of Stefan the First-crowned (1196-1228). A document dated 1214 mentions payment of 140 Slavonian perperi of Dubrovnik weight'
				)
			),
			{
				lang: 'la',
				cite: read(
					'Smičiklas, T., ed. (1905). Codex diplomaticus regni Croatiae, Dalmatiae et Slavoniae, vol. III. Zagreb, no. 120, p. 137 (read on the page image; the copy’s date reads 1215, but its indiction is that of December 1214)',
					'https://archive.org/details/codex-diplomaticus-vi-1908.',
					'In nomine domini dei et saluatoris nostri Jesu Christi anno dominice incarnationis millesimo ducentesimo quinto decimo, indictione tertia, quinto die astante mense decembris, Dirachii, manifestum facio ego quidem Georgius filius Theodori de Petronia Ragusiis(!) ciuis, quia recepi cum meis heredibus a te namque domino Petro de Bogdano conciue meo et tuis heredibus tantum de tua pecunia, quod tibi redere debeo deinceps in antea usque ad primum dominice resurectionis festum yperperos Schlavinie(!) ad pondus Ragusii centum quadraginta'
				)
			}
		]
	},
	{
		id: 'DJF',
		excerpts: [
			en(
				wiki(
					'Djiboutian franc',
					'In 1948, the first coins were issued specifically for use in Djibouti, in the name of the "Côte Française des Somalis". In 1949, an independent Djiboutian franc came into being when the local currency was pegged to the US dollar at a rate of 214.392 francs = 1 dollar. This was the value which the French franc had under the Bretton Woods system until a few months before. Consequently, Djiboutian currency appreciated relative to the French franc, and the Djiboutian economy was not affected by the further devaluations of the French franc.'
				)
			)
		]
	},
	{
		id: 'GWE',
		excerpts: [
			en(
				wiki(
					'Portuguese Guinean escudo',
					'In 1914, notes were issued by the Banco Nacional Ultramarino in denominations of 10, 20 and 50 centavos. In 1921, larger denominations, from 1 escudo up to 100 escudos, were introduced. 500 escudos notes were first issued in 1945, with 1000 escudos notes introduced in 1964.'
				)
			),
			pt(
				read(
					'Carvalho, N. F. (2013). “Dois nativos nas emissões do BNU”. Lisbon: Gabinete do Património Histórico da Caixa Geral de Depósitos (Barreto, born in the colony, governed it for Portugal in the 1800s; the bank links the choice to the dictatorship’s claim that Portugal was one country “from Minho to Timor”)',
					'https://www.cgd.pt/Institucional/Patrimonio-Historico-CGD/Estudos/Pages/Dois-nativos-nas-emissoes-do-BNU.aspx',
					[
						'outras das premissas do Estado Novo também se transcreveu numa alternativa para efígies que o BNU escolheu para duas das suas emissões: a defesa de um “Portugal uno do Minho a Timor”.',
						'nas efígies das notas do BNU constavam regra geral portugueses. No entanto, existiram duas emissões que foram as únicas a representar um autóctone da ex-colónia onde essas notas circularam. Foram essas, a emissão Honório Barreto que foi lançada em 1964 na então Guiné Portuguesa; e a emissão Régulo D. Aleixo colocada a circular no então Timor Português também em 1964.'
					]
				)
			),
			en(
				doc('symes-guinea-bissau', [
					'The new Guinean peso was exchanged at par with the escudo. At the time of the exchange it was estimated that there were 340 million escudos circulating in Guinea-Bissau, of which more than 300 million were in bank notes. The coins remained unchanged and continued to be legal tender.'
				])
			)
		]
	},
	{
		id: 'KGS',
		excerpts: [
			en(
				wiki(
					'Kyrgyz som',
					'During the first half of 1992, a monetary union with 15 independent states all using the rouble existed. Since it was clear that the situation would not last, each of them was using its position as "free-riders" to issue huge amounts of money in the form of credit. As a result, some countries were issuing coupons in order to "protect" their markets from buyers from other states. The Russian central bank responded in July 1992 by setting up restrictions to the flow of credit between Russia and other states. The final collapse of the rouble zone began when Russia pulled out with the exchange of banknotes by the Central Bank of Russia on Russian territory at the end of July 1993.'
				)
			),
			en(
				wiki(
					'Kyrgyz som',
					'The Kyrgyz som was introduced on 10 May 1993, replacing the Russian ruble which itself replaced the Soviet ruble at a rate of 1 som = RUR 200. Initially only banknotes were issued, coins were not introduced until 2008.'
				)
			)
		]
	},
	{
		id: 'KMF',
		excerpts: [
			en(
				wiki(
					'Comorian franc',
					"In 1964, coins were introduced specifically for use in the Comoros, replacing the Madagascar coins previously in use. Aluminium 1 FC, 2 FC, and 5 FC and aluminium-bronze 10 FC and 20 FC coins were issued. In 1975, nickel 50 francs were introduced, followed by nickel 100 FC in 1977 and nickel 25 FC in 1981. Nickel-plated-steel replaced nickel after 1990. The Institut d'Émission des Comores issued coins between 1975 and 1977, whilst the Central Bank has issued coins since 1981."
				)
			),
			en(
				wiki(
					'Comorian franc',
					'Until 1975, only French appeared on Comorian coins. Since then, Comorian has also been used.'
				)
			)
		]
	},
	{
		id: 'KRH',
		excerpts: [
			en(
				wiki(
					'South Korean hwan',
					'Due to the devaluation of the first South Korean won (from 15 won to the U.S. dollar in 1945 to 6000 won to the dollar in 1953), the hwan was introduced in 1953 at the rate of 1 hwan = 100 won. The hwan was nominally subdivided into 100 jeon but the lowest denomination issued was 1 hwan. The hwan also suffered from inflation and a series of devaluations occurred.'
				)
			),
			en(
				wiki(
					'South Korean hwan',
					'In 1962, the second South Korean won was reintroduced at a rate of 1 won = 10 hwan, after which inflation finally slowed down.'
				)
			),
			en(
				wiki(
					'South Korean hwan',
					'The 10 and 50 hwan coins continued to circulate until March 22, 1975, accepted as if it were 1 and 5 won coins, respectively. The 100 hwan coins were withdrawn on June 10, 1962.'
				)
			)
		]
	},
	{
		id: 'KRO',
		excerpts: [
			en(
				wiki(
					'South Korean won (1945–1953)',
					'At the time of its introduction in 1945 the won was pegged to the Japanese yen at a rate of 1 won = 1 yen. In October of the same year the anchor currency was changed to the US dollar at a rate of 15 won = 1 dollar. Toward the end of the Korean War the won was devalued at 6000 won = 1 dollar. Following that the hwan was introduced as the new currency at a rate of 1 hwan = 100 won.'
				)
			),
			en(
				wiki(
					'South Korean won (1945–1953)',
					'No coins were issued by South Korea during this period; however, Japanese 1 sen coins continued to be used for small transactions until February 1953. South Korea would eventually introduce its first coins for circulation in 1959.'
				)
			)
		]
	},
	{
		id: 'LUF',
		excerpts: [
			en(LUXEMBOURG_1940),
			en(
				wiki(
					'Luxembourg franc',
					'Belgian francs were legal tender in Luxembourg, and Luxembourg francs were legal tender in Belgium. Nevertheless, payments in Luxembourg banknotes were commonly refused by shopkeepers in Belgium, either through ignorance or from fear that their other customers would refuse the banknotes (again, either through ignorance or from fear of being denied payment with it later), forcing them to go through the hassle of a trip to their bank to redeem the value of the banknote.'
				)
			)
		]
	},
	{
		id: 'MCF',
		excerpts: [
			en(
				wiki(
					'Monégasque franc',
					'When the franc was revalued in 1960, Monaco issued nickel 1 franc and silver 5 franc coins. In 1962, aluminium-bronze 10, 20, and 50 centime coins were added, followed by nickel 1⁄2 franc coins in 1965, nickel-clad cupronickel 5 francs in 1971, nickel-brass 10 francs in 1974, stainless steel 1 centime and aluminium-bronze 5 centimes in 1976, bi-metallic 10 francs in 1989, and tri-metallic 20 francs 1992, respectively. All of these coins matched the sizes and compositions of corresponding French coins.'
				)
			),
			fr(
				read(
					'EUR-Lex, “Accords sur les relations monétaires (Monaco, Saint-Marin, le Vatican, Andorre)”',
					'https://eur-lex.europa.eu/FR/legal-content/summary/agreements-on-monetary-relations-monaco-san-marino-the-vatican-and-andorra.html',
					[
						'les billets et pièces émis par la France avaient, avant l’euro, cours légal dans la Principauté. Les pièces frappées par la Principauté de Monaco avaient cours légal dans la Principauté uniquement.'
					]
				)
			)
		]
	},
	{
		id: 'MGF',
		excerpts: [
			en(
				wiki(
					'Malagasy franc',
					"After independence from France, the privilege to issue banknotes was transferred to the Institut d'Émission Malgache on 31 December 1961. The CFA franc was replaced by the Malagasy franc on 1 July 1963. It was pegged to the French franc with the same value as the CFA franc (1 FRF = 50 MGF), guaranteed by the French treasury. Denominations were given both in francs and ariary, with 5 francs = 1 ariary. Madagascar left the CFA franc zone in 1972 and the Malagasy franc was declared inconvertible. Banknotes were issued by the Institut d'Émission Malgache until 1974 when the Banque Centrale de Madagascar (Central Bank of Madagascar) took over that function."
				)
			)
		]
	},
	{
		id: 'MTP',
		excerpts: [
			en(
				wiki(
					'Maltese lira',
					'Emergency issues between 1914 and 1918 were in denominations of 5 and 10 shillings, ₤1, ₤5 and ₤10. In 1940, notes dated 13 September 1939 in denominations of 2/6, 5/–, 10/– and ₤1 were issued, followed late in the year by a provisional 1/– note overprinted on old 2/– notes dated 20 November 1918. Note production continued after the Second World War in denominations of 10/- and ₤1, with ₤5 notes reintroduced between 1961 and 1963.'
				)
			),
			en(
				wiki(
					'Maltese lira',
					'After the Central Bank of Malta was established by the Central Bank Act of 1967 and began operating on April 17, 1968, the issuing body named on the banknotes switched from "Government of Malta" to "Central Bank of Malta." While the designs of the notes remained unchanged, the colors were changed. The Central Bank refers to this series as the "CBM first series". The CBM second series began with the introduction of lira-denominated notes on January 15, 1973.'
				)
			)
		]
	},
	{
		id: 'MUR',
		excerpts: [
			en(
				CHALMERS(367, [
					'Gold began to flow in from Australia',
					'the rising price of sugar brought gold and silver coins from England.',
					'With abundance of sterling coins, the rupee was driven from the island, the almost exclusive medium of trade, other than the local notes, consisting of British and Australian coins.',
					'By 1866 gold bore a premium of 4 to 5 per cent., and once again rupees flowed in, passing, as before, as the equivalent of a florin.'
				])
			),
			en(
				CHALMERS(368, [
					'By Order in Council and Proclamation',
					'of 12th August 1876, all previous Orders in Council and Proclamations were revoked, and the Indian rupee',
					'was established as the only legal tender of payment in Mauritius and its Dependencies.',
					'It will be observed that the convenient decimal system of Mauritius was an inheritance from the days of French rule, the cent being the lineal descendant of the sou of account.'
				])
			),
			en(
				wiki(
					'Mauritian rupee',
					'In 1877, coins for 1, 2, 5, 10 and 20 cents were introduced, with the lower three denominations in copper and the higher two in silver. Coin production ceased in 1899 and did not recommence until 1911, with silver coins not produced again until 1934, when Re. 1⁄4, Re. 1⁄2 and Re. 1/- coins were introduced. In 1947, cupro-nickel 10 cents were introduced, with cupro-nickel replacing silver in 1950.'
				)
			)
		]
	},
	{
		id: 'NIO',
		excerpts: [
			en(
				wiki(
					'Nicaraguan córdoba',
					'In 1991, notes were introduced for 1, 5, 10, and 25 centavos, 1⁄2, 1, 5, 10, 20, 50, and 100 córdobas. The notes below 1 córdoba were replaced by coins in 1994, with 5 córdobas notes also being replaced in 1997. 500 córdobas notes were introduced in 2002.'
				)
			),
			en(
				wiki(
					'Nicaraguan córdoba',
					'In 1991, the Central Bank of Nicaragua established a crawling peg scheme in accordance with FMI exchange rate policies with a 12% annual rate of devaluation; "as of 2014", this scheme continued to devalue the córdoba against the United States dollar by 5% per annum and decrease further at 3% per annum, subsequently. Since January 2024 the Nicaraguan Central Bank has maintained a fixed exchange rate of 36.6243 córdobas to one US dollar.'
				)
			)
		]
	},
	{
		id: 'QAR',
		excerpts: [
			en(
				wiki(
					'Qatari riyal',
					'On September 18, 1966, the Qatar & Dubai Currency Board introduced notes for 1, 5, 10, 25, 50, and 100 riyals. These were replaced on 19 May 1973 by notes of the Qatar Monetary Agency in denominations of 1, 5, 10, 100, and 500 riyals; a 50 riyal note was issued in 1976. The Qatar Central Bank was established by decree 15 on 5 August 1973. All coins and notes issued by the Qatar Monetary Agency became the property of the bank but continued to circulate for several years. In 2003, the Fourth Series was issued and on September 26, 2007, the revised of 100 and 500 riyal was issued, follow the revised of the 1, 5, 10, 50 on September 15, 2008. On December 13, 2020, the Qatar Central Bank issued its fifth series of banknotes for circulation. Included in this series is the 200 riyal banknote. The front side of the notes share a common design based on traditional geometric patterns, the Flag of Qatar, Qatari flora and a gate representing historic Qatari architecture. The fifth series was revised since 2025 to improve the banknotes, starting from the 1 riyal banknote on July 2, 2025.'
				)
			)
		]
	},
	{
		id: 'SHP',
		excerpts: [
			en(
				book('chalmers-1893', 221, [
					'All evidence goes to show that, at least in the seventeenth century, the common coin in circulation was the dominant coin of the day, the " Piece of Eight " (or Spanish Dollar), current at 6',
					'fines for non-attendance at the council were expressed in dollars',
					'in 1679 other penalties were similarly imposed in dollars (4 dollars "for picking lemons," and 2 dollars for throwing rocks into the valleys)'
				])
			),
			en(
				book('chalmers-1893', 227, [
					'There are no banks or paper currency ; and the bulk of the gold has accumulated in the local Treasury Chest.',
					'This tends to encourage the visits of the whalers on whom the limited trade of the Island depends.',
					'No foreign coins are in circulation, except one or two American quarter-dollars, which pass as shillings.'
				])
			),
			en(
				wiki(
					'Saint Helena pound',
					'The next issue of notes occurred sometime after 1917. It was produced by the St Helena Currency Board in denominations of 5/-, 20/- and 40/-.'
				)
			)
		]
	},
	{
		id: 'SOS',
		excerpts: [
			en(
				wiki(
					'Somali shilling',
					'The shilling has been the currency of parts of Somalia since 1921, when the East African shilling was introduced to the former British Somaliland protectorate. Following the 1960 independence and unification of the former territories of British Somaliland and Italian Somaliland, their respective currencies, the East African shilling and somalo (which were equal in value) were replaced at par in 1962 by the Somali shilling. Names used for its denominations were cent (singular: centesimo; plural: centesimi) and سنت (plural: سنتيمات), along with shilling (singular: scellino; plural: scellini).'
				)
			)
		]
	},
	{
		id: 'STN',
		excerpts: [
			en(
				wiki(
					'São Tomé and Príncipe dobra',
					"On 25 August 2017, the Central Bank of São Tomé and Príncipe (Banco Central de São Tomé e Príncipe) announced a redenomination of the dobra, in commemoration of the Central Bank's 25th anniversary, with 1 new dobra equal to 1,000 of the previous dobras. Six banknotes (in denominations of 5, 10, 20, 50, 100 and 200 new dobras, with the two lower denominations printed in polymer) and five coins (in denominations of 10, 20 and 50 cêntimos and 1 and 2 new dobras) were issued on January 1, 2018. The old and new series of notes circulated concurrently until 30 June 2018, after which they were exchangeable or depositable in commercial banks until 31 December 2018 and at the Central Bank until 31 December 2019."
				)
			)
		]
	},
	{
		id: 'TJS',
		excerpts: [
			en(
				wiki(
					'Tajikistani somoni',
					'The somoni was introduced on 30 October 2000, replacing the rouble, at the rate of SM 1 = 1,000 Rbls.. It is named after Ismail Samani.'
				)
			),
			en(
				wiki(
					'Tajikistani somoni',
					'One somoni is divided into 100 dirams. Diram banknotes were first introduced on 30 October 2000, and coins were later introduced in 2001 with the intention of creating a more efficient monetary system and gradually replacing the diram notes. This was also the first time circulating coins were used in Tajikistan since independence in 1991.'
				)
			),
			en(
				wiki(
					'Tajikistani somoni',
					'Banknotes of 1, 5, 20, and 50 dirams, SM 1, SM 5, SM 10, SM 20, SM 50, and SM 100 were printed in 1999 and issued in 2000. Along with a SM 3 note in 2010, inflationary pressure since the introduction of the somoni resulted in the issuing of SM 200 and SM 500 somoni notes that year. The SM 5, SM 10, SM 20, SM 50, and SM 100 somoni notes were reissued in 2013, bearing the year 1999. In 2021, the National Bank of Tajikistan issued a SM 100 banknote, similar to the original issue, but now featuring an image of the Navruz Palace on the back side of the note, replacing the image of the Presidential Palace on the previous issues of the denomination.'
				)
			)
		]
	},
	{
		id: 'TTD',
		excerpts: [
			en(
				wiki(
					'Trinidad and Tobago dollar',
					"The currency of the union was replaced by the modern Trinidad and Tobago dollar in 1964, two years after the nation's independence in 1962. The Trinidad and Tobago dollar was launched, and had become the sole currency by 1967."
				)
			),
			en(
				wiki(
					'Trinidad and Tobago dollar',
					'In 1964, Trinidad and Tobago introduced its own dollar. Between 1964 and 1968 the Trinidad and Tobago dollar was utilized in Grenada as legal tender until that country rejoined the common currency arrangements of the East Caribbean dollar. The Trinidad and Tobago dollar and the Eastern Caribbean dollar were the last two currencies in the world to retain the old rating of one pound equals four dollars and eighty cents, as per the gold sovereign to the Pieces of eight. Both of these currencies ended this relationship within a few weeks of each other in 1976.'
				)
			)
		]
	},
	{
		id: 'UGX',
		excerpts: [
			en(
				wiki(
					'Ugandan shilling',
					'The first Ugandan shilling (UGS) replaced the East African shilling in 1966 at par. Following high inflation, a new shilling (UGX) was introduced in 1987 worth 100 old shillings.'
				)
			),
			en(
				wiki(
					'Ugandan shilling',
					'In 1987, notes were introduced in the new currency in denominations of 5/=, 10/=, 20/=, 50/=, 100/= and 200/=. In 1991, 500/= and 1,000/= notes were added, followed by 5,000/= in 1993, 10,000/= in 1995, 20,000/= in 1999, 50,000/= in 2003 and 2,000/= in 2010. Banknotes currently in circulation are 1,000/=, 2,000/=, 5,000/=, 10,000/=, 20,000/= and 50,000/=. In 2005, the Bank of Uganda was considering whether to replace the low-value notes such as the 1,000/= with coins. The lower denomination notes take a battering in daily use, often being very dirty and sometimes disintegrating.'
				)
			)
		]
	},
	{
		id: 'UZS',
		excerpts: [
			en(
				wiki(
					'Uzbekistani sum',
					'On 1 July 1994, a second sum was introduced at a rate of 1 new sum = 1,000 old sum. This sum is subdivided into 100 tiyin.'
				)
			),
			en(
				wiki(
					'Uzbekistani sum',
					'In May 2018 the introduction of new coins valued 50, 100, 200 and 500 sum was announced. All previously issued banknotes and coins of those denominations were to be withdrawn from circulation by 1 July 2020. In December 2022, the Central Bank of the Republic of Uzbekistan introduced a 1,000 sum coin into circulation, notable as it is the first bi-metallic coin issued for circulation since the introduction of the Uzbek sum in 1994.'
				)
			),
			en(
				wiki(
					'Uzbekistani sum',
					'The second and current series, issued by the Central Bank of the Republic of Uzbekistan, was released in 1994 in denominations of 1, 3, 5, 10, 25, 50, and 100 sum. A 200 sum banknote was issued in 1997, the 500 sum in 1999, the 1,000 sum in 2001, the 5,000 sum in 2013, the 10,000 sum on 10 March 2017, the 50,000 sum on 22 August 2017 and the 100,000 sum on 25 February 2019. The latter four denominations feature inscriptions in Latin-based Uzbek as opposed to Uzbek Cyrillic in banknotes of 1 to 1,000 Uzbek sum. On 14 June 2021, the Central Bank of the Republic of Uzbekistan issued the 2,000 and 20,000 sum banknotes to help bridge the gap between 1,000 and 5,000 sum as well as 10,000 and 50,000 sum. On 18 June 2021, the Central Bank of the Republic of Uzbekistan issued new 5,000 and 10,000 sum banknotes, utilizing the design templates of the 2,000 and 20,000 sum banknotes. In that same year, the Central Bank of the Republic of Uzbekistan issued new 50,000 and 100,000 sum banknotes as part of a new series of banknotes first introduced with the 2,000 and 20,000 sum banknotes. An entirely new 200,000 sum banknote was issued on 15 July 2022.'
				)
			)
		]
	},
	{
		id: 'X-AFR',
		excerpts: [
			en(
				wiki(
					'Afghan rupee',
					'The rupee was put into circulation by Afghan Emperor Ahmad Shah Durrani in 1754. The rupee itself was first issued by Sher Shah Suri during his rule of Sur Empire in the sixteenth century; India and Pakistan still use their variant of the rupee since their independence in 1947.'
				)
			),
			en(
				wiki(
					'Afghan rupee',
					'Before 1891, silver rupees circulated with copper fulus or falus, and gold mohur. The three metals had no fixed exchange rate between them, with different regions issuing their own coins.'
				)
			),
			en(
				wiki(
					'Afghan rupee',
					'In 1891, a new currency was introduced, based on the Kabuli rupee and replacing both that and its Kandahari variant.'
				)
			),
			en(
				wiki(
					'Afghan rupee',
					'The Afghan rupee was replaced in 1923 by a new currency called the afghani.'
				)
			)
		]
	},
	{
		id: 'X-AOG',
		excerpts: [
			en(
				wiki(
					'Angolan angolar',
					'The angolar was introduced in 1928 to replace the escudo. Banknotes were exchanged at a rate of 1 angolar = 1.25 escudos. However, the exchange rate with the Portuguese escudo remained at par, indicating that the earlier Angolan banknotes were devalued as part of the reform, rather than the angolar actually having a new, higher value. Coins (all denominated in centavos and macutas) were unaffected by the reform. In 1958, the name of the currency was switched back to escudo after a period of time during which coins denominated in escudos had already begun to circulate.'
				)
			),
			en(
				wiki(
					'Angolan angolar',
					'In 1928, the Junta de Moeda introduced notes (dated 1926) in denominations of 1, 2+1⁄2, 5 and 10 angolares, whilst the Bank of Angola introduced 20, 50, 100 and 500 angolar notes dated 1927. In 1942, the Governo Geral took over the issuance of 1 and 2+1⁄2 angolar notes. 1000 angolar notes were added by the Bank of Angola in 1944, followed by 5 and 10 angolares in 1947.'
				)
			)
		]
	},
	{
		id: 'X-CNU',
		excerpts: [
			en(
				read(
					'Gamble, S. D. (1921). Peking: A Social Survey. New York: Doran, p. 215 (read on the page image)',
					'https://archive.org/details/pekingsocialsurv00gamb',
					[
						'Several kinds of silver dollars are in circulation in Peking and it is not unusual in looking through a package of dollars to find four, five, six or even seven different kinds. The Pei Yang and the Yuan Shih K’ai dollars are the most common.',
						'Money changers can be found on almost every corner, for small change is heavy and bulky but one must always be supplied. The ordinary ricksha man or small merchant is unable to change any but small coins and it usually saves trouble to give them the exact change.'
					]
				)
			),
			en(
				wiki(
					'Yuan (currency)',
					'In the aftermath of the Second World War and during the civil war which followed, Nationalist China suffered from hyperinflation, leading to the introduction of a new currency in 1948, the gold yuan. In the 1940s, larger denominations of notes appeared due to the high inflation. 500 yuan notes were introduced in 1941, followed by 1,000 and 2,000 yuan in 1942, 2,500 and 5,000 yuan in 1945 and 10,000 yuan in 1947.'
				)
			)
		]
	},
	{
		id: 'X-DES',
		excerpts: [
			en(
				wiki(
					'South German gulden',
					'As of 1690 the Gulden used in Southern Germany and the Austrian Empire adhered to the Leipzig standard, with the Gulden worth 1⁄18 a Cologne Mark of fine silver or 1⁄2 the Reichsthaler specie coin, or 12.992 g per Gulden. Below is a history (in terms of grams of silver) of the standards of the South German Gulden from 1690 until the gold standard was introduced in 1873. A comparison with the higher-valued Austro-Hungarian gulden is also included. The course of value of the Gulden before 1618 is found under Reichsthaler.'
				)
			)
		]
	},
	{
		id: 'X-DET',
		excerpts: [
			en(
				wiki(
					'Vereinsthaler',
					"The Hanseatic city-states of Bremen, Hamburg and Lübeck had not joined the Dresden Coinage Convention of 1838 and also stayed out of the Vienna Monetary Treaty of 1857, a choice usually put down to trade ties that reached well beyond Germany's borders; as a result, Hamburg, Bremen and Lübeck never minted Vereinsthalers of their own. Even so, the 1873 Coinage Act required German one- and two-thaler coins to be accepted throughout the empire at three marks per thaler until they were formally withdrawn, which allowed Vereinsthalers to continue circulating in Bremen, Hamburg and Lübeck after unification even though none of the three cities had ever belonged to the monetary union that issued them."
				)
			),
			en(
				wiki(
					'Vereinsthaler',
					'Following German unification in 1871, the Goldmark was introduced in 1873 at a rate of 3 marks = 1 Vereinsthaler. Consequently, the new 10 pfennig coins were equivalent to the old Groschen of northern Germany, and "Groschen" became a nickname for the denomination.'
				)
			)
		]
	},
	{
		id: 'X-DKR',
		excerpts: [
			en(
				wiki(
					'Danish rigsdaler',
					'Following the Danish state bankruptcy of 1813, Denmark dropped out of the currency system above, in favor of a new rigsbankdaler reduced to 1⁄2 a Rigsdaler specie. The new rigsbankdaler was exchanged for 6 rigsdaler courant in banknotes which were severely devalued during the Napoleonic Wars. 96 skilling made one rigsbankdaler and 192 skilling made one Rigsdaler specie of 25.28 g fine silver.'
				)
			),
			en(
				wiki(
					'Danish rigsdaler',
					'Between 1813 and 1815, copper coins bearing the legend "rigsbanktegn" ("rigsbank token") were issued in denominations of 2, 3, 4, 6, 12 and 16 skilling. From 1818, 1, 2 and 32 rigsbank skilling coins were issued, with 1 rigsdaler species from 1820. From 1826, gold coins were issued denominated in "Frederiks d\'Or" or "Christians d\'Or" (depending on the name of the ruling king). The "d\'or" was nominally worth 10 rigsdaler, although the currency was on a silver standard. In 1838, 1⁄2 rigsbank skilling coins were introduced.'
				)
			)
		]
	},
	{
		id: 'X-GTP',
		excerpts: [
			en(
				wiki(
					'Guatemalan peso',
					"The peso replaced the real, with 1 peso = 8 reales. In 1869, the centavo was introduced, worth one hundredth of a peso, but the real continued to be produced until 1912, when Guatemala fully decimalized. In 1870, the peso was pegged to the French franc at a rate of 1 peso = 5 francs. However, convertibility was suspended in 1895, and as more pesos were issued as fiat money, the peso's value fell considerably. The peso was replaced by the quetzal in 1925 at the rate of 60 pesos = 1 quetzal."
				)
			),
			en(
				wiki(
					'Guatemalan peso',
					"Following the suspension of the peso's peg to the French franc and convertibility to silver, the issuance of silver coins ceased in 1900, as the currency's value fell. A 1 real nickel coin was issued until 1912. Between 1915 and 1923, provisional coins were issued, in denominations of 12½ and 25 centavos in 1915, and 50 centavos in 1922, and 1 and 5 pesos in 1923."
				)
			)
		]
	},
	{
		id: 'X-HNP',
		excerpts: [
			en(
				wiki(
					'Honduran peso',
					'The peso replaced the real at a rate of 1 peso = 8 reales. Initially, the peso was subdivided into 8 reales. In 1871, the currency was decimalized, with the peso subdivided into 100 centavos. The peso was replaced in 1931 by the lempira at par.'
				)
			),
			en(
				wiki(
					'Honduran peso',
					'The first coin issues in 1862 were a provisional copper coinage in denominations of 1, 2, 4 and 8 pesos. This was followed between 1869 and 1871 by a cupro-nickel coinage in denominations of 1⁄8, 1⁄4, 1⁄2 and 1 real.'
				)
			),
			en(
				wiki(
					'Honduran peso',
					'In 1886, the Aguan Navigation and Improvement Company issued its first paper money. The Banco Centro-Americano began note production in 1888, followed by the Honduran government in 1889, with several more banks issuing notes later. Denominations ranged between 50 centavos and 100 pesos.'
				)
			)
		]
	},
	{
		id: 'X-HUK',
		excerpts: [
			en(
				wiki(
					'Hungarian korona',
					'Only 10 and 20 fillér coins were minted as part of the korona system: first in 1919 under the Soviet Republic with the original Körmöcbánya coin dies (1916 and 1918 restrikes); then in 1920 and 1921 with the correct years of minting but still using the same design and the K.B. Körmöcbánya mintmark.'
				)
			),
			en(
				wiki(
					'Hungarian korona',
					'The Hungarian korona (Hungarian: magyar korona; korona in English is "crown") was the replacement currency of the Austro-Hungarian Krone/korona amongst the boundaries of the newly created post-World War I Hungary. It suffered a serious inflation and was replaced by the pengő on 1 January 1927.'
				)
			),
			en(
				wiki(
					'Hungarian korona',
					'According to the Treaty of Trianon and other treaties regulating the situation of countries emerging from the ruins of the dissolved Austro-Hungarian Empire, the former banknotes had to be overstamped by the new states and — after a given transition-period — replaced by a new currency. In the case of Hungary, this currency was the korona, which replaced its Austro-Hungarian counterpart at par. Hungary was the last country to fulfil the replacement obligation of the treaties and the stamps used for overstamping were very easy to copy, so a large portion of the common currency circulated in Hungary was fake. This was a factor contributing to the process which finally led to a serious inflation. Finally, in 1927, the korona was replaced by the pengő at a rate of 12,500 korona = 1 pengő.'
				)
			)
		]
	},
	{
		id: 'X-ITN',
		excerpts: [
			en(
				read(
					'Swinburne, H. (1783). Travels in the Two Sicilies, vol. 1. London: P. Elmsly, pp. 64, 65 and 68 (read on the page images; long s modernised)',
					'https://archive.org/details/b28770407_0001',
					[
						'As the salary of a judge in Naples is only fifty ducats a month (£ 9 : 7 : 6), he cannot afford to be honest or expeditious: but the case is still worse in the provinces, where the judges have but twenty-five ducats, and with that must keep a coach and proper household establishment.',
						'there are at this day above twelve thousand criminals rotting in the different prisons of the kingdom, whose maintenance costs the state above two hundred thousand ducats a year (thirty-seven thousand five hundred pounds).',
						'it is a fixed rule, that all ladies whatever, be the circumstance of their husbands affluent or circumscribed, have an hundred ducats a month, and no more, allowed them for pin-money.'
					]
				)
			),
			en(
				wiki(
					'Two Sicilies ducat',
					'The piastra was the unofficial name of the biggest silver coin, which had a value of 120 grana. When the Italian lira replaced the coinage of the House of Bourbon in 1861, a rate of 1 piastra = 5.1 lire was established.'
				)
			)
		]
	},
	{
		id: 'X-LTA',
		excerpts: [
			en(
				wiki(
					'Lithuanian auksinas',
					'On February 26, 1919, Lithuania officially renamed ostmark as auksinas and pfennig as skatikas (1⁄100 of auksinas). The notes were continued to be printed and administered by Darlehnskasse Ost. The exchange rate was set 1:1 with German Papiermark which meant that auksinas was guaranteed by the Weimar Republic. As such, auksinas was subject to the same high inflation that plagued the Weimar Republic. Various Russian revolutionary money that circulated unofficially were also subject to high inflation in Soviet Russia. Lithuania was flooded by cheap paper money that was used to buy Lithuanian goods and raw materials further crippling Lithuanian economy. Under such circumstances, Lithuania needed to establish its own currency. It melted 3 million gold roubles received according to the Soviet–Lithuanian Peace Treaty of July 1920 to establish its own gold reserves. It was then able to introduce fully gold-backed Lithuanian litas on October 2, 1922. The exchange rate was allowed to fluctuate with the market. The initial exchange rate of 175 auksinas for 1 litas dropped to 850 auksinas by the end of the year.'
				)
			)
		]
	},
	{
		id: 'X-LVU',
		excerpts: [
			en(
				wiki(
					'Latvian ruble',
					'On 4 February 1919, the Latvian Provisional Government authorized the Minister of Finance to issue the first currency notes of the Republic of Latvia: Treasury notes. They were denominated in rubles (Latvian: rublis, plural: rubļi or rubłı) and kopecks (Latvian: kapeika, plural nominative: kapeikas, plural genitive: kapeiku). On 27 March 1919 the exchange rates for the Latvian ruble were fixed at 1 ostmark, 2 papiermarks and 1.5 imperial rubles. Between April 1919 and September 1922, currency notes were issued in denominations of 5, 10, 25, and 50 kopecks and 1, 2, 5, 10, 25, 50, 100, and 500 rubles. No coins were issued.'
				)
			),
			en(
				wiki(
					'Latvian ruble',
					"The first state currency notes were printed in 1919 by Andrievs Niedra's government, which was considered pro-German and illegal, and was overthrown in the same year. The legal government of Kārlis Ulmanis printed quite similar notes but with different signatures on them. This government recognized the previously printed banknotes as legal tender. The designer of these banknotes was Jūlijs Madernieks. Latvian rouble banknotes were also issued by municipalities of the Latvian Socialist Soviet Republic from 1919 to 1920."
				)
			)
		]
	},
	{
		id: 'X-MAR',
		excerpts: [
			en(
				wiki(
					'Moroccan rial',
					'The rial was introduced when Morocco adopted a modern style coinage in 1882. It replaced a system consisting of copper falus, silver dirham and gold benduqi.'
				)
			),
			en(
				wiki(
					'Moroccan rial',
					'In 1882, silver 1⁄2, 1, 2½ and 5 dirham and 1 rial coins were issued whilst, in 1902, bronze 1, 2, 5 and 10 mazunas were introduced. Although there were several design changes, these denominations remained otherwise unchanged until 1921.'
				)
			),
			en(
				wiki(
					'Moroccan rial',
					'The only paper money issued denominated in rial were issued by the State Bank of Morocco between 1910 and 1917. These were also denominated in francs, with denominations of 4 rials (40 francs) and 20 rials (200 francs).'
				)
			),
			en(
				wiki(
					'Moroccan rial',
					'In Spanish Morocco, the rial was replaced by the Spanish peseta in 1912 at a rate of 1 rial = 5 pesetas. In French Morocco, the rial was replaced in 1921 by the franc at a rate of 1 rial = 10 francs.'
				)
			)
		]
	},
	{
		id: 'X-RNP',
		excerpts: [
			en(
				wiki(
					'Rhodesia and Nyasaland pound',
					'The Federation also issued its own coinage. In 1955 a full new set of coins were issued with the Mary Gillick obverse of the Queen and various African animals on the reverse. The denominations followed those of sterling, namely halfpennies and pennies, which had a hole in them, threepences (known as tickeys), sixpences, shillings, a two shilling piece and a half crown. There were further full issues of all these coins in 1956 and 1957, but thereafter only pennies and half pennies were produced until some further issues of sixpences in 1962 and 1963, and threepences in 1963 and 1964. The higher denomination coins, though not particularly rare, are very popular with collectors because of their attractive reverse designs. Threepences and halfpennies were struck in 1964 despite the fact the Federation ended on 31 December 1963.'
				)
			)
		]
	},
	{
		id: 'X-SRP',
		excerpts: [
			en(
				wiki(
					'Southern Rhodesian pound',
					'From 1896, private banks issued notes denominated in £sd equal to sterling. In 1932, a distinct coinage was introduced. In 1938, the Southern Rhodesia Currency Board was established and took over the issuance of paper money the following year. Southern Rhodesia, Northern Rhodesia and Nyasaland joined in 1953 to form the Federation of Rhodesia and Nyasaland, which continued to use the Southern Rhodesian pound until 1955 when coins were introduced for the Rhodesia and Nyasaland pound. 1955 also saw the Southern Rhodesia Currency Board renamed the Central African Currency Board. In 1956, the first paper money of the Rhodesia and Nyasaland pound was introduced, completing the transition.'
				)
			)
		]
	},
	{
		id: 'X-SSD',
		excerpts: [
			en(
				wiki(
					'Straits dollar',
					"The Government of Straits Settlements was first authorised to issue currency notes by Ordinance VIII of 1897 during Queen Victoria's reign, which came into operation on 31 August 1898. These notes, although dated 1 September 1898, were not issued to the public until 1 May 1899. Both the Chartered Bank and Hong Kong and Shanghai Bank continued to issue banknotes, which circulated side by side with the official currency. All notes were freely exchangeable with the Mexican dollar or the various other silver coins that were legal tender in the Colony."
				)
			),
			en(
				wiki(
					'Straits dollar',
					'The Board of Commissioners of Currency introduced 5 and 10 dollar notes in 1898, followed by 50 and 100 dollars in 1901 and 1 dollar in 1906. Emergency issues of 10 and 25 cents were made between 1917 and 1920. 1000 dollar notes were issued in 1930 but during the remainder of the 1930s only 1, 5 and 10 dollar notes were issued.'
				)
			)
		]
	},
	{
		id: 'X-SVO',
		excerpts: [
			en(
				wiki(
					'Salvadoran peso',
					'The peso replaced the Salvadoran and Central American Republic reales, at a rate of 8 reales = 1 peso. Banknotes were issued from 1877. The Salvadoran real continued to be used until 1889. In 1889, El Salvador decimalized, with the peso subdivided into 100 centavos, and began to issue coins. The peso was initially pegged to the French franc, at a rate of 1 peso = 5 francs. The peso was replaced in 1919 by the colón, at par.'
				)
			),
			en(
				wiki(
					'Salvadoran peso',
					'The government issued banknotes (engraved and printed by the National Bank Note Company of New York) denominated in pesos in 1877, in denominations of 1, 2, 5, 10, 25, 50, 100 and 500 pesos. Following this, private banks issued notes until after the peso was replaced by the colón. These included the Banco Agricola Comercial, the Banco de Ahuachapam, the Banco de Centro America y Londres, the Banco Industrial del Salvador, the Banco Internacional del Salvador, the Banco Nacional del Salvador, the Banco Occidental and the Banco Salvadoreño. Notes were issued in denominations of 1, 2, 5, 10, 25, 50, 100 and 500 pesos.'
				)
			)
		]
	},
	{
		id: 'X-TNR',
		excerpts: [
			en(
				wiki(
					'Tunisian rial',
					'In the early 19th century, copper 1 fals coins were issued, together with billon 1 nasri, 1, 2, 4 and 8 kharub, 1 and 2 rial, and gold sultani. A new coinage was introduced in 1847, consisting of copper 1 fals, 1 nasri, 1⁄2 and 1 kharub and silver 2 and 5 rial denominations. Between 1856 and 1858, copper coins for 3, 6 and 13 nasri were issued along with silver 2, 4 and 8 kharub, 1, 3 and 4 rial, and gold 10, 20, 25, 40, 50, 80 and 100 rial. The gold coins were initially struck in pure gold, later reduced to .900 fineness, with the 20, 40 and 80 rial denominations short-lived. The 6 and 13 nasri coins were later overstamped with the Arabic numerals "1" and "2" ("١" and "٢") to indicate that they were to circulate as 1 and 2 kharub coins, an increase in value of ½ nasri for the 6 nasri coin. In 1864, a new copper coinage was introduced in denominations of 1⁄4, 1⁄2, 1, 2, 4, 8 kharub. Silver 8 kharub and gold 5 rial were also introduced. In 1887, the slightly smaller 25 rial coins were introduced (see above), with the additional inscription "15 F" to indicate the equivalence to the French franc.'
				)
			)
		]
	},
	{
		id: 'X-USW',
		excerpts: [
			en(
				wiki(
					'Wampum',
					'When Europeans came to the Americas, they adopted wampum as money to trade with the native peoples of New England and New York. Wampum was legal tender in New England from 1637 to 1661. It continued as currency in New York until 1673 at the rate of eight white or four black wampum equalling one stuiver, meaning that the white had the same value as the copper duit coin. The colonial government in New Jersey issued a proclamation setting the rate at six white or three black to one penny; this proclamation also applied in Delaware. The black shells were rarer than the white shells and so were worth more, which led people to dye the white and dilute the value of black shells.'
				)
			),
			en(
				wiki(
					'Wampum',
					'Wampum briefly became legal tender in North Carolina in 1710, but its use as common currency died out in New York by the early 18th century.'
				)
			)
		]
	},
	{
		id: 'X-XRS',
		excerpts: [
			en(
				wiki(
					'Solidus (coin)',
					"The solidus was initially introduced by Diocletian in small issues and later reintroduced for mass circulation by Constantine the Great in c. AD 312 and was composed of relatively solid gold. Constantine's solidus was struck at a rate of 72 to a Roman pound (of about 326.6 g) of gold; each coin weighed 24 Greco-Roman carats"
				)
			),
			en(
				read(
					'Cosmas Indicopleustes, about 550, The Christian Topography, translated by J. W. McCrindle (1897). London: Hakluyt Society, pp. 368–370',
					'https://archive.org/details/kosmaaigyptioumo00cosmrich',
					[
						'So the king asked : Have you, Roman, nothing to say? What have I to say, he rejoined, when he there has said such things ? but if you wish to learn the truth you have the two kings here present. Examine each and you will see which of them is the grander and the more powerful. The king on hearing this was amazed at his words and asked, How say you that I have both the kings here ? You have, replied Sopatrus, the money of both — the nomisma of the one, and the drachma, that is, the miliarision of the other. Examine the image of each, and you will see the truth.',
						'Now the Roman coin had a right good ring, was of bright metal and finely shaped, for pieces of this kind are picked for export to the island. But the miliarision, to say it in one word, was of silver, and not to be compared with the gold coin.'
					]
				)
			),
			en(
				wiki(
					'Solidus (coin)',
					'In the Byzantine Empire, the solidus or nomisma remained a highly pure gold coin until the 11th century, when several Byzantine emperors began to strike the coin with less and less gold. The nomisma was finally abolished by Alexios I Komnenos in 1092, who replaced it with the hyperpyron, which also came to be known as a "bezant". The Byzantine solidus also inspired the zolotnik in the Kievan Rus\' and the originally slightly less pure gold dinar first issued by the Umayyad Caliphate beginning in 697.'
				)
			)
		]
	},
	{
		id: 'ZRN',
		excerpts: [
			en(
				wiki(
					'Zaire (currency)',
					'The new zaire (French: nouveau zaïre), symbol "NZ", ISO 4217 code ZRN, replaced the first zaire in 1993 at an exchange rate of 1 new zaire = 3,000,000 old zaires. It was subdivided into 100 new makuta (symbol: "NK"). This currency was only issued in banknote form and suffered from extremely high inflation to its predecessor until 1997.'
				)
			),
			en(
				wiki(
					'Zaire (currency)',
					'In 1993, notes were issued by the Bank of Zaire in denominations of 1, 5, 10 and 50 new makuta, 1, 5, 10, 20, 50 and 100 new zaires. These were followed, in 1994, by notes for 200 and 500 new zaires. In 1995, 1000, 5000 and 10,000 new zaire notes were introduced, whilst in 1996, notes for 20,000, 50,000, 100,000, 500,000 and 1,000,000 new zaires were added. All of the new zaire notes feature a portrait of Mobutu Sésé Seko in uniform with cap.'
				)
			),
			en(
				wiki(
					'Zaire (currency)',
					'The new zaire was replaced by the Congolese franc again on 1 July 1998, at an exchange rate of 1 franc = 100,000 new zaires shortly after the Republic of Zaire became the Democratic Republic of the Congo once more, on 16 May 1997.'
				)
			)
		]
	},
	{
		id: 'ZRZ',
		excerpts: [
			en(
				wiki(
					'Zaire (currency)',
					'The Zaire (French: Zaïre), symbol: "Z", or sometimes "Ƶ", was introduced in 1967, replacing the Congolese franc at an exchange rate of 1 zaire = 1000 francs. The zaire was subdivided into 100 makuta (singular: likuta, symbol: "K", initially and coincidentally equal to one Belgian franc), each of 100 sengi (symbol: "s", initially equal to one Belgian centime). However, the sengi was worth very little and the only sengi denominated coin was the 10 sengi coin issued in 1967. Unusually for any currency, it was common practice to write cash amounts with three zeros after the decimal place, even after rampant money printing and the ensuing inflation had greatly devalued the currency. Inflation eventually caused denominations of banknotes up to 5,000,000 zaires to be issued, after which the new zaire was introduced.'
				)
			)
		]
	},
	{
		id: 'AED',
		excerpts: [
			en(
				wiki(
					'United Arab Emirates dirham',
					'Before 1966, all the emirates that now form the UAE used the Gulf rupee, which was pegged at parity to the Indian rupee. On 6 June 1966, India decided to devalue the Gulf rupee against the Indian rupee. Not accepting the devaluation, several of the states still using the Gulf rupee adopted their own or other currencies. All the Trucial States except Abu Dhabi adopted the Qatar and Dubai riyal, which was equal to the Gulf rupee prior to the devaluation. These emirates briefly adopted the Saudi riyal during the transition from the Gulf rupee to the Qatar and Dubai riyal. Abu Dhabi used the Bahraini dinar, at a rate of 10 Gulf rupees = 1 dinar. In 1973, the UAE adopted the dirham as its currency. Abu Dhabi adopted the UAE dirham in place of the Bahraini dinar, at 1 dinar = 10 dirhams, while in the other emirates, the Qatar and Dubai riyal were exchanged at par.'
				)
			)
		]
	},
	{
		id: 'ATS',
		excerpts: [
			en(
				wiki(
					'Austrian schilling',
					'The schilling was reintroduced after World War II on 30 November 1945 by the Allied Military, who issued paper money (dated 1944) in denominations of 50 groschen, 1, 2, 5, 10, 20, 25, 50, 100, and 1000 schilling. The exchange rate to the Reichsmark was 1:1, limited to 150 schilling per person. The Nationalbank also began issuing schilling notes in 1945 and the first coins were issued in 1946.'
				)
			),
			en(
				wiki(
					'Austrian schilling',
					'Although the euro became the official currency of Austria in 1999, euro coins and notes were not introduced until 2002. Old schilling denominated coins and notes were phased out from circulation because of the introduction of the euro by 28 February of that year. Schilling banknotes and coins which were valid at the time of the introduction of the euro will indefinitely remain exchangeable for euros at any branch of the Oesterreichische Nationalbank.'
				)
			)
		]
	},
	{
		id: 'BEF',
		excerpts: [
			en(
				wiki(
					'Belgian franc',
					'Like 10 other European currencies, the Belgian/Luxembourgish franc ceased to exist on 1 January 1999, when it became fixed at 1 EUR= 40.3399 BEF/LUF, thus a franc was worth €0.024789. Old franc coins and notes lost their legal tender status on 28 February 2002.'
				)
			),
			en(
				wiki(
					'Belgian franc',
					'Unlike coins, banknotes removed from circulation in 2002 (as well as all other banknotes with denominations of at least 100 francs of earlier series issued since 1944, and certain rare banknotes issued prior to 1944) may be exchanged into euros at the National Bank of Belgium for an indefinite period of time.'
				)
			)
		]
	},
	{
		id: 'BGL',
		excerpts: [
			en(
				wiki(
					'Bulgarian lev',
					'In 1962, another redenomination took place at the rate of 10 to 1, setting the exchange rate at 1.17 leva = 1 U. S. dollar, with the tourist rate falling to 2 leva on February 1, 1964. The ISO 4217 code was BGL. After this, the lev remained fairly stable for almost three decades. However, like other Communist countries\' currencies, it was not freely convertible for Western funds. Consequently, black market rates were five to ten times higher than the official rate. During the period, until 1989 the lev was backed by gold, and the banknotes have the text stating: "The bank note is backed by gold and all assets of the bank" (Bulgarian: "Банкнотата е обезпечена със злато и всички активи на банката").'
				)
			)
		]
	},
	{
		id: 'BGO',
		excerpts: [
			en(
				wiki('Bulgarian lev', [
					'During World War II, in 1940, the lev was pegged to the German Reichsmark at a rate of 32.75 leva = 1 Reichsmark. With the Soviet occupation in September 1944, the lev was pegged to the Soviet ruble at 15 leva = 1 ruble. A series of pegs to the U.S. dollar followed: 120 leva = 1 dollar in October 1945, 286.50 leva in December 1945',
					'No coins were issued after 1943; only banknotes were issued until the currency reform of 1952.'
				])
			),
			en(
				wiki(
					'Bulgarian lev',
					'In 1952, following wartime inflation, a new lev replaced the original lev at a rate of 1 "new" lev = 100 "old" leva. However the rate for banking accounts was different, ranging from 100:3 to 200:1. Prices for goods were replaced at a rate of 25:1. The new lev was pegged to the U.S. dollar at a rate of 6.8 leva = 1 dollar'
				)
			)
		]
	},
	{
		id: 'BHD',
		excerpts: [
			en(
				wiki(
					'Bahraini dinar',
					"The Bahraini dinar was introduced in 1965, replacing the Gulf rupee at a rate of 10 rupees = 1 dinar = 15 shillings (3⁄4 pound) sterling. Bahrain did not follow India's devaluation of the rupee in 1966 or sterling's devaluation in 1967. Bahraini coins and notes were introduced at that time."
				)
			),
			en(
				wiki(
					'Bahraini dinar',
					'In 1965, coins were introduced in denominations of 1, 5, 10, 25, 50 and 100 fils. The 1, 5 and 10 fils were struck in bronze, with the others in cupro-nickel. The 1 fils coin was not produced after 1966 and no longer circulates. A bimetallic 100 fils coin was introduced in October 1992. In 1992, brass replaced bronze in the 5 and 10 fils.'
				)
			)
		]
	},
	{
		id: 'BIF',
		excerpts: [
			en(
				wiki(
					'Burundian franc',
					'The franc became the currency of Burundi in 1916, when Belgium occupied the former German colony and replaced the German East African rupie with the Belgian Congo franc. Burundi used the currency of Belgian Congo until 1960, when the Rwanda and Burundi franc was introduced. Burundi began issuing its own francs in 1964.'
				)
			),
			en(
				wiki(
					'Burundian franc',
					'From February 1964 until 31 December 1965, notes of the Banque d\'Émission du Rwanda et du Burundi (Issuing Bank of Rwanda and Burundi), in denominations of 5, 10, 20, 50, 100, 500 and 1,000 francs, were overprinted with a diagonal hollow "BURUNDI" for use in the country. These were followed in 1964 and 1965 by regular issues in the same denominations by the Banque du Royaume du Burundi (Bank of the Kingdom of Burundi).'
				)
			)
		]
	},
	{
		id: 'BRB',
		excerpts: [
			en(
				wiki(
					'Brazilian cruzeiro (1967–1986)',
					'It was introduced as cruzeiro novo, with symbol NCr$, and remained with that denomination between 1967 and 1970 in the transition from the previous standard banknotes issued by American Bank Note Company and Thomas de la Rue to the new banknotes and coins issued mainly by Casa da Moeda do Brasil. It was introduced due to inflation and financial instability in the country, and had a conversion rate of 1 cruzeiro novo = 1000 "old" cruzeiros.'
				)
			),
			pt(
				read(
					'Banco Central do Brasil, Resolução nº 47, 8 February 1967, items III and IV',
					'https://www.bcb.gov.br/pre/normativos/res/1967/pdf/res_0047_v3_L.pdf',
					[
						'10.000 cruzeiros equivalem a 10 cruzeiros novos; 5.000 cruzeiros equivalem a 5 cruzeiros novos; 1.000 cruzeiros equivalem a 1 cruzeiro novo; 500 cruzeiros equivalem a 50 centavos',
						'As cédulas de 10.000, 5.000, 1.000, 500, 100, 50 e 10 cruzeiros serão, paulatinamente, e a partir da data a que se refere o item I da presente Resolução, substituídas por outras que conservarão as mesmas características, porém com impressão sobreposta, na metade direita do anverso e em forma circular, dos dizeres "Banco Central" e os relativos ao novo valor'
					]
				)
			),
			pt(
				read(
					'Correios & Museu de Valores do Banco Central do Brasil (2023). “Do Réis ao Real: Padrões Monetários Brasileiros”. Edital 02/2023',
					'https://www.correios.com.br/educacao-e-cultura/filatelia/arquivos/editais-2023/2_moedas_brasileiras',
					[
						'O cruzeiro novo foi criado em 1965, mas entrou em circulação apenas em 1967.',
						'Em maio de 1970 entrou em vigor novo padrão, que voltou a se chamar cruzeiro, concluindo a reforma iniciada em 1967. Circulando até 1986, o cruzeiro teve três famílias de moedas: as do mesmo tipo do cruzeiro novo, as emitidas entre 1979 e 1985, e as lançadas em 1985, com as Armas Nacionais no reverso e valores elevados, de 100, 200 e 500 cruzeiros.'
					]
				)
			)
		]
	},
	{
		id: 'BRN',
		excerpts: [
			pt(
				read(
					'Banco Central do Brasil, Resolução nº 1.565, 16 January 1989 (1,000 cruzados became one new cruzado, and notes of the old design came out stamped with a triangle giving their new value)',
					'https://www.bcb.gov.br/pre/normativos/res/1989/pdf/res_1565_v2_l.pdf',
					[
						'A partir de 16 de janeiro de 1989, a unidade do sistema monetário brasileiro passa a denominar-se "cruzado novo", equivalente a Cz$ 1.000,00 (mil cruzados).',
						'Os carimbos de equivalência (formato triangular) serão impressos pela Casa da Moeda do Brasil no próprio ciclo produtivo das cédulas e estarão posicionados na área central da cédula, à esquerda da efígie.'
					]
				)
			),
			en(
				wiki(
					'Brazilian cruzado novo',
					'Unlike the cruzeiro novo denomination of the late 1960s, it was not a transitional pattern between two currency denominations of the same name. Banknotes and coins with that denomination were released in 1989 and 1990.'
				)
			),
			en(
				wiki(
					'Brazilian cruzado novo',
					"A design for a standard circulation NCz$1 coin was planned for 1990, nicknamed the \"Christ's Cross\" (Portuguese: Cruz de Cristo) design. However, in March 1990, before the coin was released to the public, the country's currency changed to the Cruzeiro (3rd iteration), so that design never circulated. There are 41 specimens in the Central Bank of Brazil's internal storage, of which there are forty 1990 issues, and a single 1989 issue, the only known specimen of that year. Additionally, there are 15 known samples with collectors, bringing the total to 56 known issues of the coin."
				)
			)
		]
	},
	{
		id: 'BZD',
		excerpts: [
			en(
				wiki(
					'Belize dollar',
					'a new currency was introduced into British Honduras based on the US dollar, bringing British Honduras into line with Canada. At that time, the Canadian dollar was on the gold standard, and one Canadian dollar was equal to one American dollar. This is the point where the currency history of British Honduras diverges from that of the rest of the British West Indies. In 1885, 1 cent coins were issued, followed by higher denominations in 1894. This year also saw the first issue of banknotes by the government and a switch from the silver Guatemalan peso to the gold U.S. dollar as the base for the currency, with $4.866 = 1 pound. The rate of $4.866 as opposed to $4.80 is explained by the fact that when the US dollar was first created in 1792, it was based on the average weight of a selection of worn Spanish dollars. Hence, the US dollar was at a slight discount in relation to the Spanish dollar. Following the introduction of the US dollar gold standard to British Honduras, the 25 cent coins were referred to as shillings due to their closeness in value to shilling sterling.'
				)
			)
		]
	},
	{
		id: 'CDF',
		excerpts: [
			en(
				wiki(
					'Congolese franc',
					'On 30 June 1998, banknotes were introduced in denominations of 1, 5, 10, 20 and 50 centimes, 1, 5, 10, 20, 50 and 100 francs, though all are dated 01.11.1997. 200-franc notes were introduced in 2000, followed by 500-franc notes in 2002. In February 2025, the only negotiable instrument in circulation in the Democratic Republic of the Congo was banknotes of 50, 100, 200, 500, 1,000, 5,000, 10,000 and 20,000 francs.'
				)
			)
		]
	},
	{
		id: 'CSK',
		excerpts: [
			en(
				wiki(
					'Czechoslovak koruna',
					'On 8 February 1993, it was replaced by the Czech koruna and the Slovak koruna, both at par.'
				)
			),
			en(
				wiki(
					'Czechoslovak koruna',
					'The koruna went through a number of further reforms. A particularly drastic one was undertaken in 1953. At that time, the Communist Party of Czechoslovakia had to deal with the existence of a double market in the country: a fixed market ensuring basic food availability (a remnant of the postwar quota system); and a free market, in which goods were as much as eight times more expensive but better quality. They decided to declare a currency reform effective from 1 June 1953 and to distribute new banknotes printed in the Soviet Union. The reform had been prepared very quickly and was confidential up to the last minute, but some information leaked anyway, causing a lot of panic.'
				)
			)
		]
	},
	{
		id: 'CVE',
		excerpts: [
			en(
				wiki(
					'Cape Verdean escudo',
					'The escudo became the currency of Cape Verde in 1914. It replaced the Cape Verdean real at a rate of 1000 réis = 1 escudo. Until 1930, Cape Verde used Portuguese coins, although banknotes were issued by the Banco Nacional Ultramarino specifically for Cape Verde beginning in 1865.'
				)
			),
			pt(
				read(
					'ECO and Lusa, “O euro anda por cá, mas o escudo (ainda) anda por aí” (29 June 2025)',
					'https://eco.sapo.pt/reportagem/o-euro-anda-por-ca-mas-o-escudo-ainda-anda-por-ai/',
					[
						'“Já temos 50 anos de independência e o nosso escudo é a nossa marca”, diz Valita Moniz, 53 anos, que vende verduras há três décadas no Mercado Municipal da Praia. Enquanto vai ajeitando as cebolas e as batatas sobre a banca, Valita faz as contas de cabeça e salta para os “contos” a partir dos mil escudos',
						'“Por aqui também aparecem euros, sobretudo com os turistas, mas trocamos logo. No dia-a-dia, vendemos com escudos”, acrescenta Valita. “Ainda me lembro de quando se falava em tostões, antes da independência”, diz Inês Moreira, vendedora de 58 anos'
					]
				)
			)
		]
	},
	{
		id: 'ESP',
		excerpts: [
			en(
				wiki(
					'Spanish peseta',
					'The peseta, previously not a monetary unit but a colloquial name for the coin worth 1⁄5 of a peso, was formally introduced as a currency unit in 1868, at a time when Spain considered joining the Latin Monetary Union (LMU). Spain eventually decided not to formally join the LMU, although it did achieve alignment with the bloc. The Spanish Law of June 26, 1864 decreed that in preparation for joining the Latin Monetary Union (set up in 1865), the peseta became a subdivision of the Spanish peso with 1 peso duro = 5 pesetas. The peseta replaced all previous currencies denominated in silver escudos and reales de vellón at a rate of 5 pesetas = 1 peso duro = 2 silver escudos = 20 reales de vellón.'
				)
			),
			en(
				wiki(
					'Spanish peseta',
					'From 1868 to 1982, a unique dating system for Spanish coins was employed. This would be adopted and sometimes abandoned intermittently during various times, and continued through to be used through the first years of Juan Carlos I\'s reign. Although a common "authorization date" will be found on virtually all coins of this period on the obverse (front) of each coin, the actual date for many coins can be found inside a small six pointed star, typically on the reverse (back) of each coin, but sometimes the front. Therefore, the obverse date does not always reflect the actual date of mintage but rather a restriking of older obverse coin die designs. So, if the coin date shows 1959 up front but a tiny "64" is depicted in the six pointed star on the back, then the actual date of issue is in fact 1964 rather than the date depicted in front. This dating system would be abandoned in the early 1980s anticipating a one-by-one redesign of each coin denomination.'
				)
			)
		]
	},
	{
		id: 'GEL',
		excerpts: [
			en(
				wiki(
					'Georgian lari',
					'On 2 October 1995, the government of Eduard Shevardnadze replaced the provisional coupon currency with the lari, at a rate of one million to one. It has remained fairly stable since then.'
				)
			),
			en(
				wiki(
					'Georgian lari',
					'The National Bank of Georgia announced that banknotes of 1, 2, 5, 10, 20, 50 and 100 lari issued between 1995 and 1999 will no longer be legal tender on 1 January 2022. These currencies can only be exchanged at the National Bank of Georgia from 1 January 2022.'
				)
			)
		]
	},
	{
		id: 'GTQ',
		excerpts: [
			en(
				wiki(
					'Guatemalan quetzal',
					"The quetzal was introduced in 1925 during the term of President José María Orellana, whose image appears on the obverse of the one-quetzal bill. It replaced the Guatemalan peso at the rate of 60 pesos = 1 quetzal. Until 1987, the quetzal was pegged to and domestically equal to the United States dollar. The currency was named after the country's famous bird, the Quetzal, which is also on the flag of Guatemala."
				)
			),
			en(
				wiki(
					'Guatemalan quetzal',
					'In 1925, coins in denominations of 1, 5, 10 centavos, 1⁄4, 1⁄2 and 1 quetzal were introduced, although the majority of the 1 quetzal coins were withdrawn from circulation and melted. 1⁄2 and 2 centavo coins were added in 1932. Until 1965, coins of 5 centavos and above were minted in 72% silver. 1⁄2 and 1 quetzal coins were reintroduced in 1998 and 1999, respectively.'
				)
			)
		]
	},
	{
		id: 'GWP',
		excerpts: [
			en(
				wiki(
					'Guinea-Bissau peso',
					'1975–1976: fixed exchange rate with the Portuguese escudo at parity.'
				)
			),
			en(
				wiki(
					'Guinea-Bissau peso',
					'1976–1977: fixed exchange rate with the Portuguese escudo (0.85 GWP = 1.00 PTE)'
				)
			),
			en(
				wiki(
					'Guinea-Bissau peso',
					'Banknotes in denominations of 50, 100, and 500 pesos dated 24-9-1975 (24 September 1975) were issued on 2 March 1976. 1000 peso notes were introduced in 1978, followed by  5000 pesos notes in 1984 and 10,000 pesos notes in 1990.'
				)
			),
			en(
				wiki(
					'Guinea-Bissau peso',
					'Continued rapid inflation had eroded the value of the peso. By 1996, the exchange rate had reached 225 pesos per Portuguese escudo.'
				)
			),
			en(
				wiki(
					'Guinea-Bissau peso',
					'The adoption of the CFA Franc in 1997 created a steep inflation, which in turn contributed to the social unrest that led to the 1998 coup.'
				)
			)
		]
	},
	{
		id: 'HTG',
		excerpts: [
			en(
				wiki(
					'Haitian gourde',
					'In 1872, the gourde was again revalued, this time at a rate of three hundred to one. In the early years of this third gourde, only banknotes were being issued and the name piastre was sometimes used instead of gourde, especially on a banknote issue dated 1875. In 1881, the gourde was linked to the French franc at F 5 = G 1 and coin production recommenced.'
				)
			)
		]
	},
	{
		id: 'INR',
		excerpts: [
			en(
				wiki(
					'Indian rupee',
					'British East India Company (EIC) was given the right in 1717 to mint coins in the name of the Mughal emperor Farrukhsiyar on the island of Bombay. By 1792 the EIC demonetised all other coins till they were reduced to only 3 types of coins, i.e. EIC, Mughal and Maratha coins. After EIC expanded its control over India, it brought the "Coinage Act of 1835" and started to mint coins in the name of the British king. EIC rule was replaced by British Crown raj which brought the "Paper Currency Act of 1861" and the "Uniform Coinage Act of 1906".'
				)
			),
			en(
				wiki(
					'Indian rupee',
					'India was unaffected by the imperial order-in-council of 1825, which attempted to introduce British sterling coinage to the British colonies. India, at that time, was controlled by the British East India Company. The silver rupee coin continued as the currency of India through the British Raj and beyond. In 1835, British India adopted a mono-metallic silver standard based on the rupee coin; this decision was influenced by a letter written by Lord Liverpool in 1805 extolling the virtues of mono-metallism.'
				)
			)
		]
	},
	{
		id: 'IQD',
		excerpts: [
			en(
				wiki(
					'Iraqi dinar',
					'Coins were introduced in 1931 and 1932 in denominations of round 1 and 2 fils in bronze, and scalloped 4 and 10 fils in nickel. 20, 50, and 200 fils were 50% silver. The 200 fils coin is also known as a rial. Bronze substituted nickel in the 5 and 10 fils from 1938 to 1943 during the World War II period and reverted to nickel in 1953. Silver 100 fils coins were also introduced in 1953. These coins first depicted King Faisal I from 1931 to 1933, King Ghazi from 1938, and King Faisal II from 1943 until the end of the kingdom.'
				)
			),
			en(
				wiki('Iraqi dinar', [
					'The pre-1990 notes became known as Swiss dinars while the new dinar notes were called Iraqi dinars. Due to United States and the international sanctions on Iraq along with excessive government printing, the Iraqi dinar currency devalued quickly. By late 1995, US$1 was valued at 3,000 Iraqi dinars on the black market.',
					'refused to accept the inflated Iraqi dinar notes (which were issued in huge amounts). Since the supply of Iraqi dinar notes increased while the supply of Swiss dinar notes remained stable (even decreased because of notes taken out of circulation), the Swiss dinar notes appreciated against the Iraqi dinar note.'
				])
			)
		]
	},
	{
		id: 'IRR',
		excerpts: [
			en(
				wiki(
					'Iranian rial',
					'The rial was first introduced in 1798 as a coin worth 1,250 dinars or one-eighth of a toman. In 1825, the rial ceased to be issued, with the qiran subdivided into 20 shahi or 1,000 dinars and was worth one-tenth of a toman, being issued as part of a decimal system. The rial replaced the qiran at par in 1932, subdivided into 100 new dinars.'
				)
			),
			en(
				wiki(
					'Iranian rial',
					"In 1932, the rial was pegged to sterling at a rate of £1 = Rls 59.75. The exchange rate was £1 = Rls 80.25 in 1936, £1 = Rls 64.350 in 1939, £1 = Rls 68.8 in 1940, £1 = Rls 141 in 1941 and £1 = Rls 129 in 1942. In 1945, the rial was pegged to the U.S. dollar at US$1 = Rls 32.25. The rate was US$1 = Rls 75.75 in 1957. Iran did not follow the dollar's currency devaluation in 1973, leading to a new peg of US$1 = Rls 68.725. The dollar peg was dropped in 1975."
				)
			)
		]
	},
	{
		id: 'ISK',
		excerpts: [
			en(
				wiki(
					'Icelandic króna',
					'In 1981, the Icelandic krona was revalued, due to high inflation, with 100 old krona (ISJ) being worth 1 new krona (ISK) and a new 500 krona banknote was first put into circulation in 1981. The 1000 krona was put into circulation in 1984 and the 5000 krona in 1986. The 2000 krona banknote was put into circulation in 1995 but never became very popular. The 10,000 krona banknote was put into circulation in 2013.'
				)
			),
			en(
				wiki(
					'Icelandic króna',
					'Icelandic banknotes are printed with the dates from which the legal basis of the currency derives. In 1981, notes were issued in denominations of 10, 50, 100 and 500 krona based on the law of 29 March 1961. 1000 krona notes were introduced in 1984, followed by 5000 krona notes in 1986 with the same law.'
				)
			)
		]
	},
	{
		id: 'KPW',
		excerpts: [
			en(
				wiki(
					'North Korean won',
					"After the division of Korea, North Korea continued using the Korean yen for two years, until the Central Bank of the Democratic People's Republic of Korea was established on 6 December 1947 and the first North Korean won was issued. In February 1959, the second North Korean won was introduced, equal to 100 old won."
				)
			),
			en(
				wiki('North Korean won', [
					"From 1978 onwards, the North Korean government maintained a rate of ₩2.16 to each US dollar, which may have been based upon Kim Jong Il's birthday, February 16. Over the decades, however, rampant inflation eroded the currency's value, and from 2001 the government abandoned the rate in favor of those closer to the black market's. A report by defectors from North Korea claimed the black market rate was ₩570 to each Chinese yuan (about ₩4,000 per US dollar) in June 2009.",
					'The third North Korean won was introduced in a revaluation in November 2009,',
					'As part of the process, the old notes ceased to be legal tender on 30 November 2009, but notes valued in the new won were not distributed until 7 December 2009. North Koreans were thus unable to exchange any money for goods or services for a week, and most shops, restaurants and transport services were shut down. The only services that remained open were those catering to the political elite and foreigners who both continued to trade exclusively in foreign currency.'
				])
			)
		]
	},
	{
		id: 'LKR',
		excerpts: [
			en(
				wiki(
					'Sri Lankan rupee',
					"The Indian rupee was formally established as the unlimited legal tender 18 June 1869. The rupee was decimalized 23 August 1871. Thus, the rupee of 100 cents became Ceylon's money of account and sole legal tender effective 1 January 1872, replacing sterling at a rate of Re. 1/- equalling two shillings and three pence sterling."
				)
			),
			en(
				wiki(
					'Sri Lankan rupee',
					'In 1872, copper 1⁄4c, 1⁄2c, 1c and 5c coins dated 1870 were introduced, followed in 1892 by silver 10c, 25c and 50c. Production of the 1⁄4c ceased in 1904. The large, copper 5c coin was replaced in 1909 by a much smaller cupro-nickel coin which was square with rounded corners. In 1919, the fineness of silver used was reduced from .800 to .550.'
				)
			)
		]
	},
	{
		id: 'LVR',
		excerpts: [
			en(
				wiki(
					'Latvian ruble',
					"Latvia's regained independence was recognized by the Soviet Union on 6 September 1991. In the first four months of 1992, the country was adversely affected by inflation of the Soviet ruble. Immediate return of the lats was not an option, since it would be devalued very quickly."
				)
			),
			en(
				wiki(
					'Latvian ruble',
					'To resolve the problem, on 4 May 1992, the Monetary Reform Commission of the Republic of Latvia passed a resolution "On Introduction of the Latvian ruble". From 7 May 1992, a temporary currency, the Latvian ruble (LVR), was put into circulation as a legal tender parallel to the existing ruble notes. It was declared equal in value to the Soviet ruble. Latvian ruble notes (widely known as repšiki, after the then governor of the Central Bank, Einars Repše) were issued in denominations of 1, 2, 5, 10, 20, 50, 200, and 500 rubles.'
				)
			)
		]
	},
	{
		id: 'LYD',
		excerpts: [
			en(
				wiki(
					'Libyan dinar',
					'It was introduced in September 1971 and replaced the pound at par. The currency was pegged to the special drawing rights at a rate of 2.80 SDRs per dinar.'
				)
			),
			en(
				wiki(
					'Libyan dinar',
					'In 1971, banknotes were introduced in denominations of LD 1⁄4, LD 1⁄2, LD 1, LD 5 and LD 10. On May 15, 1980, new banknotes were issued for the LD 5 and LD 10 denominations (worth, at the time, £7 stg and £14 stg, or US$16 and US$32) and Libyan citizens were allowed one week to exchange their existing notes at the Central State Bank branches, after which the old LD 5 and LD 10 notes would be worthless. Persons making the exchange, however, were informed that only LD 1,000 worth of new notes would be allowed per customer, a move that "effectively wiped out the savings of the middle-class as well as the hoarded cash of the black marketeers" and that "brought a windfall of £1.5 billion to the cash-starved Treasury".  After a public uproar, Leader Muammar Gaddafi announced on June 11 that although the seized money would not be confiscated or invested without full consultation with the 167 local "People\'s Congresses" in Libya.'
				)
			)
		]
	},
	{
		id: 'MKD',
		excerpts: [
			en(
				wiki(
					'Macedonian denar',
					'Macedonia declared independence from Yugoslavia on 8 September 1991. At the time, the country was using the Yugoslav dinar. But secret preparations were begun to introduce its own currency, and by April 1992, Macedonia was ready to acquire monetary independence from Yugoslavia. On 26 April, the National Bank of Macedonia was established and the denar declared the national currency. Notes in the form of "value coupons" entered circulation the following day, and on 30 April 1992, the Yugoslav dinar ceased to be legal tender. In May 1993, the first denar was replaced at a rate of 100 to 1 by a new, permanent denar consisting of notes and coins.'
				)
			)
		]
	},
	{
		id: 'MLF',
		excerpts: [
			en(
				wiki(
					'Malian franc',
					'Until 1962, Mali used the West African CFA franc. The Malian franc was introduced that year at par with the CFA franc, but devalued relative to it in 1967 due to greater inflation in the country than had occurred in the CFA franc zone. In 1984, Mali readopted the CFA franc, with 2 Malian francs = 1 CFA franc.'
				)
			),
			en(
				wiki(
					'Malian franc',
					'1 July 1962 to 4 May 1967: Peg with the French franc (1 MLF = 0.02 FRF = 1 XOF).'
				)
			),
			en(
				wiki(
					'Malian franc',
					'5 May 1967 to 31 May 1984: Devalued by 50% (1 MLF = 0.01 FRF = 0.50 XOF) due to greater inflation in Mali than in countries using the CFA franc.'
				)
			)
		]
	},
	{
		id: 'MYR',
		excerpts: [
			en(
				wiki(
					'Malaysian ringgit',
					'On 12 June 1967, the Malaysian dollar, issued by the new central bank, Central Bank of Malaysia, replaced the Malaya and British Borneo dollar at par. The new currency retained all denominations of its predecessor except the $10,000 denomination, and also brought over the colour schemes of the old dollar. Over the course of the following decades, minor changes were made to the notes and coins issued, from the introduction of the M$1 coin in 1967, to the demonetization of RM500 and RM1,000 notes in 1999.'
				)
			),
			en(
				wiki(
					'Malaysian ringgit',
					'As the Malaysian dollar replaced the Malaya and British Borneo dollar at par and Malaysia was a participating member of the sterling area, the new dollar was originally valued at 8+4⁄7 dollars per 1 British pound sterling; in turn, £1 = US$2.80 so that US$1 = M$3.06. In November 1967, five months after the introduction of the Malaysian dollar, the pound was devalued by 14.3% from US$2.80 to US$2.40, leading to a collapse in confidence for the sterling area and its demise in 1972. The new currency stayed pegged to the U.S. dollar at US$1 = M$3.06, but earlier notes of the Malaya and British Borneo dollar were devalued from US$2.80 to US$2.40 for 8.57 dollars; consequently these notes were reduced in value to 85 cents per dollar.'
				)
			)
		]
	},
	{
		id: 'MZE',
		excerpts: [
			en(
				wiki(
					'Mozambican escudo',
					'The escudo replaced the real at a rate of 1 escudo = 1000 réis. It was equal in value to the Portuguese escudo until 1977. Initially, Mozambique had its own paper money but used Portuguese coins. Only in 1935 were coins issued specifically for use in Mozambique. In 1975, the metica was proposed as a replacement for the escudo, but it was not used. The escudo was replaced by the metical in 1980 at par.'
				)
			),
			en(
				wiki(
					'Mozambican escudo',
					'In 1914, provisional issues for 100 and 1000 escudos were introduced, alongside regular issues for 10, 20 and 50 centavos, by the Banco Nacional Ultramarino. Emergency issues of notes for 10, 20 and 50 centavos and 1 and 2+1⁄2 escudos were introduced in 1920, followed by regular issues for 1, 2+1⁄2, 5, 10, 20, 50 and 100 escudos. Emergency issues for 50 centavos and regular 500 and 1000 escudos notes were introduced in 1941. In 1976, 50, 100, 500 and 1000 escudos notes of the Banco Nacional Ultramarino were overprinted with the name of the new issuing bank, the Banco de Moçambique.'
				)
			)
		]
	},
	{
		id: 'MZN',
		excerpts: [
			en(
				wiki(
					'Mozambican metical',
					'On 1 July 2006, Mozambique redenominated the metical at a rate of 1000:1. The new ISO 4217 code is MZN. New coins and banknotes were introduced on 1 July 2006, and the transitional period during which both old and new meticais could be used lasted until 31 December 2006. During the conversion, the new currency was locally abbreviated as MTn, but has since largely returned to MT.'
				)
			),
			en(
				wiki(
					'Mozambican metical',
					'Mozambique will introduce a new series of metical notes and coins from June 16, 2024, which will progressively replace those that have been in circulation since 2006, the central bank governor announced on May 17th. [10]'
				)
			)
		]
	},
	{
		id: 'OMR',
		excerpts: [
			en(
				wiki(
					'Omani rial',
					"On 7 May 1970 the Saidi rial (named after the House of Al Said, not to be confused with Saudi riyal) was introduced as the currency of Oman to replace the Gulf rupee. It was equal to the British pound sterling and 1 Saidi rial = 21 Gulf rupees. The Saidi rial was subdivided into 1000 baisa. The Omani rial replaced the Saidi rial at par on 11 November 1972. At that time, the currency became pegged to the US dollar at 1 Omani rial = US$2.895, instead of the pound sterling, a rate that would continue until 1986, when it was devalued by about 9% to 1 Omani rial = US$2.6008. The currency name was altered due to the regime change in 1970 and the subsequent change of the country's name. Since 1975, new coins have been issued with the country's name given as Oman."
				)
			)
		]
	},
	{
		id: 'PLN',
		excerpts: [
			en(
				wiki(
					'Polish złoty',
					'As a result of inflation in the early 1990s, the currency underwent redenomination. Thus, on 1 January 1995, 10,000 old złoty (PLZ) became one new złoty (PLN). As a member of the European Union, Poland is obliged to adopt the euro when all specific conditions are met; however, there is no time limit for fulfilling all of them. (See Poland and the euro.)'
				)
			),
			en(
				wiki('Polish złoty', [
					'After the fall of communism in 1989 and resulting hyperinflation in 1990, the złoty was again redenominated. On 11 May 1994, a redenomination project from the NBP was approved; the act allowing the project to come into force was ratified on 7 July 1994.',
					'Redesigned coins and banknotes were released featuring Polish monarchs, which were printed by De La Rue in London (until 1997) and PWPW in Warsaw (from 1997).'
				])
			),
			pl(
				read(
					'Money.pl, from the Polish Press Agency, “Denominacja. Polacy przestali zarabiać i wydawać miliony”, 1 January 2015',
					'https://www.money.pl/gospodarka/wiadomosci/artykul/denominacja-polacy-przestali-zarabiac-i,82,0,1686098.html',
					[
						'W 1994 roku wszyscy Polacy byli milionerami. Dobre, miesięczne pensje oscylowały w granicach 10-20 milionów złotych. Ale też za gazetę codzienną trzeba był zapłacić od 5 do 10 tysięcy złotych.',
						'Wiele sklepów było zamkniętych, bo musiały się przestawić na księgowanie transakcji w nowych pieniądzach. W bankach tworzyły się ogromne kolejki, bo ludzie nie radzili sobie z wypełnianiem dokumentów przelewowych i zleceń w nowych pieniądzach. Nowością był też bilon, który w latach 80. praktycznie zniknął z rynku.'
					]
				)
			)
		]
	},
	{
		id: 'RON',
		excerpts: [
			en(
				wiki(
					'Romanian leu',
					'On 1 July 2005, the leu was revalued at the rate of 10,000 "old" lei (ROL) for one "new" leu (RON), thus psychologically bringing the purchasing power of the leu back in line with those of other major Western currencies. The term chosen for the action was "denominare", similar to the English term "redenomination". The adjustment was a difficult one for shoppers and many ATMs were inoperable and in need of reprogramming. The old ROL currency banknotes remained in circulation until 31 December 2006 (coins remained in circulation only until 31 December 2005), but all accounts were converted starting 1 July 2005. There is no conversion time limit between the currencies. Retailers had to display prices in both old and new currency from 1 March 2005 until 30 June 2006. The appreciation of the leu during 2005 was about 20% against a basket of major currencies.'
				)
			)
		]
	},
	{
		id: 'X-AOE',
		excerpts: [
			en(
				wiki(
					'Angolan escudo',
					'In 1953, Portugal began unifying the currencies of its colonies. This process was completed in Angola at the end of 1958, with the reintroduction of the escudo. The escudo was replaced in 1977 by the kwanza at par.'
				)
			),
			en(
				wiki(
					'Angolan escudo',
					'In 1952, the first escudo coins were introduced, although the escudo did not officially replace the angolar until the end of 1958. Silver 10 and 20 escudos were introduced in 1952, followed by bronze 50 centavos and 1 escudo, and cupro-nickel 2+1⁄2 escudos in 1953. Cupro-nickel replaced silver in the 10 escudos in 1969, with nickel replacing silver in the 20 escudos in 1971. Cupro-nickel 5 escudos were introduced in 1972.'
				)
			),
			en(
				wiki(
					'Angolan escudo',
					'In 1958, notes (dated 1956) were introduced by the Banco de Angola in denominations of 20, 50, 100, 500 and 1000 escudos. These five denominations were issued until the introduction of the kwanza.'
				)
			)
		]
	},
	{
		id: 'X-AOP',
		excerpts: [
			en(
				wiki(
					'Angolan escudo',
					"The introduction of the escudo in Portugal's colonies took place in 1914, three years after it occurred in Portugal. The escudo replaced the real at a rate of 1000 réis = 1 escudo. In 1928, the angolar was introduced. Banknotes were exchanged at a rate of 1.25 escudos = 1 angolar, whilst centavo coins used with the escudo continued to be used with the angolar with no change in value. The angolar was pegged at parity with the Portuguese escudo, as the Angolan escudo had been before 1928. Thus, the currency reform constituted a devaluation of the escudo banknotes."
				)
			),
			en(
				wiki(
					'Angolan escudo',
					'In 1914, the Banco Nacional Ultramarino introduced notes in denominations of 10, 20 and 50 centavos. 5 centavo notes followed in 1918, with 50 escudos introduced in 1920. In 1921, 1, 2+1⁄2, 5, 10, 20 and 100 escudo notes were added. State notes for 50 centavos were also introduced in 1921.'
				)
			)
		]
	},
	{
		id: 'X-ATT',
		excerpts: [
			en(
				wiki(
					'Maria Theresa thaler',
					'In 1741, the first MTT was struck according to the Reichsthaler standard with 1⁄9 of a Cologne mark of fine silver, or 25.98 grams. In 1750 a new thaler was struck with a gross weight of 1⁄10 of 1 Vienna mark of silver, 5⁄6 fine (with a fine silver content of 23.39 grams, or 1⁄10 of a Cologne mark). In 1751 this new standard Conventionsthaler was effectively adopted across the German-speaking world when it was accepted formally in the Bavarian monetary convention. This new, post-1751 thaler has continued as a trade coin ever since.'
				)
			)
		]
	},
	{
		id: 'X-BOS',
		excerpts: [
			en(
				wiki(
					'Bolivian sol',
					'In 1827, silver 1⁄2, 1, 2, 4 and 8 soles were introduced. These were followed by gold 1 and 8 scudos in 1831 and 1⁄2, 2 and 4 scudos in 1834. Silver 1⁄4 sol coins were issued in 1852 and 1853.'
				)
			),
			es(
				read(
					'Aramayo, A. (1871). Apuntes sobre el estado industrial, económico y político de Bolivia. Sucre: España, pp. 34 and 43, on the debased coin still in use after 1869 (p. 43 read on the page image)',
					'https://archive.org/details/apuntessobreele00aramgoog',
					[
						'ni circula en el pais otra moneda que la feble.',
						'Hay precipitacion de transacciones pecuniarias por una parte, mientras que por otra, nadie quiere vender sus productos, ni sus mercancias, aun cuando tiene necesidad de hacerlo, por no recibir esa maldita moneda que le quema las manos.'
					]
				)
			)
		]
	},
	{
		id: 'X-CRP',
		excerpts: [
			en(
				wiki(
					'Costa Rican peso',
					'In 1850, silver coins were issued in denominations of 1⁄16, 1⁄8 and 1⁄4 peso. In 1864, silver coins were introduced in denominations of 25 centavos and 1 peso. These were followed the next year by cupro-nickel 1⁄2 and 1 centavos and silver 5, 10 and 50 centavos, with gold 2, 5 and 10 pesos introduced by 1870. In 1889, Colombian 50 centavo coins were counterstamped and issued as 50 centavo coins in Costa Rica.'
				)
			),
			en(
				wiki(
					'Costa Rican peso',
					'Private banks issued notes between 1858 and 1896. The first to issue notes was the Banco Nacional de Costa Rica. The first notes were 2 pesos, followed by 10, 20, 25, 50 and 100 pesos. The Banco de Costa Rica issued peso notes between 1895 and 1899, in denominations of 1, 2, 5, 10, 20 and 100 pesos. The Banco de la Union issued notes between 1877 and 1889 for 1, 2, 5, 10, 25, 50 and 100 pesos. The Ferro Carril de Costa Rica (Costa Rican railways) issued notes in 1872 for 10, 25 and 50 centavos, 1, 2 and 5 pesos.'
				)
			)
		]
	},
	{
		id: 'X-DEG',
		excerpts: [
			en(
				wiki(
					'German mark (1871)',
					'The introduction of the German mark in 1873 was the culmination of decades-long efforts to unify the various currencies used by the German Confederation. The Zollverein unified in 1838 the Prussian and South German currencies at a fixed rate of 1 Prussian thaler = 1+3⁄4 South German gulden = 16.704 g fine silver. A larger currency convention in 1857 replaced the Prussian thaler with the Vereinsthaler of 16+2⁄3 g fine silver, equivalent to 1 North German thaler, 1+1⁄2 Austro-Hungarian florins, or 1+3⁄4 South German gulden.'
				)
			),
			en(
				wiki(
					'German mark (1871)',
					'The law of 4 December 1871 named one tenth of a new imperial gold coin a mark, divided it into 100 pfennigs and authorized gold coins of 10 and 20 marks. The Coinage Act of 9 July 1873 made the mark the unit of account of the Reich gold currency, which was to replace the state currencies. An imperial ordinance of 22 September 1875 set 1 January 1876 as the date on which the Reich currency came into force throughout Germany.'
				)
			)
		]
	},
	{
		id: 'X-DEH',
		excerpts: [
			en(
				wiki(
					'Hamburg mark',
					"Each mark was divided into 16 schilling, each of 12 pfennig. Three marks were equal to a Reichsthaler, Germany's main unit of currency which the Hamburger Bank (Bank of Hamburg) defined and maintained until 1875."
				)
			),
			en(
				wiki(
					'Hamburg mark',
					"The Vienna Monetary Treaty of 1857 unified the various German currencies with the Vereinsthaler of 16⅔ g fine silver, with Hamburg's Reichsthaler Banco worth 1.5169 Vereinsthaler. With full German unification in 1871 and the introduction of a uniform German gold mark currency in 1873 there was little need for an institution like the Hamburger Bank to verify the value of the currency of a unified Germany. The bank was closed in 1875 with the Reichsthaler Banco or 3 Marks Banco converted to 4.5 gold marks."
				)
			)
		]
	},
	{
		id: 'X-DEP',
		excerpts: [
			en(
				wiki(
					'Papiermark',
					'From 1914, the value of the mark fell. The rate of inflation rose following the end of World War I and reached its highest point in October 1923. The currency stabilized in November 1923 after the announcement of the creation of the Rentenmark, although the Rentenmark did not come into circulation until 1924. When it did, it replaced the Papiermark at the rate of 1-trillion (10¹²)-ℳ︁ to RM1. On 30 August 1924 the Rentenmark was replaced by the Reichsmark.'
				)
			),
			en(
				read(
					'Kollwitz, K., diary, 1922–23; German History in Documents and Images (in translation)',
					'https://germanhistorydocs.org/en/weimar-germany-1918-1933/kaethe-kollwitz-on-the-effects-of-hyperinflation-1922-23',
					[
						'Mrs. Kohlrausch is riding the streetcar with her six-year-old child. Outside, the child sees telegraph wires going up and down. “Mother, is that the dollar?”',
						'Hunger! One loaf of bread costs 140 billion! Then it was reduced to 80 billion.'
					]
				)
			),
			en(
				read(
					'Historisches Lexikon Bayerns, “Inflation, 1914–1923”',
					'https://www.historisches-lexikon-bayerns.de/Lexikon/EN:Inflation,_1914-1923',
					[
						'While one kilogram of rye bread cost 163 marks and 1 kilogram of beef 1,800 marks in Berlin on 3 January 1923, the corresponding prices were 233 billion marks and 4 trillion 800 billion marks on 19 November 1923.'
					]
				)
			)
		]
	},
	{
		id: 'X-DER',
		excerpts: [
			en(
				wiki(
					'Reichsmark',
					'The Reichsmark was introduced in 1924 as a permanent replacement for the Papiermark. This was necessary due to the 1920s German inflation which had reached its peak in 1923. The exchange rate between the old Papiermark and the Reichsmark was 1 ℛ︁ℳ︁ = 10¹² ℳ︁ (one trillion in American English and French, one billion in German and other European languages and British English of the time; see long and short scale). To stabilize the economy and to smooth the transition, the Papiermark was not directly replaced by the Reichsmark, but by the Rentenmark, an interim currency backed by the Deutsche Rentenbank, owning industrial and agricultural real estate assets. The Reichsmark was put on the gold standard at the rate previously used by the German mark, with the U.S. dollar worth 4.20 ℛ︁ℳ︁.'
				)
			)
		]
	},
	{
		id: 'X-FJP',
		excerpts: [
			en(
				CHALMERS(292, [
					'by the " Constitution Act of Fiji," it was declared that the right of coining money and of regulating the currency was vested in the newly-created King, acting by and with the advice of his Ministers',
					'which notes had been "of great public convenience,"',
					'Treasury notes were to be payable on demand in specie, or in Government Debentures bearing 10 per cent, interest.'
				])
			),
			en(
				wiki(
					'Fijian pound',
					'In 1871, £1 notes were issued at Levuka on the island of Ovalau. These were followed in 1873 by notes of the Fiji Banking and Commercial Company in denominations of 5/– and 10/– and £1 and £5. The Bank of New Zealand introduced notes in 1876 in denominations of £1, £5, £10 and £20, followed by 10/– notes in 1918. Bank of New South Wales issued £1 notes in 1901.'
				)
			)
		]
	},
	{
		id: 'X-GBP-ZA',
		excerpts: [
			en(
				wiki(
					'South African pound',
					'In 1825, an imperial order-in-council made sterling coinage legal tender in all the British colonies. At that time, the only British colony in Southern Africa was the Cape Colony. As time went on, sterling and its associated coinage became the currency of every British territory in Southern Africa. At that time sterling followed the Carolingian monetary system of a pound divided into 20 shillings, each of 12 pence.'
				)
			),
			en(
				wiki(
					'South African pound',
					'The pound sterling became the standard currency of the Cape of Good Hope colony in 1825 following an imperial order-in-council that was issued for the purpose of introducing sterling coinage into all British colonies. British coins then replaced the Dutch currency. Before a unified South Africa, many authorities issued coins and banknotes in values equivalent to sterling.'
				)
			),
			en(
				CHALMERS(235, [
					'Local effect was given to the Imperial legislation of 1825 by the passing of an Ordinance by the Governor in Council on 6th June 1825, which came into operation on 1st January 1826, and introduced sterling denominations of money into the public accounts. There was a great outcry against the valuation of the paper rix-dollar',
					'The only coins in circulation from 1825 onwards were British. Spanish dollars had ceased to be of practical importance for the purposes of currency, and were shipped off to Mauritius and elsewhere as soon as they were received in the colony from passing ships.'
				])
			)
		]
	},
	{
		id: 'X-GMP',
		excerpts: [
			en(
				wiki(
					'Gambian pound',
					'When the Gambia was granted internal self-government in October 1963, rather than being a constituent colony of British West Africa, the West African Currency Board ordered that the Gambian pound should replace the British West African pound in the colony, and an order for unique 10/-, £1 and £5 banknotes was lodged with British banknote printer Bradbury Wilkinson & Co. Ltd. The new notes were issued within four days of the new currency ordinance under the oversight of The Gambia Currency Board, which came into effect on 1 October 1964.'
				)
			),
			en(
				wiki(
					'Gambian pound',
					'On October 5, 1964, new banknotes were introduced by the Gambia Currency Board in denominations of 10/–, £1 and £5. All notes had a sailing boat with a forest background on the obverse and were produced until 1970.'
				)
			)
		]
	},
	{
		id: 'X-GUR',
		excerpts: [
			en(
				wiki(
					'Gulf rupee',
					"As a result of the strain on India's foreign reserves, in 1959 the Indian government created the Gulf rupee, initially at par with the Indian rupee. It was introduced as a replacement for the Indian rupee for circulation exclusively outside the country. Effectively, the common currency area now did not include India."
				)
			),
			en(
				wiki(
					'Gulf rupee',
					'On 6 June 1966, India devalued the rupee. Following the devaluation, several of the states still using the Gulf rupee adopted their own currencies. Kuwait had adopted the Kuwaiti dinar in 1961, pegged to the Indian rupee, which was still pegged to the pound sterling. Bahrain created the Bahraini dinar in 1965, at the rate of 1 dinar = 10 rupees. Qatar and most of the Trucial States (after 1971, United Arab Emirates) adopted the Qatar and Dubai riyal, which was equal to the Gulf rupee prior to its devaluation. Abu Dhabi used the Bahraini dinar until 1973. Oman continued to use the Gulf rupee until 1970, with the government backing the currency at its old peg to the pound, when it adopted the Omani rial.'
				)
			)
		]
	},
	{
		id: 'X-INE',
		excerpts: [
			en(
				wiki(
					'Portuguese Indian escudo',
					'The escudo was introduced for accounting purposes on 1 January 1959. Coins and banknotes were introduced in the latter half of 1959. The escudo replaced the rupia at the rate of 1 rupia = 6 escudos. This was due to the respective values of the Indian rupee (to which the rupia was pegged) and the Portuguese escudo, with one rupee equalling one shilling six pence (18 pence) sterling and one escudo equaling three pence.'
				)
			),
			en(
				wiki(
					'Portuguese Indian escudo',
					'Coins were introduced in November 1959 in denominations of 10, 30 and 60 centavos, 1, 3 and 6 escudos. The 10 and 30 centavos were struck in bronze, the others in cupro-nickel.  Except for the 10 centavos, which was minted in 1961, none of these coins were produced after 1959.'
				)
			),
			en(
				wiki(
					'Portuguese Indian escudo',
					'After Portuguese India was integrated by the Republic of India in 1961, the  Indian rupee became legal tender together with the escudo on 29 December 1961. The escudo was then withdrawn from circulation effective 15 May 1962.'
				)
			)
		]
	},
	{
		id: 'X-INP',
		excerpts: [
			en(
				wiki(
					'Portuguese Indian rupia',
					'Prior to 1668, the currency unit was Xerafim (xerafin, xeraphin). In 1666, the Portuguese administration struck a silver coin calling it double xerafin and this was declared equal to a rupia in circulation in India outside of Portuguese possessions. A xerafim was a convertible subunit of rupia, and it was unique to Portuguese colonies in India. One rupia equalled two xerafims.'
				)
			),
			en(
				wiki(
					'Portuguese Indian rupia',
					'Before 1871, the rupia was subdivided into 750 bazarucos, 600 réis (singular: real), 20 pardaus or 10 tangas. A rupia equaled two xerafims. After 1871, 960 réis or 16 tangas (worth 60 réis) equalled 1 rupia. The rupia was equal in value to the Indian rupee. This meant the tanga was equal in value to the Indian anna. In 1959, the currency was replaced by the escudo at the rate of 1 rupia = 6 escudos.'
				)
			)
		]
	},
	{
		id: 'X-JPC',
		excerpts: [
			en(
				wiki(
					'Japanese mon (currency)',
					'During the co-existence of the mon with the sen between 1870 and 1891, the metal content of the old currency became important. Official exchange for coins from 1871.6.27: 4 copper mon = 2 rin, 1 bronze mon = 1 rin (1 rin = 1/10 of a sen). So while not all mon were valued equally, their metal kind counted after the transition to decimal sen: bronze was valued more highly than copper. The first physical rin denomination was introduced in 1873 with the 1 rin coin (with the 5 rin coin introduced in 1916), as until that time the rin had existed only as an accounting unit (10 rin = 1 sen). The most current coin, the Tenpō Tsūhō (天保通寶, a coin with a face value of 100 mon) was valued at only 8 rin (0.8 sen) in that sen period.'
				)
			)
		]
	},
	{
		id: 'X-LUR',
		excerpts: [
			en(
				wiki(
					'Luxembourg franc',
					'In 1854, Luxembourg began issuing its own franc, at par with the Belgian franc (BF/FB). The Luxembourg franc followed the Belgian franc into the Latin Monetary Union in 1865. In 1926, Belgium withdrew from the Latin Monetary Union. However, the 1921 monetary union of Belgium and Luxembourg survived, forming the basis for the full Belgium-Luxembourg Economic Union in 1932. In 1935, the link between the Luxembourg and Belgian francs was revised, with 1 F = 1+1⁄4 BF.'
				)
			),
			en(LUXEMBOURG_1940)
		]
	},
	{
		id: 'X-LVT',
		excerpts: [
			en(
				wiki('Latvian lats', [
					'The first lats (symbol: ℒ︁𝓈) was first introduced on 3 August 1922, replacing the first Latvian ruble at a rate of ℒ︁𝓈 1 = Rbls 50. The lats was pegged against the gold standard from its introduction until 28 September 1936, when it was pegged against the British pound sterling  at a rate of 1 £ = 25,22 ℒ︁𝓈. However, as the pound still retained the standard, a link of sorts existed until 1940.',
					'the peg against the pound was in effect until 26 September 1939, when it was abolished to the decline of the pound due to the Second World War and the lats became a floating currency, regulated only if the exchange rate against the US dollar or the Swedish krona fluctuated for more than 5%.'
				])
			)
		]
	},
	{
		id: 'X-LYP',
		excerpts: [
			en(
				read(
					'Symes, P. “The Libyan Currency Commission”',
					'https://web.archive.org/web/2024/http://www.pjsymes.com.au/articles/libya-cc.htm',
					[
						'By the force of circumstances, this resulted in separate currencies circulating in each of the three provinces.',
						'The new Libyan currency was placed into circulation on 24 March 1952.',
						'1 Libyan pound = 480 British Military Authority Lire',
						'1 Libyan pound = 97½ Egyptian Piastres',
						'1 Libyan Pound = 980 Algerian Francs'
					]
				)
			),
			en(
				wiki(
					'Libyan pound',
					'In 1951, the pound was introduced, replacing the franc and lira at rates of £L1 = 480 lire = 980 francs and was equal in value to one pound sterling. While sterling was devalued in 1967, the Libyan pound did not follow suit, so one Libyan pound became worth £1 3s. 4d. sterling. The Libyan pound was replaced by the dinar at par in 1971 following the Libyan Revolution of 1969.'
				)
			)
		]
	},
	{
		id: 'X-MYD',
		excerpts: [
			en(
				wiki(
					'Malayan dollar',
					'The Board of Commissioners of Currency, Malaya, came into being in October 1938 following the Blackett Report which recommended that the sole power of issuing currency for the various Malay States, including Brunei, and the Straits Settlements should be entrusted to a pan-Malayan Currency Commission. Sir Basil Phillott Blackett was appointed in 1933 by the Secretary of State for the Colonies to lead a commission to consider the participation of the various Malay States, including Brunei, in the profits and liabilities of the Straits Settlements currency. The Blackett Report was adopted by the Government of the Straits Settlements, the Federated Malay States, Unfederated Malay States and Brunei. Legislation was enacted by the Straits Settlements Currency Ordinance (No. 23) of 1938, and ratified by the various states during 1939. The board started to issue currency in 1939.'
				)
			)
		]
	},
	{
		id: 'X-NFD',
		excerpts: [
			en(
				wiki(
					'Newfoundland dollar',
					'In 1865, Newfoundland adopted the gold standard, and the dollar replaced the pound at a rate of 1 dollar = 4 shillings 2 pence sterling or 1 pound = $4.80, slightly higher than the Canadian dollar (worth 4s 1.3d). The significance of this rating was that two cents was equal to one penny sterling. It was seen as a compromise between adopting the British system or the American system. It also aligned the Newfoundland unit to the dollar unit in the British Eastern Caribbean colonies. The West Indian dollar was directly descended from the Spanish dollar (pieces of eight). Newfoundland was unique in the British Empire in that it was the only part to introduce its own gold coin in conjunction with its gold standard. Newfoundland two-dollar coins were minted intermittently until the Newfoundland banking crash of 1894. In 1895, following this banking crisis, the Canadian banks moved into Newfoundland and the value of the Newfoundland dollar was adjusted to set it equal to the Canadian dollar, a devaluation of 1.4%. The Newfoundland dollar was replaced by the Canadian dollar at par when Newfoundland joined Canada in 1949.'
				)
			)
		]
	},
	{
		id: 'X-NIP',
		excerpts: [
			en(
				wiki(
					'Nicaraguan peso',
					'In 1878, cupro-nickel 1 centavo coins were introduced, followed, in 1880, by silver 5, 10 and 20 centavos. In 1898 and 1899, cupro-nickel 5 centavos coins were issued. These were the last coins of this currency to be minted.'
				)
			),
			en(
				read(
					'Bureau of the American Republics (1893). Nicaragua [a handbook]. Washington, pp. 70, 80 (read on the page images)',
					'https://archive.org/details/nicaraguaahandb00nicagoog',
					[
						'The unit of monetary value is the peso fuerte, or dollar; but foreign coins are allowed to circulate for their value in pesos fuertes. The Peruvian sol, the United States silver dollar, and all other Spanish American coins, are found in circulation, and received without difficulty. The subsidiary small coins are 5, 10, and 25 cents, and many of the old Spanish reals of 12½ cents are in circulation.',
						'The rates usually charged by the meal at the best hotels are: Early coffee, 25 cents; breakfast, 75 cents; dinner, 80 cents to $1. Board by the month is from $25 to $30, without room. An extra charge of $5 per month is usually made when meals are sent to the house of the boarder. Tea is rarely used and is only prepared at special request. Coffee and chocolate are the usual beverages, and both are invariably excellent.'
					]
				)
			)
		]
	},
	{
		id: 'X-PLB',
		excerpts: [
			en(
				wiki(
					'Polish złoty',
					'On 15 January 1945, the National Bank of Poland was formed, and a new printing plant opened in Łódź. The series II and III notes were designed by Ryszard Kleczewski and Wacław Borowski. The first three series were taken out of circulation in line with legislation signed on 28 October 1950, covering the introduction of a new złoty with a revived coinage system.'
				)
			),
			en(
				wiki(
					'Polish złoty',
					'In 1950, the third złoty (PLZ) was introduced, replacing all notes issued up to 1948 at a rate of one hundred to one, while all bank assets were re-denominated in the ratio 100:3. The new banknotes were dated 1948, while the new coins were dated 1949. Initially, by law with effect from 1950, 1 złoty was worth 0.222168 grams of pure gold. The banknotes were issued in denominations ranging from 10 zlotych to 2 million zlotych.'
				)
			)
		]
	},
	{
		id: 'X-RHP',
		excerpts: [
			en(
				wiki(
					'Rhodesian pound',
					'In 1964, coins were introduced for 6d, 1/–, 2/– and 2/6. These coins also bore a denomination in cents (5c, 10c, 20c and 25c, respectively), although Rhodesia did not decimalise until 1970. This was possibly for compatibility with the South African rand, which retained a fixed 2:1 parity with the Rhodesian pound until 1967. In 1968, 3d coins were introduced which did not bear a denomination in cents. All coins had the title of Queen Elizabeth II in English, rather than in Latin, as had been the case on the coins of Rhodesia and Nyasaland and Southern Rhodesia.'
				)
			),
			en(
				wiki(
					'Rhodesian pound',
					'Beginning in 1964, banknotes were issued in denominations of 10/–, £1 and £5. All notes featured Queen Elizabeth II on the obverse. The reverse designs were reused on the new dollar notes introduced on 17 February 1970. The Rhodesian dollar notes are similar to the earlier Rhodesian pound issues, but marked with the new currency units, the bank logo replaces the coat of arms, and the coat of arms replaces the portrait of Queen Elizabeth II.'
				)
			)
		]
	},
	{
		id: 'X-SER',
		excerpts: [
			en(
				wiki(
					'Swedish riksdaler',
					'In 1776, a new currency system was announced, which came into use at the beginning of 1777. The new currency was based on the riksdaler subdivided into 48 skilling (worth two old öre, sometimes spelled schilling with the plural schillingar), with each skilling further subdivided into 12 rundstycken. Copper coins were halved in value and only the most recent silver coins retained their face values.'
				)
			),
			en(
				wiki(
					'Swedish riksdaler',
					'The Scandinavian Monetary Union replaced the riksdaler riksmynt in 1873 with a new currency, the krona. An equal valued krone/krona of the monetary union replaced the three Scandinavian currencies at the rate of 1 krone/krona = 1⁄2 Danish rigsdaler = 1⁄4 Norwegian speciedaler = 1 Swedish riksdaler riksmynt.'
				)
			)
		]
	},
	{
		id: 'X-STE',
		excerpts: [
			en(
				wiki('São Tomé and Príncipe escudo', [
					'Initially, only banknotes were issued in the name of São Tomé and Príncipe and the colony used Portuguese coins. Only in 1929 were coins also issued for the colony.'
				])
			),
			en(
				read(
					'Foreign Office, Historical Section (1920). San Thomé and Principe (Peace Handbooks, no. 119). London: HMSO, pp. 35–36 (read on the page images)',
					'https://archive.org/details/peace-handb-v19-portuguese-poss',
					[
						'The only bank operating in the islands is the Banco Nacional Ultramarino, which was founded at Lisbon in 1865 and for four years received a Government subsidy. Under its charter it possesses the right to issue notes in the colonies but not at Lisbon. As its notes, unlike those of the Bank of Portugal, are convertible on demand, each branch maintains a silver reserve equal to one-third of its local circulation. The notes of one branch presented at another for encashment or credit, however, are subjected to a charge for exchange'
					]
				)
			),
			en(
				wiki(
					'São Tomé and Príncipe escudo',
					'In 1914, the Banco National Ultramarino introduced notes for 10, 20 and 50 centavos, followed by 5 centavos notes in 1918. In 1921, larger denominations of 1, 2+1⁄2, 5, 10, 20, 50 and 100 escudos were introduced. 500 escudos were introduced in 1956, followed by 1000 escudos in 1964.'
				)
			)
		]
	},
	{
		id: 'X-TNF',
		excerpts: [
			en(
				wiki(
					'Tunisian franc',
					'The franc replaced the rial in 1891 at the rate of 1 rial = 60 centimes. It consisted of both coins and banknotes produced specifically for Tunisia, although early banknotes were Algerian issues overstamped with "Tunisie". The franc was replaced in 1960 by the dinar at a rate of 1000 francs = 1 dinar, the dinar having been established as the unit of account in 1958.'
				)
			),
			en(
				wiki(
					'Tunisian franc',
					'The first coins denominated in francs were issued in 1887, before the franc became the currency of Tunisia. These were gold 25 rial coins which were also marked "15 F" to indicate their value in French francs. In 1891, bronze 1, 2, 5 and 10 centimes, silver 50 centimes, 1 and 2 francs, and gold 10 and 20 francs were introduced, all equal in size and composition to the corresponding French coins. The 1 and 2 centimes were only issued that year.'
				)
			)
		]
	},
	{
		id: 'X-TON',
		excerpts: [
			en(
				wiki(
					'Tongan pound',
					'Initially, when Tonga became a British protectorate, the Pound sterling was circulated as the official Tongan currency. This was supplemented from 1921 by sterling banknotes issued by the Tongan government which became the Tongan Pound.'
				)
			),
			en(
				little2017('2–5', [
					'Notes were issued for as little as 4 shillings, a denomination perhaps chosen because the value was close to 1 U.S. dollar and to the Spanish silver dollar',
					'the Commissioners of Currency decided to fix the Tongan pound to the Australian pound',
					'By the end of 1959, the value of notes in circulation was £280,747.90.',
					'The substantial increase in value can be attributed to rising prices and increased production of Tonga’s main export, copra',
					'On April 22, 1963, under the authority established by the Coinage Act of 1962, a series of gold coins memorializing the centenary of emancipation (the end of serfdom as a legal institution) were issued'
				])
			)
		]
	},
	{
		id: 'X-TWY',
		excerpts: [
			en(
				wiki(
					'Taiwanese yen',
					'In 1895, as a result of the First Sino-Japanese War, Qing China ceded Taiwan to Japan in the Treaty of Shimonoseki. The Japanese yen then became the currency of Taiwan, with distinct banknotes denominated in yen issued by the Bank of Taiwan from 1898. Only banknotes and stamp currency were issued.'
				)
			),
			en(
				read(
					'Davidson, J. W. (1903). The Island of Formosa, Past and Present. London: Macmillan, p. 618 (read on the page image)',
					'https://archive.org/details/islandofformosap00daviuoft',
					[
						'Most of the Chinese trade however, is conducted on a basis in which the Tamsui dollar is taken as a standard. When actual cash transfers, however, are required the equivalent in Silver Yen or Silver Notes is paid. Tamsui dollars owe their existence to the old custom of Chinese firms of mutilating with a metal punch, “Chopping” as it called, every dollar that passed through their hands. By constant chopping, the coin loses in weight, and eventually becomes a thin bowl shaped piece of junk, with little resemblance to a coin.',
						'The first attempt to circulate paper yen was an expensive experiment. The Chinese refused to accept it save at a great discount over silver coins, amounting to as much as 10% in some cases.',
						'This relieved the situation, the national note returned to its proper value as compared with silver, and the silver yen notes issued by the Bank of Taiwan were accepted by the Chinese because they found that they were convertible into silver.'
					]
				)
			),
			en(
				read(
					'Takekoshi, Y. (1907). Japanese Rule in Formosa, tr. G. Braithwaite. London: Longmans, Green, p. 281 (read on the page image)',
					'https://archive.org/details/japaneseruleinf00takegoog',
					[
						'in July, 1898, orders were issued that in Formosa one silver yen should pass unconditionally at current rates fixed by the Governor-General. Hence the Governor-General was obliged to do bankers’ work, and publish the current rate whenever any change was made.',
						'On the 1st of July, 1904, having decided that the gold standard should be adopted in Formosa as soon as possible, the Government allowed the Bank of Formosa to issue new paper money, hoping thereby to remedy the losses arising from the frequent changes in the value of silver.'
					]
				)
			)
		]
	},
	{
		id: 'X-USD-ZW',
		excerpts: [
			en(
				wiki('Zimbabwean dollar (1980–2009)', [
					'The use of foreign currencies was legalised in January 2009, causing general consumer prices to stabilise again after years of hyperinflation and price speculation. The move led to a sharp drop in the usage of the Zimbabwean dollar, as hyperinflation rendered even the highest denominations worthless. The Zimbabwean dollar was effectively abandoned as an official currency on 12 April 2009, when the Economic Planning Minister Elton Mangoma confirmed the suspension of the national currency for at least a year.',
					'On 29 January 2014, the Zimbabwe central bank announced that the US dollar, South African rand, Botswana pula, pound sterling, Euro, Australian dollar, Chinese yuan (renminbi), Indian rupee, and Japanese yen would all be accepted as legal currency within the country.',
					'In June 2015, the Reserve Bank of Zimbabwe began to formally demonetise the Zimbabwean dollar, reducing its value steadily to zero in order to complete a switch to the US dollar by the end of September 2015.'
				])
			)
		]
	},
	{
		id: 'X-VNL',
		excerpts: [
			en(
				wiki(
					'South Vietnamese đồng',
					'Following the defeat of South Vietnam by North Vietnamese forces, the first đồng was replaced by a new currency, known as the "liberation đồng", at a rate of 1 liberation đồng = 500 first đồng on September 22, 1975. The liberation đồng circulated until May 2, 1978, when the two Vietnamese currencies merged and the liberation đồng was replaced by the new Vietnamese đồng at a rate of 1 new đồng = 0.8 liberation đồng.'
				)
			),
			{
				lang: 'vi',
				cite: read(
					'Hà Minh Thảo, “Ba lần đổi tiền”, Radio Free Asia, 24 April 2015 (the author kept the accounts at an exchange desk in Saigon)',
					'https://www.rfa.org/vietnamese/SpecialTopic/40years-april30/change-money-haminhthao-04242015124546.html',
					[
						'Lúc 2 giờ ngày 22.09.1975, đài loan tin về quy định đổi tiền và kéo dài thời gian giới nghiêm đến 11 giờ sáng. Thời gian đổi tiền sẽ bắt đầu vào lúc 11 cho đến 23 giờ cùng ngày, tức chỉ có 12 giờ đồng hồ để hoàn thành việc thu và đổi tiền.',
						'Khi đồng bào trở lại nộp đơn, tôi đọc xét và ghi sổ kế toán, tiền cũ được Thủ quỹ tiền cũ nhận, đếm đúng với số khai, cắt góc tờ giấy bạc và lưu lại. Sau đó, Thủ quỹ tiền mới giao những tờ giấy bạc mới cho khách'
					]
				)
			}
		]
	},
	{
		id: 'X-WSP',
		excerpts: [
			en(
				wiki(
					'Western Samoan pound',
					'In 1914, following the New Zealand occupation of German Samoa, the pound sterling replaced the German mark as the currency of the territory. When the New Zealand pound broke its parity with the pound sterling in 1930 at the beginning of the Great Depression, the Samoan unit followed the same course as the New Zealand pound. There were no special issues of sterling coinage issued for Western Samoa. The circulating coinage was originally United Kingdom coinage and from 1934 it became predominantly the new New Zealand coinage.'
				)
			),
			en(
				wiki(
					'Western Samoan pound',
					'In 1915, the first, provisional notes (dated 1914 but issued 1915) were issued by the New Zealand Occupying Military force. These were overprinted one pound and five pound notes of the Bank of New Zealand signed by Lt. Colonel Logan. Overprinted Ten shillings notes of the Bank of New Zealand were added in 1920. In 1922, Treasury Notes were issued "by the authority of the New Zealand Government" in denominations of 10 shillings, 1 and 5 pounds. These notes were issued until 1961, when the Bank of Western Samoa took over paper money issuance. The Bank\'s first issues were overprints on the Treasury Notes. In 1963, regular type notes were introduced in identical denominations.'
				)
			)
		]
	},
	{
		id: 'X-XFF',
		excerpts: [
			en(
				wiki(
					'Florin',
					'The first minting of the florin occurred in 1252 in Florence. The golden coin was 3.49 g and had a diameter of 19.9 mm. At the time the value of the florin was equal to the lira of 20 shillings (soldi), with a shilling divided into 12 pfennigs (piccoli). However, by 1500 the florin had appreciated; seven lire amounted to one florin.'
				)
			)
		]
	},
	{
		id: 'X-XLP',
		excerpts: [
			en(
				wiki('Coinage of Philip IV of France', [
					'This landmark coin of Philip the Fair, called a "Masse d\'or"',
					'It was minted from 10 January 1296 to August 1310.',
					'At minting, the coin was attributed an account value of 25 sols tournois (one pound parisis).'
				])
			),
			fr(
				read(
					'Dérens, J. “Parisis, monnaie”, Encyclopædia Universalis',
					'https://www.universalis.fr/encyclopedie/parisis-monnaie/',
					"Avec la réforme monétaire de Saint Louis et la frappe de nouvelles espèces monétaires (gros sou tournois, écu d'or), le denier parisis tend à se transformer en monnaie d'appoint, mais le sou et la livre parisis subsistent comme monnaie de compte concurremment avec le sou et la livre tournois, d'utilisation beaucoup plus générale. Ce double système de monnaie de compte subsista jusqu'en 1667 : à cette date, la livre parisis fut supprimée"
				)
			)
		]
	},
	{
		id: 'X-XLT',
		excerpts: [
			en(
				wiki(
					'Livre tournois',
					'It was the basis of the revolutionary French franc of 1795, defined as 4.5 grams of fine silver exactly.'
				)
			),
			en(
				wiki(
					'Livre tournois',
					'In France, the livre was worth 240 deniers (the "Tours penny"). These deniers were first minted by the abbey of Saint Martin, in the province of Touraine. Soon after Philip II of France seized the counties of Anjou and Touraine in 1203 and standardized the use of the livre tournois there, the livre tournois began to supersede the livre parisis (Paris pound) which had been up to that point the official currency of the Capetian dynasty.'
				)
			)
		]
	},
	// R-124
	{
		id: 'X-VNQ',
		excerpts: [
			en(
				read(
					'White, J. (1824). A Voyage to Cochin China. London: Longman, pp. 212, 257–258 (by an American naval officer who reached Saigon in 1819; “mot quan” is “one quan”; read on the page images)',
					'https://archive.org/details/voyagetocochinch00whitrich',
					[
						'They are strung up on a ligature, made generally of the fibres of the pine-apple leaf. Sixty of these make one mace, and ten mace, or six hundred sepecks, make one quan. The string is divided in the middle by a knot, and five mace, or three hundred sepecks, strung on each side, and the ends tied together.',
						"The old cry of Mot quan now saluted our ears, and on turning towards it, we found it to proceed from a mandarin's galley coming up the river. The meaning of this monotonous interjection, which had before (as has been mentioned) excited our attention, we now learnt, was caused by a feeling of reproachful derision towards the government, excited by the scantiness of the pay of the rowers, (one quan per month,) who were soldiers"
					]
				)
			),
			en(
				read(
					'Shortland, J. R. (1875). The Persecutions of Annam. London: Burns and Oates, p. 224 (a missionary held in the dungeons of Huế about 1841)',
					'https://archive.org/details/persecutionsofan00shoriala',
					[
						'The next day two men were sent at his instance to inquire how I was, and to ask if I could travel; and they assured me that the most ample precautions had been taken by the mandarin to lessen the fatigues of the journey, and that, in this view, he had paid from money of his own as much as six ligatures, or about twelve shillings.'
					]
				)
			),
			fr(
				sapequesPress(
					'L’Éveil économique de l’Indochine, 5 February 1933',
					'la ligature vaut 60 grandes sapèques ou 100 petites, ou encore 600 sapèques de zinc'
				)
			),
			fr(
				schroeder1905(
					312,
					'Actuellement (1898), la piastre ne se change plus à Hà nội que contre six ligatures, alors qu’autrefois (1883) elle se changeait facilement contre huit ligatures et quelques tiền'
				)
			),
			fr(
				schroeder1905(
					313,
					'Les sapèques de zinc manquent de solidité, elles sont très cassantes et se brisent comme du verre'
				)
			)
		]
	},
	{
		id: 'X-UZB',
		excerpts: [
			en(
				becker1968(
					158,
					'Since the rate of exchange on Bukharan tangas was usually around 20 kopeks, speculators in the early nineties would buy silver bullion in Russia, have it minted into tangas in Bukhara, and then exchange the tangas in Russia for rubles'
				)
			),
			ru(
				logofet1911(
					71,
					'обязательно исчислялась во всемъ Ханствѣ въ 15 коп., а вѣсъ ее равнялся бы 60 долямъ серебра'
				)
			),
			ru(
				logofet1911(
					72,
					'въ Ханствѣ многія сдѣлки даже въ самой Бухарѣ между русскими и бухарскими купцами производятся на теньгу'
				)
			),
			ru(
				read(
					'Мирза Салимбек, Тарих-и Салими, transl. Н. К. Норкулов (Tashkent, 2009), p. 225',
					'https://archive.org/details/2009_20261107',
					'Бухарская серебряная теньга, которую русские приравнивали к пятнадцати копейкам, и сейчас находятся в обращении. Их берут за десять русских тенег и они имеются у менял'
				)
			)
		]
	},
	{
		id: 'X-UZV',
		excerpts: [
			en(
				doc('macgahan-1874-money', [
					'The standard of money in Khiva is the silver kokan, or tenga, which is worth twenty kopeks. Nine kokans make a tilla, a gold coin, worth one ruble and eighty silver kopeks, or two paper rubles.',
					'There is a small copper coin, the pul or cheka'
				])
			),
			en(
				doc('schuyler-turkistan-1', [
					'In Khiva there are two kinds of tillus, the large, worth eighteen tengas, and the small, worth nine.',
					'In Bukhara there are from forty-four to sixty',
					'and in Khiva from thirty-five to seventy, according to their abundance.'
				])
			),
			ru(
				masalsky1913([
					'Основной монетной единицей въ Хивинскомъ ханствѣ служитъ серебряная теньга, стоимостью на наши деньги около 20 коп.; въ теньгѣ содержится 32 мѣдныхъ пулы. Золотыми монетами, встрѣчающимися нынѣ въ обращеніи очень рѣдко, являются: тилля (9 тенегъ, около 1 р. 80 коп.) и пухта-тилля (двойная тилля). Въ 1892 году Хивинскому хану было воспрещено чеканить теньгу, и это обстоятельство повело къ быстрому распространенію русскихъ денежныхъ знаковъ въ ханствѣ; тѣмъ не менѣе, въ обращеніи имѣется еще весьма значительное количество теньги.'
				])
			)
		]
	},
	{
		id: 'X-UZQ',
		excerpts: [
			fr(
				read(
					'Nalivkine, V. P. (1889). Histoire du khanat de Khokand, translated by A. Dozon. Paris: Leroux, pp. 136 and 205',
					'https://archive.org/details/histoiredukhanat00nali',
					[
						'Cette entrée fut triomphale, on jeta des monnaies d’argent à la foule',
						'Aziz-Parvanatchi s’aperçut, à son grand déplaisir, qu’il manquait d’argent. Pour y remédier, il imagina d’établir quelques impôts supplémentaires, extraordinaires',
						'Ces taxes frappaient les monnaies d’or et de cuivre, les bêtes de somme et de trait, etc.',
						'Par exemple le miss-pouli était exigé chaque fois que le khan avait besoin de faire fondre une ou plusieurs pièces de canon.'
					]
				)
			),
			en(wiki('Kokand tenga', 'There was no fixed relationship between the three denominations.')),
			en(
				doc('schuyler-turkistan-1', [
					'The monetary unit in Central Asia is a small silver coin called a tenga',
					'By a decree of the Ministry of Finance in 1869 the value of a tenga was fixed at twenty kopeks'
				])
			),
			en(
				doc(
					'schuyler-turkistan-1',
					'the government by the autumn of 1874 had accumulated 3,750,000 tengas for the purpose of recoining at the value of 750,000 rubles'
				)
			)
		]
	},
	// R-129
	{
		id: 'X-NSC',
		excerpts: [
			en(
				wiki(
					'Nova Scotian pound',
					"The Halifax rating of five shillings represented a sixpence increase in the valuation as compared to a dollar's value in sterling, thus creating an exchange rate of 9:10 between sterling and Nova Scotia currency (or £100 sterling = £111.11 Nova Scotian). This valuation was gradually replaced in the mid-1830s by a 100:125 exchange rate, which stood until the Nova Scotian dollar replaced it in 1860 at a rate of $4 = £1 (or $1 = 5/–)."
				)
			)
		]
	},
	{
		id: 'X-NSD',
		excerpts: [
			en(
				wiki(
					'Nova Scotian dollar',
					'Consequently the Nova Scotian dollar was worth less than the New Brunswick and Canadian dollars, which were each worth 4s 1.3d sterling. The Nova Scotian dollar was replaced by the Canadian dollar in 1871 at a rate of 73 Canadian cents = 75 Nova Scotian cents, thus reconciling the difference between the two currencies.'
				)
			),
			en(
				wiki('Nova Scotian dollar', [
					'Between 1861 and 1864, bronze ½ and 1 cent coins were issued. These were the only coins issued for the Nova Scotian dollar. A half-cent coin was required because British six-pence coins in circulation were valued at 12½ Nova Scotian cents.',
					'three chartered banks issued paper money in Nova Scotia, the Bank of Nova Scotia, the Halifax Banking Company and the Merchants Bank of Halifax. The private banks all issued notes in a single denomination, 20 dollars.'
				])
			)
		]
	},
	{
		id: 'X-PEP',
		excerpts: [
			es(
				dargent2021(
					55,
					'Las monedas venían acuñándose con los pesos y leyes que se heredaron del virreinato, es recién con el reglamento del 24 de abril de 1830 que se confirma lo que de hecho se venía haciendo que consistía en que las monedas de oro debían tener la ley de 21 quilates'
				)
			),
			en(
				flatt1988([
					'If the people did not know that the coins had lost a significant part of their value, the foreign merchants did. They began to pay a premium of up to 30% for Peruvian coins of the full legal fineness.',
					'by the first part of 1839, the only coins remaining in circulation in all of Peru were the debased pesetas and cuatros of Bolivia and South Peru.',
					'The poor had suffered the most because they were unable to increase the price of their labor; having little money, they would not benefit from the reimbursement.',
					'No provision was made for recall of the existing moneda feble, but the debased peso’s value was established as 80 centavos worth of the new coins.'
				])
			),
			es(
				dargent2021(83, [
					'Para remediar éstos males y satisfacer las necesidades y pago de mi tropa, se me ocurrió establecer un volante capaz de acuñar moneda pequeña de dos reales con la misma ley que tenía la boliviana, solo en la cantidad suficiente a producir lo necesario para cubrir mis necesidades y las que he mencionado del lugar.',
					'consulté mi pensamiento y lo traté con los principales comerciantes y mineros, quienes, no solo la consideraron buena y útil, sino que la aplaudieron como salvadora de la situación',
					'El Presidente Castilla ordenó al nuevo prefecto detener la producción de la moneda feble, lo que se concretó el 21 de agosto.'
				])
			)
		]
	},
	{
		id: 'X-CRM',
		excerpts: [
			es(
				read(
					'A witness at Cartago, 23 August 1703, and Governor Granda y Balbín’s order of 8 July 1709, in Chacón Hidalgo, M. (2008). “El cacao como moneda en Costa Rica en el siglo XVIII”. Diálogos, special number, pp. 734–736',
					'https://revistas.ucr.ac.cr/index.php/dialogos/article/view/31194',
					[
						'la gente Pobre y espesialmente Pobres Viudas y guerfanas no les sirve su trabajo por Pagarselo en cacao Generos que an introducido no Resivirlo por ningun Genero de mantenimiento',
						'mirando las muchas nesesidades que padesen, y que mas fasil les es allar el rreal de cacao, que de plata',
						'mando, que desde oi dia de la fecha, en adelante, todos los vezinos criadores deganadoz',
						'las que bendieren candelas, maís, dulse, sal, leña, manteca, javon, sevo, y demas cosas tocantes al mantenimiento resivan por ello, cacao, siendo bueno de dar y rresevir'
					]
				)
			),
			es(
				read(
					'A church endowment, 16 March 1735, in Archivos Nacionales, Índice de los protocolos de Cartago, vol. 3 (San José, 1909 on), p. 185',
					'https://archive.org/details/indicedelosproto03cost/page/n188',
					[
						'El Sarjento Mayor don Francisco de la Madriz Linares, como albacea testamentario de don Antonio González, funda la capellanía que éste ordenó en su testamento de 16 de agosto 1734. Capital, mil pesos de cacao, que es la moneda corriente en esta provincia por carecerse en ella de toda entrada de plata. La sitúa sobre una hacienda nueva de 2,000 árboles de cacao'
					]
				)
			),
			es(
				CHACON(739, [
					'en 1790 se definió en Cartago el precio de de la carne en “ocho libras de carne, pr un real de plata, y seis pr uno de cacao”',
					'el cacao era perecedero, por lo que su acumulación se hacía difícil después de dos años, período después del cual la almendra empieza a podrirse.'
				])
			)
		]
	},
	{
		id: 'X-CNC',
		excerpts: [
			en(
				read(
					'Tamagna, F. M. (1942). Banking and Finance in China. New York: Institute of Pacific Relations, p. 140 (read on the page image)',
					'https://archive.org/details/in.ernet.dli.2015.224313',
					[
						'The Central Bank of China also issued special notes, based on an accounting gold currency, the Customs Gold Unit, which was introduced in 1930 on the basis of a hypothetically pure gold content of 60.1866 centigrams, gold coins were never actually minted, however.',
						'The buying and selling of Customs Gold Units became a general practice, and importers found it convenient to keep current accounts with the Central Bank of China and to pay duties by checks drawn on these accounts. This procedure actually hindered the issue of Customs Gold Unit notes, and the amount in actual circulation always remained rather insignificant.'
					]
				)
			)
		]
	},
	{
		id: 'X-XCA',
		excerpts: [
			en(
				wiki(
					'Central American Republic real',
					'Federation coins were minted in Guatemala, Costa Rica, and Honduras, while additional provisional issues were minted at various points in Costa Rica, Honduras, and El Salvador.'
				)
			),
			en(
				read(
					'Dunlop, R. G. (1847). Travels in Central America. London: Longman, pp. 322–324 (read on the page images)',
					'https://archive.org/details/travelsincentral00dunl',
					[
						'The current money of Central America, with the exception of Honduras, is nearly the same as the Spaniards left it',
						'It consists principally of pieces of silver rudely cut and stamped, of the value of from one half to four reals',
						'It is also most embarrassing for a stranger to count any large amount, or even distinguish the different values.',
						'the government of Costa Rica, so much superior to that of the other states in most other respects, has lately given the bad example of coining a depreciated small silver money; which is not received except in that state, all the natives of Central America being excellent judges of the purity of the precious metals.'
					]
				)
			),
			en(
				eckfeldt1852(2, [
					'It is not easy to keep pace with the fluctuations in the coinage of this country, any more than with its political history.',
					'The country now seems to be divided (we judge by the coins) into two distinct republics, — Central America and Costa Rica.',
					'The coins of Costa Rica, the seceding state, are in several respects quite remarkable; and in this particularly, that the gold pieces are among the handsomest that are current in the world, while the silver are beyond comparison the rudest; at least, the samples that we have seen.'
				])
			)
		]
	},
	{
		id: 'X-NFP',
		excerpts: [
			en(
				CHALMERS(
					170,
					'So far as can be gathered now, the early metallic standard of Newfoundland, as of other British Colonies on the mainland of America, was the Spanish dollar, rated at 5 s. currency, and forming almost the entire metallic currency.'
				)
			),
			en(
				read(
					'Jukes, J. B. (1842). Excursions in and about Newfoundland, during the Years 1839 and 1840. London: John Murray, vol. 2, pp. 29–30, on a fisherman’s wedding (read on the page images)',
					'https://archive.org/details/excursionsinand01jukegoog',
					[
						'A plate of cake was next produced and put upon the table: the bride and bridegroom came forward, took a piece of cake, and deposited several dollars on the table before the priest. Each one in the room then came forward and took a piece of cake, leaving a dollar before the priest, who stood behind the table thanking them as they came up. I had nothing but two-dollar notes in my pocket, of which I laid down one, when Father D. took it up, looked at it, shook his head, and said, “Ah, sir, upon my word, that’s too much! A five pound note!”',
						'When all had made their contributions, they stood round while he counted the money and declared its amount, stating it, if I recollect rightly, at something under 10l., which with my 5l., as he was pleased to call it, made nearly 15l.'
					]
				)
			),
			en(
				CHALMERS(
					171,
					'the sovereign being regarded as equalling 24 s. currency. This rating of the sovereign was confirmed by Law of May 1856'
				)
			),
			en(
				CHALMERS(172, [
					'By 1860 the Spanish dollar had ceased to circulate ; the currency consisted of British and American gold (the eagle passing at 49 s. 3d.)',
					'Tokens formed the greater part of the copper currency. The old 5 s. rating of the dollar was retained as the basis of the main Colonial Act, viz., that passed on 25th March 1863'
				])
			)
		]
	},
	{
		id: 'X-VEP',
		excerpts: [
			en(
				commercialRelations1856(
					3,
					441,
					'Venezuela has no coin of her own except copper. She has, by a law of March, 1848, permitted gold and silver coin of most nations to be introduced, and fixed their value'
				)
			),
			en(
				commercialRelations(
					'1866–67',
					762,
					'The dollar currency of Venezuela is equal to 74 42-100 cents, estimated in American or Spanish silver dollars.'
				)
			)
		]
	},
	{
		id: 'X-PEI',
		excerpts: [
			es(
				armas2001(81, [
					'el inca billete -como se le llamó a esta obligación- creaba muchas dudas en un mercado en el que circulaban billetes de soles, monedas de plata en soles y pesetas del inca de oro',
					'le dio el carácter de curso forzoso y estableció su paridad con el oro y la plata. Se decidió finiquitar la vida del billete de sol, que ya no podía usarse por razones prácticas. El 13 se estableció su cambio a 8 billetes soles por inca billete'
				])
			),
			en(
				wiki('Peruvian inca', [
					'The inca appeared on two series of banknotes, one consisting of overprints on earlier notes, the other a regular issue. The overprinted denominations were 1 real de inca, surcharged on old 1 sol notes, 5 reales de inca, stamped on old 5 soles notes, and 100 centavos de inca (i.e., 1 inca), surcharged on old 100 soles notes.'
				])
			)
		]
	},
	{
		id: 'X-PEB',
		excerpts: [
			es(
				dargent2021(
					180,
					'el cambio libre era de un sol metálico por 33.33 de papel mientras que el oficial era de 25.50'
				)
			)
		]
	},
	{
		id: 'X-PEL',
		excerpts: [
			en(
				read(
					'Enock, C. R. (1908). Peru: Its Former and Present Civilisation, History and Existing Conditions. London: T. Fisher Unwin, pp. 282–283 (read on the page image)',
					'https://archive.org/details/peruitsformerpre00enocuoft',
					[
						'In 1897 the gold standard was adopted, and the Peruvian pound made the monetary unit',
						'silver sols were melted down, and the bars sold in London for gold, and a surcharge of 5 per cent. levied on Custom House payments made in silver coin. Further, the gold pound was coined with the same weight and fineness as the British sovereign, and legalised as the equivalent of 10 silver sols.',
						'The British gold sovereign, therefore, is legal tender in Peru to-day, and passes current everywhere.'
					]
				)
			),
			en(
				wiki(
					'Peruvian libra',
					'Between 1914 and 1918, Cheques Circulares were issued redeemable by six banks for Lp. 1⁄2, Lp. 1, Lp. 5 and Lp. 10. The Reserve Bank of Peru took over the production of paper money in 1922, introducing notes for the same denominations as the earlier cheques.'
				)
			)
		]
	},
	{
		id: 'X-BMP',
		excerpts: [
			en(
				read(
					'Jones, J. M. (1876). The Visitor’s Guide to Bermuda. London: Reeves & Turner, “Memoranda” (read on the page image)',
					'https://archive.org/details/cihm_64467',
					'The money in circulation is principally English gold, silver, and copper. The sovereign, or £1 is equal to $4.86⅔ Canada currency. The American $20 gold piece is equal to £4-3-4; the $10- £2-1-8, and $5 £1-0-10. No paper currency exists in Bermuda, and what will be much regretted by visitors, no bank is established there.'
				)
			),
			en(
				read(
					'The Royal Gazette (Bermuda), “Taking note of decimal currency, 25 years on”, 7 February 1995',
					'https://www.royalgazette.com/other/news/article/20110209/taking-note-of-decimal-currency-25-years-on/',
					[
						"The reasons for Bermuda's decision to decimalise were based on the fact that American and Canadian decimal currencies were already in circulation, on the serious concern that a 1967 devaluation of the British pound might have prohibited the use of UK coinage locally, and on the desire to get in an order for new coins to the Royal Mint before the other Commonwealth countries that were also planning to decimalise."
					]
				)
			),
			en(
				read(
					'Bernews, “Bermuda Dollar Introduced 52 Years Ago”, 6 February 2022',
					'https://bernews.com/2022/02/introduction-bermuda-dollar/',
					[
						'‘Decimalisation Day’ was declared and all local banks were closed for three days in order to facilitate the changeover of currency, which the BMA and Government had spent the previous year planning. The former Bermuda currency notes were gradually withdrawn from circulation, and by 30 June 1970, all of the old currency was demonetised, or stripped of its value and status as money.'
					]
				)
			)
		]
	},
	{
		id: 'X-BCD',
		excerpts: [
			en(
				read(
					'Colonial Office minute on Governor Douglas’s despatch of 7 May 1860, CO 60:7, no. 6340, f. 231. The Colonial Despatches of Vancouver Island and British Columbia, University of Victoria',
					'https://bcgenesis.uvic.ca/B60046.html',
					[
						'the general practice of both Colonies is to keep accounts in Dollars & cents, & pay them (as far as gold money is concerned, & chiefly) in gold Dollar pieces of the U. States.',
						'The Governt however in both Colonies keeps accounts & expresses taxes & salaries in Sterling'
					]
				)
			),
			en(
				read(
					'Governor Seymour to Edward Cardwell, 15 May 1865, CO 60:21, no. 6412, f. 490. The Colonial Despatches of Vancouver Island and British Columbia, University of Victoria',
					'https://bcgenesis.uvic.ca/B65054.html',
					[
						'I have the honor to forward an Authenticated and two plain Copies of an Ordinance of the recent Session of the Legislature of this Colony',
						'Much as I approve of the simplicity of the Decimal system of Accounts, I do not approve of our taking a Foreign Coinage as the Standard, and regulating our own Gold Coins thereby.'
					]
				)
			)
		]
	},
	{
		id: 'X-PAP',
		excerpts: [
			en(
				read(
					'House of Commons, 21 February 1927, Hansard, vol. 202, c. 1379 (the Secretary of State for the Colonies, answering why another king’s head was on the coins of Palestine)',
					'https://api.parliament.uk/historic-hansard/commons/1927/feb/21/coinage',
					[
						'the currency at present in use in Palestine is Egyptian currency. This will be replaced by a new Palestine currency as soon as the latter is available, which will probably be by the autumn. The new coins will be the mil, or one thousandth of a Palestine pound, and multiples of the mil. The inscriptions will be in the three official languages of the country, English, Arabic and Hebrew.',
						'Can the right hon. Gentleman tell us what King’s head is on the coins now?',
						'Yes—that of King Fuad, of Egypt.',
						'Will the King of England’s head appear on the new coinage?',
						'No.'
					]
				)
			),
			en(
				read(
					'Jewish Telegraphic Agency, “New Palestine Currency Officially Introduced”, 3 November 1927',
					'https://www.jta.org/archive/new-palestine-currency-officially-introduced',
					'The population of Palestine went through a feverish day of financial transaction yesterday when the amount of one million Egyptian Pounds was withdrawn from circulation and the Palestine currency substituted. The new currency, the Palestinian pound, was officially introduced. Throughout the day banks were busy handing out the new currency in exchange for the old.'
				)
			)
		]
	},
	{
		id: 'X-DOT',
		excerpts: [
			es(
				garciaModerna(34, [
					'disponiendo el 23 la emisión por el tesoro de la República, bajo la garantía de la junta de crédito nacional, de un valor de cien mil pesos fuertes en billetes de los tipos de cinco, diez, veinte y cuarenta centavos'
				])
			),
			es(
				garciaModerna(149, [
					'las oficinas fiscales aceptarían como metálico el papel moneda circulante, al cambio de cinco unidades de papel por una en dinero fuerte'
				])
			),
			es(
				garciaModerna(156, [
					'reducido á las transacciones de cambalache por haberse el pueblo negado á recibir el papel moneda en circulación'
				])
			),
			es(
				garciaModerna(190, [
					'el decreto de 11 de febrero fijando definitivamente el cambio de cuatrocientas unidades papel por un peso fuerte, de las emisiones correspondientes á las decretadas el 23 de octubre de 1865, el 12 de marzo, 13 de abril y 29 de julio de 1866; el 31 de mayo, 20 de octubre y 30 de noviembre de 1867'
				])
			)
		]
	},
	{
		id: 'X-DOS',
		excerpts: [
			en(
				commercialRelations(
					'1896–97',
					763,
					'The currency of the country consists of the depreciated paper of the National Bank, and of Dominican silver money. The new Dominican silver dollar is so much cheaper than the Mexican dollar, that this last has in consequence been promptly driven out of the country.'
				)
			),
			en(
				schoenrich1918(
					384,
					'In 1895 and 1897 President Heureaux issued more silver coins or, rather, coins washed over with silver, to the nominal amount of $2,250,000'
				)
			)
		]
	},
	{
		id: 'X-DOR',
		excerpts: [
			es(
				garciaCompendio(
					242,
					'el aumento repentino de esta especie funesta y perjudicial vino á destruir el equilibrio mercantil, porque la desconfianza alejó por de pronto el metálico de todos los mercados'
				)
			),
			es(
				garciaCompendio(
					400,
					'el gobierno recogería el papel moneda circulante en un término que no exedería de un año'
				)
			)
		]
	},
	{
		id: 'X-CWP',
		excerpts: [
			en(
				read(
					'Curaçao History (with the Money Museum, Willemstad), “1799: Yotin Kòrtá”',
					'https://www.curacaohistory.com/1799-yotin-korta',
					[
						'Governor Johan Lauffer had 8,000 Spanish silver pesos (8 reales) cut into four pieces and gave each quarter piece the value of 3 reales. Because of the unorthodox production method, these new coins were named guillotine after the decapitation instrument of the French revolution. In time these guillotines were referred to as “Yotín Kòrtá” (Cut Guillotines).'
					]
				)
			),
			nl(
				simons1868(
					124,
					'De boeken werden gehouden in peso’s, realen en stuivers. De peso op acht realen en de reaal op zes stuivers gerekend.'
				)
			),
			nl(
				simons1868(
					125,
					'zoodat de Nederl. gulden met zijn onderdeelen en koperstukken de standpenning werd'
				)
			)
		]
	},
	{
		id: 'X-AUC',
		excerpts: [
			en(
				wiki(
					'Currency lads and lasses',
					'In the early years of the Colony of New South Wales, the term "currency" was used to refer to any money other than pound sterling, which was the only legal tender. Owing to a shortage of sterling, "currency" circulated freely, but was not always accepted – the term carried implications of illegality, inferior quality, and subordination. By analogy, the children of convicts came to be known as "currency", in contrast to those born from exclusives, the "sterling".'
				)
			),
			en(
				book(
					'chalmers-1893',
					244,
					'a currency, consisting principally of personal promissory notes, was established in the colony. The numerous issues, however, of these notes caused great inconvenience from frequent failures and forgeries'
				)
			),
			en(
				butlin1953(
					72,
					'Before 1810 it meant primarily copper coin, promissory notes and at times wheat. Under Macquarie it was perhaps more restricted, usually signifying promissory notes, while by the middle 1820’s it had come to include dollars when these were reckoned as equivalent to 5s.'
				)
			)
		]
	},
	{
		id: 'X-NOR',
		excerpts: [
			{
				lang: 'no',
				cite: read(
					'Norges Bank, “1816 – Sølvskatten”',
					'https://www.norges-bank.no/tema/Om-Norges-Bank/historie/norges-banks-historie/e2-artikkel2/1816-/1816-solvskatten/',
					[
						'Sølvskatten skulle betales i gull- eller sølvmynter, eller ved å deponere sølvgjenstander. Mange måtte bruke familiens sølvgjenstander, herunder arvesølv, til betalingen.'
					]
				)
			},
			{
				lang: 'no',
				cite: read(
					'Norges Bank, “1842”',
					'https://www.norges-bank.no/tema/Om-Norges-Bank/historie/norges-banks-historie/e2-artikkel2/1842-/',
					[
						'I årene som fulgte, fikk speciedalersedlene gradvis økt sin verdi i forhold til sølv. Først i 1842 ble den lovede pariverdien nådd. Det «lange løftet» ble innfridd.'
					]
				)
			}
		]
	},
	{
		id: 'X-NGM',
		excerpts: [
			en(
				read(
					'Naanen, B. (1993). “Economy within an Economy: the Manilla Currency, Exchange Rate Instability and Social Conditions in South-Eastern Nigeria, 1900–48”. Journal of African History 34(3), p. 425 (abstract)',
					'https://doi.org/10.1017/S0021853700033740',
					[
						'Improved prices of palm products–the main sources of British currency in the economy of southeastern Nigeria–brought about the appreciation of the manilla. This caused hardship among wage-earners by reducing the exchange value and the purchasing power of their meagre and fixed income which had to be converted to manillas in order to buy food and other locally produced goods and services.'
					]
				)
			),
			en(
				read(
					'Ashmolean Museum, “A Brass Manilla from West Africa”',
					'https://ashmolean.org/node/2236216',
					[
						'In 1902, the import of manillas was prohibited unless authorised by the colonial government, but the locals kept using them well until the 1940s. In 1948, a major recall operation was launched and nearly 32 million manillas were bought against money issued by the West African Currency Board.'
					]
				)
			)
		]
	},
	{
		id: 'X-CDK',
		excerpts: [
			en(
				wiki('Katangese franc', [
					'Bronze coins were issued in 1961 in denominations of 1 and 5 francs.',
					'Their design shows a copper cross, which was locally used for money in precolonial times.',
					'In 1961, a provisional issue of notes was produced by the government. These were overprinted on notes of the Ruanda-Urundi franc in denominations of 5, 10, 20, and 50 francs.'
				])
			),
			en(
				read(
					'Liganda, “Monetary History: Katanga (Congo-Kinshasa)”',
					'https://liganda.ch/ligmohi/CDKG_ccyunit.html',
					[
						'09.01.1963 Congolese ordinance [No. 3] on the revocation of the Katangese Central Bank Law',
						'Liabilities in Katangese Franc were redenominated with immediate effect at a rate 1 Katangese Franc = 1 Congolese Franc (1960)',
						'Katangese banknotes remained accepted for payment (but were not re-issued when received).'
					]
				)
			)
		]
	},
	{
		id: 'X-PEC',
		excerpts: [
			en(
				wiki(
					'Prince Edward Island pound',
					'In 1790, the Island of St. Jean (as Prince Edward Island was then known) issued Treasury notes in denominations of 1/–, 1/6, 2/6, 5/–, 10/–, 20/– and 40/–.'
				)
			),
			en(
				read(
					'Chalmers, R. (1893). A History of Currency in the British Colonies. London: HMSO, p. 195',
					'https://archive.org/details/historyofcurrenc00chaluoft',
					'The money of account was depreciated by the excessive issue of irredeemable Treasury notes, 5 l., 2 l., 1 l., 10 s., and 5 s. each.'
				)
			),
			en(
				read(
					'Campbell, D. (1875). History of Prince Edward Island. Charlottetown: Bremner Brothers, pp. 100–101',
					'https://archive.org/details/historyofprincee00campuoft',
					[
						'The commissioners drew attention to the fact, that the currency of the island was greatly depreciated, and that the process of depreciation was going on, which was proved by the circumstance that the Halifax bank note of a pound, which twelve months previously, would purchase no more than twenty-three shillings of the island currency, was now received and disbursed at the treasury for twenty-four shillings.',
						'unconvertible paper was a curse and a deception,—a delusive and fictitious capital, which left no solid foundation to rest upon in any time of reverse and difficulty.'
					]
				)
			)
		]
	},
	{
		id: 'X-CAL',
		excerpts: [
			en(
				wiki(
					'New France livre',
					'In order to encourage coins into the colony, those circulating in New France were valued at a premium, creating a monnoye de pays (French monnaie de pays in Modern French) worth less than the French currency (monnoye de France, monnaie de France in Modern French).'
				)
			),
			en(
				shortt1925(
					399,
					'a card of four livres, money of the country, shall circulate for only two livres, of the same money, and shall be worth only one livre ten sols, money of France'
				)
			),
			en(
				read(
					'Chalmers, R. (1893). A History of Currency in the British Colonies. London: HMSO, p. 178, the ordinance of 14 September 1764',
					'https://archive.org/details/historyofcurrenc00chaluoft',
					'in all agreements prior to, or since the Conquest, which have been made in livres according to the method of computation in use, the livre shall be estimated equal to one shilling of the currency hereby established, the dollar to be equal to six livres, or 6 s.'
				)
			),
			en(
				mccullough1983(
					86,
					'Dollars and cents and livres and sols also continued to be used in some accounts into the 1840s; in fact dollars and cents gradually became more popular until the Province of Canada officially adopted decimal currency in 1858.'
				)
			)
		]
	},
	{
		id: 'X-ARC',
		excerpts: [
			en(
				mulhall1869(
					71,
					'The emissions of 1837-39 amounted to 24,000,000, and in November of the latter year the currency stood at $300'
				)
			),
			es(
				casarino1922(78, [
					'Las oscilaciones del cambio eran notables y escapaban a todo cálculo.',
					'la onza de oro valía, término medio',
					'en 1837 valía 130 pesos; en 1838 valía 180 pesos; en 1840 valía 500 pesos; en 1844 valía 200 pesos'
				])
			),
			en(
				read(
					'Hutchinson, T. J. (1865). Buenos Ayres and Argentine Gleanings. London: Edward Stanford, p. 271',
					'https://archive.org/details/buenosayresargen00hutc',
					[
						'To understand properly the currency of this country is one of the greatest difficulties to strangers. Persons who have been here many years longer than I have, and whose lives are every day mixed up with monetary transactions, regard it as a puzzle.',
						'Notes of Buenos Ayres Currency range from a single paper dollar—average value of two pence—to 5,000 dollars; the latter form of note varying its worth according to the exchange price of the ounce.'
					]
				)
			),
			en(
				wiki(
					'Argentine peso moneda corriente',
					'There was an exception: the period from January 3, 1867, to May 17, 1876, in which it was convertible at the rate of $m/c 25 = $F 1 at the Exchange Office of the Banco de la Provincia de Buenos Aires.'
				)
			)
		]
	},
	{
		id: 'X-SRC',
		excerpts: [
			nl(
				wolbers1861('263–264', [
					'In de vergadering van het Hof van 19 Mei 1761 werd tot de eerste uitgifte van dit kaartengeld besloten',
					'Dit kaartengeld moest ieder in de kolonie in betaling ontvangen, doch de schippers konden het bij hun vertrek voor wissels op het kantoor der Modique lasten inruilen'
				])
			),
			nl(
				wolbers1861(483, [
					'Deze massa van papieren geld was veel te groot voor de kolonie; als een eerste gevolg hiervan had zij het weinige goud en zilver geld, dat in circulatie was, doen verdwijnen; terwijl bij ruiling of inwisseling van kaarten tegen gouden of zilveren munt reeds 30 pCt. werd betaald.',
					'vroeger gold de zilveren Spaansche daalder of piaster nooit meer dan 55 stuivers papieren geld.'
				])
			),
			nl(
				surinaamscheAlmanak1827(147, [
					'Kours der Wissel-Agio, sedert 1816',
					'den 1sten April 1820 100 pCt.',
					'den 1sten September 1824 200 pCt.'
				])
			)
		]
	},
	{
		id: 'X-TXD',
		excerpts: [
			en(
				wiki(
					'Texas dollar',
					'The republic accepted the standard gold and silver coins of the United States, but never minted its own coins.'
				)
			),
			en(
				gouge1852(
					229,
					'When first issued, in the spring of 1839, they were worth thirty-seven and a-half cents in the dollar, but in 1841 they were worth no more than twelve to fifteen cents. In the winter of 1841–42, they fell to ten cents, to five cents, to four, to three, to two cents in the dollar. Finally, they became worth nothing in many parts of Texas.'
				)
			),
			en(
				gouge1852(
					286,
					'All coins made current by the laws of the United States, and the exchequer bills of the Republic of Texas, declared to be receivable in payment of all taxes and revenues.'
				)
			)
		]
	},
	// R-119
	{
		id: 'X-INO',
		excerpts: [
			en(
				doc('igi-hyderabad-1909', [
					'Free coinage was allowed in the mint up to 1893, but after that date comparatively little silver was coined.',
					'In 1904 an improved coin of a new design was minted, known as the Mahbubia rupee, representing on one side the famous Char Minar building, which stands in the centre of Hyderabad city'
				])
			),
			en(
				wiki(
					'Hyderabadi rupee',
					'The acute shortage of silver during the First World War and the contributions of Hyderabad to the British war effort led them to accept, in 1918, paper currency in denominations of 10 and 100 rupees issued under the Hyderabad Currency Act.'
				)
			),
			en(
				wiki(
					'Hyderabadi rupee',
					'In 1950, the Indian rupee was introduced alongside the local currency, with the relationship of 7 Hyderabadi rupees = 6 Indian rupees being used. In 1951, the Hyderabadi rupee ceased to be issued and the Indian rupee became the main circulating currency, although the Hyderabadi rupee was not demonetised until 1959.'
				)
			)
		]
	},
	{
		id: 'X-KRJ',
		excerpts: [
			en(
				daiIchi1909(
					3,
					'In the 11th year of King In-cho (1633 A.D.) an order was given to the Sang pyong chung, which was a kind of famine relief office, to manufacture a copper coin, circular in form, with a square hole in the centre'
				)
			),
			en(
				read(
					'Bishop, I. B. (1898). Korea and Her Neighbours. London: John Murray, vol. 1, pp. 22 and 70, on 1894 (read on the page images)',
					'https://archive.org/details/koreaandherneig06birdgoog',
					[
						'Each vendor had a small heap of cash beside him, an uncouth bronze coin with a square hole in the centre, of which at that time 3200 nominally went to the dollar, and which greatly trammelled and crippled Korean trade.',
						'This coin is strung in hundreds on straw strings, and the counting of it, and the carrying of it, and the being without it, are all a nuisance. It takes six men or one pony to carry 100 yen in cash, £10!',
						'Consequently, the boat which I engaged for the earlier part of the journey was ballasted with cash'
					]
				)
			),
			en(
				daiIchi1909(
					107,
					'in the beginning of January 1905, 100 yen in Japanese currency could purchase no more than 203 or 204 won of the nickel coin but, as soon as the currency adjustment measures were published on the 18th of January, the nickel coin began to fall, so much so that, on the 4th of June, the same amount of Japanese currency could buy no less than 250 won of nickels. Such depreciation of nickels had never before been witnessed and was entirely caused by the doubts entertained by the people as to the method to be employed and the value given for exchange purposes'
				)
			)
		]
	},
	{
		id: 'X-KRW',
		excerpts: [
			en(
				read(
					'McKenzie, F. A. (1908). The Tragedy of Korea. London: Hodder and Stoughton, pp. 111–112',
					'https://archive.org/details/tragedyofkorea00mckeuoft',
					[
						'The famous gibe of a British Consul in an official report, that the Korean coins might be divided into good, good counterfeits, bad counterfeits, and counterfeits so bad that they can only be passed off in the dark, was by no means an effort of imagination. In the days before the war it was necessary, when one received any sum of money, to employ an expert to count over the coins, and put aside the worst counterfeits.'
					]
				)
			),
			en(
				read(
					'Hulbert, H. B. (1906). The Passing of Korea. London: William Heinemann, p. 217',
					'https://archive.org/details/passingofkorea00hulbuoft',
					[
						'When the day of exchanging came, it was found that the supply of new nickels was entirely inadequate. So the exchange was put off for two months ; then for two months more. Meanwhile the Korean merchants were going to the wall because they could not meet their notes, owing to the tightness of the money market.'
					]
				)
			),
			en(
				daiIchi1909(
					108,
					'From October 1906, it maintained its legal rate of 200 won per one hundred yen.'
				)
			),
			en(
				wiki(
					'Korean Empire won',
					'As a part of the reforms of Korea during the colonial period Korean coinage was suspended; Japanese coinage was then introduced to the peninsula to replace it, although the Japanese created no "crash" program of recall, nine years later in 1919 as much as 25% of all Korean won coins remained in circulation'
				)
			)
		]
	},
	{
		id: 'X-TZS',
		excerpts: [
			en(wiki('Zanzibari ryal', 'circulated alongside the Indian rupee and Maria Theresa thaler')),
			en(
				wiki('Zanzibari ryal', [
					'In 1882 (A.H. 1299), coins were introduced in denominations of 1 pysa, 1⁄4, 1⁄2, 1, 2+1⁄2 and 5 ryals. The pysa was struck in copper, with the 1⁄4, 1⁄2 and 1 ryal in silver and the 2+1⁄2 and 5 ryals struck in gold.',
					'Only the 1 and 5 ryal were put in circulation; for the 1⁄4, 1⁄2, and 2+1⁄2 ryal only patterns were struck.'
				])
			),
			en(doc('syb-1896', 'The dollar has a fixed value of 2 rupees 2 annas')),
			en(
				read(
					'Newman, H. S. (1898). Banani: The Transition from Slavery to Freedom in Zanzibar and Pemba. London: Headley, pp. 36 and 67',
					'https://archive.org/details/bananitransition00newm',
					[
						'They worked four days for their masters, and two days on their own account. On ordinary days they would earn about sixteen pice, which they had to take home and give to their masters. On their own days (Thursday and Friday) they earned as much as twenty-five to thirty pice a day',
						'the rupee coinage of India was introduced by our Government as the coinage of Zanzibar'
					]
				)
			)
		]
	},
	{
		id: 'X-TZZ',
		excerpts: [
			en(
				wiki(
					'Zanzibari rupee',
					'In 1908, banknotes were introduced by the government of Zanzibar in denominations of 5, 10, 20, and 100 rupees.'
				)
			),
			en(wiki('Zanzibari rupee', 'All Zanzibari notes were withdrawn in 1936.')),
			en(
				read(
					'Pearce, F. B. (1920). Zanzibar: The Island Metropolis of Eastern Africa. London: Fisher Unwin, pp. 300–301 (p. 300 read on the page image)',
					'https://archive.org/details/zanzibarislandme00pearuoft',
					[
						'it is still an unsolved problem how to reach the bunches of cloves which grow at the extremities of the thin branches. Formerly, as may be seen from the engraving illustrating clove picking on the Zanzibar Government currency notes, a rough wooden scaffold was employed to reach the clove clusters',
						'The workers are paid according to the quantity of cloves picked, and an industrious picker can earn as much as two or three rupees daily.'
					]
				)
			)
		]
	},
	{
		id: 'X-ETM',
		excerpts: [
			en(
				wiki(
					'Ethiopian birr',
					'The first coins were struck the following year, but in small quantities: only 20,000 dollars or birr were struck in 1894, and a mere 200 in 1896; no more than 51,200 coins of smaller denominations were issued.'
				)
			),
			en(
				wiki(
					'Ethiopian birr',
					'The Ethiopian coinage gained acceptance only gradually, and the Bank of Abyssinia imported Maria Theresa thalers.'
				)
			)
		]
	},
	{
		id: 'X-KER',
		excerpts: [
			en(
				read(
					'Ross, W. McGregor (1927). Kenya from Within. London: Allen & Unwin, p. 202 (read on the page image)',
					'https://archive.org/details/in.ernet.dli.2015.64571',
					[
						'The use of the silver rupee for the payment of large sums was inconvenient. An issue of Protectorate currency notes, of the values of 5, 10, 20, 50, 100 and 500 rupees, was therefore decided upon and was put into circulation on April 2nd, 1906.',
						'In the adjoining Uganda Protectorate a very much smaller currency token had been in use for generations. This was the 1/1,000th part of the rupee, and it took the form of a cowrie shell.',
						'So a half-cent coin was minted and circulated, and the cowrie shell was “demonetized.”'
					]
				)
			),
			en(
				read(
					'Ross, W. McGregor (1927). Kenya from Within. London: Allen & Unwin, p. 200 (read on the page image)',
					'https://archive.org/details/in.ernet.dli.2015.64571',
					[
						'The introduction of the new cents, which were made largely of aluminium, was accompanied by a quaint and unexpected disaster. Shortly after introduction into the country they disintegrated into powder. The native who buried his little store of coins in a bag in the floor of his hut found on extracting it after a term of a few weeks that the bag contained only a coarse granular collection of spelter—a grey metallic-looking powder. Large stocks in the strong room of the Treasury at Mombasa shared the same fate. With the least possible delay, a new cent was struck in a nickel bronze. It is extremely doubtful whether the bulk of native holders were ever reimbursed in the new coinage for their lost holdings in the original cents.'
					]
				)
			),
			en(
				read(
					'Ross, W. McGregor (1927). Kenya from Within. London: Allen & Unwin, p. 202, on 1919 (read on the page image)',
					'https://archive.org/details/in.ernet.dli.2015.64571',
					[
						'The soldier settler would receive in East Africa, for each pound he took out there, only about 11½ rupees instead of 15 as formerly. The native labourer still required the 4 or 5 rupees that he had previously received as his month’s wage. A European still paid at a barber’s shop the same rupee for getting his hair cut.'
					]
				)
			),
			en(
				wiki(
					'East African rupee',
					'In 1920, the rupee was revalued against sterling to a peg of 1 rupee = 2 shillings (1 florin). In East Africa, this was followed in the same year by the replacement of the rupee with the East African florin at par and then in 1921 by the East African shilling at 2 shillings per florin or rupee.'
				)
			),
			en(
				wiki(
					'East African rupee',
					"The currency is noteworthy for including the world's first aluminium coin, the 1907 1 cent coin."
				)
			),
			en(
				read(
					'Pallaver, K. (2019). “Pockets Full of Rupees, but Bodies Very Weak: the Carrier Corps and their Demobilization at the end of WWI in East Africa”. Afriche e Orienti 21(3), pp. 81, 90 and 92',
					'https://cris.unibo.it/handle/11585/774482',
					[
						'As silver rupee coins had become scarce in East Africa during the war, at the time of demobilization there was not enough cash available to pay the carriers. To resolve this situation, the British authorities resorted to introducing one-rupee paper notes issued exclusively for the payment of carriers.',
						'On 7 February 1921, the Official Gazette declared that one-rupee notes had ceased to be legal tender on the previous day and could not be redeemed',
						'In other words, note possessors were not given the opportunity to exchange them for coins, and found themselves with scrap paper in place of their rupees.'
					]
				)
			),
			en(
				read(
					'Ross, W. McGregor (1927). Kenya from Within. London: Allen & Unwin, p. 204 (read on the page image)',
					'https://archive.org/details/in.ernet.dli.2015.64571',
					[
						'Within seven days prior to this notice, Government officers had been paying native staff in these 1-rupee notes. In some cases payments were occurring on the day preceding “demonetization” of the notes. The Secretariat and the Government Printing Press had, however, kept this particular secret well.'
					]
				)
			)
		]
	},
	{
		id: 'X-XTS',
		excerpts: [
			en(
				read(
					'Bell, C. (1924). Tibet Past and Present. Oxford: Clarendon Press, pp. 203–204, on 1921 (read on the page images)',
					'https://archive.org/details/dli.pahar.2258',
					'The case of a monk, convicted of counterfeiting the currency notes, newly introduced into the country, was sent to me for my decision as to the length of imprisonment to be imposed, and my opinion on the point was accepted without further question.'
				)
			),
			en(
				read(
					'Bell, C. (1928). The People of Tibet. Oxford: Clarendon Press, pp. 111–112 (read on the page images)',
					'https://archive.org/details/PeopleTibet',
					[
						'In trade transactions Tibetans, in common with many other Asiatic nations, conduct their bargaining through dumb signs. Holding the other’s hand inside the long, capacious Tibetan sleeve, the unit is stated thus, Do di, i.e. ‘Do-tse these’. Three fingers being gripped three Do-tse are indicated. The seller continues Tso di, i.e. ‘Tens these’, and grips two fingers. Then Pu di, i.e. ‘Sangs these’, and four are gripped. The meaning of the whole is three Do-tse and twenty-four Sangs, for the tens refer to Sangs. A Sang is worth at present about one shilling and sixpence, a Do-tse three pounds fifteen shillings.',
						'The simple country folk, before paying away the purchase money, will often wipe it on their money-bags to prevent the good luck that is in the coins from going away with them.'
					]
				)
			)
		]
	},
	{
		id: 'X-XTB',
		excerpts: [
			en(doc('walsh-1906', ['the Nepal Government stopped the coining of silver for Tibet.'])),
			en(
				doc('walsh-1906', [
					'the coinage of Tibet is very simple, consisting of a single coin, the tang-ka, the value of which is nominally six annas, though three of them exchange for an Indian rupee.',
					'the edges are nearly always clipped and the centre is generally cut out',
					'the silver so clipped is kept by the smith, who cuts up the coin, as his remuneration, or by the owner, if he cuts his own coin.'
				])
			),
			en(
				doc('bell-1928', [
					'During the last five years the Tibetan trang-ka has risen as high as three and a third and fallen as low as seven per rupee',
					'If there is a large wool crop and the price is good, more rupees come to Tibet and the value of the rupee falls. Conversely, if the crop is poor, the value rises.'
				])
			)
		]
	},
	// R-122
	{
		id: 'X-MEP',
		excerpts: [
			en(
				book(
					'fabris-2015',
					9,
					'the value of Montenegrin and Austrian coins was equalised, being 100 Para = 100 Hellers, i.e. 1 Krone'
				)
			),
			en(
				wiki(
					'Montenegrin perper',
					'In 1917, the Austrian army issued convertible vouchers denominated in perpera, perpera coins (Münzperper) and Kronen, with 2 perpera = 1 coin perper = 1 Krone.'
				)
			),
			en(
				book(
					'fabris-2015',
					13,
					'1 Perper coin would be exchanged by 1 Dinar for those who had 5000 Perpers, while those who had over 5000 Perpers exchanged 2 Perpers for 1 Dinar.'
				)
			)
		]
	},
	{
		id: 'X-ITO',
		excerpts: [
			en(
				book('kelly-cambist-1821', 313, [
					'Accounts are kept in Onzie, of 30 Tari, each Taro being subdivided into 20 Monies of Grani.',
					'The Scudo or Sicilian Dollar is reckoned at 12 Tari'
				])
			),
			en(
				wiki(
					'Sicilian piastra',
					'The Sicilian piastra was subdivided into 12 tarì, each of 20 grana or 120 piccoli. The oncia was worth 30 tarì'
				)
			),
			it(
				book(
					'bianchini-sicilia-v2',
					220,
					'Aveva il Re con decreto del 6 marzo 1820 disposto che dal 1 gennaro 1821 tutti i registri e conti di valutazioni monetarie si facessero come in Napoli in ducati, grana e cavalli abolito il sistema di conteggiare in once , tari , e piccioli. La quale disposizione non essendo stata eseguita venne ingiunto non è guari mandarsi ad effetto dal 1 gennaro 1840'
				)
			),
			it(doc('carboneri-sicilia', 'l’oncia o onza di 30 tarì pari a lire ital. 12.75'))
		]
	},
	// R-120
	{
		id: 'X-PLD',
		excerpts: [
			en(
				wiki('Danzig gulden', [
					'Inflation during 1922–23 averaged roughly 2,440% per month. In July 1923 it was announced that a new and independent currency (the gulden) was being established with the approval of the League of Nations finance committee to replace the German mark. The gulden was introduced at a value of 25 gulden = 1 pound sterling, or 9.6d sterling per gulden.'
				])
			),
			en(
				wiki('Free City of Danzig', [
					"The Gold reserves of the Bank of Danzig declined from 30 million Gulden in 1933 to 13 million in 1935 and the foreign asset reserve from 10 million to 250,000 Gulden. In 1935, Poland protested when Danzig's Senate reduced the value of the Gulden so that it would be the same as the Polish złoty."
				])
			),
			en(
				wiki('Danzig gulden', [
					'Danzig, separated from Germany after World War I, was annexed by Nazi Germany on 1 September 1939',
					'On 30 September the reichsmark became the sole currency on the territory of the former free city. Notes and coins of 5 and 10 gulden were withdrawn that day and could be exchanged for reichsmarks until 15 October.'
				])
			)
		]
	},
	{
		id: 'X-ITR',
		excerpts: [
			en(
				wiki(
					'Roman scudo',
					"In 1808, the Papal States were annexed by France, and the French franc circulated officially. When the Pope's authority was restored in 1814, the scudo was restored as the currency. However, outside Rome solely the coinage of Bologna was resumed. In 1849, another Roman Republic was established which issued coins centrally and in Ancona."
				)
			),
			en(
				read(
					'Story, W. W. (1876). Roba di Roma (7th ed.). London: Chapman & Hall, pp. 132, 150 (on the papal lottery, where an ambo is a bet on two numbers and a terno on three; 100 baiocchi made a scudo; read on the page images)',
					'https://archive.org/details/robadiroma1876stor',
					[
						'For instance, if two baiocchi be staked on an ambo, the prize is one scudo; but if the sum be staked on a terno, the prize is a hundred scudi.',
						'Among these may be mentioned the dowry of forty scudi which is given out of the profits received by the government at the drawing of every lottery to some five or six of the poor girls of Rome. The list of those who would profit by this charity is open to all, and contains thousands of names. The first number drawn in the lottery decides the fortunate persons; and on the subsequent day, each receives a draft for forty scudi on the government, payable on the presentation of the certificate of marriage.'
					]
				)
			)
		]
	},
	{
		id: 'X-ITH',
		excerpts: [
			en(
				wiki(
					'Papal lira',
					'In 1866 Pope Pius IX, whose temporal domain had been reduced to only the province of Latium, decided to match its coinage to the Latin Monetary Union. The Papal States was never a formal member of that currency union, but this coinage was used in all of its neighboring countries.'
				)
			),
			en(
				wiki('Latin Monetary Union', [
					"With the tacit agreement of Napoleon III of France, Giacomo Antonelli, the administrator of the Papal Treasury, embarked in 1866 on an ambitious increase in silver coinage, equivalent to Belgium's total.",
					'The papal coins excessively circulated in other union states, to the profit of the Holy See (as the lower denominations contained a lower purity of silver compared to the 5 Fr. coin)',
					'Swiss and French banks rejected papal coins'
				])
			)
		]
	},
	{
		id: 'X-ITS',
		excerpts: [
			en(
				wiki('Sardinian lira', [
					'On each coin, the ruling monarch was styled in Latin as King of Sardinia, Cyprus and Jerusalem by the Grace of God on the front side, and Duke of Savoy, Genoa and Montferrat, Prince of Piedmont et cetera on the back side.'
				])
			),
			en(
				wiki(
					'Sardinian lira',
					'Since the Sardinian lira was little more than another version of the French franc, it could circulate also in France, and the French coins could circulate in Piedmont (the mainland part of the Kingdom of Sardinia). The Sardinian lira was replaced at par by the Italian lira in 1861, as a consequence of the process of Italian unification.'
				)
			)
		]
	},
	{
		id: 'X-ITV',
		excerpts: [
			en(
				wiki(
					'Lombardo-Venetian lira',
					'Due to the heavy consequences of the war, Austria was not able to immediately produce the new currency when it took possession of the territory in 1814. Hence the Napoleonic Italian lira continued to be a legal tender for eight years after the fall of its inventor. The first issue of the Austrian currency was possible only in 1822. The new lire had a lower value than their French-Italian predecessors, which weighed 5 grams.'
				)
			)
		]
	},
	{
		id: 'X-MTS',
		excerpts: [
			en(
				wiki(
					'Maltese scudo',
					"During the French occupation of Malta in 1798, the French authorities melted down some of the silver from the island's churches and struck it into 15 and 30 tarì coins from the 1798 dies of Grandmaster Hompesch. After the Maltese rebellion, gold and silver ingots were stamped with a face value in grani, tarì and scudi and they briefly circulated as coinage in Valletta and the surrounding area."
				)
			)
		]
	},
	{
		id: 'X-XTF',
		excerpts: [
			en(
				wiki(
					'Tuscan fiorino',
					'During the Napoleonic Wars, Tuscany was annexed by France and the French franc was introduced, together with its satellite Italian lira. The previous lira did not disappear, creating a big confusion between the old Tuscan lira and the new Italian lira. So, when Duke Leopold II rose to power in 1824, he decided to introduce a new basic currency. The fiorino replaced the Tuscan lira at a rate of 1+2⁄3 lire = 1 fiorino. In 1847, Tuscany absorbed Lucca and the fiorino replaced the Luccan lira at a rate of 1 fiorino = 2 lire. After a brief revolutionary coinage, the fiorino was replaced in 1859 by a provisional currency denominated in "Italian lira", equal to the Sardinian lira, with 1 fiorino = 1.4 Italian lire.'
				)
			)
		]
	},
	{
		id: 'X-ITE',
		excerpts: [
			en(
				wiki(
					'Venetian lira',
					'The Italian lira was reintroduced by the Republic of San Marco in 1848 at par with the French franc, which finally replaced all previous currencies as well as the lira piccola, with the latter valued at 0.5116 Italian lira.'
				)
			),
			it(
				read(
					'Radaelli, C. A. (1865). Storia dello assedio di Venezia negli anni 1848 e 1849. Napoli, pp. 199, 205–206 and 432 (read on the page images)',
					'https://archive.org/details/storiadelloasse00radagoog',
					[
						'Compariva un decreto col quale erano invitati i cittadini a portare al governo nello spazio di quarantott’ore tutti gli oggetti d’oro e d’argento per essere convertiti in numerario.',
						'Ricchi e poveri a gara recavano i loro oggetti preziosi: le popolane consegnavano gli orecchini e gli smanigli; i ricchi le argenterie ed i monili preziosi e le gioie ereditate dagli avi.',
						'Un prestito nazionale italiano di dieci milioni di lire italiane è aperto',
						'Pochi furono coloro che acquistarono delle azioni, quantunque fruttassero il 5 per 0|0, e fossero garantite dalla città di Venezia che dava in pegno il palazzo ducale e l’altro palazzo detto Procuratie Nuove, con quanto racchiudevano d’inestimabili capi d’opera della scuola veneziana.'
					]
				)
			),
			en(
				doc('liganda-itlv', [
					'1848-1849 Pro-Italian revolution in Lombardy-Venice; the provisional governments ordered the issuance of gold and silver coins in the Sardinian (Italian) standard. The coins were demonetized without compensation after the end of the rebellion'
				])
			)
		]
	},
	{
		id: 'X-ITQ',
		excerpts: [
			it(
				read(
					'Cagiati, M. (1911). Le monete del reame delle Due Sicilie da Carlo I. d’Angiò a Vittorio Emanuele II, fasc. I–V. Napoli: Melfi & Joele, pp. 101–102, with Murat’s decree of 3 June 1813 (read on the page images)',
					'https://archive.org/details/lemonetedelreame00cagi',
					[
						'Volendo che le classi, dalle quali si impiega maggiore quantità di monete di rame nei loro atti giornalieri, godano immediatamente de’ benefici che la nazione dee attendere dallo stabilimento completo del nuovo sistema monetario',
						'Una somma di duc. 100000 o di lire 440000, in monete di un grano e mezzo e di tre grana, verrà egualmente convertita in moneta decimale',
						'Con i valori da 10, 5, 3, 2 ad 1 centesimo, come dal documento qui da noi riportato, si dovevano riconiare tutte le monete di rame dei Borboni; ma appena iniziata la monetazione si dovè desistere, vista l’impossibilità di fare accettare al popolo quel sistema monetario'
					]
				)
			)
		]
	},
	{
		id: 'X-ITT',
		excerpts: [
			en(
				wiki('Tuscan fiorino', [
					'During the Napoleonic Wars, Tuscany was annexed by France and the French franc was introduced, together with its satellite Italian lira. The previous lira did not disappear, creating a big confusion between the old Tuscan lira and the new Italian lira. So, when Duke Leopold II rose to power in 1824, he decided to introduce a new basic currency.'
				])
			),
			en(
				wiki(
					'Tuscan fiorino',
					'After a brief revolutionary coinage, the fiorino was replaced in 1859 by a provisional currency denominated in "Italian lira", equal to the Sardinian lira, with 1 fiorino = 1.4 Italian lire.'
				)
			),
			it(
				read(
					'Rubieri, E. (1861). Storia intima della Toscana dal 1 gennaio 1859 al 30 aprile 1860. Prato, p. 207 (read on the page image)',
					'https://archive.org/details/storiaintimadel00rubigoog',
					[
						'Si volle anche battere nuova moneta; e, con inesplicabile sconvenienza, invece di dare una prima consacrazione effettiva al sistema decimale, e di offrire un nuovo omaggio al nazionale principio, coniando una bella lira italiana, con decreto del 27 Luglio fu ordinato di coniare un nuovo fiorino, nel quale alla effigie del lorenese Leopoldo venne sostituito il fiorentino leone'
					]
				)
			),
			it(
				read(
					'Poggi, E. (1867). Memorie storiche del governo della Toscana nel 1859–60, vol. 1. Pisa, p. 362 (read on the page image)',
					'https://archive.org/details/memoriestoriched01pogguoft',
					[
						'Pubblicò il Ministro delle finanze varie leggi pel ritiro della moneta toscana che non combinava col sistema decimale. Diminuì il prezzo del sale, e si occupò dell’applicazione alla Toscana della tariffa sarda con varie modificazioni.'
					]
				)
			)
		]
	},
	{
		id: 'X-XVL',
		excerpts: [
			en(
				wiki(
					'Venetian lira',
					'The provisional government issued silver tolleros worth 10 lire piccole in 1797. These were followed during the Austrian occupation by silver 1⁄2, 1, 1+1⁄2 and 2 lire provinciale worth much less than the lira piccola. Rejection of these coins led to the later issuance of the lira austriaca from 1815 to 1848.'
				)
			),
			en(
				wiki(
					'Venetian lira',
					'The Venetian lira piccola was supplanted in the 19th century by the Italian lira of the Napoleonic Kingdom of Italy in 1806 and the Lombardy-Venetian lira of the Austrian Empire. The Italian lira was reintroduced by the Republic of San Marco in 1848 at par with the French franc, which finally replaced all previous currencies as well as the lira piccola, with the latter valued at 0.5116 Italian lira.'
				)
			)
		]
	},
	{
		id: 'X-YUA',
		excerpts: [
			en(
				wiki(
					'Yugoslav dinar',
					'Until 1918, the dinar was the currency of Serbia. It then became the currency of the Kingdom of Serbs, Croats and Slovenes, circulating alongside the krone in Croatia, Slovenia and Bosnia and Herzegovina, with 1 dinar equalling 4 kronen. The first coins and banknotes bearing the name of the Kingdom of Serbs, Croats and Slovenes were issued in 1920, until which time Serbian coins and banknotes circulated. In 1929, the name of the country changed to the Kingdom of Yugoslavia and this was reflected on the currency.'
				)
			),
			en(
				wiki(
					'Yugoslav dinar',
					'In 1941, Yugoslavia was invaded and split up, with the dinar remaining currency in Territory of the Military Commander in Serbia (as Serbian dinar). The kuna was introduced in Croatia and Bosnia and Herzegovina (Independent State of Croatia) at par with the dinar, whilst the Bulgarian lev, Italian lira and German Reichsmark circulated in the parts of Yugoslavia occupied by these countries.'
				)
			)
		]
	},
	{
		id: 'X-ZMP',
		excerpts: [
			en(
				wiki(
					'Zambian pound',
					'In 1964, cupro-nickel 6d, 1/– and 2/– coins were introduced, followed by a 5/– coin in 1965, and holed, bronze 1d coins in 1966.'
				)
			),
			en(
				wiki(
					'Zambian pound',
					'In 1964, the Bank of Zambia introduced notes in denominations of 10/–, £1 and £5.'
				)
			),
			en(
				wiki('Zambian kwacha', [
					"A new design to depict the newly independent country's history and struggle was adopted.",
					'The two currencies – the Rhodesia and Nyasaland pound and the Zambian pound, were allowed to circulate in parallel until December 15, 1965, when the South Rhodesian pound bills and coins were withdrawn from circulation, except for the 3 pence coin which was allowed to circulate alongside its Zambian alternative for a brief period.'
				])
			)
		]
	},
	{
		id: 'ZMW',
		excerpts: [
			en(
				wiki(
					'Zambian kwacha',
					"Throughout the years, the Zambian currency suffered high inflation, forcing the Bank of Zambia to introduce high value denominations in 2003, including 20,000 bills to facilitate transactions. In 2013, a new, redenominated kwacha was introduced. The value of Zambian currency dropped following redenomination; the exchange rate was 22 kwacha to one U.S. dollar in April 2021. After the 2021 Zambian general election saw a defeat for Edgar Lungu, the currency's depreciation was reversed; as of 27 August 2021 one U.S. dollar was exchanged for about 16 kwacha. Since the inauguration of president Hakainde Hichilema in 2021, the kwacha has enjoyed a steady exchange rate hovering around 17 to 19 per one U.S. dollar well into the year 2023, however following the drought, reduced economic activity and up to 15 hours of load-shedding to name a few; the economy had stagnated and the kwacha depreciated to an all time high of one U.S. dollar per 27 Zambian kwacha. Following the re-election of the UPND government under Hakainde Hichilema in August 2026, the Kwacha has hovered around 17.80 to 19.00 per US Dollar. Appreciating value after international and local markets gain confidence from a successful debt restructuring, high copper output and rule of law."
				)
			)
		]
	},
	{
		id: 'SUR',
		excerpts: [
			en(
				wiki(
					'Soviet ruble',
					'The 1961 redenomination introduced 1 new ruble equal to 10 old rubles and restated all wages, prices and financial records into new rubles.'
				)
			)
		]
	},
	{
		id: 'GIP',
		excerpts: [
			en(
				wiki(
					'Gibraltar pound',
					'Until 1872, the currency situation in Gibraltar was complicated, with a system based on the real being employed which encompassed British, Spanish and Gibraltarian coins. From 1825, the real (actually the Spanish real de plata) was tied to the pound at the rate of 1 Spanish dollar to 4 shillings 4 pence (equivalent to 21.67 pence today). In 1872, however, the Spanish currency became the sole legal tender in Gibraltar. In 1898, the Spanish–American War made the Spanish peseta drop alarmingly and the pound was introduced as the sole currency of Gibraltar, initially in the form of British coins and banknotes.'
				)
			),
			en(
				wiki(
					'Gibraltar pound',
					'In 1898, sterling coin was made sole legal tender, although the Spanish peseta continued in circulation until the Spanish Civil War. Since 1927, Gibraltar has issued its own banknotes and, since 1988, its own coins. Gibraltar decimalised in 1971 at the same time as the UK, replacing the system of 1 pound = 20 shillings = 240 pence with one of 1 pound = 100 (new) pence.'
				)
			),
			en(
				book(
					'hanke-2023-dollarization',
					16,
					'Currency: Spanish currency, mainly gold and silver coins, to 30 September 1898; pound sterling from 1 October 1898.'
				)
			)
		]
	},
	{
		id: 'GNF',
		excerpts: [
			en(
				wiki(
					'Guinean franc',
					'The Guinean franc was reintroduced as Guinea\'s currency in 1985 under the name "franc guinéen", at par with the syli. The coins came in denominations of 1, 5 and 10 francs made of brass clad steel, with brass 25 francs (1987) and cupronickel 50 francs (1994) added later. Banknotes were first issued in denominations of 25, 50, 100, 500, 1000 and 5000 francs. Guinean notes of this series are unique from those of other countries in that the date of issue features very prominently as part of the overall design on the lower left hand corner of each note.'
				)
			),
			fr(
				book('bcrg-histoire-monnaie-2022', 15, [
					'Une réforme monétaire d’envergure débute le 1er janvier 1986 et permet',
					'Le changement de signes monétaires du 02 au 28 janvier 1986 : le nouveau franc guinéen (GNF) remplace le syli sur la base de 1 syli = 1 GNF.'
				])
			)
		]
	},
	{
		id: 'HNL',
		excerpts: [
			es(
				doc(
					'tunota-lempira-2026',
					'El 3 de abril de 1926, Honduras dio un giro: adoptó oficialmente el lempira como su moneda nacional.'
				)
			),
			en(
				wiki(
					'Honduran lempira',
					'The lempira was introduced in 1931, replacing the peso at par. Until the March 1990 devaluation, the official exchange rate was two lempiras to the United States dollar (the 20-centavos coin is called a daime as it was worth the same as a U.S. dime). As of July, 2026, the lempira was quoted at 26.8 HNL to US$1.'
				)
			),
			en(
				wiki(
					'Honduran lempira',
					'The Bank of Honduras and the Banco Atlantida issued the first lempira banknotes in 1932. They were in denominations of 1, 2, 5, 10 and 20 lempiras. The Central Bank of Honduras took over production of paper money in 1950, introducing 50 and 100 lempiras notes in 1950, followed by the 500-lempiras note in 1995.'
				)
			)
		]
	},
	{
		id: 'MXP',
		excerpts: [
			en(wiki('Mexican peso', 'The first Mexican mint to produce pesos was established in 1535.')),
			en(
				wiki(
					'Mexican peso',
					"The currency system in use in Spanish America from the 16th to 19th centuries consisted of silver reales, weight 3.433 grams and fineness 67⁄72 = 93.1%, as well as gold escudos, weight 3.383 g and fineness 11⁄12 = 91.7%. By the 19th century the silver real weighed 3.383 g, fineness 65⁄72 = 90.3%, while the gold escudo's fineness was reduced to 21 karats or 21⁄24, or 87.5% fine."
				)
			),
			en(
				wiki(
					'Mexican peso',
					'15 or 16 silver reales were worth a gold escudo, and eight-real coins of 24.44 g fine silver were widely called pesos in Spanish America and dollars in Britain and its American colonies. These pesos, or dollars, were minted from the rich silver mine outputs of modern-day Mexico and Bolivia and exported in large quantities to Europe and Asia. These pesos served as a global silver standard reserve currency until the start of the 20th century and became the model for the various pesos of Spanish America as well as (among others) the United States dollar, Chinese yuan and Japanese yen. Mexican silver pesos of original cap-and-ray design were legal tender in the United States until 1857 and in China until 1935.'
				)
			),
			// On the reform of 1905, which took Mexico off silver.
			en(
				book(
					'kemmerer-1916-text',
					469,
					'the strong popular prejudice in Mexico in favor of the old peso, the reluctance to discontinue its coinage or change its design, and the alleged difficulty of prohibiting the reimportation of these pesos'
				)
			)
		]
	},
	{
		id: 'SAR',
		excerpts: [
			en(
				wiki(
					'Saudi riyal',
					'The riyal has been the currency of Saudi Arabia since the country came into being and was the currency of Hejaz before Saudi Arabia was created, one of the primary currencies in the Mediterranean region during the Ottoman era. The Hejaz riyal was based on but not equivalent to the Ottoman 20 kuruş coin and was consequently divided into 20 qirsh. However, although the Hejaz riyal was the same weight as the Ottoman 20 kuruş, it was minted in .917 fineness, compared to .830 fineness for the Ottoman coin. Thus, because the first Saudi riyal had the same specifications as the Hejaz riyal and circulated alongside Ottoman coins, it came to be worth 22 Ottoman kuruş and was consequently subdivided into 22 ghirsh when coins denominated in qirsh were issued from 1925. The system remained even though the riyal was subsequently debased to a coin equivalent, in silver content, to the Indian rupee in 1935.'
				)
			),
			en(
				doc(
					'syb-1934',
					'Ten Riyals = £1 (gold) at par, but the Riyal, in December, 1933, was quoted at 23 to the £ sterling'
				)
			),
			en(
				doc('sama-history', [
					'The Saudi Central Bank (SAMA), formerly the Saudi Arabian Monetary Authority, was established',
					'corresponding to 20/04/1952.',
					'Since then, SAMA has undertaken several key roles, including the issuance of Saudi currency'
				])
			),
			en(
				wiki(
					'Saudi riyal',
					'In 1960, the system was changed to 20 qirsh to a riyal, which was followed in 1963 by the introduction of the halala, one hundredth of a riyal. Some Saudi coins still bear denominations in qirsh, but it is no longer commonly used.'
				)
			)
		]
	},
	{
		id: 'X-AOM',
		excerpts: [
			en(
				wiki(
					'Angolan real',
					'In the mid-eighteenth century, copper coins were issued in denominations of 10, 20 and 40 réis, 1⁄4, 1⁄2 and 1 macuta, along with silver 2, 4, 6, 8, 10 and 12 macutas. From 1814, only copper 1⁄4, 1⁄2, 1 and 2 macutas were issued. However, after 1814, some copper coins were counterstamped with the coat of arms of Portugal to double their value. 10, 20 and 40 réis and 1⁄4, 1⁄2, 1 and 2 macuta coins were counterstamped to produce 20, 40 and 80 réis and 1⁄2, 1, 2 and 4 macuta coins. The last coins were issued in 1860.'
				)
			),
			en(
				wiki(
					'Angolan real',
					"In 1861, the Junta da Fazenda Publica da Provincia d'Angola introduced notes in denominations of 1000, 2000, 5000 and 20,000 réis. 10,000 real notes followed in 1877, with notes issued until 1884. The Banco Nacional Ultramarino began issuing notes in 1865, with notes for 5000, 10,000 and 20,000 réis. In 1876, 1000 and 2500 real notes were added, followed by 2000 réis in 1877. In 1892, a shortage of small change lead to an emergency issue of 100, 200 and 500 real notes which circulated until 1905. 50,000 real notes were introduced in 1909."
				)
			)
		]
	},
	{
		id: 'X-EAF',
		excerpts: [
			en(
				wiki(
					'East African florin',
					'Because of its short period in existence, few of the coins minted were actually issued and are consequently scarce today. Coins were minted in denominations of 1, 5, 10, 25 and 50 cents and 1 florin but, according to the "Standard Catalog of World Coins" (C. L. Krause & C. Mishler, Krause Publications), the 50 cents coins were not released for circulation and only 30% of the 1, 5 and 10 cent coins produced were issued for circulation.'
				)
			),
			en(
				wiki(
					'East African florin',
					'The East African Currency Board issued notes in denominations of 1, 5, 10, 20, 50, 100 and 500 florins, with the notes valued at 10 florins and above also carrying the denomination in pounds (1, 2, 5, 10 and 50).'
				)
			)
		]
	},
	{
		id: 'X-GBP-NZ',
		excerpts: [
			en(
				wiki(
					'New Zealand pound',
					'Between 1852 and 1856, the Colonial Bank of Issue was the only banknote issuing body. Public distrust of these notes soon led to their redemption with Union Bank notes. The discovery of gold in 1861 encouraged competing banks into New Zealand leading to a variety of note issue. By 1924, public demand for convenience in usage led to the six remaining issuing banks agreeing a "Uniform" standard size and colour for each denomination.'
				)
			),
			en(
				wiki(
					'New Zealand pound',
					'Up until the outbreak of the First World War, the New Zealand pound was at parity with one pound sterling.'
				)
			),
			en(
				wiki(
					'New Zealand pound',
					'As a result of the Great Depression of the early 1930s, the New Zealand agricultural export market to the UK was badly affected. Australian banks, which controlled the New Zealand exchanges with London, devalued the New Zealand pound to match the value of the Australian pound in 1933, from parity or £NZ 1 = £1 sterling to £NZ 1 = 16s sterling (£0.8). In 1948, it returned to parity with sterling or £NZ 1 = £1 sterling.'
				)
			)
		]
	},
	{
		id: 'X-MMR',
		excerpts: [
			en(
				wiki(
					'Burmese rupee',
					'When Burma was conquered by the British, the Indian rupee replaced the kyat at par. From 1897, the government of India issued notes in Rangoon of the same general type as were issued in India but featuring languages used in Burma rather than those of India. In 1917 and again from 1927, Indian notes were overprinted for use in Burma. When Burma became a separate colony in 1937, a separate issue of paper money was made for use only in Burma but no separate coinage was issued.'
				)
			)
		]
	},
	{
		id: 'LRD',
		excerpts: [
			en(
				wiki(
					'Liberian dollar',
					'The first Liberian dollar was issued in 1847. It was initially pegged to the US dollar at par. Several fiscal crises during the nineteenth century compelled Liberia to supplement the coins with a paper currency which lost value against the US dollar.'
				)
			),
			// Wikipedia has the British West African pound from 1907 to 1935; its coins came only after 1912, and the
			// British coins were withdrawn in 1942–43 (Gardner; R-203).
			en(
				book(
					'gardner-liberia-2014',
					19,
					'almost entirely British Gold and Silver Coin, which has displaced Liberian coin, the minting of which ceased some years ago'
				)
			),
			en(
				book(
					'gardner-liberia-2014',
					23,
					'the people did not want any coins bearing the description “British West Africa” in Liberia. They do not mind the imperial coins so much, but they strongly objected to the Colonial coins'
				)
			),
			en(
				book(
					'gardner-liberia-2014',
					24,
					'By the end of the War, WACB coins were accepted in payment of customs duties, alongside imperial silver'
				)
			),
			en(
				book(
					'gardner-liberia-2014',
					31,
					'British coins would be redeemed in U.S. dollars at the rate of $4.00 to the pound. They could also be used to pay ‘taxes and other public obligations’ up to 30 June 1943.'
				)
			),
			en(
				wiki(
					'Liberian dollar',
					'Starting in 1937, Liberia issued its own coins which circulated alongside US currency.'
				)
			),
			en(
				wiki('Liberian dollar', [
					"The flight of suitcase-loads of USD paper by Americo-Liberians following the April 12, 1980, coup d'état created a currency shortage. This was remedied by minting of the Liberian $5 coins. The seven-sided coins were the same size and weight as the one-dollar coin; this prevented corrupt members of elite society leaving the country with Liberia's money.",
					'The design was modified during the 1990-2004 civil war to ostracize notes looted from the Central Bank of Liberia. This effectively created two currency zones—the new "Liberty" notes were legal tender in government-held areas (primarily Monrovia), while the old notes were legal tender in non-government areas. Each was not considered legal in the other territory.'
				])
			)
		]
	},
	{
		id: 'MAF',
		excerpts: [
			en(
				wiki(
					'Moroccan franc',
					"Before the first World War, the Moroccan rial was worth 5 French francs. However, after the war, the franc's value fell, such that when the franc replaced the rial, it was at a rate of 10 francs = 1 rial. The Moroccan franc was equal in value to the French franc. When Spanish Morocco was united with the rest of Morocco, the franc replaced the Spanish peseta at a rate of 1 peseta = 10 francs."
				)
			),
			en(
				wiki(
					'Moroccan franc',
					'In 1960, the dirham was introduced. It was subdivided into 100 francs. The franc was replaced as the subdivision of the dirham by the centime in 1974.'
				)
			)
		]
	},
	{
		id: 'PAB',
		excerpts: [
			en(
				wiki(
					'Panamanian balboa',
					"The balboa replaced the Colombian peso in 1904 following the country's independence. The balboa has been tied to the United States dollar (which is also legal tender in Panama) at an exchange rate of 1:1 since its introduction and always circulated alongside dollars."
				)
			),
			en(
				wiki(
					'Panamanian balboa',
					"Panama has never had an official central bank. The National Bank of Panama, one of two government-owned banks, was responsible for nonmonetary aspects of central banking in Panama, assisted by the National Banking Commission (Superintendencia del Mercado de Valores), which was created along with the country's International Financial Center, and was charged with licensing and supervising banks."
				)
			)
		]
	},
	{
		id: 'SCR',
		excerpts: [
			en(
				wiki(
					'Seychellois rupee',
					"The British Legislative Council authorised the establishment of a Board of Commissioners of Currency through the Paper Currency Ordinance of 1914, which was enacted by C. R. M. O'Brien, the Governor of the Colony of the Seychelles on 10 August 1914. In 1914, the government produced emergency issues of notes for 50c, R1, R5 and R10."
				)
			),
			en(
				wiki(
					'Seychellois rupee',
					'Standard issue notes began to be issued in 1918, with notes for 50c and R1, followed by R5, R10 and R50 in 1928. The 50c and R1  notes were issued until 1951 and phased out in favour of coins. R20 and R100 notes were first introduced in 1968, while the R5 note was replaced by a coin in 1972.'
				)
			)
		]
	},
	{
		id: 'X-CVR',
		excerpts: [
			en(
				wiki(
					'Cape Verdean real',
					'In 1865, Portuguese notes were overstamped for use in Cape Verde. In 1897, notes specifically designed for Cape Verde were introduced, in denominations of 1000, 2500 and 5000 réis. Notes for 10,000, 20,000 and 50,000 réis followed in 1909.'
				)
			),
			en(
				read(
					'Cape Verde Islands. Handbooks prepared under the direction of the Historical Section of the Foreign Office, no. 117. London: HMSO, 1920, p. 35 (read on the page image)',
					'https://archive.org/details/capeverdeislands00grearich',
					[
						'The monetary system is that of Portugal, the only local peculiarity being that the nickel coins of 100 reis and 50 reis, current in Portugal to this day notwithstanding the reform of the currency introduced by the Republic, are not current in this province. Their place is taken by an earlier silver coinage, still current but not very commonly used in Portugal.',
						'Notes of the Bank of Portugal are accepted payable at a discount, the only paper money circulating at its face value being the note issue of the local branch of the Banco Nacional Ultramarino.'
					]
				)
			)
		]
	},
	{
		id: 'X-DZR',
		excerpts: [
			en(
				wiki(
					'Algerian franc',
					'The franc replaced the budju when France conquer the country. It was equivalent to the French franc and was revalued in 1960 at a rate of 100 old francs = 1 new franc to maintain the equivalence.  Thus, 1 old franc = 1 new centime, and prices popularly quoted in centimes are equivalent to old francs. The new franc was replaced at par by the dinar in 1964 following Algerian independence in 1962.'
				)
			),
			en(
				wiki(
					'Algerian franc',
					"The Banque de l'Algérie introduced its first notes in 1861. Denominations of 5, 10, 50, 100, 500 and 1,000 francs were introduced by 1873 although the 10-franc note was issued only in 1871. In 1944, notes were issued in the name of the Région économique d'Algérie in denominations of 50 centimes and 1 and 2 francs. The Bank of Algeria introduced notes worth 10,000 francs and 5,000 francs in 1945 and 1946, respectively."
				)
			)
		]
	},
	{
		id: 'X-ECP',
		excerpts: [
			en(
				wiki(
					'Ecuadorian peso',
					'The peso was the name of the eight real coins that have been circulating in Ecuador since the Spanish colonial period. In 1856, the currency was pegged to the French franc, with 1 peso = 5 francs. From 1862 on, paper money was issued, denominated in reals and pesos. The peso was formally adopted as the currency of Ecuador in 1871, replacing the real at a rate of 1 peso = 8 reales. It was subdivided into 100 centavos. In 1884, the peso was replaced by the sucre at par.'
				)
			),
			en(
				wiki(
					'Ecuadorian peso',
					'The only coins issued between 1871 and 1884 were 1 and 2 centavos, struck in cupro-nickel at the Heaton mint in Birmingham. These coins continued to circulate after the sucre was adopted.'
				)
			),
			en(
				wiki(
					'Ecuadorian peso',
					'Paper money was only issued by private banks. The Banco Particular de Descuento y Circulación de Guayaquil issued notes between 1862 and 1866 in denominations of 2 and 4 reales and 1, 5, 10, 20, 50, and 100 pesos. The Banco del Ecuador issued denominations of 2 and 4 reales and 1, 4, 5, and 10 pesos between 1868 and 1887. Some 1 and 5 peso notes were later overprinted for use as 80 centavo and 4 sucre notes, due to a conversion rate of 5 pesos = 4 sucres for the notes of this bank.'
				)
			)
		]
	},
	{
		id: 'X-GWR',
		excerpts: [
			en(
				read(
					'Liganda, “Monetary History: Guinea-Bissau”, 1903–1913',
					'https://liganda.ch/ligmohi/GW_ccyunit.html',
					[
						'Portuguese National Overseas Bank opens an office in Bolama and begins issuing paper money under 1864 charter; with the issue of 01.03.1909 the Bolama subsidiary takes over.',
						'Nominal identical to the Portuguese Milreis, the convertibility of the local paper money was however limited.'
					]
				)
			)
		]
	},
	{
		id: 'X-IRQ',
		excerpts: [
			en(
				wiki(
					'Iranian qiran',
					'Until 1876, silver coins were minted in denominations of 1⁄8, 1⁄4, 1⁄2 and 1 qiran. A milled coinage was introduced in 1876, with denominations of 12, 25, 50, 100 and 200 dinar, 1⁄4, 1⁄2, 1, 2 and 5 qiran. Gold coins and banknotes were denominated in toman.'
				)
			),
			en(
				wiki(
					'Iranian qiran',
					'From 1874 to 1895, the value of the qiran depreciated by half relative to sterling, from 1 qiran equal to 9.6d. (25 qirans for £1) to 4.8d. (50 qirans per pound), which then kept that value for the next few years.'
				)
			),
			en(
				wiki(
					'Iranian qiran',
					'In 1930, it was pegged to sterling at 59.75 qirans per pound, although a regulated parallel market existed where the price of sterling was much higher than the aforementioned legal rate.'
				)
			)
		]
	},
	{
		id: 'X-PYP',
		excerpts: [
			en(
				wiki(
					'Paraguayan peso',
					'In 1856, the National Treasury issued notes in denominations of 1⁄2 and 4 reales, 1 and 2 pesos. These were followed by notes for 1 and 2 reales, 3, 4, 5 and 10 pesos by 1870.'
				)
			),
			en(
				wiki(
					'Paraguayan peso',
					'In 1867, Paraguay issued its first gold coins, for 4 pesos, during the War of the Triple Alliance. Copper coins were issued in 1870 in denominations of 1, 2 and 4 centesimos, followed in 1889 by silver 1 peso. In 1900, cupro-nickel 5, 10 and 20 centavos were introduced, followed in 1925 by cupro-nickel 50 centavos and 1 and 2 pesos. In 1938, aluminium replaced cupro-nickel in these last three denominations, with cupro-nickel 5 and 10 pesos introduced the following year.'
				)
			)
		]
	},
	{
		id: 'X-XEP',
		excerpts: [
			en(
				wiki(
					'History of the English penny (c. 600 – 1066)',
					'It appears likely that production started at roughly the same time at London, Canterbury and East Anglia, perhaps c. 765–70, and the bulk of the coinage – including the portrait coinage – was probably produced in the 770s and 80s.'
				)
			),
			en(
				wiki(
					'Penny (English coin)',
					'From the time of King Offa, the penny was the only denomination of coin minted in England for 500 years, until the attempted gold coinage issue of King Henry III in 1257 and a few halfpennies and farthings in 1222, the introduction of the groat by King Edward I in 1279, under whom the halfpenny and farthing were also reintroduced, and the later issues of King Edward III.'
				)
			),
			en(
				wiki(
					'Penny (English coin)',
					'The penny initially weighed 20 to 22.5 modern grains (1.3 to 1.5 g). It was standardized to 32 Tower grains, 1⁄240 of a Tower pound (approx. 350 g). The alloy was set to sterling silver of .925 fineness in 1158 under King Henry II. The weight standard was changed to the Troy pound (373.242 g) in 1527 under Henry VIII, i.e. a pennyweight became about 1.555 grams. As the purity and weight of the coin was critical, the name of the moneyer who manufactured the coin, and at which mint, often appeared on the reverse side of the coin.'
				)
			)
		]
	},
	{
		id: 'X-INA',
		excerpts: [
			en(
				doc(
					'enwiki-karshapana',
					'Karshapana (Sanskrit: कार्षापण, IAST: Kārṣāpaṇa), according to the Ashtadhyayi of Panini, refers to ancient Indian coins current during the 6th century BCE onwards,'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-karshapana',
					"which were unstamped and stamped (āhata) metallic pieces whose validity depended on the integrity of the person authenticating them. It is commonly supposed by scholars that they were first issued by merchants and bankers rather than the state. They contributed to the development of trade since they obviated the need for weighing of metal during exchange. Kārṣāpaṇas were basically silver pieces stamped with one to five or six rūpas ('symbols') originally only on the obverse side of the coins initially issued by the Janapadas and Mahajanapadas, and generally carried minute mark or marks to testify their legitimacy. Silver punch-marked coins ceased to be minted sometime in the second century BCE but exerted a wide influence for next five centuries."
				)
			},
			en(
				doc('enwiki-karshapana', [
					'The punch-marked coins were called "Kārṣāpaṇa" because they weighed one kārsha each.',
					'Coins bearing this name were in circulation during the Sutra and the Brāhmana period',
					'"Not by a shower of coins can sensual desires be satiated'
				])
			),
			en(
				doc('enwiki-coinage-of-india', [
					'Sometime around 600BC in the lower Ganges valley in eastern India a coin called a punchmarked Karshapana was created.',
					'proposals for its origins range from 1000 BCE to 500 BCE.'
				])
			),
			en(
				read(
					'Rhys Davids, T. W. and Oldenberg, H. (trans.) (1885). Vinaya Texts, part III (Sacred Books of the East 20). Oxford: Clarendon Press, p. 387: Cullavagga XII, 1, 1 (read on the page image)',
					'https://archive.org/details/bwb_W9-DJJ-923_20',
					[
						'Now at that time the Vaggian Bhikkhus of Vesâlî, on Uposatha day, filled a copper pot with water and placed it in the midst of the Bhikkhu-samgha, and said to such of their Vesâlian lay disciples as came there: ‘Give, Sirs, to the Samgha a kahâpana, or half a one, or a pâda, or a mâsaka. It will be wanted for the Samgha, for the provision of various utensils.’',
						'the venerable Yasa, the son of Kâkandaka, said to the lay disciples: ‘Do, Sirs, nothing of the kind. The use of gold and silver is not allowed to the Sakyaputtiya Samanas.',
						'Though the lay disciples from Vesâlî had been thus addressed by the venerable Yasa, the son of Kâkandaka, they gave money to the Samgha.'
					]
				)
			)
		]
	},
	{
		id: 'DZD',
		excerpts: [
			en(
				doc(
					'enwiki-algerian-dinar',
					'The dinar was introduced on 1 April 1964, replacing the Algerian new franc at par.'
				)
			),
			en(
				doc('enwiki-algerian-dinar', [
					'In 1964, coins in denominations of 1, 2, 5, 10, 20 and 50 centimes, and 1 dinar were introduced, with the 1, 2 and 5 centimes struck in aluminium, the 10, 20 and 50 centimes in aluminium bronze and the 1 dinar in cupro-nickel. The obverses showed the emblem of Algeria, while the reverses carried the values in Eastern Arabic numerals.'
				])
			),
			fr(
				read(
					'TSA (Algiers), “L’histoire de l’évolution des billets de banque algériens”, 8 November 2022 (from an interview with Abderrahmane Ammour, who ran the bank’s printing works from 1964 to 2009)',
					'https://www.tsa-algerie.com/lhistoire-de-levolution-des-billets-de-banque-algeriens/',
					[
						'Les tout premiers billets de banque algériens émis en remplacement des billets français sont ceux du 10 avril 1964. Pour des raisons de délais, ce sont des maquettes préparées avant l’indépendance qui ont été utilisées et sur lesquelles la Banque centrale d’Algérie a remplacé les textes et les valeurs par ceux qui figurent actuellement. Le recto était en arabe et le verso en français.',
						'La première émission de billets de banque faite par les cadres algériens a eu lieu entre 1970 et 1973. M. Ammour a engagé un illustre artiste pour la conception : M’hamed Issiakhem.',
						'En 1975, le fameux billet vert de 50 dinars est sorti. C’est le premier entièrement arabisé.'
					]
				)
			)
		]
	},
	{
		id: 'GYD',
		excerpts: [
			en(
				doc(
					'enwiki-guyanese-dollar',
					'Paper money production specifically for British Guiana ceased in 1942 and local notes were replaced by BWI$ notes in 1951. In 1955, the BWI$ was decimalized and coinage was issued in the name of the "British Caribbean Territories, Eastern Group". In 1965, the East Caribbean dollar (EC$) replaced the BWI$ and circulated in British Guiana for a year until, following independence in 1966, the Guyanese dollar was introduced, replacing the East Caribbean dollar at par.'
				)
			),
			en(
				read(
					'Merrill, T. L. (ed.) (1992). Guyana and Belize: Country Studies. Washington: Library of Congress, “Parallel Economy”, as reproduced by countrystudies.us',
					'https://countrystudies.us/guyana/57.htm',
					[
						'The restriction on foreign exchange helped maintain the fixed exchange rate but it also created a shortage of foreign currency, making it nearly impossible for individuals and businesses to import essential items (foreign merchants would not accept Guyanese dollars).',
						'the black market exchange rate per United States dollar was about G$60 in early 1989, compared with the official rate of G$33. The Economist reported in mid-1990 that brick-sized stacks of G$100 bills were trading for US$1,000 on Georgetown\'s America Street, dubbed "Wall Street."'
					]
				)
			)
		]
	},
	{
		id: 'HRD',
		excerpts: [
			en(
				doc(
					'enwiki-croatian-dinar',
					"The Croatian dinar was the official currency of Croatia between 1991 and 1994, replacing the Yugoslav dinar. The currency's ISO 4217 code was HRD."
				)
			),
			en(
				doc(
					'enwiki-croatian-dinar',
					'The Croatian dinar replaced the 1990 version of the Yugoslav dinar at par on 23 December 1991.'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-croatian-dinar',
					"It was a transitional currency introduced following Croatia's declaration of independence. During its existence, the dinar declined in value by a factor of about 70. On 30 May 1994, the dinar was replaced by the kuna at a rate of 1 kuna = 1000 dinara. The currency was not used in the occupied territories comprising the Republic of Serbian Krajina."
				)
			},
			en(
				read(
					'Gradski muzej Senj. “Croatian Dinar” (panel of its numismatic exhibition, 2024)',
					'https://www.muzej-senj.hr/wp-content/uploads/2024/05/07-TABLA-NUMIZMATIKA-HRD-v06-EN.pdf',
					[
						"Croatian scientist Ruđer Bošković was on the face of the banknotes, and the façade of the Zagreb Cathedral and Ivan Meštrović's sculpture History of the Croats were on the reverse.",
						"It is significant that 8th October 1991, as the official date of Croatia's independence, was printed (“8. LISTOPAD 1991”) on the banknotes.",
						'Denominations of 25 dinars were printed on the same paper as banknotes of denominations of 5 Swedish kronor from the period from 1965 to 1981. This is why the number “5” is visible in the watermark.'
					]
				)
			)
		]
	},
	{
		id: 'KES',
		excerpts: [
			en(
				doc(
					'enwiki-kenyan-shilling',
					"On 14 September 1966, the Kenyan shilling replaced the East African shilling at par, although the latter was not demonetised until 1969. The Central Bank of Kenya issued notes in denominations of 5/=, 10/=, 20/=, 50/= and 100/=. All of the notes feature a portrait of Kenya's first prime minister and president, Jomo Kenyatta, on the front and diverse economic activities on the back."
				)
			)
		]
	},
	{
		id: 'KZT',
		excerpts: [
			en(
				doc(
					'enwiki-kazakhstani-tenge',
					'During the first half of 1992, there existed a monetary union where 15 independent states all used the ruble. Since it was clear that the situation would not last, each of them was using its position as "free-riders" to issue huge amounts of money in the form of credit.'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-kazakhstani-tenge',
					'As a result, some countries were issuing coupons in order to "protect" their markets from buyers from other states. The Russian central bank responded in July 1992 by setting up restrictions to the flow of credit between Russia and other states. The final collapse of the ruble zone began when Russia pulled out with the exchange of banknotes by the Central Bank of Russia on Russian territory at the end of July 1993.'
				)
			},
			en(
				doc(
					'enwiki-kazakhstani-tenge',
					'As a result, Kazakhstan and other countries still in the ruble zone were "pushed out."'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-kazakhstani-tenge',
					'On 12 November 1993, the president of Kazakhstan issued a decree "On introducing national currency of Republic of Kazakhstan." The tenge was introduced on 15 November 1993 to replace Soviet currency at a rate of ₸ 1 = Rbls 500. In 1991, a "special group" of designers was set up: Mendybay Alin, Timur Suleymenov, Asimsaly Duzelkhanov and Khayrulla Gabzhalilov. Thus 15 November is celebrated as the "Day of National Currency of Republic of Kazakhstan". In 1995 a tenge-printing factory opened in Kazakhstan. The first consignment of tenge banknotes were printed in the United Kingdom and the first coins were struck in Germany. In February 2019, Kazakh President Nursultan Nazarbayev signed a bill into law that would remove all Russian captions from future tenge banknotes and coins.'
				)
			}
		]
	},
	{
		id: 'TMT',
		excerpts: [
			en(
				doc(
					'enwiki-turkmen-manat',
					'The manat (Turkmen: manat; abbreviation: m; code: TMT) is the currency of Turkmenistan. The original manat was introduced on 1 November 1993, replacing the ruble at a rate of 1 manat = Rbls 500.'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-turkmen-manat',
					'The manat is subdivided into 100 tenge (Turkmen: teňňe).'
				)
			},
			en(
				doc(
					'enwiki-turkmen-manat',
					'Due to heavy inflation a new manat was introduced on 1 January 2009 at the rate of 5,000 old manats to 1 new manat.'
				)
			),
			en(
				wiki('Turkmen manat', [
					'The word "manat" is derived from the Russian word монета ("moneta") meaning "coin," which derived from Latin Monēta.',
					'All coins of this period had to depict the incumbent president by law.',
					'Instead of depicting the current head of state, the coins feature a map of Turkmenistan with the Independence Tower superimposed in front of it.'
				])
			)
		]
	},
	{
		id: 'VUV',
		excerpts: [
			en(
				doc(
					'enwiki-vanuatu-vatu',
					'The vatu was introduced in 1981, one year after independence, to replace the New Hebrides franc at par.'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-vanuatu-vatu',
					'The vatu was issued as a single unit with no subdivision, with the 1 vatu coin being the smallest denomination issued, in a similar vein to the (post-1953) Japanese yen and the Tajikistani ruble (although that had an official if theoretical subdivision).'
				)
			},
			en(
				doc(
					'enwiki-vanuatu-vatu',
					"Vanuatu's first post-colonial coin was a 50 vatu coin introduced in 1981 and commemorated 1 year of independence. It was struck in pure nickel like previous issues and was released into circulation, though originally its release was targeted more towards collectors. Shortly thereafter, in 1983, 1, 2, and 5 vatu coins were released in aluminium bronze and 10, 20, and 50-vatu coins were introduced in cupro-nickel, replacing the coinage of the New Hebrides Franc as the new circulation currency. This also replaced the Australian currency that was circulating in the British controlled islands. All Vanuatuan coins depict the Vanuatuan coat of arms, consisting of a native warrior in front of a whorled pig's tusk, a traditional item of value. The reverses depict other traditional items of value."
				)
			)
		]
	},
	{
		id: 'X-ITG',
		excerpts: [
			en(
				doc(
					'enwiki-genoese-lira',
					'The Genoese lira (Italian: Lira genovese) was the currency of the Republic of Genoa until 1797.'
				)
			),
			en(
				doc(
					'enwiki-genoese-lira',
					'The mint in the Republic of Genoa began its production around 1138,'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-genoese-lira',
					'with coins introduced in line with similar versions issued in the rest of Europe, as follows:'
				)
			},
			en(
				doc(
					'enwiki-genoese-lira',
					"The gold Genovino d'oro in 1252, at about the same time as the Florentine florin; of 3.5 g fine gold, and worth 1⁄2 lira (each lira worth either 7 g fine gold or 70 g fine silver);"
				)
			),
			en(
				doc(
					'enwiki-genoese-lira',
					"With the decline in the fortunes of the Genoese banks and the Spanish Empire in the 17th century, however, the Genoese lira also depreciated substantially. The silver scudo's value increased to 6.5 lire in 1646, 7.4 lire in 1671, and 8.74 lire just before the Austrian occupation of Genoa in 1746."
				)
			)
		]
	},
	{
		id: 'XCD',
		excerpts: [
			en(
				doc(
					'enwiki-eastern-caribbean-dollar',
					'In 1965, the British West Indies dollar of the now defunct West Indies Federation was replaced at par by the Eastern Caribbean dollar and the BCCB was replaced by the Eastern Caribbean Currency Authority or ECCA'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-eastern-caribbean-dollar',
					'(established by the Eastern Caribbean Currency Agreement 1965). British Guiana withdrew from the currency union the following year. Grenada, which had used the Trinidad and Tobago dollar from 1964, rejoined the common currency arrangement in 1968.'
				)
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-eastern-caribbean-dollar',
					'Barbados withdrew from the currency union in 1972, following which the ECCA headquarters were moved to St. Kitts.'
				)
			},
			en(
				doc(
					'enwiki-eastern-caribbean-dollar',
					'Between 1965 and 1983, the Eastern Caribbean Currency Authority issued the EC$, with banknotes from 1965 and coins from 1981. The EC$ is now issued by the Eastern Caribbean Central Bank, based in the city of Basseterre, in Saint Kitts and Nevis. The bank was established by an agreement (the Eastern Caribbean Central Bank Agreement) signed at Port of Spain on 5 July 1983.'
				)
			)
		]
	},
	{
		id: 'AMD',
		excerpts: [
			en(
				doc(
					'enwiki-armenian-dram',
					"In the immediate aftermath of the collapse of the Soviet Union, attempts were made to maintain a common currency (the Russian rouble) among CIS states. Armenia joined this rouble zone. However it soon became clear that maintaining a currency union in the unstable political and economical circumstances of the post-Soviet states would be very difficult. The Rouble Zone effectively collapsed with the unilateral 1993 Russian monetary reform process. As a result, the remaining CIS participants – Kazakhstan, Uzbekistan, Turkmenistan, Moldova, Armenia and Georgia – were 'pushed out' and forced to introduce separate currencies. Armenia was one of the last countries to do so when it introduced the dram on 22 November 1993."
				)
			)
		]
	},
	{
		id: 'ARP',
		excerpts: [
			en(
				read(
					'“[No headline]”. The Christian Science Monitor, 1 June 1983',
					'https://www.csmonitor.com/1983/0601/060128.html',
					[
						'Inflation-hit Argentina changes its currency today (June 1), knocking four zeroes off the old peso. Old pesos will be traded in for new ones at the rate of 10,000 to 1. One dollar is now worth 8.1 of the new currency.'
					]
				)
			),
			en(
				doc(
					'enwiki-argentine-peso-1983-1985',
					'The peso argentino was the currency of Argentina between 1 June 1983, and 14 June 1985. It was subdivided into 100 centavos. The symbol was $a. The ISO 4217 code was ARP.'
				)
			),
			en(
				doc(
					'enwiki-argentine-peso-1983-1985',
					'The peso argentino replaced the peso ley at a rate of 1 peso argentino = 10,000 pesos ley. It was itself replaced by the austral at a rate of 1 austral = 1000 pesos argentinos.'
				)
			),
			es(
				read(
					'La Nación (Buenos Aires), “Por la depreciación, la Argentina tuvo efímeras líneas monetarias”, 1 April 2001',
					'https://www.lanacion.com.ar/economia/por-la-depreciacion-la-argentina-tuvo-efimeras-lineas-monetarias-nid58208/',
					[
						'Al aparecer, el valor más alto era el billete de 100 unidades. Dos años después los había de 10.000.',
						'se eligió sellar los billetes viejos con la denominación nueva. En los billetes de 1000 pesos argentinos aparecía un sello que decía "un austral".'
					]
				)
			)
		]
	},
	{
		id: 'BTN',
		excerpts: [
			en(
				doc(
					'enwiki-bhutanese-ngultrum',
					'While the Bhutanese government developed its economy in the early 1960s, monetization in 1968 led to the establishment of the Bank of Bhutan. As monetary reforms took place in 1974, the Ngultrum was officially introduced as 100 Chhetrum equal to 1 Ngultrum. The Ngultrum retained the peg to the Indian rupee at par, which the Bhutanese coins had maintained.'
				)
			),
			en(
				doc(
					'enwiki-bhutanese-ngultrum',
					'The Ministry of Finance issued its first banknotes in 1974 in denominations of Nu.1, Nu.5, Nu.10 and Nu.100. This was followed by the establishment of the Royal Monetary Authority of Bhutan as the central bank of Bhutan in 1982, which took over the authority to issue banknotes in 1983, replacing the authority of the Ministry of Finance.'
				)
			)
		]
	},
	{
		id: 'GMD',
		excerpts: [
			en(
				doc(
					'enwiki-gambian-dalasi',
					'The dalasi is the currency of The Gambia that was adopted in 1971. One dalasi is divided into one hundred bututs.'
				)
			),
			en(
				doc(
					'enwiki-gambian-dalasi',
					'The dalasi is subdivided into 100 bututs. It replaced the Gambian pound at a rate of 1 pound per 5 dalasis, i.e. 1 dalasi equalling 0.2 pound or 4 shillings.'
				)
			),
			en(
				doc('enwiki-gambian-dalasi', [
					'In 1971, coins in denominations of 1, 5, 10, 25 and 50 bututs and 1 dalasi were introduced.',
					'The reverse designs of the three higher denominations were taken from the corresponding denominations of the previous currency (1, 2 and 4 shillings), with the reverse designs for the lower three coins coming from the 6, 1 and 3 pence coins, respectively.'
				])
			),
			en(
				read(
					'Central Bank of The Gambia, “Evolution of Currency in The Gambia”',
					'https://cbg.gm/evolution-of-currency-in-the-gambia',
					[
						'The notes of 1, 5, 10 and 25 Dalasi denominated were printed by Bradbury Wilkinson & Co. Ltd. With the royal effigy being replaced by the portrait of H. E. The President of the Republic of The Gambia on both the notes and the coin. To commemorate the tenth anniversary of Independence in The Gambia a new 10 Dalasi coin was produced in 1975.'
					]
				)
			)
		]
	},
	{
		id: 'XAU',
		excerpts: [
			en(
				DEBEN(
					'Stone weights from the Old Kingdom have been found, weighing about 13.6 g (0.48 oz; 0.44 ozt), giving presumed value of the gold deben, e.g. the weighing stone of king Userkaf.'
				)
			),
			en(
				wiki('Croeseid', [
					"Before Croesus, his father Alyattes had already started to mint various types of non-standardized coins. They were made in a naturally occurring material called electrum, a variable mix of gold and silver (with about 54% gold and 44% silver), and were in use in Lydia, its capital city Sardis and surrounding areas for about 80 years before Croesus' reign as King of Lydia."
				])
			),
			en(
				doc('enwiki-croeseid', [
					'Croesus is credited with issuing the first true gold coins with a standardised purity for general circulation',
					"and the world's first bimetallic monetary system."
				])
			),
			en(
				doc(
					'enwiki-gold-as-an-investment',
					'Gold has been used throughout history as money and has been a relative standard for currency equivalents specific to economic regions or countries, until recent times. Many European countries implemented gold standards in the latter part of the 19th century until these were temporarily suspended in the financial crises involving World War I.'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-gold-as-an-investment',
					'After World War II, the Bretton Woods system pegged the United States dollar to gold at a rate of US$35 per troy ounce. The system existed until the 1971 Nixon shock, when the US unilaterally suspended the direct convertibility of the United States dollar to gold and made the transition to a fiat currency system. The last major currency to be divorced from gold was the Swiss franc in 2000.'
				)
			}
		]
	},
	{
		id: 'KYD',
		excerpts: [
			en(
				doc('cima-currency', [
					'The Cayman Islands Currency Board was created by the Currency Law of 1971 for the purpose of administering the physical issue and redemption of currency.',
					'In 1971, the introduction of Cayman currency was based upon a decimal system consisting of four notes of $1, $5, $10, and $25'
				])
			),
			en(
				doc(
					'enwiki-cayman-islands-dollar',
					'The Cayman Islands dollar was introduced in 1972 (10 years after separation from the Colony of Jamaica), replacing the Jamaican dollar at par. Jamaican currency and Cayman Islands dollars both remained legal tender until 31 August 1972,'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-cayman-islands-dollar',
					'when Jamaican currency ceased to be legal tender. The Cayman Islands dollar has been pegged to the United States dollar at 1 Cayman Islands dollar = 1.2 U.S. dollars since 1 April 1974, when the Currency Law of 1974 was enacted.'
				)
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-cayman-islands-dollar',
					'In February 2023, it was reported that the Monetary Authority was seeking public input for a new set of coin and banknote designs, which will feature King Charles III. Following the completion of this process, the Monetary Authority will authorise production of the new designs, then gradually phase them into circulation.'
				)
			},
			en(
				doc(
					'enwiki-cayman-islands-dollar',
					'The Cayman Islands dollar has been pegged to the United States dollar at 1 Cayman Islands dollar = 1.2 U.S. dollars since 1 April 1974.'
				)
			)
		]
	},
	{
		id: 'LTT',
		excerpts: [
			en(
				doc(
					'enwiki-lithuanian-talonas',
					'On 5 August 1991, as a response to public complaints about inflation, the Lithuanian government introduced the talonas, paid out as a supplement to the salaries in rubles.'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-lithuanian-talonas',
					'It was a quick and unforeseen reform pushed by the Prime Minister of Lithuania Gediminas Vagnorius. At first, it was very similar to ration coupons: every person received 20% of his/her salary in talonas up to a maximum of 200 talonai. In order to buy goods other than food, the price had to be paid in rubles and again in talonas (for example, if a product cost 50 rubles, a person had to pay 50 rubles and 50 talonai to buy it). That was done to prevent foreigners from other Soviet states to take goods out of the country - foreigners who only had rubles were unable to acquire the goods.'
				)
			},
			en(
				doc(
					'enwiki-lithuanian-talonas',
					'In the summer of 1992, everybody anticipated that the talonas would shortly be replaced by a permanent currency, the litas. Lithuania was desperately lacking cash (some workers were paid in goods rather than in cash) as Russia tightened its monetary policy. In addition, litas coins and banknotes had already been produced and shipped to Lithuania from abroad. However, on 1 May 1992, it was decided to reintroduce the talonas as an independent, temporary currency to circulate alongside the ruble in hopes to deal with inflation. A dual currency system was created. On 1 October 1992, the ruble was completely abandoned and replaced by the talonas.'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-lithuanian-talonas',
					'Lithuania was the last of the Baltic states to abandon the ruble. The self-imposed deadlines to introduce the litas were continuously postponed without clear explanations.'
				)
			},
			en(
				doc(
					'enwiki-lithuanian-talonas',
					'On 25 June 1993, the litas was introduced at the rate of 1 litas = 100 talonas.'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-lithuanian-talonas',
					'Worthless talonas were recycled into toilet paper in the Grigiškės paper factory.'
				)
			}
		]
	},
	{
		id: 'MAD',
		excerpts: [
			en(
				doc(
					'enwiki-moroccan-dirham',
					'Before the introduction of a modern coinage in 1882, Morocco issued copper coins denominated in falus, silver coins denominated in dirham, and gold coins denominated in benduqi. From 1882, the dirham became a subdivision of the Moroccan rial, with 500 Mazunas = 10 dirham = 1 rial.'
				)
			),
			en(
				doc(
					'enwiki-moroccan-dirham',
					'When most of Morocco became a French protectorate in 1912 it switched to the Moroccan franc.'
				)
			),
			// The bank's date; Wikipedia has 16 October 1960, the year of the coins (R-206).
			en(
				doc(
					'bkam-dates',
					'October 17, 1959 Adoption of the dirham as the national currency of Morocco'
				)
			),
			en(
				doc(
					'enwiki-moroccan-dirham',
					'It replaced the franc as the major unit of currency but, until 1974, the franc continued to circulate, with 1 dirham = 100 francs. In 1974, the centime replaced the franc.'
				)
			)
		]
	},
	{
		id: 'PGK',
		excerpts: [
			en(
				doc(
					'enwiki-papua-new-guinean-kina',
					'The kina was introduced on 19 April 1975 and circulated along with the Australian dollar until 31 December 1975. The two currencies were equal in value (K1 = A$1). The next day, the dollar ceased to be legal tender in Papua New Guinea.'
				)
			),
			en(
				doc(
					'enwiki-papua-new-guinean-kina',
					'Until 25 July 1976, the kina was at parity with the Australian dollar, after which it was revalued to A$1.05, then further revalued to A$1.1812 on 28 November, then devalued to A$1.155 on 13 December.'
				)
			)
		]
	},
	{
		id: 'RHD',
		excerpts: [
			en(
				doc(
					'enwiki-rhodesian-dollar',
					'The dollar was introduced on 17 February 1970, roughly two weeks before the declaration of a republic on 2 March 1970. It replaced the Rhodesian pound at a rate of 2 dollars to 1 pound. The dollar proved to be a strong currency, at parity with the pound sterling right up to the very end of Rhodesia in 1980, when it was replaced by the Zimbabwean dollar at par. However, the Rhodesian dollar was never a fully convertible currency and its exchange rate was therefore not an indication of the underlying economics.'
				)
			)
		]
	},
	{
		id: 'RWF',
		excerpts: [
			en(
				doc(
					'enwiki-rwandan-franc',
					'The Belgian Congo franc became the currency of Rwanda in 1916 after Belgian forces occupied Rwanda, replacing the German East African rupie. Rwanda used the currency of the Belgian Congo until 1960, when the Rwanda and Burundi franc was introduced. Following its independence in 1962, Rwanda began issuing the Rwandan franc in 1964.'
				)
			),
			en(
				read(
					'Francis, D. R., “More Than High Finance”, The Christian Science Monitor, 5 October 1994',
					'https://www.csmonitor.com/1994/1005/05203.html',
					[
						'Sitting next to me, waiting to confirm a departing flight, the minister of finance of Rwanda, Marc Rugenera, has a problem: His government has no paper currency. “All the bills have been stolen,” he says.',
						'The stacks of currency are now held by the Commercial Bank of Zaire, with access denied to both the old and the new government. “We hope they will give back those bills,” Mr. Rugenera says. “If not, we will put out a new currency.”'
					]
				)
			)
		]
	},
	{
		id: 'SBD',
		excerpts: [
			en(
				doc('enwiki-solomon-islands-dollar', [
					'The Solomon Islands dollar was introduced in 1977, replacing the Australian dollar at par',
					'Until 1979, the two dollars remained equal, then for five months the SI$ was pegged at SI$1 = A$1.05 (apparently revalued to reduce imported inflation), and later floated. Economic stagnation ensued, so over the next 28 years, and especially during the civil war of 2000–2003, inflationary pressure reduced the Solomon Islands dollar to be worth 15 Australian cents.'
				])
			)
		]
	},
	{
		id: 'SDD',
		excerpts: [
			en(
				doc(
					'enwiki-sudanese-dinar',
					'The dinar replaced the first Sudanese pound (SDP) on June 8, 1992, at a rate of SD 1 = £S.10. On January 10, 2007, a second Sudanese pound (SDG) was introduced at a rate of 1 pound = 100 dinars. According to the Bank of Sudan, the dinar was to have stopped circulating after a six-month transitional period. The pound and the dinar were to be accepted as legal currency side by side during the six-month period but cheques would be cashed in pounds from the commercial banks. The Bank of Sudan began distributing the new currency to commercial banks and sent consignments of banknotes to the south in 2007.'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-sudanese-dinar',
					'This second Sudanese pound became the only legal tender as of July 1, 2007.'
				)
			}
		]
	},
	{
		id: 'SZL',
		excerpts: [
			en(
				doc(
					'enwiki-swazi-lilangeni',
					"It was introduced in 1974 at par with the South African rand through the Common Monetary Area, to which it remains tied at a one-to-one exchange rate. The currency's name derives from emaLangeni, a term used to describe the ancestors of the Swazi people who migrated to Swaziland in the 18th–19th centuries."
				)
			)
		]
	},
	{
		id: 'TJR',
		excerpts: [
			en(
				doc(
					'enwiki-tajikistani-ruble',
					'Like a number of other republics of the former Soviet Union, Tajikistan continued using the Soviet and Russian rubles for a few years after independence. On 26 July 1993, when the new Russian ruble was issued, old Soviet rubles ceased to be legal tender in Russia.'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-tajikistani-ruble',
					'In Tajikistan, pre-1993 Soviet rubles ceased to be legal tender on 8 January 1994.'
				)
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-tajikistani-ruble',
					'On 10 May 1995, the Russian ruble was replaced by the Tajikistani ruble at a rate of 100:1.'
				)
			},
			en(
				doc(
					'enwiki-tajikistani-ruble',
					'On 30 October 2000, the somoni was introduced and replaced the ruble with 1 somoni equal to 1,000 rubles.'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-tajikistani-ruble',
					'Ruble banknotes were permitted to circulate until 1 April 2001.'
				)
			}
		]
	},
	{
		id: 'TND',
		excerpts: [
			en(
				doc(
					'enwiki-tunisian-dinar',
					'The dinar was introduced in 1960, having been established as a unit of account in 1958. It replaced the franc at a rate of 1,000 F = 1 dinar. The dinar did not follow the devaluation of the French franc in 1958, thus the exchange rate peg was abandoned. Instead a peg to the United States dollar of 1 dinar = US$2.38 was established which was maintained until 1964, when the dinar devalued to 1 dinar = $1.90. This second rate was held until the dollar was devalued in 1971.'
				)
			)
		]
	},
	{
		id: 'USD',
		excerpts: [
			en(
				read(
					'T. Jefferson, Notes on the establishment of a money unit (1784), in Watson, D. K. (1899). History of American Coinage. New York: G. P. Putnam’s Sons, pp. 15–16',
					'https://archive.org/details/coinagehistory00watsrich',
					[
						'The unit, or dollar, is a known coin, and the most familiar of all to the minds of the people. It is already adopted from South to North, has identified our currency, and therefore happily offers itself as a Unit already introduced.',
						'Or shall we hang the pound sterling as a common badge about all their necks ?',
						'It is difficult to familiarize a new coin to the people. It is more difficult to familiarize them to a new coin with an old name.'
					]
				)
			),
			en(
				doc(
					'enwiki-united-states-dollar',
					'The U.S. dollar was originally defined under a bimetallic standard of 371.25 grains (24.057 g) (0.7734375 troy ounces) fine silver or, from 1834,'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-united-states-dollar',
					'23.22 grains (1.505 g) fine gold, or $20.67 per troy ounce. The Gold Standard Act of 1900 linked the dollar solely to gold. From 1934, its equivalence to gold was revised to $35 per troy ounce. In 1971, all links to gold were repealed, ending the gold standard.'
				)
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-united-states-dollar',
					"The U.S. dollar became an important international reserve currency after the First World War, and displaced the British pound sterling as the world's primary reserve currency by the Bretton Woods Agreement towards the end of the Second World War. The dollar is the most widely used currency in international transactions,"
				)
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-united-states-dollar',
					'and a free-floating currency. It is also the official currency in several countries and the de facto currency in many others,'
				)
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-united-states-dollar',
					'with Federal Reserve Notes (and, in a few cases, U.S. coins) used in circulation.'
				)
			},
			en(
				doc(
					'enwiki-united-states-dollar',
					'Dollars or Units—each to be of the value of a Spanish milled dollar as the same is now current, and to contain three hundred and seventy-one grains and four sixteenth parts of a grain of pure, or four hundred and sixteen grains of standard silver.'
				)
			),
			en(
				read(
					'Coinage Act of 2 April 1792, sections 10, 19 and 20, in Coinage Laws of the United States, 1792 to 1894 (1894). Washington: Government Printing Office, pp. 3–4 and 6 (read on the page images)',
					'https://archive.org/details/cu31924013814359',
					[
						'Upon one side of each of the said coins there shall be an impression emblematic of liberty, with an inscription of the word Liberty, and the year of the coinage',
						'if any of the gold or silver coins which shall be struck or coined at the said Mint shall be debased or made worse as to the proportion of fine gold or fine silver therein contained,',
						'through the default or with the connivance of any of the officers or persons who shall be employed at the said Mint, for the purpose of profit or gain,',
						'every such officer or person who shall commit any or either of the said offences, shall be deemed guilty of felony, and shall suffer death.',
						'the money of account of the United States shall be expressed in dollars or units, dismes or tenths, cents or hundredths, and milles or thousandths'
					]
				)
			)
		]
	},
	{
		id: 'WST',
		excerpts: [
			en(
				doc(
					'enwiki-samoan-tala',
					"The tālā was introduced on 10 July 1967, following the country's political independence from New Zealand in 1962. Until that time, Samoa had used the pound, with coins from New Zealand and its own banknotes. The tālā replaced the pound at a rate of 2 tālā = 1 pound and was, therefore, equal to the New Zealand dollar. The tālā remained equal to the New Zealand dollar until 1975."
				)
			),
			en(
				read(
					'Tuimaleali’ifano, M. (2006). “Matai Titles and Modern Corruption in Samoa”, in Globalisation and Governance in the Pacific Islands. Canberra: ANU Press, ch. 19 (the giving of titles at Salelologa, told by a member of the family paying for it)',
					'https://press-files.anu.edu.au/downloads/press/p55871/mobile/ch19.html',
					[
						'One thousand tala ($1,000) was given to another sister’s husband whose uncle was installed in Satupa’itea',
						'The total amount for installations came to $8,500 (about $A4,000), in addition to about $100 customary contributions for each new titleholder for the Sunday lunches. Almost all of this money was derived from the modest wages of primary schoolteachers and factory workers.',
						'After the speech and drinking of ’ava, the assembly of clan heads moved to the open space outside for refreshments and in anticipation of receiving customary gifts.',
						'As they received their gifts of cash and fine mats, some orators shamelessly demanded more and publicly stated, ‘Fa’aatoa mai le fia … tala o la’u lafo’ (Give me some more dollars to make up the rest of my entitlement.)',
						'When our party, the sponsoring party, tried to appease them, some begrudgingly sat down only after being promised more cash.'
					]
				)
			)
		]
	},
	{
		id: 'X-DEC',
		excerpts: [
			en(
				doc(
					'enwiki-delaware-pound',
					'The pound was the currency of Delaware until 1793. Initially, sterling coin circulated along with foreign currencies.'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc('enwiki-delaware-pound', 'This was supplemented by local paper money from 1723.')
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-delaware-pound',
					'Although the local currency was denominated in £sd, it was worth less than sterling, with 1 Delaware shilling = 9 pence sterling.'
				)
			},
			en(
				doc(
					'enwiki-delaware-pound',
					'The State of Delaware issued Continental currency denominated in £sd and Spanish dollars, with the dollar equal to 7 shillings and 6 pence.'
				)
			),
			FUNDING_ACT
		]
	},
	{
		id: 'X-MDC',
		excerpts: [
			en(
				CHALMERS(
					6,
					'When in 1659 (Crosby, page 124) Lord Baltimore coined (a few) silver shillings, sixpences, groats, and copper pence for Maryland, the coins were to be of standard fineness'
				)
			),
			en(
				doc(
					'enwiki-maryland-pound',
					'The pound (later dollar) was the currency of Maryland from 1733 until its gradual replacement with the Continental currency and later the United States dollar between the American Revolution and the early 1800s.'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-maryland-pound',
					'Initially, sterling coin circulated along with foreign coins. From 1733, this was supplemented by paper money, known as "Proclamation Money", denominated in £sd, but worth less than sterling, with 1 Maryland shilling (12 pence) = 9 pence sterling. A second "New" issue of notes was introduced in 1751, replacing the earlier notes at a rate of 1 New shilling = 1¼ Proclamation shillings.'
				)
			},
			en(
				doc(
					'enwiki-maryland-pound',
					'The first issues of Continental currency in Maryland were denominated in £sd and Spanish dollars at a rate of 1 dollar = 4 shillings 6 pence. In 1780 two types of continental currency were issued, one valuing the Spanish dollar at 4 shillings 6 pence (printed in red ink and known as "Red Money"), the other (printed in black ink and known as "Black Money") valuing the Spanish dollar at 7 shillings 6 pence.'
				)
			)
		]
	},
	{
		id: 'X-PAC',
		excerpts: [
			en(
				doc(
					'enwiki-pennsylvania-pound',
					'The pound was the currency of Pennsylvania until 1793. It was created as a response to the global economic downturn caused by the collapse of the South Sea Company.'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-pennsylvania-pound',
					'Initially, sterling and certain foreign coins circulated, supplemented from 1723 by local paper money, colonial scrip. Although these notes were denominated in £sd, they were worth less than sterling, with 1 Pennsylvanian shilling equalling 9d sterling.'
				)
			},
			en(
				doc(
					'enwiki-pennsylvania-pound',
					'In March 1723, it issued Colonial Scrip, paper bills of credit to the amount of $60,000, made them a legal tender in all payments on pain of confiscating the debt or forfeiting the commodity, imposed sufficient penalties on all persons who presumed to make any bargain or sale on cheaper terms in case of being paid in gold or silver, and provided for the gradual reduction of the bills by enacting that one-eighth of the principal, as well as the whole interest, should be paid annually. Pennsylvania made no loans but on land security or plate deposited in the loan office, and obliged borrowers to pay 5% for the sums they took up. The scheme worked so well that, in the latter end of the year, the government emitted bills to the amount of $150,000 on the same terms. In 1729 there was a new emission of $150,000 to be reduced one-sixteenth a year. Pennsylvania was one of the last colonies that emitted a paper currency. In 1775, the colonial "scrip" currency was replaced by Continental currency. The Commonwealth of Pennsylvania issued Continental currency denominated in £sd and Spanish dollars, with 1 dollar equalling 7 shillings and 6 pence.'
				)
			),
			FUNDING_ACT
		]
	},
	{
		id: 'X-VAC',
		excerpts: [
			en(
				doc(
					'enwiki-virginia-pound',
					'In 1645 the legislature of the Colony of Virginia prohibited barter, and valued the Spanish dollar or piece of eight at 6/–. The 1655 legislature officially devalued the Spanish dollar to 5/-.'
				)
			),
			en(
				doc(
					'enwiki-virginia-pound',
					'The State of Virginia issued Continental currency denominated in £sd and Spanish dollars, with 1 dollar = 6/–.'
				)
			),
			FUNDING_ACT
		]
	},
	{
		id: 'XAG',
		excerpts: [
			en(
				doc('enwiki-silver', [
					'Silver was known in prehistoric times',
					'the three metals of group 11, copper, silver, and gold, occur in the elemental form in nature and were probably used as the first primitive forms of money as opposed to simple bartering.'
				])
			),
			en(
				wiki('Shekel', [
					'A shekel or sheqel',
					'is an ancient Mesopotamian coin, usually of silver. A shekel was first a unit of weight of a value that varied over time and by issuing authority.',
					'Use of the word was first attested in c. 2150 BC under the reign of Naram-Sin of Akkad, and later in c. 1700 BC in the Code of Hammurabi.'
				])
			),
			en(
				doc(
					'enwiki-silver-as-an-investment',
					'In historical bimetallic monetary systems, governments sometimes fixed legal ratios between gold and silver. In the United States, the Coinage Act of 1792 set the proportional value of gold to silver in U.S. coins at 15 to 1 by weight.'
				)
			)
		]
	},
	{
		id: 'ZWG',
		excerpts: [
			en(doc('enwiki-zimbabwe-gold', 'The Zimbabwe Gold (ZiG; code: ZWG)')),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-zimbabwe-gold',
					'is the official currency of Zimbabwe since 8 April 2024,'
				)
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-zimbabwe-gold',
					'backed by US$1.6 billion worth of hard assets: foreign currencies, gold, and other precious metals.'
				)
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-zimbabwe-gold',
					'It replaced the 2019–2024 Zimbabwean dollar, which had suffered from rapid depreciation, with the official exchange rate surpassing 30,000 Zimbabwean dollars per US dollar on 5 April 2024, whilst the parallel market rate reached 40,000 per US dollar.'
				)
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-zimbabwe-gold',
					'Prior to the introduction of the ZiG, annual inflation in Zimbabwe hit 55.3% in March 2024.'
				)
			},
			en(doc('enwiki-zimbabwe-gold', 'Originally established at 2.50 ZiG to one USD')),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-zimbabwe-gold',
					', the ZiG began trading on 8 April 2024 at an exchange rate of 13.56 ZiG to one USD.'
				)
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-zimbabwe-gold',
					'Since its launch, the proportion of transactions conducted in USD has declined from 85% to 70%.'
				)
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-zimbabwe-gold',
					'The government and the central bank expect the use of ZiG to increase in the country gradually. As an incentive, companies are required to pay fifty-percent of their quarterly taxes in ZiG.'
				)
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-zimbabwe-gold',
					'However, market forces have caused even the government to fail to switch to the new currency. Gift Mugano, a visiting professor of economics at the University of Zimbabwe Business School, said, "The government is [still] refusing its own money to pay for passports, fuel and other services."'
				)
			},
			en(
				doc(
					'enwiki-zimbabwe-gold',
					'By October 2024, after the first six months of trading, the ZiG had officially lost half its value (27 ZiG to 1 USD), and experienced a seventy-five per cent loss on the unregulated market (50 ZiG to 1 USD).'
				)
			),
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-zimbabwe-gold',
					'In response, in late September the Monetary Policy Committee (MPC) of the Reserve Bank of Zimbabwe tightened monetary policies with the aim of temporarily halting further depreciation.'
				)
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-zimbabwe-gold',
					'However, over the next six months the value of the ZiG continued to drop on the unregulated market, so that by the end of February 2025 it was valued at only 5% of its original value.'
				)
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-zimbabwe-gold',
					'This was despite the fact that the price of gold rose by 24% since the gold-backed ZiG was issued in April 2024,'
				)
			},
			{
				// After the last, with only a footnote mark between.
				follows: true,
				cite: doc(
					'enwiki-zimbabwe-gold',
					"and the Reserve Bank of Zimbabwe's assertion that over US$400 million was spent supporting the currency over that same period."
				)
			}
		]
	},
	{
		id: 'MDL',
		excerpts: [
			en(
				doc(
					'enwiki-moldovan-leu',
					'From 1918 to 1940 and again from 1941 to 1944, Moldova was part of Romania and the Romanian leu was used in what was then the eastern part of the broader Romanian region of Moldavia (Moldova in Romanian). The Moldovan leu was established on 29 November 1993, following the collapse of the Soviet ruble and the creation of the independent Republic of Moldova. It replaced the temporary cupon and Russian ruble'
				)
			)
		]
	},
	{
		id: 'TZS',
		excerpts: [
			en(
				doc(
					'enwiki-tanzanian-shilling',
					'The Tanzanian shilling replaced the East African shilling on 14 June 1966 at par.'
				)
			),
			en(
				wiki('Tanzanian shilling', [
					'Prices in the Tanzanian shilling are written in the form of x/y, where x is the amount above 1 shilling, while y is the amount in cents.',
					'In 1966, coins were introduced in denominations of -/5, -/10, -/20 and -/50 and 1/=, with the -/5 struck in bronze, the -/10 in nickel-brass (copper-nickel-zinc) and the -/50 and 1/= in cupro-nickel.',
					'On 14 June 1966, the Benki Kuu Ya Tanzania (Bank of Tanzania) introduced notes for 5/=, 10/=, 20/= and 100/=.'
				])
			)
		]
	},
	{
		id: 'X-GAC',
		excerpts: [
			en(
				read(
					'McCall, H. (1811–16). The History of Georgia (reprint, Atlanta: Caldwell, 1909), pp. 198, 350, 470 (on 1761, 1777 and 1780, when the governor was fleeing the British; a quire is 24 or 25 sheets; read on the page images)',
					'https://archive.org/details/historyofgeorgia00mcca',
					[
						'bills of credit to the amount of seven thousand four hundred and ten pounds sterling were put in circulation, and ways and means applied for keeping up its credit. The good effects of this policy were soon experienced: thirty-seven vessels were fully freighted in one year',
						'Another proclamation was issued, inflicting fines and penalties upon those who should be found guilty of undervaluing the state bills of credit; but as there was no fund for the ultimate redemption of the paper money, its value lessened every day.',
						"The value of paper money was at that time so much reduced, that the governor dealt it out by the quire for a night's lodging of his party; and if the fare was any thing extraordinary, the landlord was compensated with two quires; for which the treasurer required a draft made out in due form, and signed by the governor."
					]
				)
			),
			en(
				doc(
					'enwiki-georgia-pound',
					'The pound was the currency of Georgia until 1793. Initially, sterling coin circulated. This was supplemented from 1735 with local paper money denominated in £sd, with 1 pound = 20 shillings = 240 pence.'
				)
			),
			en(
				doc(
					'enwiki-georgia-pound',
					'The State of Georgia issued Continental currency denominated in £sd and Spanish dollars, at 1 dollar = 5 shillings, i.e. £1 = $4.'
				)
			),
			FUNDING_ACT
		]
	},
	{
		id: 'X-PLO',
		excerpts: [
			en(
				wiki(
					'Polish złoty',
					'Initially, the term "złoty" (lit. \'the golden one\') was used in the 14th and 15th centuries for a number of foreign gold coins, most notably Venetian ducats, florins and guldens. In 1496, the Sejm parliament debated on the creation of a domestic currency and approved the złoty, which until then acted as a unit of account. An exchange rate of 30 grosz was imposed for one gold piece, which remained the traditional subdivision until the 19th century. In the years 1526–1535, as part of an extensive monetary reform proposed by Nicolaus Copernicus and Justus Decius, King Sigismund I defined the złoty as a legal tender in the minting ordinance on 16 February 1528.'
				)
			),
			en(
				wiki(
					'Polish złoty',
					'On 19 November O.S. (1 December N.S.) 1815, the law regarding the monetary system of Congress Poland (in Russia) was passed, which pegged the złoty at 15 kopecks (0.15 Imperial roubles, or almost 2.7 g fine silver) and the groszy at 1⁄2 kopeck, and with silver 1, 2, 5 and 10 złotych coins issued from 1816 to 1855.'
				)
			),
			en(
				wiki(
					'Polish złoty',
					'As a consequence of the uprising, the rubel became the sole legal tender of Congress Poland from 1842, although coins marked as złoty in parallel with ruble were minted in Warsaw until 1865 and remained legal until 1890.'
				)
			)
		]
	},
	{
		id: 'MVR',
		excerpts: [
			en(
				wiki(
					'Maldivian rufiyaa',
					'Following the end of coin production specifically for the Maldives, the Sultanate came to use the Ceylonese rupee. This was supplemented in 1947 by issues of banknotes denominated in rufiyaa, equal in value to the rupee. In 1960, coins denominated in laari, now worth one hundredth of the rufiyaa, were introduced.'
				)
			),
			en(
				doc('monetaryframeworks-maldives', [
					'from 1981 by new Maldivian Monetary Authority (MMA), which will in time undertake basic central bank functions',
					'including issue of rufiyaa in place of previous rupee',
					'1982 Maldivian rufiyaa made sole legal medium of exchange'
				])
			),
			en(
				wiki(
					'Maldivian rufiyaa',
					'The newly established central bank, the Maldives Monetary Authority (MMA), introduced the Rf. 1 coin on 22 January 1983. The coin was minted in West Germany. In 1984, a new series of coins was introduced which did not include the 2 laari denomination. In 1995, Rf. 2 coins were introduced. Coins currently in circulation are 1 laari, 2 laari, 5 laari, 10 laari, 25 laari, 50 laari, Rf. 1, Rf. 2. In 2017, a bimetallic Rf. 2 coin was introduced into circulation to replace the previous RF. 2 coin.'
				)
			),
			en(
				wiki(
					'Maldivian rufiyaa',
					'In 1990, the ISO 4217 code was changed from MVQ (Maldive rupee) into MVR (rufiyaa).'
				)
			)
		]
	},
	{
		id: 'X-CZB',
		excerpts: [
			en(
				// The rest of its last sentence has the Slovak koruna devalued in 1940, which R-125 found wrong.
				wiki('Bohemian and Moravian koruna', [
					'The Bohemian and Moravian koruna replaced the Czechoslovak koruna at par and was replaced by the reconstituted Czechoslovak koruna, again at par.',
					'It was pegged to the Reichsmark at a rate of 1 Reichsmark = 10 koruna'
				])
			),
			en(
				wiki(
					'Bohemian and Moravian koruna',
					'In 1940, zinc 10, 20 and 50 haléřů coins were introduced, followed by 1 koruna in 1941. The coins were minted until 1944. The reverse designs were very similar to the earlier Czechoslovak coins.'
				)
			)
		]
	},
	{
		id: 'X-IEO',
		excerpts: [
			en(
				wiki(
					'Irish pound',
					'In 1701, a proclamation stated one English shilling was equal to 1s. 1d. in Irish, making it possible for Irish copper coins to circulate with English silver coins.'
				)
			),
			en(
				wiki(
					'Irish pound',
					'In 1801, the Kingdom of Ireland became part of the United Kingdom, but the Irish pound continued to circulate until January 1826.'
				)
			),
			en(
				wiki(
					'Irish pound',
					'The last copper coins of the Irish pound were minted in 1823, and in 1826 the Irish pound was merged with the pound sterling.'
				)
			)
		]
	},
	{
		id: 'UAK',
		excerpts: [
			en(
				doc(
					'enwiki-karbovanets',
					'The karbovanets, which suffered from hyperinflation, was replaced by the hryvnia in 1996, at a rate of 100,000 karbovantsiv to 1 hryvnia. The hryvnia was introduced in 1996, and from 2 September until 16 September both the karbovanets and hryvnia were in circulation. After 16 September 1996, the use of the karbovanets as a national currency was discontinued.'
				)
			)
		]
	},
	{
		id: 'X-VID',
		excerpts: [
			en(
				wiki(
					'Danish West Indian daler',
					'The daler replaced the rigsdaler in 1849. No subdivisions were issued until 1859, although a variety of coins were countermarked for use on the islands. In 1859, coins denominated in cents were introduced, with 100 cents = 1 daler.'
				)
			),
			en(
				wiki(
					'Danish West Indian daler',
					'In 1904, two new denominations were introduced, the bit and franc. The four units were related as 5 bit = 1 cent, 100 bit = 20 cents = 1 franc, 100 cents = 5 francs = 1 daler. Coins were issued each denominated in two units, bits and cents, francs and cents, or francs and daler. Gold coins were struck and issued in 4 and 10 daler denominations (121,000 and 2,005 minted respectively) only in 1904. Banknotes were issued denominated in francs. The franc was equal to the French franc, with text on the reverse of the banknotes (see [1]) giving the value in Danish kroner and øre, with 1 franc = 72 øre.'
				)
			),
			en(
				wiki(
					'Danish West Indian daler',
					'The daler was replaced by the U.S. dollar 17 years after the Danish West Indies became the U.S. Virgin Islands in 1934, with 1 dollar = 1.0363 daler. This was done through identical ordinances passed by the Colonial Councils for the municipality of Saint Thomas & Saint John and the municipality of Saint Croix, with the agreement of the US Treasury after the expiration of the charter of the National Bank of the Danish West Indies. The US dollar became legal tender on 1 July 1934, while the Danish West Indian daler coins remained legal tender until 14 July 1935 (1 year after Governor Paul Martin Pearson had proclaimed that the US government would exchange US currency for the old Danish currency at the legal rate of conversion as required under the ordinances).'
				)
			)
		]
	},
	{
		id: 'X-HIP',
		excerpts: [
			en(
				wiki(
					'Hawaiian dollar',
					'The first official coinage issued by the Kingdom of Hawai\'i was in 1847. This coin was a copper cent bearing the portrait of King Kamehameha III on its obverse. The King Kamehameha III copper cent proved to be unpopular due to the King\'s portrait being of poor quality. Although it is claimed the denomination was misspelled (hapa haneri instead of hapa haneli), the spelling "Hapa Haneri" was correct until the end the 19th century. The spelling "Haneri" (Hawaiian for "Hundred") appears on all $100 and $500 Hawaiian bank notes in circulation between 1879 and 1900.'
				)
			),
			en(
				wiki(
					'Hawaiian dollar',
					"In 1879, the Department of Finance issued Hawaiʻi's first paper money, silver coin deposit certificates for $10, $20, $50 and $100. However, these notes were issued only in small numbers and US notes made up the bulk of circulating paper money. From 1884, only US gold coins were legal tender for amounts over $10."
				)
			),
			en(
				wiki(
					'Hawaiian dollar',
					"In 1883, Kingdom of Hawai'i official silver coinage were issued in the denominations of one dime (ʻumi keneta in Hawaiian), quarter dollar (hapahā), half dollar (hapalua) and one dollar (ʻakahi dala). 26 proof sets were struck by the Philadelphia Mint and contained the umi keneta, hapaha, hapalua, and akahi dala. 20 proof specimens in the denomination of an eighth dollar (hapawalu) were also struck. The Kingdom of Hawai'i desired to conform to the United States silver coinage denominations and selected the umi keneta over the hapawalu. The silver coins issued for circulation in the Kingdom was struck by the San Francisco Mint."
				)
			)
		]
	},
	{
		id: 'X-TZR',
		excerpts: [
			en(
				wiki(
					'German East African rupie',
					'The Indian rupee was the dominant currency used along the East African coast during the second half of the 19th century where it had marginalized the American gold dollar and the Maria Theresa thaler. The German East Africa Company acquired rights to mint coinage in 1890 and issued rupies which were equivalent to the Indian and Zanzibar rupee. The Company retained its coinage rights even after the takeover of German East Africa by the government later in 1890. In 1904 the German government took over currency matters and established the Ostafrikanische Bank.'
				)
			),
			en(
				wiki(
					'German East African rupie',
					"The Rupie was initially equivalent to the Indian rupee. Until 1904, it was subdivided into 64 Pesa (equivalent to the Indian pice or paisa). The currency was decimalized on 28 February 1904, with 1 Rupie = 100 Heller, which was then adapted into the Swahili language as the word 'hela' which is still in use today meaning 'money'. At the same time, a fixed exchange rate of 15 Rupien = 20 German Mark was established."
				)
			),
			en(
				wiki(
					'German East African rupie',
					'In 1915 and 1916 in the period of fighting in East Africa during World War I a large series of emergency issues of paper money were issued. 1916 also saw a final issue of coins to pay German led troops, including 15 Rupien coins which contained an equivalent amount of gold from the Sekenke Gold Mine to equal 15 German Marks.  Later in 1916 German East Africa was occupied by British and Belgian forces. In Tanganyika, the Rupie circulated alongside the East African rupee (to which it was equal) until 1920, when both were replaced by the East African florin at par. In Burundi and Rwanda, the Belgian Congo franc replaced the Rupie in 1916.'
				)
			)
		]
	},
	{
		id: 'X-SKD',
		excerpts: [
			en(
				wiki(
					'Sarawak dollar',
					'The dollar was the currency of the Raj of Sarawak from 1858 to 1953. It was subdivided into 100 cents. The dollar remained at par with the Straits dollar and its successor the Malayan dollar, the currency of Malaya and Singapore, from its introduction until both currencies were replaced by the Malaya and British Borneo dollar in 1953.'
				)
			),
			en(
				wiki(
					'Sarawak dollar',
					'During the Japanese occupation period (1942–1945), paper money was issued in denominations ranging from 1 cent to 1,000 dollars. This currency was fixed at 1 dollar = 1 Japanese yen, compared to a 1:2 pre-war rate. Following the war, the Japanese occupation currency was declared worthless and the previous issues of the Sarawakian dollar regained their value relative to sterling (two shillings four pence).'
				)
			),
			en(
				wiki(
					'Sarawak dollar',
					'All Sarawak coins carry the portrait and the name of one of the three "White Rajahs" of Sarawak, James Brooke until 1868, Charles Brooke from 1868 to 1917, and Charles Vyner Brooke from 1917 to the end of this currency in 1938. Throughout the history of the Sarawak dollar, coins were minted in values of 1⁄4 cent, 1⁄2 cent, 1 cent, 5 cents, 10 cents, 20 cents, and 50 cents. The copper 1⁄4 was the smallest denomination and the first to be discontinued, last being issued in 1896. The 1⁄2 was also always copper and after reductions in size was eventually discontinued in 1933. Starting in 1892 1 cent coins had a hole in the centre, but the holed design was discontinued after 1897.'
				)
			)
		]
	},
	{
		id: 'X-ERT',
		excerpts: [
			en(
				wiki(
					'Eritrean tallero',
					'From 1885, banknotes denominated in lire were issued by the Italian colonial authorities. In 1890, the silver tallero, patterned after the Maria Theresa thaler, was introduced (together with 50 centesimi, 1 and 2 lire coins).'
				)
			),
			en(
				read(
					'De Cola, A. (2021). Transitions in the Monetary History of Eritrea: Colonial Policies, Military Labour, and the Maria Theresa Thaler (1885–1921). PhD thesis, University of Bologna, p. 44',
					'https://amsdottorato.unibo.it/id/eprint/9652/',
					[
						'Between 1891 and 1896, a total of 1,979,975 Eritrean thalers were issued, but they made little impression and soon disappeared from circulation.',
						'the MTTs were the preferred source of silver used to create jewellery, which was one of the most widespread ways to store value in the region.',
						'soon after the issuing of the new currency, the value of the MTT dropped to 2.05 lire. Eritreans then preferred to buy the MTT to store value, as it offered almost the same quantity of silver at a lower price.'
					]
				)
			),
			en(
				wiki(
					'Eritrean tallero',
					'In 1921, the tallero was abandoned and Italian currency circulated alone until banknotes were issued in lire in 1938.'
				)
			)
		]
	},
	{
		id: 'X-SOR',
		excerpts: [
			en(
				wiki(
					'Italian Somaliland rupia',
					'The Somali rupia was introduced between 1909 and 1910. First, bronze coins denominated in besa were introduced, followed by silver coins denominated in rupia in 1910. The rupia replaced several currencies, including the Maria Theresa thaler and the Indian rupee, to which it was equal. The rupia was replaced by the Italian Somaliland lira during a transition period between 1 July 1925, and 30 June 1926, at a rate of 8 lire = 1 rupia.'
				)
			),
			en(
				wiki(
					'Italian Somaliland rupia',
					"The first currency specific to Italian Somaliland was issued between 1893 and 1896 by V. Filonardi & Company, a private trading company run by Vincenzo Filonardi, Italy's former consul at Zanzibar. Filonardi's 5-rupia notes were promissory notes not intended to replace the currencies then circulating in Italian Somaliland, including the Indian rupee and the Maria Theresa thaler. Official banknotes were introduced in 1920 by the Banca d'Italia. These were cash certificates (buoni di cassa) in denominations of 1, 5 and 10 rupie. 10 and 20 rupie were printed but not issued."
				)
			)
		]
	},
	{
		id: 'X-SOM',
		excerpts: [
			en(
				wiki(
					'Somali somalo',
					'On 27 January 1950, Italy was given financial administration of the Territory (of former Italian Somalia). As early as 1948 Italy had been considering the options for currencies in Somalia, in anticipation that the territory would be returned to its control. After rejecting the idea of re-introducing the Italian lira, or a currency linked to the lira, it was decided to introduce a new currency. The new currency was denominated the ‘Somalo’ and it was authorized by the Trusteeship Administration\'s Ordinance No.14 of 16 May 1950. The Somalo was valued at 0.124414 grammes of fine gold and was, significantly, the same value as the East African shilling. By making the Somalo equivalent to the East African shilling, it was anticipated that the transition to the new currency would be as painless as possible.In adopting the value of the East African shilling, it was also decided to utilize the same denominations in which the East African shillings were issued, although not all denominations issued by the East African Currency Board were adopted for the new currency. Notes were prepared in the denominations of 1, 5, 10, 20 and 100 Somali. (‘Somali’ being the plural of ‘Somalo’.) Coins were prepared in denominations of 1 Somalo, 50, 10, 5 and 1 "Centesimi". The designs for the notes and coins were detailed in Ordinances No.15 of 18 May 1950 and No.44 of 22 July 1950.'
				)
			),
			en(
				wiki(
					'Somali somalo',
					'A currency exchange was scheduled to last from 16 May until 22 July, but was eventually extended until 22 August. The somalo replaced the East African shilling at par and remained equal to it.'
				)
			),
			en(
				wiki(
					'Somali somalo',
					'It replaced the small amount of Italian lire in circulation at 1 Somalo = L. 87.49. It was given an IMF parity of 124.414 mg fine gold, equal to one shilling sterling. Internationally, this currency became known as the Somali shilling when Somalia became independent on 1 July 1960.'
				)
			),
			en(
				wiki(
					'Somali somalo',
					'The Somalo/shilling was replaced at par on 15 December 1962 (along with the East African shilling circulating in British Somaliland) by the scellino (Somali shilling).'
				)
			)
		]
	},
	{
		id: 'X-VEV',
		excerpts: [
			en(
				wiki(
					'Venezuelan venezolano',
					'Given the inability of previous governments to order enough coins from the mints in Paris, London, and United States to meet demand, many foreign and demonetised coins circulated that were prone to perforations, scratches, chipping, or smoothing beyond recognition. The monetary law of 11 May 1871 replaced the peso (the only one of the coins in circulation that was legal tender) with the venezolano at par. Coins were minted by several banks including la Compañía de Crédito (lit. The Credit Company) and Estado de Guayana (lit. State of Guiana) following a pattern of copper, nickel, silver and gold.'
				)
			),
			en(
				wiki(
					'Venezuelan venezolano',
					'From 1 January 1872 all accounts had to be converted and expressed in venezolanos and centavos. Coins minted in conformity with the 1857 monetary law (centavos of pesos) were to continue in circulation, however, it would cease to be legal to accept payment in foreign currency. The new venezolano coins were introduced into circulation in June 1874. The Venezuelan coinage of 1858 had been very limited; the coinage of 1873-1877 marked the establishment of a true, modern national coinage.'
				)
			),
			en(
				wiki(
					'Venezuelan venezolano',
					'However, the peso and the real continued to circulate illegally. The monetary law of 31 March 1879 replaced the venezolano and the outdated currencies as the single monetary unit with the bolívar at 5 bolívares = 1 venezolano or 1 bolívar = 20 centavos de venezolano.'
				)
			)
		]
	},
	{
		id: 'X-GYB',
		excerpts: [
			en(
				doc(
					'enwiki-guyanese-dollar',
					'The Dutch territories of Essequibo, Demerara, and Berbice on the north coast of South America, created in early 17th century, came under the control of the British during the Napoleonic Wars. These territories were formally ceded to the United Kingdom in 1815 and united to become the colony of British Guiana in 1831. At first, the British introduced a British variety of the Dutch guilder currency into this territory. Then in 1839, the Spanish dollar as a unit of account was introduced in order to facilitate the introduction of British sterling silver coinage. The rationale behind this lies in the fact that Spanish silver dollars, alternatively known as pieces of eight, were already circulating alongside the Dutch coinage, and also widely throughout the Eastern Caribbean. The dollar unit of account therefore acted as a convenient intermediary conversion unit between sterling and the outgoing guilder unit. The dollar unit was equivalent to 4 shillings 2 pence sterling and replaced the guilder unit at a rate of 1 dollar = 3+1⁄8 guilders, i.e. £1 = $4.80 = 15 guilders.'
				)
			),
			en(
				doc(
					'enwiki-guyanese-dollar',
					"A particular feature of the circulation of British silver coins in British Guiana was the popularity of the 4d (four pence) coin, known as the groat. This was a direct consequence of its equivalence to the very popular outgoing 'bit' coin which was equal to one quarter of a guilder. When the groat coin ceased to circulate in the United Kingdom in the latter half of the nineteenth century, a special request was made in 1888 for groats to be struck for use in the British West Indies and British Guiana. These were first struck in 1891. From 1917 they were struck exclusively for use in British Guiana."
				)
			),
			en(
				doc(
					'enwiki-guyanese-dollar',
					'Spanish, Mexican, and Colombian silver dollars continued to circulate alongside the British sterling coinage until 1876 when these dollar coins were demonetised.'
				)
			),
			en(
				doc(
					'enwiki-guyanese-dollar',
					'Paper money production specifically for British Guiana ceased in 1942 and local notes were replaced by BWI$ notes in 1951. In 1955, the BWI$ was decimalized and coinage was issued in the name of the "British Caribbean Territories, Eastern Group". In 1965, the East Caribbean dollar (EC$) replaced the BWI$ and circulated in British Guiana for a year until, following independence in 1966, the Guyanese dollar was introduced, replacing the East Caribbean dollar at par.'
				)
			)
		]
	},
	{
		id: 'X-PRP',
		excerpts: [
			es(
				doc('eswiki-peso-pr', [
					'El peso o peso puertorriqueño fue una moneda usada en Puerto Rico entre los años 1812 y 1917.',
					'Inicialmente estaba dividido en ocho reales que equivalían a ocho reales españoles. Entre 1812 y 1819, el peso fue emitido en forma de billete. Hasta los años 1880 no hubo más emisiones de moneda para su uso específico en Puerto Rico. Para esa época el peso fue dividido en cien centavos los cuales eran equivalentes a cinco pesetas españolas. El peso fue reemplazado por el dólar de Estados Unidos a raíz de la invasión estadounidense del 25 de julio de 1898.',
					'En 1884, una serie de diferentes monedas fueron marcadas con una flor de lis para su circulación en Puerto Rico. Los reales españoles de 2, 4 y 8, los 5 y 10 céntimos, los 20, 25 y 50 centavos estadounidenses y los dólares fueron todos marcados hasta que fueron canjeados en 1894. En 1895 las monedas de veinte centavos de plata y de un peso fueron introducidos, seguidos en 1896 por las monedas de plata con valor de 5, 10 y 40 centavos',
					'El Tesoro Nacional emitió billetes de ocho reales en 1812 y 1813, seguido de billetes de tres y cinco pesos entre 1814 y 1819.',
					'En 1889, el Banco Español de Puerto Rico emitió billetes con denominaciones de 5, 10, 20, 50, 100 y 200 pesos. El Ministerio de Ultramar emitió papel moneda con el valor de 1 peso. Los primeros billetes emitidos bajo la dominación estadounidense los hizo el Banco Español con valor de cinco pesos y estampados con las palabras ¨Moneda americana¨. La segunda emisión incluía pesos y dólares.'
				])
			)
		]
	},
	{
		id: 'X-DEF',
		excerpts: [
			de(
				book(
					'schneider-2010',
					103,
					'Frankfurt war ab etwa 1160 königliche Münzstätte, die gleichermaßen Wetterauer Brakteaten sowie Pfennige und halbe Pfennige (Hälblinge) im Stil der Kölner Pfennige herstellte. Im Jahr 1235 überließ König Heinrich (VII.) den Bürgern die Hälfte der Münzeinkünfte, König Richard von Cornwall bestätigte dies 1257.'
				)
			),
			de(
				book('schneider-2010', 104, [
					'Um 1350 verfügte sie die Vorlage aller Heller vor ihrer Verwendung im Handel und beim Wechsel zur Kontrolle und erklärte, alte Heller seien Basis der Frankfurter Währung.',
					'Nachdem Kaiser Karl IV. 1356 angeordnet hatte, die Nürnberger Heller zu kennzeichnen, wurden in Frankfurt Heller mit Adler und Krone geschlagen.'
				])
			),
			de(
				book('schneider-2010', 106, [
					'Sigismund gestattete der Stadt die Prägung von Turnosen, Englischen und Hellern.',
					'Wiederholt verfügte der Rat, dass Turnosen (Altturnos), (Lewen) Englische und alte Heller die alleinige Währung in der Stadt sein sollten.',
					'Frankfurt blieb bis ins 16. Jahrhundert dabei und schuf sich eine stabile lokale Währung.',
					'In Frankfurt galten folgende Währungsverhältnisse: 1 Pfund = 20 Schilling zu je 9 Hellern, 1 Gulden zu 24 Schilling zu je 9 Hellern als Rechenwährung sowie 1 Turnos zu 20 Hellern, 1 Englisch zu 7 Hellern als Spezieswährung.'
				])
			),
			de(
				book(
					'schneider-2010',
					121,
					'Als das Reich eine Reform des Münzwesens beriet und 1522 auf dem Reichstag in Nürnberg eine Reichsmünzordnung vorbereitet wurde, wünschte Frankfurt ein Fortbestehen der bisherigen Verhältnisse, doch gingen die Reichsmünzordnungen von Esslingen von 1524 und die folgenden von 1551 und 1559 an der Frankfurter Sonderwährung vorüber, deren Ausmünzung um 1540 zunächst zum Erliegen kam.'
				)
			)
		]
	},
	{
		id: 'X-FRA',
		excerpts: [
			en(
				wiki('Assignat', [
					'Assignats were paper money (fiat currency) authorized by the Constituent Assembly in France from 1789 to 1796, during the French Revolution, to address imminent bankruptcy.',
					'Originally meant as bonds, the assignats were re-defined as legal tender (assignats-monnaie) in April 1790 to address the liquidity crisis provoked by the political, social, and cultural instability of the Revolution.'
				])
			),
			en(
				wiki('Assignat', [
					'An assignat note of 100 livres had fallen in May 1793 to 52 per cent of its face value and plunged to 36 per cent the following month.',
					'The assignat fell from 31% of its face value in August 1794 to 24% in November, 17% in February, and 8% in April 1795.'
				])
			),
			en(
				doc(
					'harris-1930-assignat',
					'The fall of the Assignat was virtually uninterrupted from August, 1794 to March, 1796, when the Mandat was substituted.'
				)
			)
		]
	},
	{
		id: 'X-FRM',
		excerpts: [
			en(
				wiki(
					'Assignat',
					'By 1796 the issues had reached 45.5 billion francs, excluding counterfeits, and the Directoire issued Mandats, a currency in the form of land warrants to replace the assignats, although these too quickly failed and were received back by the state at a steep discount.'
				)
			),
			en(
				doc('harris-1930-mandat', [
					'The Mandat, or Promesse de Mandat, appeared in March, 1796, and depreciation attended its very inception.',
					'Seven days later the Legislature conceded to the Directory the privilege of issuing 2400 millions of Mandats.',
					'It was to employ 600 millions for the exchange of Assignats, 600 millions for current expenditures, and 1200 millions for future exigencies.',
					'The issue of Mandats, or, more properly, of Promesses de Mandats, did not begin until April and was not completed until September.'
				])
			),
			fr(
				doc(
					'frwiki-assignat',
					'Le 28 ventôse an IV (18 mars 1796), l’assignat est définitivement remplacé par un nouveau système, la promesse de mandat territorial venant compléter celui de la « Rescription de l’emprunt forcé » et imprimée en plusieurs couleurs (et parfois en bichromie) afin d’éviter la contrefaçon. L’échange se fait sur la base de 30 francs assignat contre 1 franc en promesse de mandat, au lieu de 300 contre 1, sa valeur réelle, ce qui condamne le nouveau titre dès son émission. Appelé par la suite « Mandat territorial », il connut plus ou moins la même histoire que l’assignat, se dépréciant encore plus rapidement. Le 16 pluviôse an V (4 février 1797), le mandat territorial est retiré de la circulation.'
				)
			)
		]
	},
	{
		id: 'X-SUA',
		excerpts: [
			en(
				read(
					'Fisher, H. H. (1927). The Famine in Soviet Russia, 1919–1923. New York: Macmillan, p. 356, note 9 (read on the page image)',
					'https://archive.org/details/famineinsovietru00haro',
					[
						'Even so, production could not keep pace with depreciation and there was a shortage of money in circulation. There were other complications. The money factories consumed huge amounts of paper and pulp which might be used as profitably for other purposes. The ruble had so depreciated that by the end of 1921 the sum of $3,000 in rubles of 50,000 or 100,000 denominations weighed from forty to eighty pounds and could be carried only in a sack.'
					]
				)
			),
			en(
				doc('yurovsky-1925', [
					'ordering the issue of new notes of the so-called 1922 pattern',
					'which was made equal to 10,000 roubles of all previous issues.',
					'it fixed a ratio between the old and the new denominations which required most complicated reckoning.'
				])
			),
			en(
				doc(
					'yurovsky-1925',
					'man in the street never grew accustomed to call the 100 roubles note of the 1922 issue anything but a “ million ”'
				)
			),
			en(
				doc('yurovsky-1925', [
					'on October 24th, 1922, another decree',
					'providing for the issue of 1923 rouble notes, each one rouble of which was made equal to a hundred roubles of the 1922 pattern, or to one million roubles of all previous issues.'
				])
			)
		]
	},
	{
		id: 'X-SUC',
		excerpts: [
			en(
				doc(
					'yurovsky-1925',
					'providing for the issue of 1923 rouble notes, each one rouble of which was made equal to a hundred roubles of the 1922 pattern, or to one million roubles of all previous issues.'
				)
			),
			en(
				book('arnold-1937', 194, [
					'the peasants began to resort increasingly to a method which served to speed the annihilation of the sovznaks',
					'Instead of bringing to the town all of their produce, they brought only a little at a time. Before disposing even of that little they would first inform themselves of the prices set upon the commodities which they intended to purchase that day, and would then sell no more than was absolutely needed in order to obtain the necessary price.'
				])
			),
			en(
				doc('yurovsky-1925-reform', [
					'During the last months of 1923, the Soviet money tokens ceased altogether to play a part in supporting the rate of the Tchervontzi.',
					'During the autumn months of 1923 the People’s Commissariat of Finance had been actively engaged in preparing its plans, and in the beginning of 1924 they were put into practice.'
				])
			)
		]
	},
	{
		id: 'X-SUD',
		excerpts: [
			en(
				book(
					'arnold-1937',
					148,
					'The notes were to be issued in units of 1, 2, 3, 5, 10, 25, and 50 chervontzy, one chervonetz being equal to ten rubles of the former Russian coinage'
				)
			),
			en(
				doc('yurovsky-1925-chervonets', [
					'granting the State Bank authority to issue notes, and it was in this manner that the Tchervonetz came into existence.',
					'The issue commenced at the end of November, 1922',
					'it was not until the beginning of the Autumn of 1923, that the Tchervonetz began to be used for the calculation of wages.',
					'The relation of the Tchervonetz to the pound and dollar began indeed to acquire real significance ; and thanks to this relation the bank notes began actually to represent gold, and prices expressed in Tchervontzi, to assume the character of gold prices.'
				])
			),
			en(
				book(
					'arnold-1937',
					199,
					'If it be also remembered that the chervonetz, the relatively stable currency on which so much was staked, had already depreciated considerably and was showing unmistakable signs of further weakness, it becomes patent that the monetary outlook of the Soviet Union by the end of 1923 was dark indeed.'
				)
			)
		]
	},
	{
		id: 'X-OTK',
		excerpts: [
			en(
				wiki('Kuruş', [
					'The Ottoman kuruş was introduced in 1688. It was initially a large silver piece (similar to the European thalers issued by the Ottomans), approximately equal to the French écu, or, from other sources, to the Spanish dollar. It was worth 40 para. In 1844, following sustained debasement, the gold lira was introduced, worth 100 kuruş. During the late 18th to early 19th centuries it was further reduced to a billon coin weighing less than 3 grams.',
					'At the beginning of the 19th century, silver coins were in circulation for 1 akçe, 1, 5, 10 and 20 para, 1, 2 and 2+1⁄2 kuruş, together with gold coins denominated in zeri mahbub (3,5 kurush) and altin. As the silver coins were debased, other denominations appeared: 30 para, 1+1⁄2, 3, 5 and 6 kuruş. The final coinage issued before the currency reform consisted of billon 1, 10 and 20 para, and silver 1+1⁄2, 3 and 6 kuruş.'
				])
			)
		]
	},
	{
		id: 'X-ITM',
		excerpts: [
			it(
				doc('itwikisource-mulazzani-1888', [
					'Il valore nominale delle nostre monete ha origine da Carlo Magno',
					'divise dissi, in 20 parti eguali chiamate soldi, ed ognuno di questi soldi in altre 12, che furono chiamate denari, dei quali in conseguenza ve ne volevano 240 a formare la lira.',
					'Un tale sistema monetario nominale, che la conquista sui Longobardi introdusse dalla Francia in Italia, e lo fece immediatamente a noi comune, se nacque dopo il 773, durò dalla fine del secolo VIII ai primi anni del XIX'
				])
			),
			en(
				doc(
					'enwiki-milanese-lira',
					'The Milanese scudo and lira were then replaced in 1806 by the Italian lira of the Napoleonic Kingdom of Italy. Its exchange rate of 27 Milanese lire = 4.5 Milanese scudi = 20.723 Italian lire (each of 4.5 g fine silver) implied a fine silver content of 20.723 g for the scudo.'
				)
			),
			en(
				doc('enwiki-milanese-lira', [
					'From 1814 to 1866, however, this new currency was supplanted by the Lombardo-Venetian lira of the Austro-Hungarian Empire, which was based on the Austrian Conventionsthaler. Use of this currency ended only after the Kingdom of Lombardy–Venetia was dissolved in 1866, in favor of solely the Italian lira.',
					'In the late 18th century, silver coins circulated in denominations of 5 soldi, ½, 1 and 1½ lire, ½ and 1 scudo. Gold coins were also struck in denominations of 1 zecchino, ½ and 1 sovrano, and 1 doppia. The Cispadane Republic issued gold 20 lire coins, whilst the Cisalpine Republic issued silver 30 soldi and 1 scudo coins.'
				])
			)
		]
	},
	{
		// R-118 (2026-12-18): from here on, currencies whose article's lead was short or about several.
		id: 'X-NIR',
		excerpts: [
			en(
				wiki(
					'Nicaraguan córdoba',
					'The first córdoba was introduced with the new National Bank of Nicaragua (Banco Nacional de Nicaragua Incorporado) which was created in 1912, after which the government of Adolfo Díaz promulgated the Monetary Conversion Law, in March 1912. This law created the monetary unit "córdoba", named after Francisco Hernández de Córdoba, founder of Nicaragua and the cities of León and Granada, but due to the prevailing political instability at that time, the córdoba did not circulate until 1913. It replaced the peso moneda corriente, the Nicaraguan currency between 1878 and 1912.'
				)
			),
			{
				cite: wiki(
					'Nicaraguan córdoba',
					'In 1960 the Central Bank of Nicaragua (BCN) was founded and the banknotes and coins that until that date were issued by the National Bank of Nicaragua, began to be issued by the central bank.'
				),
				follows: true
			},
			en(
				book(
					'imf-ar-1956',
					83,
					'The Fund concurred in a proposal by the Government of Nicaragua for a change in the par value of the cordoba from 5 cordobas to 7 cordobas per U. S. dollar, effective July 1, 1955.'
				)
			),
			en(
				wiki(
					'Nicaraguan córdoba',
					'From 1979 onwards, a period characterised by high inflation began, which caused the currency to lose value and led to the currency exchange and conversion operation of 14 February 1988, in which the córdoba, under the Sandinista regime\'s "Operation Berta" (Operación Berta), was replaced by the "new córdoba" (córdoba nuevo) at an exchange rate of 1,000 to 1.'
				)
			)
		]
	},
	{
		id: 'NIC',
		excerpts: [
			en(
				wiki(
					'Nicaraguan córdoba',
					'From 1979 onwards, a period characterised by high inflation began, which caused the currency to lose value and led to the currency exchange and conversion operation of 14 February 1988, in which the córdoba, under the Sandinista regime\'s "Operation Berta" (Operación Berta), was replaced by the "new córdoba" (córdoba nuevo) at an exchange rate of 1,000 to 1.'
				)
			),
			{
				cite: wiki(
					'Nicaraguan córdoba',
					'In the period 1988–1990, the period of high inflation continued, which led to the córdoba nuevo being replaced by the córdoba oro, with parity against the US dollar.'
				),
				follows: true
			},
			en(
				book(
					'bundesbank-metadata',
					177,
					'With effect from 1 May 1990, the córdoba (NIC) was supplemented by the córdoba oro (NIO) as a unit of account with a fixed rate of 1:1 to the US dollar. Up to 2 March 1991, the córdoba oro floated against the old currency. The córdoba oro entered circulation in cash form on 13 August 1990. With effect from 3 March 1991, the córdoba oro was devalued against the US dollar to stand at USD 1 = NIO 5; on 30 April 1991 it became the sole legal tender.'
				)
			)
		]
	},
	{
		id: 'X-GRR',
		excerpts: [
			en(
				wiki(
					'Modern drachma',
					'The modern drachma was introduced in May 1832, shortly before the establishment of the Kingdom of Greece, borrowing the name of the ancient drachma. It replaced the phoenix at par. The drachma was subdivided into 100 lepta.'
				)
			),
			en(
				wiki(
					'Modern drachma',
					'In 1868, Greece joined the Latin Monetary Union, and the drachma became equal in weight and value to the French franc.'
				)
			),
			en(
				wiki(
					'Modern drachma',
					'In 1922, the Greek government issued a forced loan in order to finance their growing budget deficit. On 1 April 1922, the government decreed that half of all bank notes had to be surrendered and exchanged for 6.5% bonds. The notes were then cut in half, with the portion bearing the Greek crown standing in for the bonds while the other half was exchanged for a new issue of central bank notes at half the original value.'
				)
			),
			en(
				wiki(
					'Modern drachma',
					'During the German–Italian occupation of Greece from 1941 to 1944, catastrophic hyperinflation caused much higher denominations to be issued, culminating in 100,000,000,000-drachma notes in 1944.'
				)
			),
			en(
				wiki(
					'Modern drachma',
					'On 11 November 1944, following the liberation of Greece from Nazi Germany, old drachma were exchanged for new ones at the rate of 50,000,000,000 old drachmas to 1 new drachma.'
				)
			)
		]
	},
	{
		id: 'X-GRC',
		excerpts: [
			en(
				wiki(
					'Modern drachma',
					'On 11 November 1944, following the liberation of Greece from Nazi Germany, old drachma were exchanged for new ones at the rate of 50,000,000,000 old drachmas to 1 new drachma. Only paper money was issued for the second drachma. The government issued notes of 1, 5, 10 and 20 drachmas, with the Bank of Greece issuing notes of 50, 100, 500, 1,000, 5,000 and 10,000 drachmas. This drachma also suffered from high inflation. The government later issued 100-, 500- and 1,000-drachma notes, and the Bank of Greece issued 20,000- and 50,000-drachma notes.'
				)
			),
			en(
				book(
					'imf-ar-1953',
					71,
					'In Greece the inflation which continued after the devaluation of September 1949 left the drachma once more considerably overvalued. Effective anti-inflationary measures were, however, adopted in 1952'
				)
			),
			en(
				wiki(
					'Modern drachma',
					'On 9 April 1953, in an effort to halt inflation, Greece joined the Bretton Woods system. On 1 May 1954, the drachma was revalued at a rate of 1,000 old drachmas to 1 new drachma, and small change notes were abolished for the last time.'
				)
			)
		]
	},
	{
		id: 'ALK',
		excerpts: [
			sq(
				book(
					'bank-of-albania-history',
					88,
					'Reforma e dytë monetare, u bë më 10-20 korrik 1947, në bazë të dekretit nr. 356, datë 07.07.1947. Banka e Shtetit Shqiptar vuri në qarkullim emisionin e ri të monedhës në lekë në kartëmonedhë me prerje 10, 50, 100, 500 dhe 1000 lekë dhe në monedhë metalike me prerje 0.50, 1, 2 dhe 5 lekë. Këmbimi u bë me raportin 1 frang baraz me 9 lekë ose baraz me 9 dinarë.'
				)
			),
			sq(
				book(
					'bank-of-albania-history',
					89,
					'Këmbimi i monedhës në vitin 1965, u bë në bazë të dekretit nr. 4028, datë 14.07.1965 dhe u realizua nga data 16 gusht deri më 15 tetor të këtij viti. Këmbimi i monedhës së vjetër në lekë me monedhën e re në lekë, u bë në përpjesëtim 10 lekë të vjetra me 1 lek të ri, pa asnjë kufizim.'
				)
			)
		]
	},
	{
		id: 'ARA',
		excerpts: [
			en(
				wiki(
					'Argentine austral',
					'Finance Minister Juan Vital Sourrouille devised the Austral plan. The austral replaced the peso argentino at a rate of ₳1 = $a1,000, making the austral worth US$1.25, or 80 centavos de austral per U.S. dollar.'
				)
			),
			en(
				book('imf-areaer-1990', 17, [
					'Changes During 1989',
					'May 30. The free market exchange rate system was replaced by a fixed exchange rate system, and exchange controls were reintroduced. The rate was initially set at A175 per US$1, but subsequently adjusted in stages to A 300 in early July.'
				])
			),
			en(
				book(
					'imf-areaer-1990',
					17,
					'July 10. The exchange rate was adjusted to A 650 per US$1. December 12. The official exchange rate was adjusted to A 1,000 per US$1, and a free exchange rate for financial transactions was introduced. December 20. The foreign exchange market was unified under a freely floating system.'
				)
			),
			en(
				book('imf-areaer-1992', 22, [
					'Changes During 1991',
					'March 19. The unified floating exchange rate system was replaced by a peg to the U.S. dollar, and the lower end of the intervention band was raised to narrow the band to A 9,700-A 10,000 per US$1.'
				])
			),
			en(
				wiki(
					'Argentine austral',
					'In 1992, the austral was itself replaced by the convertible peso at a rate of $1 = ₳10,000.'
				)
			)
		]
	},
	{
		id: 'AWG',
		excerpts: [
			en(
				book(
					'bundesbank-metadata',
					15,
					'On 1 January 1986, Aruba obtained its status as an autonomous country within the Kingdom of the Netherlands. Prior to this period, Aruba formed part of the Netherlands Antilles.'
				)
			),
			en(
				wiki('Netherlands Antillean guilder', [
					'In Papiamentu, the local language of Aruba, Bonaire and Curaçao, the guilder was called a "florin".',
					'NAFl, sometimes used as an abbreviation for the currency, was derived from Netherlands Antilles Florin.'
				])
			),
			en(
				wiki('Aruban florin', [
					'The 5-florin was replaced in 2005 with a round gold-coloured coin, because the old square 5-florin coin was too easy to counterfeit.',
					'The 50 cent is the only square-shaped coin remaining, also commonly referred to as a "yotin" by the locals.',
					'In 1990, the bank issued the same denominations in a colourful new family of notes designed by Aruban artist Evelino Fingal. As director of the Archaeological Museum, Fingal found inspiration in old Indian paintings and pot shards. Fingal combined decorative motifs found on pre-Columbian pottery with pictures of animals unique to the island.'
				])
			)
		]
	},
	{
		id: 'BOP',
		excerpts: [
			en(
				wiki(
					'Bolivian peso',
					'The currency reform of January 1, 1963 adopted the peso boliviano, equal to 1,000 bolivianos, with an initial central exchange rate of 11·875 per US$1. But inflation soon returned and the peso boliviano was devalued 39.4% on October 27, 1972, with a new official rate of 20·00 per US$1.'
				)
			),
			en(
				wiki(
					'Bolivian peso',
					'The official rate was devalued February 5, 1982 to 44 per US$1. The average exchange rate was 64.12 per in 1982, 229.78 per in 1983, and 2,314 per in 1984. By September 1985 the US dollar was worth a million pesos bolivianos on the black market.'
				)
			),
			en(
				wiki(
					'Bolivian peso',
					'Hyperinflation left insufficient time to provide for regular banknotes, and 1984-1985 saw Banco Central release the simpler cheques de gerencia for 20,000, 50,000, 100,000, 500,000, 1 million, 5 million, and 10 million pesos bolivianos'
				)
			),
			en(
				wiki(
					'Bolivian peso',
					'A new monetary unit, the boliviano, was created by Law No. 901 of November 28, 1986, and a currency reform was announced December 30, 1986, effective January 1, 1987. This new boliviano replaced the peso boliviano.'
				)
			)
		]
	},
	{
		id: 'BRC',
		excerpts: [
			en(
				wiki(
					'Cruzado Plan',
					'The Cruzado Plan (Portuguese: Plano Cruzado) was a set of economic measures launched by the Brazilian government on February 28, 1986'
				)
			),
			en(
				wiki(
					'Cruzado Plan',
					'The Cruzado Plan reduced inflation from 12.49% in February 1986 to 1.40% in October of the same year.'
				)
			),
			en(
				wiki(
					'Cruzado Plan',
					'Due to price controls on products and services, supplies became scarcer. Exports fell, imports increased and foreign exchange reserves were depleted.'
				)
			),
			en(
				wiki(
					'Cruzado Plan',
					'After the elections, the administration unfroze prices. The following year, inflation reaccelerated to a greater degree than before the plan.'
				)
			)
		]
	},
	{
		id: 'BRE',
		excerpts: [
			en(
				wiki(
					'Brazilian cruzeiro (1990–1993)',
					'In late 1989 and early 1990, inflation reached increasingly rampant levels, with monetary deterioration throwing most of the available resources into financial speculation. In an attempt to reduce this, President-elect Fernando Collor contacted President José Sarney, then at the end of his term and by mutual agreement, a bank holiday was announced from March 12 to 15. When President Collor took office, 80% of the amount deposited in the accounts, except for accounts that had a maximum value of 50,000 cruzados novos, had their value confiscated and frozen in the accounts for a period of 18 months, except in exceptional cases. The currency in circulation was renamed to cruzeiro and due to the economic shock, the economy went into recession at the time. At the time, the old cruzeiro banknotes (up to 10 centavos of cruzado novo) were withdrawn and cruzado banknotes still in circulation began to be withdrawn, and this process continued until the end of 1990. Despite the fact that inflation had reduced in relation to the levels it had in the early 1990s, the Collor Plan was not successful in reducing inflation to reasonable levels, and despite the shocks of the Plano Collor I in 1990 and the subsequent Plano Collor II in 1991, inflation remained high, and political instability made economic stabilization difficult, which was only possible with the advent of the Plano Real in 1994.'
				)
			)
		]
	},
	{
		id: 'BRL',
		excerpts: [
			en(
				wiki(
					'Brazilian real',
					'The modern real (Portuguese plural reais or English plural reals) was introduced on 1 July 1994, during the presidency of Itamar Franco, when Rubens Ricupero was the Minister of Finance as part of a broader plan to stabilize the Brazilian economy, known as the Plano Real.'
				)
			),
			en(
				wiki(
					'Brazilian real',
					'At its introduction, the real was defined to be equal to 1 unidade real de valor (URV, "real value unit") a non-circulating currency unit. At the same time, the URV was defined to be worth 2,750 cruzeiros reais, which was the average exchange rate of the U.S. dollar to the cruzeiro real on that day. As a consequence, the real was worth exactly one U.S. dollar when it was introduced'
				)
			),
			en(
				wiki(
					'Brazilian real',
					'Between 1996 and 1998 the exchange rate was tightly controlled by the Central Bank of Brazil, so that the real depreciated slowly and smoothly to the dollar, dropping from near US$1 = R$1 to about US$1 = R$1.20 by the end of 1998. In January 1999 the deterioration of the international markets, disrupted by the Russian default, forced the Central Bank, under its new president Arminio Fraga, to float the exchange rate. This decision produced a major devaluation, to a rate of almost US$1 = R$2.'
				)
			)
		]
	},
	{
		id: 'CLE',
		excerpts: [
			en(
				wiki(
					'Chilean escudo',
					'Through Law 13,305, published on April 6, 1959, the escudo entered into circulation on January 1, 1960, replacing the old peso. Its equivalence was Eº 1 = $1000 (pesos).'
				)
			),
			en(
				wiki(
					'Chilean escudo',
					'As the old banknotes had to be replaced, the Central Bank took the provisional measure of authorizing the overstamping of the existing banknotes of 10, 50, 100, 500, 1,000, 5,000, 10,000 and 50,000 pesos.'
				)
			),
			en(
				wiki(
					'Chilean escudo',
					'On December 31, 1973, by decree law 231, it was established that all payments should be made in whole escudos, eliminating the centésimos. Through decree law 1123, published on August 4, 1975, Chile returned to the peso. The equivalence was $1 = Eº 1000.'
				)
			)
		]
	},
	{
		id: 'ECS',
		excerpts: [
			en(
				wiki(
					'Ecuadorian sucre',
					'The Ecuadorian peso was renamed as the sucre on March 22, 1884, and was then linked to the silver standard.'
				)
			),
			en(
				wiki(
					'Ecuadorian sucre',
					'The decline of the international price of silver during the 1890s prompted Ecuador to switch to the gold standard on 3 November 1898, with the sucre tied to 732.224 mg of fine gold (equivalent to 2 shillings sterling).'
				)
			),
			en(
				wiki(
					'Ecuadorian sucre',
					"The sucre maintained a fairly stable exchange rate against the U.S. dollar until 1983, when it was devalued to 42 per USD and a crawling peg was adopted. Depreciation increased rapidly, and the Sucre's free market rate was over 800 per USD by 1990 and nearly 3000 by 1995. The sucre lost 67% of its foreign exchange value during 1999; its value nosedived an additional 17% over the course of one week, ending at 25,000 sucre per USD on 7 January 2000."
				)
			),
			en(
				wiki(
					'Ecuadorian sucre',
					"On 9 January, President Jamil Mahuad announced that the US dollar was to be adopted as Ecuador's official currency, although the US dollar had already had wide informal use in Ecuador before this decision was made. The US dollar became legal tender in Ecuador on 13 March 2000, as sucre notes ceased to be legal tender on 11 September 2000. Sucre notes were exchangeable at a rate of 25,000 sucre per dollar at the Banco Central until 30 March 2001."
				)
			)
		]
	},
	{
		id: 'FJD',
		excerpts: [
			en(
				wiki(
					'Fijian dollar',
					'Fiji followed the pattern of South Africa, Australia, and New Zealand in that when it adopted the decimal system, it decided to use the half pound unit as opposed to the pound unit of account. The choice of the name dollar was motivated by the fact that the reduced value of the new unit corresponded more closely to the value of the US dollar than it did to the pound sterling.'
				)
			),
			en(
				doc(
					'fj-rbf-50-years',
					'The introduction on 13 January 1969 also marked the conversion of the Fijian currency from the old British imperial system of pounds, shillings and pennies to the decimal system of units related by the powers of 10.'
				)
			),
			en(
				book(
					'imf-ar-1975',
					66,
					'The Fund noted the decision of Fiji to maintain the value of its currency in terms of a weighted basket of the currencies of major trading partners rather than in terms of the U.S. dollar.'
				)
			),
			en(
				wiki(
					'Fijian dollar',
					'Despite Fiji having been a republic since 1987, coins and banknotes continued to feature Queen Elizabeth II until 2013, when her portrait was replaced with pictures of plants and animals.'
				)
			)
		]
	},
	{
		id: 'IEP',
		excerpts: [
			en(
				wiki(
					'Irish pound',
					'While at first continuing to use sterling after its independence (1922), the new Irish Free State (Irish: Saorstát Éireann) introduced its own currency from 1928. The new Free State pound was defined by the 1927 Act to have exactly the same weight and fineness of gold as did the sovereign at the time, having the effect of making the new currency pegged at 1:1 with sterling de facto rather than de jure. Parity with sterling was maintained for another fifty years.'
				)
			),
			en(
				wiki(
					'Irish pound',
					'The European Monetary System was introduced in the 1970s. Ireland decided to join it in 1978, but the United Kingdom stayed out. The European Exchange Rate Mechanism finally broke the one-for-one link that existed between the Irish pound and the pound sterling; by 30 March 1979 an exchange rate was introduced.'
				)
			),
			en(
				wiki(
					'Irish pound',
					'The fixed conversion factor for the Irish pound was EUR 1.00 = IEP 0.787564. Of the 13 national currencies initially tied to the euro, the Irish pound was the only one whose conversion factor was less than 1, i.e. the unit of the national currency was worth more than one euro – almost EUR 1.27 in this case.'
				)
			)
		]
	},
	{
		id: 'ISJ',
		excerpts: [
			en(
				wiki(
					'Icelandic króna',
					'The Icelandic krona separated from the Danish krone after the dissolution of the Scandinavian Monetary Union at the start of World War I and Icelandic sovereignty from Denmark in 1918. The first coins were issued in 1922.'
				)
			),
			en(
				wiki(
					'Icelandic króna',
					'Iceland was forced to devalue the Icelandic krona in 1922 by 23% against the Danish krone, which saw the beginning of an independent monetary policy in Iceland, and was to be the first of many subsequent devaluations of the krona. In 1925, the krona was pegged to the British pound for the next 14 years until the spring of 1939. Later in 1939 the currency was pegged to the US dollar, which was maintained until 1949.'
				)
			),
			en(
				wiki(
					'Icelandic króna',
					'In 1981, the Icelandic krona was revalued, due to high inflation, with 100 old krona (ISJ) being worth 1 new krona (ISK) and a new 500 krona banknote was first put into circulation in 1981.'
				)
			)
		]
	},
	{
		id: 'JMD',
		excerpts: [
			en(
				wiki(
					'Jamaican dollar',
					'On 30 January 1968, the Jamaican House of Representatives voted to decimalise the currency by introducing the dollar, worth 10 shillings, to replace the Jamaican pound. Coins and banknotes went into circulation on 8 September 1969. The introduction of a decimal currency provided the opportunity for the introduction of a complete Jamaican coinage as formerly, the coins (with the exception of the penny and halfpenny), were the same as those used in the United Kingdom'
				)
			),
			en(
				wiki(
					'Jamaican dollar',
					'In adopting the Jamaican dollar, Jamaica followed the pattern of South Africa, Australia, and New Zealand in that when it adopted the decimal system, it decided to use the half-pound unit as opposed to the pound unit of account. The choice of the name dollar was motivated by the fact that the reduced value of the new unit corresponded more closely to the value of the US dollar than it did to pound sterling.'
				)
			),
			en(
				book('imf-areaer-1992', 259, [
					'Changes During 1991',
					'September 25. The exchange rate of the Jamaica dollar began to be determined on the basis of underlying demand and supply conditions in the exchange market, and the Bank of Jamaica ceased to prescribe buying or selling margins.'
				])
			)
		]
	},
	{
		id: 'MKN',
		excerpts: [
			en(
				wiki(
					'Macedonian denar',
					'Macedonia declared independence from Yugoslavia on 8 September 1991. At the time, the country was using the Yugoslav dinar. But secret preparations were begun to introduce its own currency, and by April 1992, Macedonia was ready to acquire monetary independence from Yugoslavia. On 26 April, the National Bank of Macedonia was established and the denar declared the national currency. Notes in the form of "value coupons" entered circulation the following day, and on 30 April 1992, the Yugoslav dinar ceased to be legal tender. In May 1993, the first denar was replaced at a rate of 100 to 1 by a new, permanent denar consisting of notes and coins.'
				)
			)
		]
	},
	{
		id: 'MZM',
		excerpts: [
			en(
				wiki(
					'Mozambican metical',
					'The metical (MZM) replaced the escudo at par on 16 June 1980. The metical was announced by Samora Machel on 15 June 1980 at 8pm, and was officially introduced the next day, which was also the 20th anniversary of the Mueda massacre.'
				)
			),
			en(
				wiki(
					'Mozambican metical',
					'Machel saw the introduction of the metical as a matter of patriotic importance; it represented the elimination of Portuguese colonialism in Mozambique and positively reflected on the efforts of those who fought against colonial rule in the country.'
				)
			),
			en(
				wiki(
					'Mozambican metical',
					'It underwent severe inflation. After the revaluation of the Romanian leu on 1 July 2005, the metical briefly became the least valued currency unit, at a value of about 24,500 meticais per USD, until the Zimbabwean dollar took the title in late August 2005.'
				)
			),
			en(
				wiki(
					'Mozambican metical',
					'On 1 July 2006, Mozambique redenominated the metical at a rate of 1000:1.'
				)
			)
		]
	},
	{
		id: 'NAD',
		excerpts: [
			en(
				wiki(
					'Namibian dollar',
					"The dollar replaced the South African rand, which had been the country's currency while it was under South African rule as South-West Africa from 1920 until 1990, at par. The rand is still legal tender, as the Namibian dollar is linked to the South African rand and can be exchanged on a one-to-one basis locally. Namibia was also part of the Common Monetary Area from independence in 1990 until the introduction of the dollar in 1993. In the beginning, alternative names for the Namibian dollar were suggested, including Namibian kalahar, referencing the Kalahari Desert in the east of Namibia, but ultimately the government settled on the name Namibian dollar."
				)
			),
			{
				cite: wiki('Namibian dollar', 'The first notes were issued on 15 September 1993.'),
				follows: true
			}
		]
	},
	{
		id: 'PEI',
		excerpts: [
			en(
				wiki(
					'Peruvian inti',
					'The inti was introduced on 1 February 1985, replacing the sol de oro which had suffered from high inflation. One inti was equivalent to 1,000 soles de oro. Coins denominated in the new unit were put into circulation from May 1985 and banknotes followed in June of that year.'
				)
			),
			en(
				wiki(
					'Peruvian inti',
					'By 1990, the inti had itself suffered from high inflation. As an interim measure, from January to July 1991, the "inti millón" (I/m.) was used as a unit of account. One inti millón was equal to 1,000,000 intis and hence to one new sol. The nuevo sol ("new sol") was adopted on 1 July 1991, replacing the inti at an exchange rate of a million to one. Thus 1 new sol = 1,000,000 intis = 1,000,000,000 soles de oro.'
				)
			)
		]
	},
	{
		id: 'PES',
		excerpts: [
			en(
				wiki(
					'Peruvian sol (1863–1985)',
					'The sol was introduced in 1863 when Peru completed its decimalization, replacing the real at a rate of 1 sol = 10 reales.'
				)
			),
			en(
				wiki(
					'Peruvian sol (1863–1985)',
					'The peg to the franc was replaced in 1901 by a link to sterling at a rate of 10 soles = 1 pound, with gold coins and banknotes issued denominated in pounds (libra in Spanish).'
				)
			),
			en(
				wiki(
					'Peruvian sol (1863–1985)',
					'In 1933, banknotes were issued once more denominated in soles, now called soles de oro. This name also appeared from 1935 on coins, when silver was replaced by base metal.'
				)
			),
			en(
				book(
					'imf-ar-1952',
					66,
					'Since November 1949, when it was decided that the official rate of 6.5 soles per U.S. dollar would no longer govern any transactions, Peru has maintained two free exchange markets, one for exchange certificates and the other for drafts and currency. The rates in both markets fluctuate freely.'
				)
			),
			en(
				wiki(
					'Peruvian sol (1863–1985)',
					'Due to the chronic inflation that occurred in Peru during the second presidency of Fernando Belaúnde Terry, the sol was replaced in 1985 by the inti at a rate of 1,000 soles = 1 inti.'
				)
			)
		]
	},
	{
		id: 'ROL',
		excerpts: [
			en(
				wiki(
					'Romanian leu',
					'On 28 January 1952, another new leu was introduced. Unlike the previous revaluation, different rates were employed for different kinds of exchange (cash, bank deposits, debts etc.) and different amounts. These rates ranged from 20 to 400 "old lei" for one "new" leu.'
				)
			),
			en(
				wiki(
					'Romanian leu',
					'Between 1970 and 1989, the official exchange rate was fixed by the government through law. This exchange rate was used by the government to calculate the value of foreign trade, but foreign currency was not available to be bought and sold by private individuals.'
				)
			),
			en(
				wiki(
					'Romanian leu',
					'After the downfall of communism in the 1990s, inflation ran high due to reform failures, the legalization of owning foreign currency in 1990, reaching rates as high as 300% per year in 1993. By September 2003, one euro was exchanged for more than 40,000 lei, this being its peak value.'
				)
			)
		]
	},
	{
		id: 'X-ROE',
		excerpts: [
			en(
				wiki(
					'Romanian leu',
					'On 22 April 1867, a bimetallic currency was adopted, with the leu equal to 5 grams of 83.5% silver or 0.29032 grams of gold. The first leu coin was minted in Romania in 1870.'
				)
			),
			en(
				wiki(
					'Romanian leu',
					"Romania left the gold standard in 1914 and the leu's value fell. The exchange rate was pegged at 167.20 lei to US$1 on 7 February 1929, US$1 = 135.95 lei on 5 November 1936, US$1 = 204.29 lei on 18 May 1940, and US$1 = 187.48 lei on 31 March 1941."
				)
			),
			en(
				wiki(
					'Romanian leu',
					'After the war, the value of the currency fell dramatically and the National Bank issued a new leu, which was worth 20,000 old lei.'
				)
			)
		]
	},
	{
		id: 'X-ROU',
		excerpts: [
			en(
				wiki(
					'Romanian leu',
					'A revaluation ("Great stabilization", marea stabilizare) took place on 15 August 1947, replacing the old leu at a rate of 20,000 old lei = 1 stabilized leu. No advance warning was given and there were limits for the sums to be converted in the new currency: 5 million old lei for farmers and 3 million old lei for workers and pensioners. Out of the 48.5 billion old lei in circulation, only around half were changed to stabilized lei. The most affected was the middle and upper classes, who were later also affected by the nationalization of 1948. At the time of its introduction, 150 new lei equalled 1 US dollar.'
				)
			),
			en(
				wiki(
					'Romanian leu',
					'On 28 January 1952, another new leu was introduced. Unlike the previous revaluation, different rates were employed for different kinds of exchange (cash, bank deposits, debts etc.) and different amounts. These rates ranged from 20 to 400 "old lei" for one "new" leu.'
				)
			)
		]
	},
	{
		id: 'SIT',
		excerpts: [
			sl(
				doc(
					'si-gov-1991',
					'Čimprejšnja uvedba lastne valute, ki je ena izmed prvin suverenosti, je bila nujna zaradi vdorov zveznih oblasti v monetarni sistem Jugoslavije in s tem samovoljnega dviganja inflacije.'
				)
			),
			en(
				wiki(
					'Slovenian tolar',
					'The name tolar comes from Thaler, and is cognate with dollar. The tolar was introduced on 8 October 1991. It replaced the 1990 (Convertible) version of Yugoslav dinar at parity. On 28 June 2004, the tolar was pegged against the euro in the ERM II, the European Union exchange rate mechanism.'
				)
			),
			en(
				wiki(
					'Slovenian tolar',
					'The permanent euro/tolar conversion rate was finalised on 11 July 2006 at 239.640 tolar per euro.'
				)
			)
		]
	},
	{
		id: 'SLE',
		excerpts: [
			en(
				wiki(
					'Sierra Leonean leone',
					'Banknotes and coins of the SLE entered circulation on 1 July 2022. Old leones were legal tender until 1 January 2024 and redeemable for current legal tender until 1 April 2024. According to the Bank of Sierra Leone the goal behind this redenomination was the reduction of the amount of banknotes needed to perform transactions. Carrying and counting huge quantities of SLL banknotes was costly and risky. It also made the functioning of ATM’s more difficult. On top of that Sierra Leone experiences a massive currency hoarding between June 2020 and August 2021. The decision to specifically drop 3 zeroes and maintain the designs of most banknotes was made because of the high level of illiteracy in the country.'
				)
			)
		]
	},
	{
		id: 'SLL',
		excerpts: [
			en(
				wiki(
					'Sierra Leonean leone',
					'The first leone was introduced on 4 August 1964. It replaced the British West African pound at a rate of 1 pound = 2 leones (i.e., 1 leone = 10 shillings).'
				)
			),
			en(
				book('imf-areaer-1986', 453, [
					'Changes During 1985',
					'The leone was devalued from Le 2.5 = US$1 to Le 6 = US$1, representing a devaluation of 58.3 percent'
				])
			),
			en(
				book('imf-areaer-1991', 440, [
					'Changes During 1990',
					'April 25. A market-determined exchange rate system was introduced, replacing the previous system of a peg to the U.S. dollar.'
				])
			)
		]
	},
	{
		id: 'SRG',
		excerpts: [
			en(
				wiki(
					'Surinamese guilder',
					'The Surinamese guilder was initially at par with the Dutch guilder. In 1940, following the German invasion and occupation of the Netherlands, the currency (along with the Netherlands Antillean guilder) was pegged to the U.S. dollar at a rate of 1.88585 guilders = 1 dollar. The Surinamese guilder began to lose value from high inflation in the beginning of the 1980s, when a currency black market emerged. It was replaced by the Surinamese dollar on 1 January 2004 at a rate of 1 dollar = 1,000 guilders. To save cost of manufacturing, coins of less than 5 guilders (all denominated in cents) were made legal for their face value in the new currency. Thus, these coins increased their nominal value by a thousandfold overnight.'
				)
			)
		]
	},
	{
		id: 'TMM',
		excerpts: [
			en(
				book(
					'bundesbank-metadata',
					251,
					'1 November 1993: Introduction of the Turkmen manat (TMM). The changeover from the Russian rouble to the Turkmen manat took place between 1 and 19 November 1993 at the following rates: 1 to 5 November 1993: 500 Russian rouble = 1 Turkmen manat 6 to 12 November 1993: 595 Russian rouble = 1 Turkmen manat 13 to 19 November 1993: 599 Russian rouble = 1 Turkmen manat'
				)
			),
			en(
				wiki(
					'Turkmen manat',
					'In 1993, manat notes were introduced in denominations of 1, 5, 10, 20, 50, 100, and 500 manat, replacing the Soviet ruble. These were followed by notes for 1,000 manat in 1995 and 5,000 and 10,000 manat in 1996.'
				)
			),
			en(
				book('imf-areaer-1996', 496, [
					'Changes During 1995',
					'The official exchange rate was devalued to manat 200 per $1 from manat 75 per $1'
				])
			),
			en(
				wiki(
					'Turkmen manat',
					'In 2005, a new series of manat banknotes was introduced. They had originally been intended to replace the first manat at a fixed rate, with 1 equal to 1,000 of the first manat, but the revaluation was postponed and this issue was released to circulate with previous manat issues.'
				)
			)
		]
	},
	{
		id: 'UAH',
		excerpts: [
			en(
				wiki(
					'Ukrainian hryvnia',
					'The karbovanets was subject to hyperinflation in the early 1990s following the dissolution of the Soviet Union. The karbovanets was replaced by the hryvnia in September 1996, at a rate of 1 hryvnia to 100,000 karbovanets.'
				)
			),
			en(
				wiki(
					'Ukrainian hryvnia',
					'The introduction of the hryvnia was done in a covert fashion. It was introduced according to the Presidential Decree of 26 August 1996, published three days later. During the transition period, 2–16 September, both hryvnias and karbovanets could be used, but change could only be given in hryvnias. All bank accounts were converted to hryvnias automatically. During the transition period, 97% of karbovanets were taken out of circulation, with 56% being removed in the first five days of the currency reform.'
				)
			),
			en(
				wiki(
					'Ukrainian hryvnia',
					'The first notes had been printed in 1992 by the Canadian Bank Note Company, but it was decided to delay their circulation until the hyperinflation in Ukraine had been brought under control.'
				)
			)
		]
	},
	{
		id: 'UGS',
		excerpts: [
			en(
				wiki(
					'Ugandan shilling',
					'The first Ugandan shilling (UGS) replaced the East African shilling in 1966 at par. Following high inflation, a new shilling (UGX) was introduced in 1987 worth 100 old shillings.'
				)
			),
			en(
				book('imf-areaer-1982', 447, [
					'Changes during 1981',
					'June 8. The fixed relationship between the Uganda shilling and the SDR at the rate of U Sh 9.6600 = SDR 1 was discontinued and the shilling was allowed to float independently; on the first day of floating the shilling was depreciated by 89 per cent against the U.S. dollar, from U Sh 8.4448 to U Sh 78 per US$1.'
				])
			)
		]
	},
	{
		id: 'UYP',
		excerpts: [
			en(
				wiki(
					'Uruguayan peso',
					'The peso moneda nacional was replaced on 1 July 1975 by the nuevo peso (new peso; ISO 4217 code UYP) at a rate of 1 new peso for 1000 old pesos. The nuevo peso was also subdivided into 100 centésimos. After further inflation, the peso uruguayo (ISO 4217 code UYU) replaced the nuevo peso on March 1, 1993, again at a rate of 1 new for 1000 old.'
				)
			),
			en(
				wiki(
					'Uruguayan peso',
					'During the military rule, the peso was on a crawling peg to the dollar. A table of the future value of the dollar was published daily by the government (called the tablita). In 1982, the currency was abruptly devalued ("the tablita was broken"), throwing thousands of companies and individuals into bankruptcy.'
				)
			)
		]
	},
	{
		id: 'UYU',
		excerpts: [
			en(
				wiki(
					'Uruguayan peso',
					'After further inflation, the peso uruguayo (ISO 4217 code UYU) replaced the nuevo peso on March 1, 1993, again at a rate of 1 new for 1000 old.'
				)
			),
			en(
				wiki(
					'Uruguayan peso',
					'In the 1990s, a new mechanism to provide predictability was introduced, this time in the form of a sliding range, with top and bottom margins, at which the government would intervene. In 2002, after a banking crisis and amid a huge budget deficit, the currency was again allowed to float, losing almost 50% of its value in a couple of weeks, and, again, throwing into bankruptcy thousands of companies and individuals who held debts denominated in US dollars.'
				)
			),
			en(
				wiki(
					'Uruguayan peso',
					"As a consequence of the instability of the local currency, prices for most big-ticket items (real estate, cars and even executives' salaries) are denominated in U.S. dollars."
				)
			)
		]
	},
	{
		id: 'X-ATC',
		excerpts: [
			de(
				doc(
					'at-bka-1925',
					'Die Einführung der Schillingwährung wurde zu einem äußeren Symbol der beginnenden wirtschaftlichen Stabilisierung des Landes. Ab dem 1. März 1925 konnte die alte Krone in den Schilling umgewechselt werden. In der zweiten Hälfte des Jahrzehnts setzte eine kurze wirtschaftliche Erholung ein, ehe die Weltwirtschaftskrise Europa und Österreich mit voller Wucht traf.'
				)
			),
			en(
				wiki(
					'Austrian schilling',
					"The schilling was established by the Schilling Act (Schillingrechnungsgesetz) of 20 December 1924, at a rate of one schilling to 10,000 paper kronen and issued on 1 March 1925. The schilling was abolished in the wake of Germany's annexation of Austria in 1938, when it was exchanged at a rate of 1.50 schilling for one Reichsmark."
				)
			)
		]
	},
	{
		id: 'X-ATK',
		excerpts: [
			en(
				wiki(
					'Austrian krone',
					'According to the provisions of the Treaty of St. Germain the newly created Republic of Austria had to overstamp the old paper money of the former Austro-Hungarian Empire still circulating in its territory, then had to replace the overstamped banknotes with new ones, and finally had to introduce an entirely new currency.'
				)
			),
			en(
				wiki(
					'Austrian krone',
					'In 1923 the League of Nations Financial Committee, with support from the Bank of England under Montagu Norman, provided a loan to allow Austria to stabilize the krone against the U.S. dollar in exchange for austerity measures. By that time, one gold krone was valued at 14,400 kronen in paper. In 1925, as the third step, the new Schilling banknotes were emitted.'
				)
			)
		]
	},
	{
		id: 'X-AUP',
		excerpts: [
			en(
				wiki(
					'Australian pound',
					'The Fisher Government\'s Australian Notes Act 1910 gave the Governor-General the power to authorise the Treasurer to issue "Australian notes" as legal tender, "payable in gold coin on demand at the Commonwealth Treasury". It also prohibited the circulation of state notes and withdrew their status as legal tender.'
				)
			),
			en(
				wiki(
					'Australian pound',
					'In 1929, as an emergency measure during the Great Depression, Australia left the gold standard, resulting in a devaluation relative to sterling. A variety of pegs to sterling applied until December 1931, when the government devalued the local unit by 20%, making one Australian pound equal to 16 shillings sterling (conversely, one pound sterling became equal to 25 Australian shillings).'
				)
			),
			en(
				wiki(
					'Australian pound',
					'In 1949, when the United Kingdom devalued sterling against the US dollar, Australian Prime Minister and Treasurer Ben Chifley followed suit so the Australian pound would not become over-valued in sterling zone countries with which Australia did most of its external trade at the time. As one pound sterling went from US$4.03 to US$2.80, the Australian pound went from US$3.224 to US$2.24.'
				)
			),
			en(
				wiki(
					'Australian pound',
					'On 14 February 1966, a decimal currency, the dollar of one hundred cents, was introduced. Under the implementation conversion rate, one pound was set as the equivalent of two dollars.'
				)
			)
		]
	},
	{
		id: 'X-BSP',
		excerpts: [
			en(
				wiki(
					'Bahamian pound',
					'In 1825, an imperial Order-in-Council was passed to introduce sterling coinage into all the British colonies. It was not immediately very effective due to unrealistic ratings, and it required a further Order-in-Council to be passed in 1838.'
				)
			),
			en(
				wiki(
					'Bahamian pound',
					'By the middle of the 19th century, Sterling coinage had replaced the Spanish dollar throughout all of the British West Indies. But it was only in the Bahamas, Bermuda, and Jamaica that the pound was used as a unit of account.'
				)
			),
			en(
				wiki(
					'Bahamian pound',
					'The pound was replaced by the dollar in 1966, at a rate of 7/– (seven shillings) = $1 (£1 = $2.85+5⁄7). This rate meant that the new Bahamas dollar was at a slight discount to the US dollar (to which it had been pegged at the rate £1= $2.80).'
				)
			)
		]
	},
	{
		id: 'X-EAS',
		excerpts: [
			en(
				wiki(
					'East African shilling',
					'The East African shilling was introduced to Kenya, Tanganyika, and Uganda in 1921, replacing the short-lived East African florin at a rate of 2 shillings to 1 florin. The florin had been introduced because of increasing silver prices after World War I. At that time, the Indian rupee was the currency of the British East African states. The rupee, being a silver coin, rose in value against sterling. When it reached the value of two shillings, the authorities decided to replace it with the florin.'
				)
			),
			en(
				wiki(
					'East African Currency Board',
					"For most of its existence, the EACB's main function was to issue and maintain the local East African shilling at par with the British shilling. This was done by ensuring that the local currency was adequately backed by sterling securities."
				)
			),
			en(
				wiki(
					'East African shilling',
					"It was replaced by local currencies (Kenyan shilling, Ugandan shilling, and Tanzanian shilling) following the territories' independence. In 1951, the East African shilling replaced the Indian rupee in the Aden colony and protectorate, which became the South Arabian Federation in 1963."
				)
			)
		]
	},
	{
		id: 'X-GHN',
		excerpts: [
			en(
				doc(
					'bog-evolution',
					'Prior to independence, the issue of currency was the responsibility of the West African Currency Board (WACB). The West African pound, shillings and pence, constituted currency issued by the Board and was in circulation in Ghana until July 1958.'
				)
			),
			en(
				doc(
					'bog-evolution',
					'After Independence, the new monetary authority, the Bank of Ghana, issued its own currency in the form of Ghana pounds, shillings and pence on 14th July, 1958. With that issue, the Bank of Ghana formally took over the issue of currency notes and coins from the WACB.'
				)
			),
			en(
				wiki(
					'West African Currency Board',
					'Ghana\'s first finance minister Komla Agbeli Gbedemah declared: "A Currency Board is the financial hallmark of colonialism. And it is a dead thing as well, an automatic machine which has no volition of its own".'
				)
			),
			en(
				doc(
					'bog-evolution',
					'The second issue of currency was in early 1965, when Ghana decided to leave the British colonial monetary system and adopt the widely accepted decimal system. Accordingly, Cedi notes and Pesewa coins were introduced on the 19th July, 1965 to replace the Ghana pounds, shillings and pence. The cedi was equivalent to eight shillings and four pence (8s 4d)'
				)
			)
		]
	},
	{
		id: 'X-ICP',
		excerpts: [
			en(
				wiki(
					'French Indochinese piastre',
					'The following year, in 1885, the French introduced a new silver piastre de commerce and associated subsidiary coinage throughout the entire Indo-Chinese colonies in order to increase monetary stability.'
				)
			),
			en(
				wiki(
					'French Indochinese piastre',
					'It was initially on a silver standard of 1 piastre = 24.4935 grams pure silver. This was reduced to 24.3 grams in 1895.'
				)
			),
			en(
				wiki(
					'French Indochinese piastre',
					'French Indo-China was one of the last places to abandon the silver standard. The piastre remained on the silver standard until 1920, when due to the rise in the price of silver after the First World War, it was pegged to the French franc at a varying rate hence putting it unto a gold exchange standard.'
				)
			),
			en(
				book(
					'imf-ar-1954',
					86,
					'The exchange rate of the piastre of Indo-China, for which no par value has yet been established, was changed on May 10, 1953 from 17 French francs to 10 French francs per 1 Indo-Chinese piastre.'
				)
			)
		]
	},
	{
		id: 'X-INF',
		excerpts: [
			fr(
				doc(
					'frwiki-roupie-inde-francaise',
					"La monnaie de l'Inde française est réformée à partir de 1815 par le Gouvernement français, qui délègue cette administration au ministère des Colonies. La roupie française est égale à la roupie indienne et britannique."
				)
			),
			fr(
				doc(
					'frwiki-roupie-inde-francaise',
					"Des billets sont émis à partir du décret du 21 janvier 1875 par la banque de l'Indochine"
				)
			),
			fr(
				doc(
					'frwiki-roupie-inde-francaise',
					'Le cours est alors stabilisé ainsi : 1 roupie = 8 fanons, 1 fanon = 3 doudous ou 20 caches. La roupie se négocie sur le marché des changes à 2,40 francs-or. Les pagodes ne circulent que rarement et sont thésaurisées.'
				)
			),
			fr(
				doc(
					'frwiki-roupie-inde-francaise',
					'Cette monnaie disparaît en novembre 1954, et les billets retirés de circulation en mai 1956'
				)
			)
		]
	},
	{
		id: 'X-JMP',
		excerpts: [
			en(
				wiki(
					'Jamaican pound',
					'In 1839 an act was passed by British Parliament declaring that as of December 31, 1840, only sterling coinage would be legal tender in Jamaica, demonetising all of the Spanish coins, with the exception of the gold doubloon which was valued at £3 4s.'
				)
			),
			en(
				wiki(
					'Jamaican pound',
					'In October 1960, the Bank of Jamaica was given the sole right to mint coins and produce banknotes in Jamaica. Their notes were issued on May 1, 1961, in denominations of 5/–, 10/–, £1 and £5.'
				)
			),
			en(
				wiki(
					'Jamaican pound',
					'On January 30, 1968, the Jamaican House of Representatives voted to decimalise the currency, introducing a new dollar worth 10/–, and divided into 100 cents'
				)
			)
		]
	},
	{
		id: 'X-KRY',
		excerpts: [
			en(
				wiki(
					'Korean yen',
					'Following the establishment of the Bank of Korea, it would immediately begin to issue its own banknotes, these new banknotes were redeemable "in gold or Nippon Ginko notes."'
				)
			),
			en(
				wiki('Bank of Chōsen', [
					'the Bank of Korea was renamed the Bank of Chōsen by Japanese law in March 1911.',
					'Its monetary role was modelled on that of the Bank of Japan, with the key difference that it was allowed to use BOJ banknotes as currency reserve alongside gold and silver. It was responsible for issuing currency in Korea, regulated domestic prices, serviced international trade. Its banknotes had legal tender status in Korea and also in the Kwantung Leased Territory and the South Manchuria Railway Zone; they could be exchanged one-to-one with those of the Bank of Japan.'
				])
			),
			en(
				wiki(
					'Bank of Chōsen',
					'Following the division of Korea in 1945, the Bank of Chōsen was succeeded in North Korea by the Central Bank of the DPRK. In South Korea, it continued its activity and issued the South Korean won until 1950, when it was replaced by the Bank of Korea.'
				)
			)
		]
	},
	{
		id: 'X-NHF',
		excerpts: [
			en(
				wiki(
					'New Hebrides franc',
					"Until World War II, the New Hebrides used the French franc and the British and Australian pounds. In 1941, the Free French forces introduced paper money for circulation on the New Hebrides. In 1945, the CFP franc was introduced to insulate France's Pacific colonies from the devaluation of the French franc and the New Hebrides used a combination of New Caledonian franc coins and locally issued notes."
				)
			),
			en(
				wiki(
					'New Hebrides franc',
					'In 1969, the New Hebrides franc broke away from the CFP franc and maintained the relationship with the Australian dollar of 100 francs = 1 dollar until 1973. In 1981, the franc was replaced at par by the vatu following independence as Vanuatu.'
				)
			)
		]
	},
	{
		id: 'X-NZP',
		excerpts: [
			en(
				wiki(
					'New Zealand pound',
					'As a result of the Great Depression of the early 1930s, the New Zealand agricultural export market to the UK was badly affected. Australian banks, which controlled the New Zealand exchanges with London, devalued the New Zealand pound to match the value of the Australian pound in 1933, from parity or £NZ 1 = £1 sterling to £NZ 1 = 16s sterling (£0.8). In 1948, it returned to parity with sterling or £NZ 1 = £1 sterling.'
				)
			),
			en(
				wiki(
					'New Zealand pound',
					'In 1967, New Zealand decimalised its currency, replacing the pound with the dollar at a rate of $NZ 2 = £NZ 1 (or $NZ 1 = 10/– NZ).'
				)
			)
		]
	},
	{
		id: 'X-PLM',
		excerpts: [
			en(
				wiki(
					'Polish marka',
					'On December 9 the following year, after consultations with the Austrians, the chief of the German Administration, Wolfgang von Kries proclaimed the foundation of a new bank, called the Polish Loan Bank (Polska Krajowa Kasa Pożyczkowa) and the creation of a new currency unit, the Polish marka, equivalent to the German mark. The stability of the new currency was guaranteed by the German Reichsbank up to the amount of 1 billion marks.'
				)
			),
			en(
				wiki(
					'Polish marka',
					'The new Polish government decided to retain the marka as the national currency and to allow the Loan Bank to continue operating.'
				)
			),
			en(
				wiki(
					'Polish marka',
					'However, the following years the crisis deepened and by 1922 a period of truly ruinous inflation began. By then there were 207 billion marks in circulation.'
				)
			),
			en(
				wiki(
					'Polish marka',
					'Early in 1924, financial reforms devised by politician and economist Władysław Grabski were instituted. The Bank Polski was proclaimed as the new central bank of Poland. The marka was exchanged for a new, gold-based currency, the złoty, at the rate of Mp 1,800,000 to 1 zł. One US dollar was then worth 5.18 zł—or Mp 9,324,000.'
				)
			)
		]
	},
	{
		id: 'X-TWL',
		excerpts: [
			en(
				wiki(
					'Old Taiwan dollar',
					'Within a year, the Nationalist government assumed control of the Bank of Taiwan and issued Taiwan dollars (also known as Taiwan Nationalist yuan or TWN) as a "provisional" replacement for the Taiwan yen at the rate of one to one.'
				)
			),
			en(
				wiki(
					'Old Taiwan dollar',
					'As inflation worsened, the government issued banknotes at higher and higher denominations, up to one million yuan. Because the inflation of the Taiwan dollar was only a side effect of the inflation of the then Chinese yuan of mainland China, it depreciated at a slower rate than the currency used on the mainland.'
				)
			),
			en(
				wiki(
					'Old Taiwan dollar',
					'The Taiwan dollar was replaced by the New Taiwan dollar on 15 June 1949, at the rate of 1 new dollar to 40,000 old dollars.'
				)
			)
		]
	},
	{
		id: 'X-VIR',
		excerpts: [
			en(
				wiki(
					'Danish West Indian rigsdaler',
					'In 1766 and 1767, 6, 12 and 24 skilling coins were struck in silver for the Danish West Indies. These were followed in 1816 by silver 2, 10 and 20 skilling coins, which were struck until 1848. All the coins carried the wording "Dansk Amerik(ansk) M(ynt)" (Danish American Coinage) to distinguish them from regular Danish coins.'
				)
			),
			en(
				wiki(
					'Danish West Indian rigsdaler',
					'In 1784 and 1785, some Danish 5 rigsdaler courant notes were reissued for use in the West Indies with new denomination of 6+1⁄4 rigsdaler printed on the previously blank reverses. Regular issues began in 1788 with denominations of 20, 50 and 100 rigsdaler. 5 and 10 rigsdaler notes were added in 1806 when the 20 rigsdaler denomination was discontinued.'
				)
			)
		]
	},
	{
		id: 'X-XWP',
		excerpts: [
			en(
				wiki(
					'British West African pound',
					'A distinctive set of sterling coinage for use in British West Africa was authorized by a series of Orders in Council beginning with the Nigeria Coinage Order, 1906, and in 1912, the authorities in London set up the West African Currency Board.'
				)
			),
			{
				cite: wiki(
					'British West African pound',
					'The circumstance prompting this move was a tendency for standard sterling coins shipped to the West African territories to leave the region and return to circulation in the UK, causing a local dearth of coinage. A unique British West African variety of sterling coinage would not be accepted in the shops of Britain and so would remain in circulation locally.'
				),
				follows: true
			},
			en(
				wiki(
					'West African Currency Board',
					'Established in London, the Currency Board started operations in 1913. It kept a reserve in British pound sterling for 100 percent of its issuance of coins and notes.'
				)
			),
			en(
				wiki(
					'West African Currency Board',
					'Ghana adopted the Ghanaian pound and Nigeria the Nigerian pound, both in 1958, then Sierra Leone introduced the leone in 1964, and finally the Gambia introduced the Gambian pound in 1965. The West African Currency Board was consequently dissolved in 1965.'
				)
			)
		]
	},
	{
		id: 'YDD',
		excerpts: [
			en(
				wiki(
					'Yemeni dinar',
					'The dinar was introduced in 1965 as the South Arabian dinar, replacing the East African shilling at a rate of 1 dinar = 20 shillings, thus setting the dinar initially equal to one pound sterling'
				)
			),
			en(
				book(
					'bundesbank-metadata',
					268,
					'As of 27 August 1968, the currency of the Democratic Yemen (South Yemen) was the Yemeni dinar (known as the South Yemeni dinar until the middle of 1972). On 4 May 1990, the Yemeni dinar (YDD) became legal tender in North Yemen, and likewise the Yemeni rial (YER) in South Yemen, at a ratio of YDD 1 = YER 26. North and South Yemen united to form the current Republic of Yemen on 22 May 1990, with both currencies remaining legal tender until 1996. The Yemeni rial has been the sole legal tender since the deadline for exchanging currency passed on 15 August 1996.'
				)
			)
		]
	},
	{
		id: 'ZMK',
		excerpts: [
			en(
				wiki(
					'Zambian kwacha',
					'On July 1, 1966, the parliament approved the arrangements of the decimal currency system (Act 40 of 1966), changing the main currency unit to Kwacha, with one kwacha being equal to 100 ngwee. The exchange rate was set to one kwacha equivalent to ten Zambian shillings, or one half of a Zambian pound.'
				)
			),
			en(
				wiki(
					'Zambian kwacha',
					"At the very beginning, the kwacha was pegged to the pound sterling at a fixed rate of 1.7094 kwacha per 1 pound. Yet, after the devaluation of the US dollar on August 15, 1971, Zambia broke all its currency's ties to the British monetary unit, and pegged the kwacha to the American monetary unit."
				)
			),
			en(
				book('imf-areaer-1986', 561, [
					'Changes During 1985',
					'October 4. The exchange rate of the kwacha began to be determined through weekly auctions conducted by the Bank of Zambia. The exchange rate in each auction would be determined by the marginal market-clearing bid.'
				])
			),
			en(
				wiki(
					'Zambian kwacha',
					'Throughout the years, the Zambian currency suffered high inflation, forcing the Bank of Zambia to introduce high value denominations in 2003, including 20,000 bills to facilitate transactions. In 2013, a new, redenominated kwacha was introduced.'
				)
			)
		]
	},
	// R-128: the currencies whose articles open with 400 to 700 characters.
	{
		id: 'KWD',
		excerpts: [
			en(
				doc('kw-cbk-first-issue', [
					'The first issue was the result of the promulgation of the Kuwaiti Currency Law in accordance with the Amiri Decree No. (41) of 1960. This Law stipulated that the Kuwaiti Dinar shall be the national monetary unit',
					'on the first day of April 1961, the first issue was put into circulation, replacing the then circulating "Indian rupee".'
				])
			),
			en(
				wiki(
					'Kuwaiti dinar',
					"When Iraq invaded Kuwait in 1990, the Iraqi dinar replaced the Kuwaiti dinar as the currency and large quantities of banknotes were stolen by the invading forces. After liberation, the Kuwaiti dinar was restored as the country's currency and a new series of banknotes was introduced to replace the previous notes, including the ones that were stolen."
				)
			),
			en(
				doc('cbk-exchange-rate-policy', [
					'During the period from 18 March 1975 to the end of the year 2002, CBK adopted an exchange rate policy pegging the KD to a weighted basket of major currencies.',
					'Between 5 January 2003 and 19 May 2007, the KD was pegged to the US Dollar',
					"Effective 20 May 2007 by virtue of the Decree No. 147/2007, the KD exchange rate was repegged to an undisclosed weighted basket of international currencies of Kuwait's major trade and financial partner countries."
				])
			)
		]
	},
	{
		id: 'SVC',
		excerpts: [
			en(
				wiki(
					'Salvadoran colón',
					"On October 1, 1892, the government of President Carlos Ezeta, decided that the Salvadoran peso should be called the 'Colon', in homage to Christopher Columbus. The colón replaced the peso at par in 1919. It was initially pegged to the U.S. dollar at a rate of 2 colones = 1 dollar. El Salvador left the gold standard in 1931 and its value floated."
				)
			),
			en(
				wiki('Salvadoran colón', [
					'On June 19, 1934, the Central Bank was created as the government body responsible for monetary policy and the sole body authorized to issue currency in the nation.',
					'On January 1, 2001, under the government of President Francisco Flores, the Law of Monetary Integration went into effect and allowed the free circulation of U.S. dollar in the country (see dollarization), with a fixed exchange rate of 8.75 colones. The colon has not officially ceased to be legal tender.'
				])
			),
			es(
				book(
					'sv-201-2000',
					2,
					'El tipo de cambio entre el colón y el dólar de los Estados Unidos de América será fijo e inalterable a partir de la vigencia de esta Ley, a razón de ocho colones setenta y cinco centavos por dólar de los Estados Unidos de América.'
				)
			)
		]
	},
	{
		id: 'ARM',
		excerpts: [
			es(
				doc(
					'bcra-emisiones',
					'Mediante la sanción de la Ley 1130, modificada por la Ley 3871 del 4 de noviembre de 1899 se establece como unidad monetaria argentina el PESO MONEDA NACIONAL (m$n).'
				)
			),
			en(
				wiki(
					'Argentine peso moneda nacional',
					'The peso moneda nacional replaced the Argentine real at a rate of one to eight. It also replaced the peso fuerte at par and the peso moneda corriente at a rate of 25 pesos moneda corriente = 1 peso moneda nacional.'
				)
			),
			en(
				wiki(
					'Argentine peso moneda nacional',
					"The peso was initially pegged to the French franc at a rate of 1 peso = 5 francs. In 1883, when silver coins ceased production, the paper peso was set at a value of 2.2 francs or 638.7 mg gold. By 1891, the paper peso, which was at par with the gold unit in 1884, had depreciated to 3.87 per peso in gold. In 1899, the paper peso's relation to the gold peso was set to 2.25 paper pesos per gold peso. After a suspension in the gold standard from 1914, in 1927, a peg to the U.S. dollar was established of 2.36 pesos = 1 dollar. The rate changed to 1.71 pesos = 1 dollar in 1931, then to 3 pesos = 1 dollar in 1933. Between 1934 and 1939, the peso was pegged to sterling at a rate of 15 pesos = £1 (1 peso = 1s 4d). High inflation in the post-war period lead to the introduction of the peso ley 18.188 in 1970 at the rate of 100 pesos moneda nacional = 1 peso ley."
				)
			)
		]
	},
	{
		id: 'ARL',
		excerpts: [
			es(
				doc(
					'bcra-emisiones',
					'Mediante la sanción de la Ley 18.188, del 5 de abril de 1969, se establece como unidad monetaria argentina el PESO LEY 18.188 ($ ley) vigente a partir del 1 ° de enero de 1970. La relación entre esta línea y su predecesora, la línea PESO Moneda Nacional, fue de 1 $Ley = 100 m$n.'
				)
			),
			en(
				wiki(
					'Argentine peso moneda nacional',
					'High inflation in the post-war period lead to the introduction of the peso ley 18.188 in 1970 at the rate of 100 pesos moneda nacional = 1 peso ley.'
				)
			),
			en(
				book(
					'bundesbank-metadata',
					11,
					'1 June 1983: Currency changeover from the Argentine peso (peso) to the Argentine peso (peso argentino; ISO code ARP) at the rate of 10,000:1'
				)
			)
		]
	},
	{
		id: 'HRK',
		excerpts: [
			hr(
				doc('hr-nn-37-1994-685', [
					'Zamjena novčanica hrvatskog dinara za novčanice i kovani novac kune i lipe obavljat će se u omjeru 1000 hrvatskih dinara za jednu kunu.',
					'obavljat će se u razdoblju od 30. svibnja 1994. godine do 31. prosinca 1994. godine.'
				])
			),
			en(
				wiki(
					'Croatian kuna',
					"The modern kuna was introduced on 30 May 1994, starting a period of transition from the Croatian dinar, introduced in 1991, which ended on 31 December 1994. One kuna was equivalent to 1,000 dinars at a fixed exchange rate. The kuna was pegged to the Deutsche Mark from the start. With the replacement of the mark by the euro, the kuna's peg effectively switched to the euro."
				)
			),
			{
				...en(
					wiki(
						'Croatian kuna',
						'The choice of the name kuna was controversial because the same currency name had been used by the Independent State of Croatia, but this was dismissed as a red herring, since the same name was also in use during the Banovina of Croatia and by the State Anti-Fascist Council for the National Liberation of Croatia (ZAVNOH).'
					)
				),
				follows: true
			},
			en(
				wiki('Croatian kuna', [
					'Croatia joined the European Union on 1 July 2013 and the Exchange Rate Mechanism on 10 July 2020 at a rate of 7.53450 HRK to €1.',
					'The kuna was replaced by the euro on 1 January 2023'
				])
			)
		]
	},
	{
		id: 'X-MWP',
		excerpts: [
			en(
				wiki(
					'Rhodesia and Nyasaland pound',
					'The Federation broke up at the end of 1963 and the three territories reverted to being separate British colonies. In the second half of 1964, Nyasaland became independent as Malawi, Northern Rhodesia became independent as Zambia, and Southern Rhodesia declared a name change to Rhodesia. Each issued their own pounds, at par with the Rhodesia and Nyasaland pound.'
				)
			),
			en(
				book(
					'bundesbank-metadata',
					152,
					'16 November 1964: Introduction of the Malawi pound; conversion rate: 1 Rhodesian pound = 1 Malawi pound'
				)
			),
			en(
				book(
					'imf-ar-1971',
					156,
					'The Government of Malawi introduced a new decimal unit, the kwacha, to replace the Malawi pound, effective February 15, 1971. A par value for the Malawi kwacha of MK 0.833333 = US$1 was established with the concurrence of the Fund, effective the same date. The change in the monetary unit of Malawi did not involve any appreciation or depreciation of its currency.'
				)
			)
		]
	},
	{
		id: 'X-HUP',
		excerpts: [
			hu(
				doc('hu-1925-xxxv', [
					'A koronaérték helyébe új érték lép. Az új érték arany érték. Számolási egysége: a pengő.',
					'egy kilogramm finom aranyra 3800 pengő esik.'
				])
			),
			en(
				wiki('Hungarian pengő', [
					'A stabilisation program covered by a League of Nations loan helped bring down inflation, and the korona was replaced on 1 January 1927 by a new currency, the pengő, which was introduced by Act XXXV of 1925. It was valued at 12,500 korona, and defined as 3,800 to one kilogram of fine gold – which meant that the pengő was pegged to the gold standard, but was not convertible to gold.',
					'Until then the pengő was the most stable currency of the region.'
				])
			),
			en(
				wiki('Hungarian pengő', [
					'The pengő lost value dramatically after World War II, suffering the highest rate of hyperinflation ever recorded in human history.',
					'The hyperinflation was so out of control that at one stage it took only about 15 hours for prices to double and about four days for the pengő to lose 90% of its prior value.'
				])
			),
			en(
				wiki('Hungarian pengő', [
					"Ultimately, only a new currency could stabilize the country's financial situation. On 1 August 1946, Hungary reintroduced the forint at a ratio of 400 octillion pengős to 1",
					'dropping 29 zeroes from the old currency'
				])
			)
		]
	},
	{
		id: 'SRD',
		excerpts: [
			nl(
				book('sr-sb-2003-89', 1, [
					'in verband met de vernoeming van de gulden tot de dollar als de rekeneenheid van het muntstelsel in Suriname',
					'1 dollar = 1000 gulden.'
				])
			),
			en(
				wiki(
					'Surinamese dollar',
					'The dollar replaced the Surinamese guilder on 1 January 2004, with one dollar equal to 1,000 guilders. Initially, only coins were available, with banknotes delayed until mid-February, reportedly due to a problem at the printer, the Canadian Bank Note Company.'
				)
			),
			en(
				wiki(
					'Surinamese dollar',
					"The value of the Surinamese dollar (SRD) was set by the central bank rather than being market-based between 2004 and 2021. As a result, black market currency exchange thrived. The Central Bank of Suriname spent much of Suriname's foreign currency reserves supporting the official exchange rates as inflation and other factors caused the real value of the Surinamese dollar to decline against other reserve currencies. In June 2021, the central bank devalued the SRD by 33% and announced the currency would float freely. By June 2022, official exchange rates began to reflect the real floating exchange rate."
				)
			)
		]
	},
	{
		id: 'TPE',
		excerpts: [
			pt(
				book('pt-dg-277-1957', 1278, [
					'O presente diploma efectiva a substituição da pataca de Timor pelo escudo e, com o intuito de facilitar a transição para o novo sistema, manda cunhar moedas do valor aproximado à pataca actual (6$)',
					'A unidade monetária da província de Timor é o escudo, trocável ao par pelo escudo da metrópole',
					'e a actual pataca será feita à base do câmbio de 6$25 por pataca'
				])
			),
			pt(
				book('pt-dg-287-1959', 1943, [
					'Manda pôr em execução na província ultramarina de Timor, com início em 2 de Janeiro próximo futuro, o novo regime monetário aprovado pelo Decreto n.º 41 428.'
				])
			),
			en(
				doc('schuler-australia-2005', [
					"East Timor's currency was renamed the escudo as part of a Portuguese undertaking to establish a more uniform colonial monetary policy. Although the law establishing the change of name was passed in 1953, it did not start being implemented in East Timor until 1960."
				])
			),
			en(
				wiki(
					'Portuguese Timorese pataca',
					'In 1975, Portuguese Timor was invaded by Indonesia, and Indonesian currency was introduced. When this territory was established as an independent state in 2002, the US dollar was made the official currency.'
				)
			)
		]
	},
	{
		id: 'X-HTA',
		excerpts: [
			fr(
				doc('frwiki-gourde', [
					'La première utilisation de la gourde en tant que monnaie officielle remonte à 1813. Elle remplace alors la livre haïtienne, au taux de 1 gourde = 8 livres et 5 sous',
					"le 8 mai 1813, est décidée l'impression des premiers billets, pour pallier le défaut de numéraire, un total de 300 000 gourdes"
				])
			),
			fr(
				doc('frwiki-gourde', [
					'La gourde-papier commence à se dévaluer.',
					"En 1855, il faut 12 gourdes papier pour un dollar (ou piastre d'argent), contre 3 dix ans plus tôt. En 1867, il en faut 30 et les émissions papier s'élèvent à 130 millions de gourdes. Au moment de la révolution en décembre 1869, le volume de papier atteint son pic, soit 450 millions."
				])
			),
			en(
				doc('frus-1873-205', [
					'The revolutions that followed from 1843 necessitated the continual yearly emission of paper money, and caused it to steadily decline in value so as to be worth but twenty gourdes to the American silver dollar at the fall of Soulouque, in 1859; but thirty gourdes to the American silver dollar at the fall of Geffrard, in 1867',
					'After the triumph of the revolution, in 1870, one of the first steps of the victorious government was to force the Salnave paper out of circulation, by exchanging it against the revolutionary paper at ten gourdes'
				])
			)
		]
	},
	{
		id: 'X-HTB',
		excerpts: [
			en(
				wiki('Haitian gourde', [
					'In 1870 the gourde was revalued at a rate of ten to one. Only banknotes were issued for this second gourde, with the government issuing notes of G 10 and G 25.',
					'In 1872, the gourde was again revalued, this time at a rate of three hundred to one. In the early years of this third gourde, only banknotes were being issued and the name piastre was sometimes used instead of gourde, especially on a banknote issue dated 1875.'
				])
			),
			en(
				doc('frus-1873-208', [
					'even at the low rate of three hundred paper dollars to one dollar specie, which has been fixed by the government.',
					'after a delay of four months from the 15th of December instant, the paper currency shall cease entirely to be a legal tender in this republic'
				])
			),
			fr(
				doc(
					'frwiki-gourde',
					"Entre 1870 et août 1872, le système est assaini. On pratique l'échange de billets, au taux de 1 piastre d'argent (ou dollar) contre 300 gourdes papier, et la démonétisation des anciennes coupures. La gourde est donc réévaluée. Fin 1873, tous les billets sont détruits, l'opération est une réussite."
				)
			)
		]
	},
	{
		id: 'X-PTR',
		excerpts: [
			en(
				book(
					'henriques-2008',
					185,
					'By the years 1435 and 1436, Duarte I tried to halt the degradation of the coinage by constructing a wholly new system comprising strong gold and silver coins (escudo and leal, respectively), bullion (the real branco) and fiduciary copper currency (the real preto, worth 3,5 libras). From 1435 onwards, the real (or real branco) replaced the libra as the money of account.'
				)
			),
			en(
				wiki(
					'Portuguese real',
					'From the reign of King Manuel I (1495–1521), the name was simplified to real, coinciding with the switch to minting real coins from copper.'
				)
			),
			en(
				wiki('Portuguese real', [
					'The Napoleonic Wars of the early 19th century spawned the issue of the paper milréis which eventually depreciated versus the silver cruzado and the gold escudo. The monetary reform of 1837 recognized the lower value of the milréis by increasing the value of the gold escudo from 1$600 to 2$000.',
					'In 1854, Portugal adopted a gold standard with the milréis equal to 1.62585 g fine gold. This standard was maintained until 1891.'
				])
			),
			en(
				book('conant-1915', 320, [
					'The Bank of Portugal has been from the beginning little more than a gigantic paper-money machine for meeting the necessities of the state. This was the case with the Bank of Lisbon, which issued 20,000,000 milreis ($21,600,000) to take up the government notes.'
				])
			),
			pt(
				book('pt-dg-122-1911', 2185, [
					'a unidade monetaria é o escudo de ouro',
					'de 1$000 réis, ouro, por um escudo'
				])
			)
		]
	},
	{
		id: 'X-NGP',
		excerpts: [
			en(
				doc('cbn-currency-history', [
					'On 1st July 1959, the Central Bank of Nigeria (CBN) issued Nigerian currency banknotes, while the WACB-issued banknotes and coins were withdrawn.',
					'The notes were again changed in 1968 following the misuse of the currency banknotes during the civil war.',
					'the name of the Nigerian currency was changed in January 1973. The major unit of currency which used to be £1 ceased to exist and the one naira which was equivalent to ten shillings became the major unit'
				])
			),
			en(
				book(
					'bundesbank-metadata',
					179,
					'1 July 1959: Introduction of the Nigerian pound; conversion rate: 1 West African pound = 1 Nigerian pound'
				)
			)
		]
	},
	{
		id: 'X-XWD',
		excerpts: [
			en(
				book('bccb-1961', 3, [
					'A Currency Conference was held in Barbados in May, 1946 under the Chairmanship of the Controller of Development and Welfare to consider whether it was desirable and practicable to establish a unified currency for the Eastern Group of British West Indian Territories and British Guiana.',
					'Jamaica, Bermuda, the Bahamas and British Honduras had displayed no desire to join in any combined currency scheme for the British West Indies.'
				])
			),
			en(
				wiki(
					'British West Indies dollar',
					'In 1946, a West Indian Currency Conference saw Barbados, British Guiana, the Leeward Islands, Trinidad and Tobago and the Windward Islands agree to establish a unified decimal currency system based on a West Indian dollar to replace the current arrangement of having three different Boards of Commissioners of Currency (for Barbados (which also served the Leeward and Windward Islands), British Guiana and Trinidad & Tobago).'
				)
			),
			en(
				wiki('British West Indies dollar', [
					'In 1949, the British government formalized the dollar system of accounts in British Guiana and the Eastern Caribbean territories by introducing the British West Indies dollar (BWI$) at the already existing conversion rate of $4.80 per pound sterling (or $1 = 4 shillings 2 pence).',
					'In 1950, the British Caribbean Currency Board (BCCB) was set up in Trinidad with the sole right to issue notes and coins of the new unified currency and given the mandate of keeping full foreign exchange cover to ensure convertibility at $4.80 per pound sterling.'
				])
			),
			en(
				book('bccb-1961', 4, [
					'Currency notes were issued by the Board for the first time on 15th August, 1951, and coins on 15th November, 1955.'
				])
			)
		]
	},
	{
		id: 'DDM',
		excerpts: [
			en(
				wiki(
					'East German mark',
					'In July 1948, the currency was officially named the Deutsche Mark der Deutschen Notenbank, taking effect on 24 July. During a second exchange from 25 to 28 July, the new banknotes replaced the couponed notes at par and became the sole legal tender in the Soviet zone.'
				)
			),
			en(
				wiki('East German mark', [
					'Officially, the East German government valued its currency at parity (1:1) with the West German Deutsche Mark. In practice, the East German mark was a strictly domestic, non-convertible currency (Binnenwährung) shielded from international markets by state monopolies on foreign trade and foreign exchange (Außenhandels- und Valutamonopol).',
					'the unofficial rate in West Berlin generally fluctuated around 4 to 5 East German marks per Deutsche Mark, before weakening to between 6:1 and 10:1 in the late 1980s—and briefly plunging to between 10:1 and 20:1 after the opening of the border in November 1989.'
				])
			),
			en(
				wiki(
					'East German mark',
					'On 1 July 1990, under the currency union preparatory to German reunification, the Deutsche Mark replaced the Mark der DDR as sole legal tender.'
				)
			),
			en(
				book('bundesbank-metadata', 96, [
					'1 August 1964: Introduction of the Mark of the German central bank; conversion rate: 1 Deutsche Mark of the German central bank = 1 Mark of the German central bank 1 January 1968: Introduction of the Mark of the German Democratic Republic',
					'1 July 1990: Introduction of the Deutsche Mark; general conversion rate: 2 Mark of the German Democratic Republic = 1 Deutsche Mark'
				])
			)
		]
	},
	{
		id: 'BSD',
		excerpts: [
			en(
				wiki('Bahamian dollar', [
					'In 1965, the Currency Board Act was enacted to decimalize the Bahamian currency. This act changed the currency designation from the Bahamian pound to the Bahamian dollar, and the dollar became the official currency in 1966.',
					'the exchange rate between the pound sterling and the Bahamian dollar was set to £1 equaling B$2.857 (1 dollar equal to 7 shillings). This was done to create parity between the US dollar and the Bahamian dollar, but at the time £1 equaled US$2.80, which resulted in one Bahamian dollar equaling 98 US cents.'
				])
			),
			en(
				book(
					'imf-ar-1967',
					129,
					'The Fund concurred in the par value proposed by the United Kingdom for the new monetary unit of the Bahama Islands, in respect of which the United Kingdom has accepted the Fund Agreement, at the rate of 1.02041 Bahamian dollars per U.S. dollar, effective May 25, 1966.'
				)
			),
			en(
				wiki(
					'Bahamian dollar',
					'In 1973, the Bahamian government re-established the parity between the two currencies, and the Bahamian dollar has been pegged to US dollar on a one-to-one exchange rate ever since. On June 1, 1974, The Central Bank of the Bahamas was created to manage and maintain dollar parity.'
				)
			)
		]
	},
	{
		id: 'X-SKS',
		excerpts: [
			sk(
				doc('skwiki-koruna-1939', [
					'Koruna slovenská nahradila predtým používanú česko-slovenskú korunu na základe vládneho nariadenia o slovenskej mene zo 4. apríla 1939 č. 45/1939 Sl.z.',
					'Množstvo obeživa sa od apríla 1939 do marca 1945 zvýšilo 9,5 násobne.'
				])
			),
			cs(
				doc('cswiki-koruna-1939', [
					'Již v dubnu 1939 přestala platit papírová platidla s nominálem od 100 Kč výše, pokud neměla přetisk „Slovenský štát“.',
					'První slovenská mince, jež přišla do oběhu 26. července 1939, byla niklová pětikoruna (5 Ks) s hlavou Andreje Hlinky na averzu.'
				])
			),
			en(
				book('nbs-central-banking-2013', 121, [
					'it was determined in the rate of 1 RM:11.62 Ks, although at negotiations of Slovak economic officials in the Reichsbank in Berlin on 24 March 1939 the rate of 1:10 was considered, analogous to the Protectorate crown.'
				])
			),
			cs(
				doc(
					'cs-91-1945',
					'Československá koruna nahrazuje v poměru 1 : 1 dosavadní korunové měnové jednotky (Kč, K, Ks)'
				)
			)
		]
	},
	{
		id: 'KRW',
		excerpts: [
			en(
				doc('bok-1962', [
					'Another Currency Reform was carried out on June 10, 1962 to support the initiatives and to channel hoarded wealth into industrial development. New won-denominated currency, which had a face value ten times higher than that of the hwan-denominated currency, was issued as legal tender, and the circulation of and transactions in hwan-denominated currency were prohibited (However, 50- and 10-hwan coins remained in circulation until March 21, 1975).',
					'Although failing to accomplishing its intended economic goal, the Currency Reform in 1962 is important in the history of money that it introduced the won-denominated currency still in use.'
				])
			),
			en(
				wiki('South Korean won', [
					'At the reintroduction of the won in 1962, its value was pegged at 125 won = US$1.',
					'The won was allowed to float on December 24, 1997, when an agreement was signed with the International Monetary Fund. Shortly after, the won was devalued by almost half, as part of the 1997 Asian financial crisis.'
				])
			)
		]
	},
	{
		id: 'X-KPA',
		excerpts: [
			en(
				doc('nautilus-dprk-monetary', [
					'North Korea established a central bank and national currency separate from those of South Korea.',
					'A currency exchange and confiscation from 6-12 December 1947 exchanged old Japanese-era currency for North Korean won at rates varying from 1-to-1 to 10-to-1.'
				])
			),
			en(
				wiki(
					'North Korean won',
					"After the division of Korea, North Korea continued using the Korean yen for two years, until the Central Bank of the Democratic People's Republic of Korea was established on 6 December 1947 and the first North Korean won was issued. In February 1959, the second North Korean won was introduced, equal to 100 old won."
				)
			)
		]
	},
	{
		id: 'LVL',
		excerpts: [
			en(
				doc('lv-transition', [
					'The transition to a permanent national currency was gradual, and there were no restrictions on the exchange of the old money for the new. On February 12, 1993, the Republic of Latvia Currency Reform Committee passed a Resolution "On Issuing the 5 Lats Note". This marked the gradual introduction of lats into circulation, with the conversion of 1 lats for 200 Latvian rubles. The first 5 lats notes were put into circulation on March 5, 1993.',
					'The notes of Latvian rubles were still preserved in circulation, but prices, tariffs, and account balances were calculated in lats starting June 28, 1993',
					'Latvian ruble ceased to be legal tender starting October 18'
				])
			),
			en(
				wiki(
					'Latvian lats',
					'The lats was replaced on 1 January 2014 by the euro, at the rate of Ls 0.702804 to €1.'
				)
			)
		]
	},
	{
		id: 'SSP',
		excerpts: [
			en(
				book(
					'imf-south-sudan-2017',
					12,
					'From September 2011 until December 2015, the South Sudanese pound was pegged to the U.S. dollar at 2.96 SSP/$US.'
				)
			),
			en(
				book(
					'imf-south-sudan-2017',
					2,
					'Monetization of the fiscal deficit led to strong money growth, high inflation and precipitous exchange rate depreciation. Since December 2015, the South Sudanese pound has lost more than 95 percent of its value against the U.S. dollar.'
				)
			),
			en(
				wiki('South Sudanese pound', [
					'In February 2021, the Bank of South Sudan issued a SSP 1,000 banknote as part of an effort to combat rising inflation and economic crisis. The maroon banknote features a familiar design of John Garang on the obverse, and an image of two ostriches on the reverse.',
					'At the time of introduction of the South Sudanese pound in 2011, the exchange rate was SSP 2.75 for US$1. As of 20 August 2024, the commercially available exchange rate was SSP 2290.94 for US$1, and the parallel exchange rate was SSP 4850 for US$1.'
				])
			)
		]
	},
	{
		id: 'X-CLS',
		excerpts: [
			en(
				wiki('Chilean peso (1817–1960)', [
					'Although the adoption of the peso to replace the colonial real dates back to 1817, with the beginning of the New Fatherland period, the Spanish currency system continued to be used, in which 8 reales were equal to 1 peso and 16 reales to 1 escudo. In 1835, copper coins denominated in centavos were introduced, but it was not until 1851 that the real and escudo denominations ceased to be issued and new issues in centavos and diezmos (worth 10 centavos) began. The custom of using the old Spanish monetary system persisted in Chile until January 9, 1851, when the decimal system was adopted by law, in which 1 peso was made up of 10 diezmos or 100 centavos.'
				])
			),
			es(
				read(
					'Biblioteca Nacional de Chile, Memoria Chilena, “Ley de Conversión Metálica”',
					'https://www.memoriachilena.gob.cl/602/w3-article-94906.html',
					[
						'Publicada como ley en el Diario Oficial el 11 de febrero de 1895, la conversión se haría al cambio de 18 peniques y desde junio del mismo año, el propio Estado pagaría sus billetes a quienes lo solicitaran en las monedas metálicas establecidas para su valor.',
						'La población los hacía sonar para dar a conocer la noticia y se movía intensamente para procurar tener las monedas. Mayor fue el júbilo cuando aparecieron las primeras monedas de oro, el 1º de junio del mismo año. Habían terminado los 17 años del reinado del papel moneda.'
					]
				)
			),
			en(
				book('conant-1915', 513, [
					'The suspension of specie payments in Chile was decreed in 1865, but was brought to an end on August 31, 1866.'
				])
			),
			en(
				book('subercaseaux-1922', 118, [
					'the law of July 31, 1898, re-established the regime of paper currency'
				])
			),
			en(
				book('conant-1915', 515, [
					'The paper fever once in the blood, the monetary history of Chile for the next ten years was a record of constant new infusions of the drug as the effect of the earlier ones became deadened.'
				])
			),
			en(
				wiki('Chilean peso (1817–1960)', [
					'Beginning in 1932, the value of the peso began to gradually decline, and by the 1940s, inflation began to increase rapidly',
					'In the context of a policy of national economic sanitation and inflationary control undertaken by the government of Jorge Alessandri, between 1960 and 1975 the peso was replaced by the escudo (Eº).'
				])
			),
			en(
				book('bundesbank-metadata', 51, [
					'1 January 1960: Introduction of the Chilean escudo; conversion rate: 1,000 Chilean pesos = 1 Chilean escudo'
				])
			)
		]
	},
	{
		id: 'JOD',
		excerpts: [
			en(
				wiki(
					'Jordanian dinar',
					'Though Jordan became an independent kingdom on 25 May 1946, it continued to use the Palestinian pound for a while. In 1949, it passed the Provisional Act No. 35 of 1949, which established the Jordan Currency Board as the sole authority in the kingdom entitled to issue Jordanian currency, called the Jordanian dinar. The Board was based in London and consisted of a president and four members, and began issuing Jordanian dinars in 1949 and was exchangeable for Palestinian pounds at parity.'
				)
			),
			{
				...en(
					wiki('Jordanian dinar', [
						"After Jordanian rule of the West Bank in April 1950, the dinar replaced the Palestinian pound. On 1 July 1950, the Jordanian dinar became the kingdom's official currency and legal tender. The use of the Palestine pound ceased in the country on 30 September 1950. The Central Bank of Jordan was established in 1959 and took over note production in 1964.",
						'In 1988 and 1989, the dinar depreciated substantially due to mounting foreign debts in the kingdom.'
					])
				),
				follows: true
			},
			en(
				wiki(
					'Jordanian dinar',
					"Since October 23, 1995, the dinar has officially been pegged to the IMF's special drawing rights (SDRs), while in practice it was fixed at 1 U.S. dollar = 0.709 dinar most of the time, which is approximately 1 dinar = 1.41044 dollars. The Central Bank buys U.S. dollars at 0.708 dinar per dollar, and sells U.S. dollars at 0.710 dinar per dollar."
				)
			)
		]
	},
	// Ghana's second cedi, 1967–2007: its article's introduction is about the others.
	{
		id: 'GHC',
		excerpts: [
			en(
				GHANA_BANK(
					'After the overthrow of the CPP government, the military government decided to replace the existing currency, which bore Nkrumah’s portrait, with one without his portrait. The New Cedi (N¢), as it was called, was introduced on 17th February, 1967 to replace the 1965 cedi at a rate of ¢ 1.20=N¢ 1.00. The N¢ notes remained in circulation until March 1973 when it became simply known as the cedi.'
				)
			),
			en(
				book('icwa-bhb-5', 8, [
					'The devaluation of the cedi, together with the decision to reduce the annual budget for military spending',
					'were probably the two acts which sealed the fate of the government. On January 13,1972 the armed forces and the police brought an abrupt end to civilian rule after little more than two years.'
				])
			),
			en(
				read(
					'Tsamenyi, B. M. (1983). Regime Failure and the Political Legitimacy of Governments in Ghana: the Case of the Acheampong Regime, 1972–1979. Thesis, Australian National University, p. 149 (read on the page image)',
					'https://openresearch-repository.anu.edu.au/server/api/core/bitstreams/2dd0fe2c-ed3a-4346-ae8b-58572d4cb3dc/content',
					[
						'what is popularly known in Ghana as kalabule. This is a descriptive term whose essential features consist of hoarding of consumer goods, black marketeering; smuggling and profiteering.',
						'Kalabule did not only mean the taxi-driver charged what he pleased, but also that the gari seller took ¢40 for an ‘American’ tin that should have been sold at ¢10',
						'The exact origin of the word kalabule is controversial. Many people in Ghana think it was coined by Acheampong. Others argue the word was derived from the Hausa expression kar kabuure meaning ‘do not open the lid’.'
					]
				)
			),
			en(
				book('icwa-bhb-5', 10, [
					'the value of the cedi had been declining by 10 percent each month. Inflation had risen by over 100 percent a year and black-market speculation was fueled by the overvalued cedi.'
				])
			),
			en(
				GHANA_BANK(
					'On 9th March, 1979, the Government announced the introduction of new cedi notes to replace the old ones at a discount of 30% for amounts up to ¢5,000 and 50% for amounts in excess of ¢5,000.'
				)
			),
			// A column of 23 March 1979, while the notes were being changed.
			en(
				read(
					'Yeboah-Afari, A. “The truth is out!” (23 March 1979), reprinted in “The shock announcement that revealed the true state of pockets”, Graphic Online (Accra)',
					'https://www.graphic.com.gh/features/native-daughter/the-shock-announcement-that-revealed-the-true-state-of-pockets.html',
					[
						'The cedi-changing announcement of March 9 (1979), has helped us discover that our so-called pals have not simply money, but CASH. To rub salt in our wounds, they have the audacity to ask our help not only in counting their ‘reds’, but also to take them to the bank and change them!',
						'How can the relationship ever be the same again between a woman who it suddenly turns out has ¢50,000 and an unsuspecting husband who thought his wife was just a petty trader, and who has been buying everything for the household, from salt to eye-brow pencil?'
					]
				)
			),
			en(
				wiki('Ghanaian cedi', [
					'A second confiscation took place in 1982, when the ₵50 note (the highest denomination) was demonetized.',
					'many Ghanaians who were hoarding large amounts of cedis feared reprisal if they tried to convert all of it, and so simply burned a lot of their money.',
					"This fear, along with inflation running at about 100% annually, started causing Ghanaians to lose faith in their country's own currency. Some transactions could only then be done in foreign currencies (although that was technically illegal), and other, more routine transactions began to revert to barter."
				])
			),
			en(
				book('bog-ar-2007', 33, [
					'On July 3, 2007, the new currency was put into circulation, with the Governor exchanging a wad of bulky cedi notes for a slim pack of the new Ghana cedi notes at the Bank’s banking hall. At the beginning of the exercise in July 2007, the amount of old currency in circulation was ¢9,150.8 billion.'
				])
			)
		]
	},
	{
		id: 'X-USC',
		excerpts: [
			en(
				read(
					'Phillips, H. (1866). Continental Paper Money: Historical Sketches of American Paper Currency, Second Series. Roxbury, Mass.: W. Elliot Woodward, pp. 70–71, 185–186, 251, 253',
					'https://archive.org/details/continentalpaper00phil',
					[
						'An emblematic device when rightly formed, is said to consist of two parts — a body and a mind, neither of which is intelligible without the aid of the other. The figure is called the body — the motto the mind.',
						'Another has the figure of a beaver gnawing a large tree, with this motto: Perseverando — “By perseverance.” I apprehend the great tree may be intended to represent the enormous power Great Britain has assumed over us'
					]
				)
			),
			en(
				read(
					'Phillips, H. (1866). Continental Paper Money: Historical Sketches of American Paper Currency, Second Series. Roxbury, Mass.: W. Elliot Woodward, pp. 70–71, 185–186, 251, 253',
					'https://archive.org/details/continentalpaper00phil',
					[
						'General Howe abetted and patronized the making and uttering of counterfeit continental bills. In the same newspapers in which all the British official documents and proclamations were published, might be found such advertisements as the following: “Persons going into the other colonies may be supplied with any number of counterfeited congress notes for the price of the paper per ream. They are so nearly and exactly executed that there is no risk in getting them off, it being almost impossible to discover that they are not genuine. This has been proved by bills of a very large amount which have been successfully circulated. Inquire for Q. E. D., at the coffee house, from eleven A. M. to four P. M., during the present month.”'
					]
				)
			),
			en(
				read(
					'Phillips, H. (1866). Continental Paper Money: Historical Sketches of American Paper Currency, Second Series. Roxbury, Mass.: W. Elliot Woodward, pp. 70–71, 185–186, 251, 253',
					'https://archive.org/details/continentalpaper00phil',
					[
						'“The congress is finally bankrupt! Last Saturday a large body of the inhabitants with paper dollars in their hats by way of cockades, paraded the streets of Philadelphia, carrying colors flying, with a dog tarred, and instead of the usual appendage and ornament of feathers, his back was covered with the congress’ paper dollars.',
						'“The annihilation,” says Breck, “was complete. Two hundred millions lost all value and were laid aside. Barber shops were papered, in jest, with the bills; and sailors on returning from their cruise, being paid off in bundles of this worthless money, had suits of clothes made of it, and with characteristic light heartedness turned their loss into a frolic by parading through the streets in decayed finery, which, in its better days, had passed for thousands of dollars.”'
					]
				)
			)
		]
	},
	{
		id: 'X-PHF',
		excerpts: [
			en(
				read(
					'Kemmerer, E. W. (1916). Modern Currency Reforms. New York: Macmillan, p. 249',
					'https://archive.org/details/cu31924013734508',
					[
						'In 1897 the Spanish Government sent to the Philippines six million peso pieces known as Alfonsinos, coined under the same law which governed the five-peseta piece of Spain.',
						'An unknown quantity of Mexican pesos, many of which had been illicitly smuggled into the country.'
					]
				)
			),
			en(
				book('kemmerer-1916', 250, [
					'a considerable number of crudely made coppers known as Igorot coppers, which had been hammered out by the natives from copper obtained from the surface copper deposits which crop out in the northern Luzon provinces of Lepanto, Bontoc, and Nueva Vizcaya.'
				])
			),
			en(
				read(
					'Kemmerer, E. W. (1916). Modern Currency Reforms. New York: Macmillan, p. 253',
					'https://archive.org/details/cu31924013734508',
					[
						'The cheaper coins could not drive out the dearer because there were not enough of them; or, stated differently, the Mexican pesos, because of the monetary demand and of the limitations on the quantity of the circulating media, were worth more in the Philippines than they were outside.'
					]
				)
			)
		]
	},
	{
		id: 'X-TTB',
		excerpts: [
			en(
				book('chalmers-1893', 94, [
					'On 17th August 1798 a committee was appointed, in view of a general circular from home respecting base coins',
					'there is at present in circulation in this Island above 8,000 Johannes, which are not more than sufficient for the internal commerce and convenience of the country.',
					'Apprehensions of immediate loss and inconvenience produce a great unwillingness to adopt the expedients which have been recurred to in other islands, that is by fixing a standard weight and passing the light coin by weight'
				])
			),
			en(
				book('chalmers-1893', 95, [
					"At Tobago the currency is more defective than in any of the Islands. There is a copper coin of the value of a farthing which circulates as a penny, of which (as is natural) the counterfeits are most extensive ; and as an attempt to stop this, they are stamped, and called ' estampees.' There are also gold and silver coins of a similar nature, none of which pass current except at Tobago."
				])
			)
		]
	},
	{
		id: 'X-MYJ',
		excerpts: [
			en(
				book('huff-2020', 110, [
					'In Singapore, although new currency was put in circulation after Japanese scrip was declared worthless, this could not be done instantaneously and for some time many people had no money. Japanese ‘banana money’ could be picked up freely from the gutters. Barter was a partial substitute and cigarettes served as a form of money and ‘could buy almost anything’.'
				])
			),
			en(
				wiki('Japanese government–issued dollar in Malaya and Borneo', [
					'Some locals managed to escape poverty because they had hidden Straits dollars and Malayan dollars, the currencies in use before the Japanese invaded. Those with hidden stashes of the old dollars were able to use them the moment the British resumed control of Singapore and surrounding colonies, when they became valid again.'
				])
			)
		]
	},
	{
		id: 'X-XOP',
		excerpts: [
			en(
				read(
					'Australian War Memorial, three notes kept by an Australian captain (“JIM” is Japanese invasion money; the app also lists the British Solomon and Gilbert Islands)',
					'https://www.awm.gov.au/collection/C1241119',
					[
						'JIM shilling and pound notes were issued by the Japanese Government for use in Australian mandated territories following the Japanese sweep through South East Asia during World War Two. The currencies were designed to approximate contemporary Australian monetary units, thus undermining existing financial structures and consolidating Japanese influence.'
					]
				)
			),
			en(
				wiki('Japanese government–issued Oceanian pound', [
					'Common among most issues of Japanese invasion money, the Oceania notes denote the issuer as "The Japanese Government" rather than the name of the region they were intended for. This is due to many of these notes having been printed ahead of time and intended to circulate in more than one country in a given region'
				])
			),
			en(
				read(
					'Robinson, N. K. (1981). Villagers at War: Some Papua New Guinean Experiences in World War II. Canberra: Australian National University, pp. 139 and 161',
					'https://openresearch-repository.anu.edu.au/handle/1885/132687',
					[
						'There was no store where villagers could spend this money so they had a lot of cash when the Japanese had left the area.',
						'Americans liked Japanese money so villagers readily exchanged their notes for cigarettes.'
					]
				)
			)
		]
	},
	{
		id: 'X-COB',
		excerpts: [
			en(
				wiki('Colombian peso', [
					'In 1871, Colombia adopted the gold standard, pegging the peso to the French franc at a rate of 1 peso = 5 francs. This peg only lasted until 1886, when convertibility was suspended.',
					'the exchange rate between specie and paper money was fixed at 100 peso moneda corriente = 1 coinage peso. Between 1907 and 1914, coins were issued denominated in "peso p/m", equal to paper pesos.'
				])
			),
			en(
				read(
					'Millican, A. (1891). Travels and Adventures of an Orchid Hunter. London: Cassell, pp. 45–46 (read on the page image)',
					'https://archive.org/details/travelsadventure00mill',
					[
						'I have sold English sovereigns at the rate of 125 per cent. premium; or for 100 dollars of English gold I have received 225 dollar-notes.',
						'the dollar note may be divided into ten parts, each small note being called one real, worth about twopence-halfpenny in English money.',
						'These, with several nickel coins of small value, make the whole system very intricate and very confusing.'
					]
				)
			),
			en(
				wiki('Colombian peso', [
					'1,000 peso notes were introduced in 1895 and 500 peso notes in 1900. In 1904, the Treasury took over paper money production, issuing 1, 2, 5, 10, 25, 50 and 100 peso notes'
				])
			),
			es(
				book(
					'sanchez-1994',
					29,
					'Desde octubre de 1899 hasta el final de la guerra, en noviembre de 1902, el stock de papel moneda se multiplicó por 9,9, lo cual es equivalente con una tasa anual de crecimiento de 110%.'
				)
			),
			es(
				book('sanchez-1994', 31, [
					'En 1902 y 1903, cuando la guerra terminó, la inflación seguía siendo alta',
					'Para ese momento, los precios se habían multiplicado por 40 con respecto a los de 1899'
				])
			)
		]
	},
	{
		id: 'X-CWG',
		excerpts: [
			nl(
				read(
					'Teenstra, M. D. (1836). De Nederlandsche West-Indische eilanden, vol. 1, pp. 205–206 (read on the page images)',
					'https://archive.org/details/bub_gb_GOU0AAAAIAAJ',
					[
						'Sedert den aanvang van het jaar 1827, is, volgens koninklijk besluit van 10 Mei 1826, het Nedelandsch muntstelsel op Curaçao ingevoerd geworden, zoodat tegenwoordig de gulden de standpenning is; echter rekent men nog veelal naar de oude muntspeciën. Ook zijn de gekapte daalders of driekantjes nog in wezen'
					]
				)
			),
			nl(
				read(
					'van Dissel, S. (1857). Curaçao: Herinneringen en schetsen. Leiden: Sythoff, p. 113',
					'https://archive.org/details/curaaoherinneri00dissgoog',
					[
						'Geen huis bijna treedt men binnen, en dat zelfs niet het armoedigste, of men ziet de gezamenlijke bewoonsters doch ook de bewoners, hoedjes maken, van eene zekere soort van buigzaam stroo',
						'Daarmede wordt menige gulden gewonnen, en indien deze tak van nijverheid onder de geringe klasse niet bestond, zou er nog meer gebrek geleden worden dan thans.'
					]
				)
			),
			en(
				wiki('Netherlands Antillean guilder', [
					'The Dutch guilder was reintroduced in 1828, and some 1 guilder coins were cut into quarters and stamped with a "C" in 1838 to produce 1⁄4-guilder coins.',
					'In 1900 and 1901, silver 1⁄10 and 1⁄4-guilder coins were introduced, which circulated alongside Dutch coins.'
				])
			)
		]
	},
	{
		id: 'X-AMR',
		excerpts: [
			en(
				wiki('Armenian ruble', [
					'Provisional cheques were issued by the First Republic of Armenia in denominations of 5, 10, 25, 50, 100, 250, 500, 1,000, 5,000, and 10,000 rubles. Most were quite crudely printed with mostly Russian text. However, three actual banknotes in denominations of 50, 100 and 250 rubles were printed in the UK by Waterlow and Sons Ltd. The notes were designed by artists Arshak Fetvadjian and Hakob Kojoyan.'
				])
			),
			en(
				read(
					'Central Bank of Armenia, “Armenian Notes and Coins”',
					'https://www.cba.am/en/SitePages/acharmeniannotescoins.aspx',
					[
						'“The Government covered growing public expenditures by issuing banknotes, the printing machine was functioning smoothly and quickly, printing 600-800 million rubles monthly.',
						'Food prices grew at an abnormal rate”, Prime Minister Simon Vratsyan wrote.',
						'Whereas in the summer of 1919 the gold chervonets of Russian Empire (10 rubles) was estimated to amount to 900 rubles in checks, the next summer it was already worth 200000 rubles.'
					]
				)
			)
		]
	},
	{
		id: 'X-GEA',
		excerpts: [
			en(
				book('arnold-1937', 144, [
					'Armenia, Georgia, and Azerbaijan in Transcaucasia',
					'used no Russian paper money, but printed their own. In Tiflis, however, it was the Turkish lira and the prerevolutionary Russian gold coins that were most important.'
				])
			),
			en(
				read(
					'Buxton, H. (1926). Trans-Caucasia. London: Faith Press, pp. 38 and 43',
					'https://archive.org/details/transcaucasia00buxtuoft',
					[
						'The Georgian exchange was 800,000 roubles to the pound sterling (in December, 1921), but it rapidly went from bad to worse during the winter months.',
						'The windows of our rooms looked out on the most active street of the city. There being no “Stock Exchange” officially recognised or allowed, this street was daily used as such by a large crowd of people.',
						'the authorities used now and then suddenly to surround the square with troops and drag everybody off to the Tcheka buildings in order to search their pockets.'
					]
				)
			)
		]
	},
	{
		id: 'MXV',
		excerpts: [
			es(
				read(
					'Castro Márquez, M. B. and Sánchez García, L. (1996). Evaluación de las unidades de inversión en la industria inmobiliaria mexicana (thesis). Mexico City: UNAM, p. 28',
					'https://ru.dgb.unam.mx/bitstream/20.500.14330/TES01000236721/3/0236721.pdf',
					[
						'Las UDI no han logrado obtener la confianza de los deudores de la banca. Cuando se puso en marcha el proyecto en el mes de abril la falta de conocimientos de los empleados bancarios y empresarios sobre la forma en que operan, contribuyó a aumentar la duda sobre su eficiencia',
						'En un principio cuando se visitaba un banco para pedir información sobre estos instrumentos, lo único que los empleados podían proporcionar eran folletos porque desconocían como funcionaban.',
						'En general un gran número de deudores opinan que las UDI solo difieren el problema de cartera vencida del corto al largo plazo.'
					]
				)
			)
		]
	},
	{
		id: 'ECV',
		excerpts: [
			es(
				read(
					'Arroba Gómez, R. (1996). El derecho a la vivienda, un problema nacional (thesis). Quito: Universidad Andina Simón Bolívar, pp. 68, 70 and 73 (read on the page images)',
					'https://repositorio.uasb.edu.ec/bitstream/10644/2694/1/T0032-MDE-Arroba-El%20derecho.pdf',
					[
						'En tanto que, el sector privado, contraía obligaciones de diversa naturaleza, especialmente vinculadas con los contratos de compraventa de vehículos y arrendamiento de bienes inmuebles, tomando como parámetro el dólar de USA o el salario mínimo vital. En mayo de 1993, la cotización de la UVC, fue fijada en diez mil sucres y dos años más tarde (mayo de 1995) se había incrementado en 60.36%, esto es, se cotizaba a S/. 16.036',
						'la UVC tuvo mayor acogida durante el primer año debido a la existencia de un stock de viviendas que no habían sido vendidas por el sector privado por la falta de fórmulas de financiamiento a largo plazo, por lo que miles de interesados se acogieron al sistema de compra en UVC en operaciones que alcanzaron 50 mil millones de sucres. A partir del segundo año, las operaciones disminuyeron, porque la gente colocaba su dinero en ahorro convencional o pólizas de acumulación porque los bancos pagaban tasas de interés atractivas',
						'la "ilusión monetaria" en que el ahorrista tiene la impresión que una póliza de acumulación al 40% es más atractiva, que aquella que un papel paga apenas el 8%, sin diferenciar que en el primer caso es tasa nominal y en el segundo la tasa real (por encima de la inflación)'
					]
				)
			)
		]
	},
	{
		id: 'X-IDJ',
		excerpts: [
			en(
				book('huff-2020', 87, [
					'Scrip, literally campaign money given to Japan’s invading forces, was legal tender only in the occupied territory for which it was issued.',
					'With ‘appropriate’ pictures – banana plants for Malaya and Indonesia, pagodas for Burma – scrip looked markedly different from pre-war notes.',
					'Japan’s occupation currencies attracted derisive names: ‘banana money’ in Malaya and Indonesia'
				])
			)
		]
	},
	{
		id: 'X-AMS',
		excerpts: [
			en(
				wiki('Armenian ruble', [
					'The Armenian SSR issued denominations between 5,000, 10,000, 25,000, 100,000, 500,000, 1,000,000, and 5,000,000 rubles. These notes bore Armenian and Russian texts together with communist slogans in various languages on the reverses.'
				])
			),
			en(
				read(
					'Elliott, M. E. (1924). Beginning Again at Ararat. New York: Revell, p. 284',
					'https://archive.org/details/beginningagainat001962mbp',
					[
						'There are villages among the crags of Zangazour, I am told, where, to this day, the guests sing at marriage feasts, while the musicians are playing and Soviet paper roubles are showered on the heads of the dancers, the old song: A shower of gold fell on the marriage of Ardashes, And pearls rained down on the wedding of Satinig.'
					]
				)
			)
		]
	},
	{
		id: 'GBP',
		excerpts: [
			en(
				read(
					'The Anglo-Saxon Chronicle, year 1124, translated by J. Ingram (Project Gutenberg)',
					'https://www.gutenberg.org/ebooks/657',
					[
						'between Christmas and Candlemas men sold the acre-seed of wheat, that is two seedlips, for six shillings',
						'That was because that corn was scarce; and the penny was so adulterated, that a man who had a pound at a market could not exchange twelve pence thereof for anything.'
					]
				)
			),
			en(
				read(
					'Macaulay, T. B. (1855). The History of England from the Accession of James II, vol. IV, ch. 21 (Project Gutenberg)',
					'https://www.gutenberg.org/ebooks/2613',
					[
						'Fresh waggon loads of choice money still came forth from the mill; and still they vanished as fast as they appeared. Great masses were melted down; great masses exported; great masses hoarded; but scarcely one new piece was to be found in the till of a shop, or in the leathern bag which the farmer carried home from the cattle fair.',
						'At every session that was held at the Old Bailey terrible examples were made. Hurdles, with four, five, six wretches convicted of counterfeiting or mutilating the money of the realm, were dragged month after month up Holborn Hill. On one morning seven men were hanged and a woman burned for clipping; But all was vain.',
						'An honest Quaker, who lived in one of these districts, recorded, in some notes which are still extant, the amazement with which, when he travelled southward, shopkeepers and innkeepers stared at the broad and heavy halfcrowns with which he paid his way. They asked whence he came, and where such money was to be found.'
					]
				)
			),
			en(
				wiki('Pound sterling', [
					'Historically almost every British coin had a widely recognised nickname, such as "tanner" for the sixpence and "bob" for the shilling. Since decimalisation these have mostly fallen out of use except as parts of proverbs.'
				])
			)
		]
	},
	{
		id: 'X-SUB',
		excerpts: [
			en(
				wiki('Soviet ruble', [
					'The Soviet currency had its own name in all the languages of the Soviet Union, often different from its Russian designation. All banknotes had the currency name and their nominal printed in the languages of every Soviet Republic.'
				])
			)
		]
	},
	{
		id: 'X-SUL',
		excerpts: [
			en(
				wiki('Soviet ruble', [
					'Following World War II, the Soviet government implemented a confiscatory redenomination of its currency (decreed on December 14, 1947) to reduce the amount of money in circulation. The main purpose of this change was to prevent peasants who had accumulated cash by selling food at wartime prices from using this to buy consumer goods as the postwar recovery took hold. Old rubles were revalued at one tenth of their face value.'
				])
			)
		]
	},
	{
		id: 'VND',
		excerpts: [
			{
				lang: 'vi',
				cite: read(
					'Hà Minh Thảo, “Ba lần đổi tiền”, Radio Free Asia, 24 April 2015 (the author worked for a private firm at the time)',
					'https://www.rfa.org/vietnamese/SpecialTopic/40years-april30/change-money-haminhthao-04242015124546.html',
					[
						'Ngày 12-9-1985, báo Tuổi Trẻ đăng tại trang nhất: ‘Bẻ gãy thủ đoạn tung tin đổi tiền của gian thương’và đã viết: ‘Với sự tăng cường hiệu lực của bộ máy chuyên chính vô sản mọi hậu quả tin đồn phải được thanh toán triệt để’. Thế rồi, sáng 14.09.1985, hệ thống loa phóng thanh đường phố loan tin Đổi Tiền.'
					]
				)
			},
			en(
				wiki('Vietnamese đồng', [
					'On 14 September 1985, the dong was revalued again, with one new dong worth 10 old dong. At that time, Vietnamese economists believed that revaluing the currency would increase its value, but it turned out to have the opposite effect: savings of many people were wiped out, the currency experienced unprecedentedly heavy inflation that peaked at 700% in September 1986 and prices skyrocketed.'
				])
			),
			en(
				wiki('Vietnamese đồng', [
					'The State Bank of Vietnam resumed issuing coins on 17 December 2003.',
					'Prior to its reintroduction, Vietnamese consumers had to exchange banknotes for tokens with a clerk before purchasing goods from vending machines.'
				])
			)
		]
	},
	{
		id: 'X-CNW',
		excerpts: [
			en(
				book('peng-1994', 233, [
					'Lu Bao had no particular point to make on monetary theory, but was merely displaying his disgust at the power of money.'
				])
			),
			en(
				book('peng-1994', 234, [
					'If you lose it, you are poor and weak. If you gain it, you are prosperous and strong. Without wings, it flies. Without legs, it walks. It displays a solemn countenance. It unloosens a mouth hard to open. Those with more money are placed in front; those with less money stand behind.',
					'there is no distance it does not go, no gorge into which it does not penetrate.'
				])
			),
			en(
				read(
					'Smith, A. H. (1899). Village Life in China. New York: Fleming H. Revell, pp. 181–182',
					'https://archive.org/details/villagelifeinchi00smit',
					[
						'In some places while the rate of “a share” for a funeral is 250 cash, that for a wedding is just double. This is because the food at a funeral is “plain” (su), while that for the wedding is of meat (hun) and much more expensive.',
						'In some places it is well understood that though each guest contributes “a share” of 250 cash, it will take five “shares” to make 1,000, since every “hundred cash” is in reality only eighty.'
					]
				)
			)
		]
	},
	{
		id: 'X-DEO',
		excerpts: [
			{
				lang: 'gmh',
				cite: read(
					'Der Sachsenspiegel, edited by J. Weiske (1840), Leipzig, pp. 78–79: book II, article 26, in Middle High German (a law book of the early 13th century: pennies are to be renewed when new lords come, and may still be paid out for fourteen nights after they are forbidden)',
					'https://archive.org/details/dersachsenspieg03weisgoog',
					[
						'Phenninge sal man vernuwen, als nuwe herren komen.',
						'Phenninge sal der munzcer halden phundic und ebene swer und gliche wiz.',
						'Nieman muz ouch phenninge slan anderen phenningen glich, sie en habn sunderlich bescheidunge.',
						'Swenne man die phenninge verbutet, uber virzcen nacht dar nah muz man mit den phenningen gelden und phant losen.'
					]
				)
			},
			de(
				read(
					'Luschin von Ebengreuth, A. (1904). Allgemeine Münzkunde und Geldgeschichte des Mittelalters und der neueren Zeit. München: R. Oldenbourg, pp. 173 and 221',
					'https://archive.org/details/bub_gb_-DWGAAAAMAAJ',
					[
						'der oftmalige Wechsel des Münzbildes, der mit der in manchen Münzstätten jährlich oder selbst in kürzeren Zwischenräumen vorgenommenen Münzverrufung zusammenhing und an die Erfindungsgabe der Eisenschneider die Anforderung stellte, für die neue Münze ein von dem früheren augenfällig unterschiedenes Gepräge herzustellen.',
						'Wurden z. B. wie in der Mark Brandenburg seit dem Anfange des 14. Jahrh. zu Jakobi für 16 alte Pfennige 12 neue ausgegeben, so war deren Wert bis Michaelis, also in einem Vierteljahr, auch um den vierten Teil der Jakobi künftigen Jahrs zu gewärtigenden Einbuße gesunken'
					]
				)
			)
		]
	},
	{
		id: 'GNS',
		excerpts: [
			fr(
				book(
					'gn-bcrg-revue-2022',
					14,
					'Le syli est la monnaie mise en circulation dans le cadre de la 3ème réforme monétaire du 02 octobre 1972. L’échange se fait dans la parité 1 syli contre 10 FG.'
				)
			),
			fr(
				book('gn-bcrg-revue-2022', 14, [
					'la 2ème famille du syli est mise en circulation du 16 au 19 avril 1981.',
					'Le but recherché est de dégonfler la circulation fiduciaire dans le public et de conforter les encaisses bancaires.'
				])
			),
			fr(
				book('gn-bcrg-revue-2022', 15, [
					'Une réforme monétaire d’envergure débute le 1er janvier 1986',
					'le nouveau franc guinéen (GNF) remplace le syli sur la base de 1 syli = 1 GNF.',
					'La monnaie guinéenne est dévaluée de 92%.'
				])
			)
		]
	},
	{
		id: 'X-NYC',
		excerpts: [
			en(
				doc('hickcox-1866', [
					'as funds were needed immediately, another act',
					'enforcing the currency of bills of credit to the amount of £5,000. This was the first paper currency act passed in New York.'
				])
			),
			en(
				doc('hickcox-1866', [
					'an act which the assembly had recently passed',
					'This act provided that Spanish pieces should not pass at less than eight shillings per oz., troy'
				])
			),
			en(
				doc('hickcox-1866', [
					'The money imported from the West Indies was not sufficient however to preserve a specie currency',
					'It seldom remained here long, so that the currency consisted wholly of paper bills and a few Lyon dollars.'
				])
			),
			en(
				doc('hickcox-1866', [
					'The whole amount issued in New York from 1709 to the last issue in 1786 was not large',
					'special and repeated methods of taxation adopted for its extinction were as successfully carried out as the resources of the country would allow.'
				])
			),
			FUNDING_ACT
		]
	},
	{
		id: 'EGP',
		excerpts: [
			en(
				wiki(
					'Egyptian pound',
					'In 1885, Egypt went into a purely gold standard, and the Egyptian pound unit, known as the gineih, was introduced at E£1 = 7.4375 grams of fine gold. This unit was chosen on the basis of the gold content in the British gold sovereign and maintaining the exchange value of 97.5 piastres to the pound sterling, and it replaced the Egyptian piastre (qersh) as the chief unit of currency.'
				)
			),
			en(
				wiki(
					'Egyptian pound',
					'This exchange value of 97.5 piastres to the pound sterling continued until the early 1960s when Egypt devalued slightly and switched to a peg to the United States dollar, at a rate of E£1 = US$2.3.'
				)
			),
			{
				...en(
					wiki(
						'Egyptian pound',
						'Like many countries in the Middle East, Egypt has attempted to maintain a peg with the US dollar. Between 2018 and 2021 the peg was targeted at US$1 to E£16. In 2022 the Egyptian pound fell 40% against the dollar.'
					)
				),
				follows: true
			},
			en(
				book(
					'imf-egypt-2024',
					7,
					'When exchange rate unification began on March 6, the official exchange rate of the Egyptian pound against the U.S. dollar depreciated by 38 percent, closing the spread to the parallel market rate.'
				)
			)
		]
	},
	{
		id: 'X-EGQ',
		excerpts: [
			en(
				book('pamuk-2000', 177, [
					'Against the Austrian (Maria Theresa) thaler, a stable silver coin, the para lost more than 80 percent of its value between 1798 and 1834',
					'Egypt adopted the bimetallic standard in 1834, ten years ahead of the Ottomans in Istanbul.'
				])
			),
			en(
				wiki(
					'Egyptian pound',
					'under Muhammad Ali, Egypt started to issue its own coinage, and in 1834, by which time Egypt was now nominally independent from Ottoman rule, a decree was issued, adopting an exclusively Egyptian monetary system whereby Egypt went into a silver and gold bimetallic standard based on the Maria Theresa thaler rated at 20 piastres.'
				)
			),
			en(
				wiki('Egyptian pound', [
					'in 1844, the Ottoman piastre was devalued in conjunction with the creation of a new Ottoman lira unit, and Egypt did not follow suit. Hence the Egyptian and Turkish units split from each other in value, with the Egyptian unit continuing its exchange value of 97.5 piastres to the pound sterling.',
					'the Egyptian pound unit, known as the gineih, was introduced at E£1 = 7.4375 grams of fine gold.',
					'it replaced the Egyptian piastre (qersh) as the chief unit of currency.'
				])
			)
		]
	},
	{
		id: 'TRL',
		excerpts: [
			en(
				doc('schuler-asia-2005', [
					'The Ottoman pound (lira) was renamed the Turkish lira when the Republic of Turkey was proclaimed. The first notes to say "lira" in Roman letters were not issued until 1937.'
				])
			),
			en(
				wiki(
					'Turkish lira',
					'After periods of the lira pegged to sterling and the franc, a peg of TL 2.8 = US$1 was adopted in 1946 and maintained until 1960, when the currency was devalued to TL 9 = US$1. From 1970, a series of hard, then soft pegs to the dollar operated as the value of the Turkish lira began to fall.'
				)
			),
			en(
				wiki(
					'Turkish lira',
					"The Guinness Book of Records ranked the Turkish lira as the world's least valuable currency in 1995 and 1996, and again from 1999 to 2004. The lira's value had fallen so far that one original gold lira coin could be sold for TL 154,400,000 before the 2005 revaluation."
				)
			),
			en(
				wiki(
					'Turkish lira',
					'On 28 January 2004, the Grand National Assembly of Turkey passed a law that allowed for redenomination by the removal of six zeros from the Turkish lira, and the creation of a new currency.'
				)
			),
			en(
				book('bundesbank-metadata', 249, [
					'1 January 2005: Introduction of the New Turkish lira (TRY); conversion rate: 1,000,000 Turkish lira = 1 New Turkish lira'
				])
			)
		]
	},
	{
		id: 'TRY',
		excerpts: [
			tr(
				book('tr-5083-2004', 1, [
					'Türkiye Cumhuriyeti Devletinin para birimi Yeni Türk Lirasıdır.',
					'birmilyon Türk Lirası (1.000.000 TL) eşittir bir Yeni Türk Lirası'
				])
			),
			en(
				wiki('Turkish lira', [
					'On 28 January 2004, the Grand National Assembly of Turkey passed a law that allowed for redenomination by the removal of six zeros from the Turkish lira, and the creation of a new currency. It was introduced on 1 January 2005, replacing the previous Turkish lira (which remained valid in circulation until the end of 2005) at a rate of YTL 1 (ISO 4217 code "TRY") = TL 1,000,000 in old lira (ISO 4217 code "TRL").',
					'Starting in January 2009, the "new" marking was removed from the second Turkish lira, its official name becoming just "Turkish lira" again, abbreviated "TL".'
				])
			),
			en(
				wiki('Turkish lira', [
					"In 2018, the lira's exchange rate deteriorated rapidly, reaching ₺4.5 per US dollar by mid-May and ₺4.9 a week later.",
					'The official inflation rate of the Lira through 2022 reached 83%',
					'In 2023, Erdoğan began to follow orthodox banking methods.'
				])
			)
		]
	},
	{
		id: 'BND',
		excerpts: [
			en(
				doc('schuler-asia-2005', [
					'Brunei joined the currency board that issued the Malayan dollar.',
					'Brunei uses the Singapore dollar as its anchor currency, and Brunei and Singapore have a currency interchangeability agreement. The Brunei dollar was a decimal currency from the start.'
				])
			),
			en(
				wiki(
					'Brunei–Singapore Currency Interchangeability Agreement',
					'Malaysia later invited Brunei to accept its currency, which was rejected.'
				)
			),
			{
				...en(
					wiki(
						'Brunei–Singapore Currency Interchangeability Agreement',
						'On 12 June 1967, the three countries, Brunei, Malaysia, and Singapore came to agreement of the Currency Interchangeability Agreement, which Brunei and Singapore agreed upon establishing their own currency boards and issue their own currencies, effectively abolishing the Board of Commissioners of Currency of Malaya and British Borneo. A system of free interchangeability of their respective currencies was also agreed upon, which the banks in each country were obliged to accept, at par and without charge, the notes and coins of the other countries.'
					)
				),
				follows: true
			},
			en(
				wiki('Brunei–Singapore Currency Interchangeability Agreement', [
					'On 8 May 1973, the free interchangeability arrangement between Malaysia and Singapore was terminated by Malaysia unilaterally',
					'Brunei later decided to continue with the arrangement with Singapore and terminate its arrangement with Malaysia.'
				])
			)
		]
	},
	{
		id: 'MGA',
		excerpts: [
			en(
				wiki(
					'Malagasy ariary',
					'The ariary was introduced in 1961. It was equal to 5 Malagasy francs. Coins and banknotes were issued denominated in both francs and ariary, with the sub-unit of the ariary, the iraimbilanja, worth 1⁄5 of an ariary and therefore equal to the franc. The ariary replaced the franc as the official currency of Madagascar on 1 January 2005.'
				)
			),
			fr(
				doc('aacb-madagascar', [
					'Depuis le 31 juillet 2003, l’unité monétaire malgache est devenue l’ARIARY (Ariary = 5 Francs malgaches), ayant pour code ISO le sigle MGA',
					'Après une période transitoire durant laquelle tous les prix devaient être libellés dans les deux unités monétaires (ARIARY et Fmg), le basculement définitif vers l’Ariary fut opéré le 1er Janvier 2005',
					'cette unité monétaire était en fait déjà couramment utilisée depuis fort longtemps par une grande partie de la population, surtout dans les zones rurales.'
				])
			)
		]
	},
	{
		id: 'LSL',
		excerpts: [
			en(
				book(
					'imf-areaer-1981',
					11,
					'Lesotho began issuing a national currency, the maloti, in January 1980. The maloti is pegged at par to the South African rand, which continues to be legal tender.'
				)
			),
			en(
				book(
					'imf-areaer-1986',
					15,
					'In conjunction with the measures taken by South Africa, the authorities of Lesotho reintroduced the dual exchange rate ("financial rand") system that had been discontinued in February 1983. The Central Bank of Lesotho noted that the loti continues to be equal in value to the South African rand.'
				)
			)
		]
	},
	{
		id: 'MTL',
		excerpts: [
			en(
				wiki(
					'Maltese lira',
					'Although exclusively using British coins at that time, Malta did not decimalise with the UK in 1971. Instead, decimalisation occurred a year later, on the "pound and mil" system, dividing the pound into 1,000 mils and 100 cents. The Maltese name "lira" and the English name "pound" were used concurrently on banknotes until 1986, when "lira" became the official name of the currency in both languages.'
				)
			),
			en(
				wiki(
					'Maltese lira',
					'Although the Maltese pound was initially equal to its sterling counterpart, this parity did not survive long after the floating of sterling on 22 June 1972.'
				)
			),
			en(
				book('bundesbank-metadata', 158, [
					'1 January 1983: Change of currency name from the Maltese pound (MTP) to the Maltese lira (MTL) 1 January 2008: Introduction of the euro; conversion rate: 0.429300 Maltese lira = 1 euro'
				])
			)
		]
	},
	{
		id: 'AFA',
		excerpts: [
			en(
				wiki('Afghan afghani', [
					'The original afghani (ISO 4217 code: AFA) was introduced in 1923 during the era of King Amanullah Khan, replacing the Afghan rupee that was used since 1891.',
					'The afghani initially contained 9 grams of silver.'
				])
			),
			en(
				doc('schuler-asia-2005', [
					'The decimalized Afghan afghani replaced the Kabuli rupee at 1 afghani = 1.10 Kabuli rupees. As time passed, the government debased the coinage.',
					'The afghani has never had a sustained period of exchange rate stability since its introduction.'
				])
			),
			en(
				wiki('Afghan afghani', [
					'The afghani traded at Afs. 67 to one US dollar in 1973. After the start of a civil war in 1992, the same US dollar bought Afs. 16,000.',
					'different warlords and factions, foreign powers and forgers each made their own afghani banknotes to support themselves financially, with no regard to standardization or honoring serial numbers.'
				])
			),
			en(
				wiki(
					'Afghan afghani',
					'Around seven different versions of the currency were in circulation by that time.'
				)
			)
		]
	},
	{
		id: 'AFN',
		excerpts: [
			en(
				book('bundesbank-metadata', 2, [
					'7 October 2002: Introduction of the new afghani (AFN); conversion rate: 1,000 afghani (old) = 1 afghani (new)'
				])
			),
			en(
				wiki(
					'Afghan afghani',
					'It replaced the previous afghani at two distinct rates: issues of the government of former President Rabbani (de jure 1992–2001) were replaced at a rate of 1,000 to the new afghani, while the issues of Dostum (1992–1997 in northern Afghanistan) were replaced at a rate of 2,000 to the new afghani. It was created in an effort to stabilize the economy and stop the rapid inflation.'
				)
			),
			{
				...en(
					wiki('Afghan afghani', [
						'The new currency was announced by President Karzai on 4 September 2002, and introduced to the market on October 8, 2002. This monetary reform was well received by the public as it was a sign of security and stability',
						'It was the first time in many years that a sole currency was under the control of the central bank instead of warlords.',
						'The new afghani was valued at Afs. 43 to one US dollar.'
					])
				),
				follows: true
			}
		]
	},
	{
		id: 'ETB',
		excerpts: [
			en(
				book(
					'mauri-ethiopia-2008',
					6,
					'With the above mentioned law of 29th May 1945, which contextually repealed the previous Legal Tender Proclamation n. 32 of 1942, an Ethiopian monetary system was established on the decimal system and based on a currency denominated “the Ethiopian dollar” which was nominally in gold.'
				)
			),
			en(
				wiki(
					'Ethiopian birr',
					'It was pegged to the U.S. dollar at a central rate of 1 birr = US$0.4025, or 2.48447 birr = US$1.'
				)
			),
			en(
				wiki('Ethiopian birr', [
					'The name Ethiopian dollar was used in the English text on the banknotes.',
					'Birr became the official name, used in all languages, in 1976. On 1 October 1992, the Transitional Government of Ethiopia devalued the birr from 2.07 to 5 per U.S. dollar as part of a reform away from the socialist system of the previous government.'
				])
			),
			en(
				wiki('Ethiopian birr', [
					'In 2024, Ethiopia undertook reforms, including the liberalization of its foreign exchange market, leading to the floating of the Ethiopian Birr.',
					'The Ethiopian Birr experienced a substantial decline, falling 63% against the US dollar within a week of floating.'
				])
			)
		]
	},
	{
		id: 'ILR',
		excerpts: [
			en(
				doc(
					'boi-new-sheqel',
					'On September 4, 1985 the new sheqel, equal to 1,000 old sheqalim, became the currency of Israel.'
				)
			)
		]
	},
	{
		id: 'ILS',
		excerpts: [
			en(
				doc(
					'boi-new-sheqel',
					'On September 4, 1985 the new sheqel, equal to 1,000 old sheqalim, became the currency of Israel. The dropping of three zeros from the old sheqel denominations was intended to simplify money calculations and to facilitate cash payments and financial recording. The name "sheqel" was retained so as not to deviate from the original intention of the legislator as embodied in the Sheqel Currency Law, 5729-1969, viz., to preserve the ancient name of Israel\'s coinage.'
				)
			),
			en(
				wiki(
					'Israeli new shekel',
					'Both it and its predecessor, the Israeli pound, experienced frequent devaluations against foreign currencies during the 1960s and 1970s. This trend culminated in the old shekel experiencing hyperinflation in the early 1980s. After inflation was contained as a result of the 1985 Economic Stabilization Plan, the new shekel was introduced'
				)
			),
			en(
				wiki(
					'Israeli new shekel',
					'Since 1 January 2003, the new shekel has been a freely convertible currency.'
				)
			)
		]
	},
	{
		id: 'PTE',
		excerpts: [
			pt(
				book('pt-dg-122-1911', 2185, [
					'a unidade monetaria é o escudo de ouro',
					'de 1$000 réis, ouro, por um escudo'
				])
			),
			en(
				wiki('Portuguese escudo', [
					'The escudo (gold) was again introduced on 22 May 1911, after the 1910 Republican revolution, to replace the real at the rate of 1,000 réis to 1 escudo.',
					'After 1914, the value of the escudo fell, being fixed in 1928 at 108.25 to £1 sterling.'
				])
			),
			en(
				wiki(
					'Portuguese escudo',
					'During World War II, escudos were heavily sought after by Nazi Germany, through Swiss banks, as foreign currency to make purchases to Portugal and other neutral nations.'
				)
			),
			{
				...en(
					wiki(
						'Portuguese escudo',
						'Inflation throughout the 20th century made centavos essentially worthless by its end, with fractional value coins with values such as 50 centavos and 2+1⁄2 eventually withdrawn from circulation in the 1990s. With the entry of Portugal in the Eurozone, the conversion rate to the euro was set at 200.482 = €1.'
					)
				),
				follows: true
			}
		]
	},
	{
		id: 'STD',
		excerpts: [
			en(
				book(
					'bundesbank-metadata',
					211,
					'7 September 1977: Introduction of the dobra (STD); conversion rate: 1 Sao-Tome-and-Principe-escudo = 1 dobra'
				)
			),
			en(
				book(
					'imf-areaer-1988',
					422,
					'July 22. The exchange rate of the dobra was adjusted from Db 45.25 = SDR 1 to Db 100 = SDR 1, representing a devaluation of 54.75 percent in terms of the SDR. The pegging to the SDR was terminated and the dobra was pegged to a basket of currencies representing nine major trading partners.'
				)
			),
			en(
				wiki('São Tomé and Príncipe dobra', [
					'In July 2009, the government of São Tomé and Príncipe signed a loan deal with Portugal, its one-time colonial mother country. The agreement was intended to tie the dobra to the euro.',
					"On 25 August 2017, the Central Bank of São Tomé and Príncipe (Banco Central de São Tomé e Príncipe) announced a redenomination of the dobra, in commemoration of the Central Bank's 25th anniversary, with 1 new dobra equal to 1,000 of the previous dobras."
				])
			)
		]
	},
	{
		id: 'X-ZAP',
		excerpts: [
			en(
				wiki('South African pound', [
					'In 1920, the Treasury issued gold certificate notes. The following year, the South African Reserve Bank was established as the sole note issuing authority. Coins were issued from 1923. The South African pound remained equal to sterling throughout its existence, except for a short period following the abandonment of the gold standard in the United Kingdom in 1931.',
					'By 1933, Hertzog abandoned the gold standard and the South African pound returned to parity with sterling.'
				])
			),
			en(
				doc('sarb-history', [
					'South Africa abandoned the gold standard in 1932, choosing to link the value of the local currency to the pound sterling as the new monetary policy framework. South Africa introduced the rand on 14 February 1961'
				])
			)
		]
	},
	{
		id: 'XPF',
		excerpts: [
			fr(
				book('fr-ieom-cfp-2014', 16, [
					'le franc des Colonies françaises du Pacifique (franc CFP), qui n’est pas dévalué et conserve donc la parité qui était la sienne vis-à-vis du dollar.',
					'à compter du 25 décembre 1945, 100 francs CFP s’échangeaient contre 240 francs métropolitains.'
				])
			),
			en(
				wiki(
					'CFP franc',
					'However, the CFP franc was set at a fixed exchange rate with the US dollar, which played a major role in the economy of the French Pacific territories on account of World War II. That situation ended in September 1949 when the CFP franc was given a fixed exchange rate with the French franc.'
				)
			),
			fr(
				book('fr-ieom-cfp-2014', 17, [
					'En 1949, il a été décidé que la parité du franc CFP serait désormais déterminée en fonction de l’évolution du franc métropolitain.',
					'Lors du passage à l’euro (1er janvier 1999), la parité du franc CFP par rapport à l’unité monétaire européenne a été déterminée par simple conversion (décret du 16 décembre 1998 complété par un arrêté du 31 décembre 1998), soit : 1 000 francs CFP = 8,38 euros.'
				])
			)
		]
	},
	{
		id: 'X-PGM',
		excerpts: [
			de(
				doc(
					'dewiki-neuguinea-mark',
					'1887 wurde in Deutsch-Neuguinea offiziell die Goldmark eingeführt. Nach längeren Verhandlungen wurde 1894 der Neuguinea-Kompagnie die Erlaubnis erteilt, eigene Münzen zu prägen. Diese Neuguineamünzen waren fortan neben den Reichsmünzen erlaubtes Zahlungsmittel mit gleichem Wert. Als am 1. April 1899 die Verwaltung der Kolonie auf Neuguinea vom Deutschen Reich übernommen wurde, beschloss man, keine weiteren Neuguineamünzen herzustellen. Am 15. April 1911 wurden diese Münzen schließlich außer Kurs gesetzt.'
				)
			),
			en(
				doc('schuler-australia-2005', [
					'The Australian Treasury issued a special series of notes denominated in marks as a temporary measure after New Guinea was captured by British and Australian troops during First World War.',
					'The Australian pound replaced the mark as the unit of account. However, German currency continued to be used.'
				])
			)
		]
	},
	{
		id: 'X-LKR',
		excerpts: [
			en(
				book('chalmers-1893', 351, [
					'In 1785',
					'the financial difficulties of the Island induced Governor Vandergraaf to issue Treasury notes, called credit brieven',
					'There was no particular coin for the rix-dollar ; it was merely an ideal one, divided into 12 fanams, and each fanam into 4 stivers.'
				])
			),
			en(
				read(
					'Percival, R. (1805). An Account of the Island of Ceylon (2nd ed.). London: C. and R. Baldwin, p. 139 (on Colombo about 1800; read on the page image)',
					'https://archive.org/details/accountofislando00perc',
					[
						'four pice go to a fanam, and twelve fanams to a rix-dollar, or, as it is usually called by our people, a copper rupee. This latter coin goes for about two shillings sterling; and four of them are equivalent to a star pagoda, a Madras gold coin worth eight shillings sterling. Our troops are generally paid one third in gold, one in silver, and one in copper.',
						'The troops however are rather sufferers by this rate, as the Dutch and English merchants insist upon forty-eight fanams to the pagoda, in their dealings with them. The fluctuation in the value of money in Ceylon is very great, and depends upon the immediate plenty or scarcity of gold and silver there.'
					]
				)
			),
			en(
				book(
					'chalmers-1893',
					354,
					'the Government paper, being redeemable in current coin, necessarily suffered the same depreciation as the metallic money of the Island.'
				)
			),
			en(
				book('chalmers-1893', 355, [
					'under Regulation No. 8 of 1825, sterling denominations of money were introduced ; the old paper money was to be called in ; and the value of the silver and paper rix-dollar was fixed at 1 s. 6 d.',
					'by Regulation 8 of 1827, the old paper rix-dollars were cancelled'
				])
			)
		]
	},
	{
		id: 'LBP',
		excerpts: [
			en(
				doc('schuler-asia-2005', [
					'The Syrian pound became the Lebanese-Syrian pound to recognize Lebanon explicitly',
					'Lebanon separated its note issue from that of Syria by making Lebanese-marked note issues of the Banque de Syrie et du Liban sole legal tender, so by this point the Lebanese and Syrian pounds were distinct currencies.'
				])
			),
			en(
				wiki(
					'Lebanese pound',
					"In 1939, the Lebanese currency was officially separated from that of Syria, though it was still linked to the French franc and remained interchangeable with Syrian money. In 1941, following France's defeat by Nazi Germany, the currency was linked instead to sterling at a rate of LL 8.83 = GBP1.00. A link to the French franc was restored after the war, but was abandoned in 1949."
				)
			),
			en(
				wiki(
					'Lebanese pound',
					'During the Civil War, the currency depreciated rapidly until 1992, when one US dollar was worth over LL 2,500. Subsequently, the government attempted to peg the currency: from December 1997 until February 2023, the official rate was fixed at LL 1,507.50 = USD1.00.'
				)
			),
			{
				...en(
					wiki(
						'Lebanese pound',
						'In August 2019, due to the increasing supply of Lebanese pounds in the economy, pressure on the fixed exchange rate with the US dollar started, creating a parallel market rate. In March 2021, the free market rate in Beirut was LL 10,000 = USD1.00. By July 2021, it was around LL 24,000 to the dollar. On 18 March 2023, the value of the Lebanese pound dropped in the free market to LL 111,000 against the US dollar, its lowest value ever.'
					)
				),
				follows: true
			}
		]
	},
	{
		id: 'BYB',
		excerpts: [
			en(
				wiki(
					'Belarusian ruble',
					'The Belarusian unit of the USSR State Bank had neither the capacity nor the licence to print Soviet banknotes, so the government decided to introduce its own national currency to ease the cash situation.'
				)
			),
			en(
				wiki(
					'Belarusian ruble',
					'From the collapse of the Soviet Union until May 1992, the Soviet ruble circulated in Belarus alongside the Belarusian ruble. New Russian ruble banknotes also circulated in Belarus, but were replaced by notes issued by the National Bank of the Republic of Belarus in May 1992. The first post-Soviet Belarusian ruble was assigned the ISO code BYB and replaced the Soviet currency at the rate of 1 Belarusian ruble = 10 Soviet/Russian rubles. It took about two years before the ruble became the official currency of the country in 1994 replacing Russian rubles.'
				)
			),
			en(
				book('imf-areaer-1996', 47, [
					'On August 20,1994, the rubel become the unit of account replacing the Belarussian ruble',
					'The conversion took place at the rate of 10 Belarussian rubles per 1 rubel.'
				])
			),
			en(
				wiki(
					'Belarusian ruble',
					'In 2000, a new ruble was introduced (ISO 4217 code BYR), replacing the first at a rate of 1 BYR = 1,000 BYB. This was redenomination with three zeros removed.'
				)
			)
		]
	},
	{
		id: 'BYR',
		excerpts: [
			en(
				wiki(
					'Belarusian ruble',
					'In 2000, a new ruble was introduced (ISO 4217 code BYR), replacing the first at a rate of 1 BYR = 1,000 BYB. This was redenomination with three zeros removed. Only banknotes were issued; coins were minted solely as commemorative collectibles.'
				)
			),
			en(
				wiki(
					'Belarusian ruble',
					'Starting in 2008, the Central Bank of Belarus announced that the ruble would be tied to the United States dollar instead of the Russian ruble.'
				)
			),
			en(
				wiki(
					'Belarusian ruble',
					'In July 2016, a new ruble was introduced (ISO 4217 code BYN), at a rate of 1 BYN = 10,000 BYR. Old and new rubles circulated in parallel from 1 July to 31 December 2016.'
				)
			)
		]
	},
	{
		id: 'BYN',
		excerpts: [
			en(
				wiki(
					'Belarusian ruble',
					'In July 2016, a new ruble was introduced (ISO 4217 code BYN), at a rate of 1 BYN = 10,000 BYR. Old and new rubles circulated in parallel from 1 July to 31 December 2016. Belarus also issued coins for general circulation for the first time. Seven banknote denominations (5-, 10-, 20-, 50-, 100-, 200-, and 500 rubles) and eight coin denominations (1-, 2-, 5-, 10-, 20-, and 50 copecks, and 1- and 2 rubles) are in circulation as of 1 July 2016.'
				)
			),
			{
				...en(
					wiki(
						'Belarusian ruble',
						'The banknotes have security threads and show 2009 as an issue date (the date of an unsuccessful attempt at currency reform).'
					)
				),
				follows: true
			}
		]
	},
	{
		id: 'MOP',
		excerpts: [
			en(
				wiki('Macanese pataca', [
					'In 1894, the pataca was introduced as a unit of account in Portuguese Macau and Portuguese Timor at a rate of 1 pataca = 450 réis, equivalent to the Mexican peso or Philippine peso. In 1901, it was decided to have a uniquely Macau currency, and for that purpose, the Banco Nacional Ultramarino was granted exclusive rights to issue legal tender banknotes that were to be denominated in patacas. On 27 January 1906, pataca notes in denominations of 1, 5, 50 and 100 were introduced and all foreign coinage was outlawed, the idea being to make the pataca paper notes the sole legal tender currency in Macau.',
					'the paper pataca always circulated at a discount in relation to the silver dollar coins.'
				])
			),
			en(
				wiki('Macanese pataca', [
					'In 1935, when Hong Kong and China abandoned the silver standard, the Hong Kong unit was pegged to sterling at a rate of 1 shilling and 3 pence, while the Macau pataca was pegged to the Portuguese escudo at a rate of MOP 1 = Esc 5$50.',
					'In 1980, the Macau government set up the Issuing Institute of Macau (Instituto Emissor de Macau; abbr. as IEM), which was given the monopoly right to issue pataca notes.'
				])
			),
			en(
				doc('schuler-asia-2005', [
					'Officially detached the pataca from the Portuguese escudo and pegged it to the Hong Kong dollar.',
					'Revalued the pataca slightly during the currency crisis Hong Kong was suffering at the time.'
				])
			),
			en(
				book('bundesbank-metadata', 150, [
					'The Hong Kong dollar, to which the pataca is pegged at a rate of HKD 100 = MOP 103, is in circulation as a common currency alongside the pataca.'
				])
			)
		]
	},
	{
		id: 'X-CNR',
		excerpts: [
			en(
				wiki(
					'Renminbi',
					"The renminbi was introduced by the People's Bank of China in December 1948, about a year before the establishment of the People's Republic of China. It was issued only in paper form at first, and replaced the various currencies circulating in the areas controlled by the Communists. One of the first tasks of the new government was to end the hyperinflation that had plagued China in the final years of the Kuomintang (KMT) era. That achieved, a revaluation occurred in 1955 at the rate of 1 new yuan = 10,000 old yuan."
				)
			),
			en(
				book('bundesbank-metadata', 53, [
					'1 March 1955: Introduction of the new jen min pi; conversion rate: 10,000 jen min pi (old) = 1 jen min pi (new)'
				])
			)
		]
	},
	{
		id: 'CSD',
		excerpts: [
			en(
				book('bundesbank-metadata', 214, [
					'With effect from 4 February 2003, the Federal Republic of Yugoslavia was reconstituted as "Serbia and Montenegro". At the same time, the dinar, which remained legal tender only in Serbia, was renamed from "Yugoslav new dinar" to "Serbian dinar" (ISO code: CSD); in Montenegro, the euro has been the sole legal tender since 1 April 2002.'
				])
			),
			en(
				wiki('Serbian dinar', [
					'The Serbian dinar replaced the Yugoslav dinar in 2003 when the Federal Republic of Yugoslavia was transformed into the State Union of Serbia and Montenegro.',
					"Between 2003 and 2006, the Serbian dinar used the ISO 4217 code CSD, with CS being the ISO 3166-1 country code for Serbia and Montenegro. When the State Union was dissolved in 2006, the dinar's ISO 4217 code was changed to the current RSD."
				])
			),
			en(
				wiki(
					'Yugoslav dinar in Serbia and Montenegro',
					'In practice, the introduction of the Serbian dinar functioned as a name change with their values being at par and maintaining essentially the same banknote and coin designs except for the name of the state. Old Yugoslav banknotes remained in official use in parallel with the new Serbian notes until 1 January 2007, and old banknotes could be exchanged for new ones with services provided by the National Bank of Serbia until the end of 2012.'
				)
			)
		]
	},
	{
		id: 'RSD',
		excerpts: [
			en(
				doc(
					'rs-bsi-rsd',
					'The three-character alpha code for the dinar is RSD, and applies as of 25 October 2006, while its numeric code is 941. After obtaining a three-character and two-character country code, Serbia has now also obtained a code for its national currency – the dinar. In this manner, preconditions were created to listing the Serbian dinar in world financial stock exchanges for the first time in the modern history.'
				)
			),
			en(
				wiki(
					'Serbian dinar',
					'The Serbs in North Kosovo and the enclaves within it continued to use the dinar until 2024 when the Kosovan government banned the use of the dinar for payment, making the euro the sole legal tender nationwide.'
				)
			)
		]
	},
	{
		id: 'X-RSN',
		excerpts: [
			en(
				wiki('Serbian dinar', [
					'After the last Ottoman garrisons were withdrawn in 1867, Serbia was faced with multiple currencies in circulation. Thus, the prince Mihailo Obrenović ordered a national currency be minted.',
					'The first bronze coins were introduced in 1868, followed by silver in 1875 and gold in 1879. The first banknotes were issued in 1876. Between 1873 and 1894, the dinar was pegged at par to the French franc. The Kingdom of Serbia also joined the Latin Monetary Union and adhered to a bimetallic standard up until 1914.',
					'In 1920, the Serbian dinar was replaced at par by the Yugoslav dinar'
				])
			),
			en(
				book(
					'conant-1915',
					324,
					'The bank-note circulation of Servia is issued by the National Bank of Servia, which was established by the law of January 6, 1883'
				)
			)
		]
	},
	{
		id: 'X-RSO',
		excerpts: [
			en(
				wiki('Territory of the Military Commander in Serbia', [
					'the National Bank of Yugoslavia was forced into liquidation on 29 May 1941, and two days later a decree was issued by the Military Commander in Serbia creating the Serbian National Bank.',
					'The new bank introduced the Serbian dinar as the only legal currency and called in all Yugoslav dinars for exchange.'
				])
			),
			en(lemkin(592, 'The rate of exchange is 100 dinars to 5 Reichsmarks.')),
			en(
				wiki(
					'Serbian dinar',
					'This dinar circulated until 1944, when the Yugoslav dinar was reintroduced by the Yugoslav Partisans, replacing the Serbian dinar rate of 1 Yugoslav dinar = 20 Serbian dinars.'
				)
			)
		]
	},
	{
		id: 'BBD',
		excerpts: [
			en(
				wiki('Barbadian dollar', [
					'From 1949, with the introduction of the British West Indies dollar, the currency of Barbados became officially tied with those of the British Eastern Caribbean territories in general.',
					'In 1965, the Eastern Caribbean dollar replaced the British West Indies dollar in Barbados.'
				])
			),
			en(
				wiki(
					'Barbadian dollar',
					'The present dollar was created after the establishment of the Central Bank of Barbados (CBB), which was founded by an Act of parliament in May, 1972. The Barbados dollar replaced the East Caribbean dollar at par in 1973. Since 5 July 1975, the Barbados dollar has been pegged to the US dollar.'
				)
			)
		]
	},
	{
		id: 'TOP',
		excerpts: [
			en(
				wiki(
					'Tongan paʻanga',
					"When Tonga introduced decimal currency, it decided not to call the main unit the dollar because the native word, tola, translated into a pig's snout, the soft end of a coconut, or, in vulgar language, a mouth. Paʻanga, on the other hand, translated into money."
				)
			),
			en(
				wiki(
					'Tongan paʻanga',
					'The paʻanga was introduced on 3 April 1967. It replaced the pound at a rate of 1 pound = 2 paʻanga. Until 11 February 1991, the paʻanga was pegged to the Australian dollar at par. Since that time, a basket of currencies is taken, and the paʻanga has continuously depreciated relative to the Australian dollar.'
				)
			),
			en(
				book(
					'imf-areaer-1997',
					851,
					"The external value of the pa'anga is determined on the basis of a weighted basket of currencies comprising the U.S. dollar, the Australian dollar, and the New Zealand dollar."
				)
			)
		]
	},
	{
		id: 'X-SCC',
		excerpts: [
			en(
				doc('ccpl-cash-credit', [
					'Beginning in 1703, South Carolina’s provincial government began “emitting” paper money in various denominations that quickly became a significant form of “current money” in the colony.',
					'The earliest paper currency printed in Charleston in 1703 was valued at one third less than sterling, meaning that one and a half South Carolina pounds (or 30 shillings) were equal to one English pound sterling (20 shillings).'
				])
			),
			en(
				doc(
					'ccpl-cash-credit',
					'These controversial actions, combined with economic setbacks like the Yemasee War of 1715–17, the pirate troubles of 1718, and the Revolution of 1719, gradually eroded the value of the paper bills until it reached the ratio of seven South Carolina pounds to one pound sterling in the late 1720s. Following the British Crown’s purchase of the Carolina colony from the Lords Proprietors in 1729, the value of South Carolina’s paper currency remained stable at or very near the ratio of 7:1 until the early days of the American Revolution.'
				)
			),
			en(
				doc(
					'ccpl-cash-credit',
					'In January 1796, for example, the City Council of Charleston ratified an ordinance declaring that henceforth all public accounts in the city “shall be kept in dollars, cents, and milles.”'
				)
			),
			FUNDING_ACT
		]
	},
	{
		id: 'MMK',
		excerpts: [
			en(
				wiki(
					'Myanmar kyat',
					"Following the change of the country's name to Myanmar on 20 June 1989, new notes were issued, returning to more practical denominations. Old notes were not demonetised, but simply allowed to fall into disuse through inflation as well as wear and tear."
				)
			),
			en(
				wiki(
					'Myanmar kyat',
					'In 2003, as public trust eroded during the 2003 Myanmar banking crisis, rumours of another pending demonetisation swept through the country, which the junta denied. The rumours did not materialize.'
				)
			),
			en(
				book(
					'imf-areaer-2012',
					20,
					'Effective April 2, 2012, the de jure exchange rate arrangement was reclassified to a managed float from a conventional peg to the Special Drawing Right (SDR) at K 8.50847 per SDR, with the elimination of the official exchange rate.'
				)
			)
		]
	},
	// R-139
	{
		id: 'X-CNH',
		excerpts: [
			en(
				wiki(
					'Huizi (currency)',
					'The Huizi (simplified Chinese: 会子; traditional Chinese: 會子; pinyin: huì zi), issued in the year 1160, was the official paper money of the Chinese Southern Song dynasty.'
				)
			),
			en(
				book('von-glahn-1996', 248, [
					'The new paper currency (huizi) instituted in 1160 linked the monetary system to silver, which provided the bulk of the reserve funds backing the huizi notes.',
					'Paper money became a critical component of state payments, while local tax revenues often were remitted to the central government in the form of silver.'
				])
			),
			en(
				PENG(438, [
					'For generations custom has viewed only copper as expensive and mulberry paper as cheap. People did not realize that in not being able to clothe you when cold or feed you when starving, copper and mulberry paper are identical.',
					'In the past, the people have been obliged to pay their taxes with a greater proportion of ready cash than of Account Notes. And yet when the government offices pay out money, ready cash is smaller in proportion than Account Notes. It is for this reason that among the people a 1 string Account Note exchanged for 610 to 620 cash.'
				])
			),
			en(
				book('von-glahn-1996', 53, [
					'Officially valued at the short-string rate of 770 cash, the market rate of huizi declined from 750 cash in 1186 to 620 cash in 1195, and then to 300 cash by 1210.',
					'At their nadir in the 1230s, huizi traded at a mere 50 cash.'
				])
			)
		]
	},
	{
		id: 'X-CNP',
		excerpts: [
			en(
				wiki('Great Ming Treasure Note', 'They were first issued in 1375 under the Hongwu Emperor.')
			),
			en(
				book('von-glahn-1996', 71, [
					'whereas the Yuan, at least initially, had backed its paper money with hard currency by making its notes convertible with silver, from the first the Ming baochao were nonconvertible. As a result, large discrepancies emerged between the nominal value of the notes as fixed by the state and the real value they could obtain in the marketplace.'
				])
			),
			en(
				PENG(573, [
					'In Liangzhe, Jiangdong and Jiangxi, counterfeiters were terribly numerous among the people.',
					'the decapitated bodies were laid out all along the way, so extreme were the punishments. His Majesty thought there could not possibly be any further offenses, but in less than a year, the people of this district’s villages were counterfeiting Treasure Certificates.'
				])
			),
			en(
				book(
					'von-glahn-1996',
					72,
					'In 1390, officials reported that in the markets of Jiangnan the one-guan note had an exchange value of only 250 cash, a mere one-fourth of its nominal value.'
				)
			),
			en(
				book(
					'von-glahn-1996',
					74,
					"At the time of Yongle's death in 1425 the baochao circulated at less than 2 percent of their face value."
				)
			)
		]
	},
	// R-139
	{
		id: 'X-DEB',
		excerpts: [
			de(
				doc('dewiki-taler-gold', [
					'Bremen war im 18. und 19. Jahrhundert das einzige Gebiet innerhalb des Heiligen Römischen Reichs bzw. des Deutschen Bundes, in dem bereits vor 1872 ein Goldstandard galt.',
					'Tatsächlich in Gold geprägte Taler Gold wurden als offizielle Währungsmünzen in Bremen nie ausgegeben.'
				])
			),
			en(
				wiki('Bremen thaler', [
					'French and North German gold pistoles were easily available and of stable quality & value.',
					'Hence Bremen accepted the gold standard at 5 Thaler Gold to the 6.0-gram pistole, and retained it until 1873 even after the other North German states switched to the Conventionsthaler.'
				])
			)
		]
	},
	{
		id: 'X-CHG',
		excerpts: [
			en(
				book(
					'kelly-cambist-1821',
					152,
					'merchants and bankers carry on foreign trade and the business of exchange in Livres of 20 Sols, or 240 Deniers, which is called current money; but shopkeepers and other local traders mostly keep their accounts in Florins, each consisting of 12 Sous or Sols, and each Sol of 4 Quarts, or 12 Deniers.'
				)
			),
			en(
				doc('liganda-chge-history', [
					'As the Swiss constitution of that time did not foresee a common monetary standard, Geneva did not adopt the Swiss Franc as accounting unit but restored the Genevan Florin in the pre-Napoleonic standard.'
				])
			),
			fr(
				read(
					'Demole, E. (1892). Histoire monétaire de Genève de 1792 à 1848. Genève, p. 51',
					'https://archive.org/details/memoiresetdocusocidarcgeninqu2',
					[
						'Bien que le florin et la livre courante fussent plus populaires à Genève que toutes les autres monnaies, il est certain que, même au moment de la Restauration genevoise, bien des personnes, surtout parmi les banquiers, auraient préféré le franc au florin; mais, comme nous l’avons dit, on ne pensait à ce moment-là qu’à écarter tout ce qui pouvait rappeler une époque malheureuse et l’ancien système fut rétabli.'
					]
				)
			)
		]
	},
	// R-139
	{
		id: 'X-MMS',
		excerpts: [
			en(
				read(
					'Malcom, H. (1839). Travels in South-Eastern Asia, vol. I, Boston: Gould, Kendall, and Lincoln, p. 228',
					'https://archive.org/details/travelsinsouth00malc',
					[
						'The late king, Menderagyee, attempted to introduce small silver coin, which he made with a mint establishment imported from England. But he required his ticals to pass for sixty per cent. above their real worth, and the copper for nearly three times its worth. The consequence was a universal stagnation of business; and, after urging his law so far as to execute some for contumacy, he was at length obliged to let silver and lead pass by weight, according to their real worth, as before.',
						'At Rangoon, the Madras rupee circulates generally for a tical; and along the rivers up to Prome, it is known, and will be received. But at the capital, and throughout the interior, it is weighed, and deemed an inferior silver.'
					]
				)
			),
			en(
				doc('yule-ava-1858', [
					'the Burmese have no coinage.',
					'Silver bullion is, according to a system at once rude and complicated, the medium of their transactions',
					'one is always asked to show the money. Thus a new element of bargaining comes into every purchase; the value of the money has to be ascertained, as well as the value of the goods',
					'all the silver current in the country is believed to go through the melting-pot on the average twice a-year'
				])
			),
			en(
				wiki(
					'Konbaung dynasty',
					"The money economy continued to gain ground. In 1857, the crown inaugurated a full-fledged system of cash taxes and salaries, assisted by the country's first standardised silver coinage."
				)
			)
		]
	},
	// R-139
	{
		id: 'X-SEM',
		excerpts: [
			en(
				wiki('Öre', [
					'During the Middle Ages, the öre was a unit of Swedish currency equal to 1/8 of a mark, 3 örtugar or either 24, 36 or 48 penningar (depending on the geographical area in which it was used).'
				])
			),
			en(
				book('edvinsson-2010-ch3', 80, [
					'the payment of Peter’s pence in 1356–62 was made in a coin that was ‘bad, and of no or inferior value’. When the peasants in 1363 wanted to pay the tax to the Pope in the same bad coins, the tax collectors refused to accept a coin that had been withdrawn from circulation.'
				])
			),
			en(
				book(
					'edvinsson-2010-ch3',
					73,
					'Due to successive debasement of the coin, the mark penningar deteriorated relative to the silver mark during the Middle Ages, from 1:3 in the second half of the 13th century to 1:16 in the late 1510s.'
				)
			)
		]
	},
	{
		id: 'X-PTL',
		excerpts: [
			en(
				book('henriques-2008', 69, [
					'In the very first of the articles of 1371, the municipal representatives declared that no substitution of coinage could ever be performed without their consent.'
				])
			),
			en(
				book('henriques-2008', 70, [
					'price inflation had widened liability to non-noble military service which, as in England, was graduated according to annual income expressed in nominal, not metallic, terms.',
					'had to render mounted service, even if the sum was insufficient to buy a horse.'
				])
			),
			en(
				book(
					'henriques-2008',
					184,
					'Successive, gradually poorer coins were issued depriving the Portuguese libra of nearly all its metallic content.'
				)
			),
			en(
				book('henriques-2008', 185, [
					'By the years 1435 and 1436, Duarte I tried to halt the degradation of the coinage by constructing a wholly new system comprising strong gold and silver coins (escudo and leal, respectively)',
					'From 1435 onwards, the real (or real branco) replaced the libra as the money of account.'
				])
			),
			en(
				wiki(
					'Portuguese dinheiro',
					'The first Portuguese coins were issued by the first king, Afonso I. Some time after 1179, he ordered the issue of coins in denominations of half a dinheiro (called a mealha) and one dinheiro.'
				)
			)
		]
	},
	// R-139
	{
		id: 'X-AMT',
		excerpts: [
			en(
				wiki('Armenian Kingdom of Cilicia', [
					'Gold and silver coins, called dram and tagvorin, were struck at the royal mints of Sis and Tarsus.',
					'Het’um also struck coins with his figure on one side, and with the name of the sultan on the other.'
				])
			),
			en(
				doc(
					'anj-1978',
					'The Armenian national coinage was modelled instead on the Islamic dirham, adopting its traditional weight and fineness, but achieving a higher standard of reliability'
				)
			),
			fr(
				read(
					'Langlois, V. (1863). Le trésor des chartes d’Arménie. Venice, introduction, pp. 95 and 98 (read in the scan’s text)',
					'https://archive.org/details/bub_gb__VilW2tnqyMC',
					[
						'droit d’ancrage de 2 dirhem ou tram par mât (privilège de 1288)',
						'droit imposé sur les taverniers et qui était fixé à un tacolin par semaine',
						'Si l’on s’en rapporte au témoignage de Pegolotti qui, en sa qualité de facteur des Bardi en Chypre et en Arménie, mania beaucoup de numéraire arménien, le byzant de Constantinople représentait 10 tacolins d’argent'
					]
				)
			)
		]
	},
	{
		id: 'X-XTA',
		excerpts: [
			en(
				book('grierson-doc5-1999', 37, [
					'The aspri comnenati are the coins of Trebizond, a city in a position to exploit important silver mines lying on the route to Erzurum, first struck under Manuel I (1238-63) and not under John I as Wroth believed.',
					'Ten aspri comnenati were normally taken as equivalents of 16 aspri baricati'
				])
			),
			en(
				DOC5(38, [
					'The word asper for a silver coin first came into prominence in the Palaeologan period',
					'The normal meaning of',
					'in Greek was “white,” and it was consequently applied to “white” silver coins rather than to billon ones, which tend to be dark gray',
					'Trapezuntine aspers had fallen in weight to 1.3 g and were seriously debased, so that in the 1430s they were reckoned between 30 and 40 to the hyperpyron'
				])
			),
			en(
				read(
					'Wroth, W. (1911). Catalogue of the Coins of the Vandals, Ostrogoths and Lombards, and of the Empires of Thessalonica, Nicaea and Trebizond in the British Museum. London, p. lxxxvi (read on the page image)',
					'https://archive.org/details/catalogueofcoins00britrich',
					[
						'The obverse type is always a figure of the reigning emperor. The reverse type, invariably on the aspers and its divisions, and often on the bronze, relates to St. Eugenius, who was a native of Trebizond martyred under Diocletian, and who had long been venerated as the patron-saint of the city. In the early days of the Empire, when under Andronicus I, Trebizond was beset by the Seljūk sultan, the city had been saved by the intervention of the saint, whose head was carried by the hegoumenos of his convent in solemn procession round the walls.'
					]
				)
			)
		]
	},
	{
		id: 'X-BDT',
		excerpts: [
			en(
				wiki('Bengal Sultanate', [
					'Bengal was more successful in perpetuating purely silver coinage than Delhi and other contemporary Asian and European governments.',
					'All large business transactions were done in terms of silver taka. Smaller purchases involved shell currency.'
				])
			),
			en(
				doc(
					'rockhill-1915',
					'In their dealings they use cowrie shells, 10.520 odd being exchanged for a small coin (i. e., a tangka).'
				)
			)
		]
	},
	// R-140
	{
		id: 'X-MAM',
		excerpts: [
			en(
				read(
					'Bank Al-Maghrib Museum, “The Cherifian empires”',
					'https://www.bkam.ma/museum/The-history-of-currency/The-cherifian-empires',
					'Under the reign of Moulay Ismail (1672-1727), gold, which had no longer been used in coinage since the last Saadians, reappeared thanks to the issuing of a new dinar, the Bunduqi. The standard dirham was introduced as well as its tenfold equivalent, the Mithqal. However, the population used to save them.'
				)
			),
			en(
				book('kelly-cambist-1821', 260, [
					'in Fez, Mequinez, Sallee, Mogadore, and all the western parts of Barbary',
					'of 10 Ounces, the Ounce being',
					'The above coins are struck in several cities of Barbary, and are not considered as accurately minted.'
				])
			),
			en(LEARED),
			fr(
				NASIRI('382', [
					'Je bénéficie, me dit-il, d’une pension impériale mensuelle de 30 oqiyas. Vers 1260, le change de la peseta étant à 3 oqiyas, je recevais chaque mois 10 pesetas. Après 1260, la monnaie ayant commencé à monter, je ne touchai plus que 9 pesetas et quelques floûs. Deux ou trois ans après, ce furent 8 pesetas et des floûs, ensuite 7 pesetas, et ainsi de suite, de telle sorte qu’aujourd’hui, dans les années postérieures à 1290, je ne reçois plus qu’une peseta et quelques floûs.'
				])
			)
		]
	},
	{
		id: 'X-MAF',
		excerpts: [
			fr(
				read(
					'Sidbon Beyda, B. (1921). La question monétaire au Maroc. Paris (thesis), pp. 11–12 (read on the page image)',
					'https://archive.org/details/IA41552825_0042',
					[
						'L’unité monétaire de bronze est le fels (pluriel : flous) ; il y en a 6 par mouzouna, mais il y en a eu d’abord 48, puis 24 à la mouzouna.',
						'toutes les monnaies d’or (bendakis, demi-bendakis, double-bendakis), les monnaies d’argent (mitqâls, ouquias, mouzounas) finissent par n’être plus que des monnaies fictives, de simples appellations qui se prêtent à de nombreuses combinaisons et seuls les flous subsistent.'
					]
				)
			),
			en(
				WINDUS(
					'The Fluce is a Copper Coyn, twenty four of which go to a Blankill, so that their lowest piece of Money is equal to the third part of a Farthing; and yet Things are so reasonable here, that two or three of them will purchase a Loaf of Bread'
				)
			),
			fr(
				read(
					'The French minister of war to the governor-general at Algiers, 18 April 1838, in Serraj, K. (2025). “Comment Oran a cessé d’utiliser le dirham marocain en 1838”. Le360, 19 January 2025',
					'https://fr.le360.ma/societe/comment-oran-a-cesse-dutiliser-le-dirham-marocain-en-1838-tel-que-documente-par-les-archives_H72LOO3HCRETHCABUMY25QJ63Q/',
					[
						'les embarras occasionnés par l’émission sur la place d’Oran d’une très grande quantité de la petite monnaie de cuivre du Maroc appelée “Felous”',
						'vendre aux enchères les felous qui se trouvent dans les caisses du receveur des Douanes, du Caissier Municipal et du Receveur de l’octroi à Oran.'
					]
				)
			),
			fr(
				GODARD('p. 167', [
					'Ce qui, dans le commerce, augmente beaucoup la valeur des monnaies d’or et d’argent, c’est la fabrication illimitée des flous, grossière monnaie de billon, qu’Abd-er-Rahman a fait couler par quantités énormes, sans proportion avec les besoins du pays. Il en résulte que cette monnaie, dont l’unité ne vaut pas un centime, perd chaque jour de sa propre valeur. Mais le sultan y gagne, parce que, d’une part, il maintient le tarif de l’État pour l’or et l’argent, et que, de l’autre, il ne reçoit aucune monnaie de billon. Il paye en flous, mais on ne le paye qu’en or ou en argent'
				])
			),
			fr(
				NASIRI('317–318', [
					'Durant cette période, les floûs de cuivre devinrent très rares à Morrâkch : on faillit en manquer. Le douro européen était devenu très cher à Morrâkch, tandis qu’il était à bas prix à Fès : le change était, à Morrâkch, à 63 oqiyas, tandis qu’à Fès il était à 53 oqiyas. Les négociants de Fès faisaient donc venir de Morrâkch des floûs de cuivre et les changeaient en douros à Fès : ils gagnaient ainsi un mitsqâl environ par douro.',
					'Les gens faisaient le tour de tous les marchés avec une peseta ou un douro sans trouver quelqu’un pour les changer ; ils ne pouvaient rien acheter pour leur nourriture, si le prix était inférieur à une peseta.'
				])
			),
			en(FALUS_MATHEWS),
			fr(
				ERCKMANN('159–161', [
					'Les pièces de cuivre sont très grossièrement fondues. Elles portent d’un côté l’anneau de Salomon et de l’autre l’indication de la ville où elle a été fondue et la date.',
					'Dans tout l’empire, et surtout dans le Sous, qui renferme des mines de cuivre, on fabrique constamment des flouss faux, d’où il résulte qu’en beaucoup d’endroits on accepte indifféremment la bonne et la mauvaise monnaie ; suivant que cette monnaie est plus ou moins abondante, le maghzen spécule dessus en augmentant ou diminuant son rapport avec le réal ; en sorte que sa valeur change d’un lieu à un autre.'
				])
			)
		]
	},
	// R-171
	{
		id: 'X-YEM',
		excerpts: [
			en(
				wiki('North Yemeni rial', [
					'During the reign of Imam Yahya, the first rial coins were issued. Denominations were given on coins as a fraction of the rial, with the "honorific" Imadi appearing on the coins of Imam Yahya and Ahmadi on the coins of Imam Ahmad.',
					'Unusually, the 1⁄16 and 1⁄8 rial coins were pentagonal.'
				])
			),
			en(
				read(
					'World Bank, report EMA-25a (16 October 1970), p. 33',
					'https://documents.worldbank.org/curated/en/463271468170362225/pdf/multi0page.pdf',
					'The problem of modern monetary management only arose after the introduction of paper money in 1964. Prior to that date, the only currency in use was the Maria Theresa thaler which had a fixed silver content.'
				)
			),
			en(
				doc(
					'schuler-asia-2005',
					'The Yemeni imadi, also known as the Yemen dollar, was minted only in small amounts. It and the silver Maria Theresa thaler were the only legal tender, but the silver Indian rupee and later the Indian-issued Gulf rupee notes were also used.'
				)
			)
		]
	},
	{
		id: 'X-SDM',
		excerpts: [
			en(
				slatin(541, [
					'with the assistance of Ahmed Wad Suleiman, he began to make his own coinage',
					'the first dollar coined by the Mahdi was made up of seven parts silver and one part copper, whereas, the last dollar, coined by the Khalifa about a year ago, is composed of two parts silver and five parts copper',
					'the present dollar is merely a heavy copper coin covered over with a thin layer of silver.'
				])
			),
			en(
				slatin(542, [
					'The merchants, of course, object most strongly to these arbitrary measures; but wholesale confiscation of their property, accompanied by flogging and imprisonment, has forced them to realise the futility of attempting to go contrary to the Khalifa’s will.',
					'In consequence of this introduction of base coinage, the prices of certain articles have risen enormously'
				])
			)
		]
	},
	{
		id: 'X-CNE',
		excerpts: [
			en(
				wiki('Yuan (currency)', [
					'After the defeat of Japan in 1945, the Central Bank of China issued a separate currency in the northeast to replace those issued by the puppet banks—north-eastern yuan (Chinese: 東北九省流通券; pinyin: Dōngběi jiǔ shěng liútōngquàn). It was worth 20 of the yuan which circulated in the rest of the country. It was replaced in 1948 by the gold yuan at a rate of 150,000 north-eastern yuan to 1 gold yuan.'
				])
			),
			en(
				cigManchuria(1, [
					'The NEC is backed by the Central Bank of China',
					'the Manchukuo currency is exchangeable for it at the rate of 1:1 in Nationalist-controlled areas'
				])
			),
			en(
				cigManchuria(1, [
					'The Chinese Communist "Tungpei" currency and that issued by provincial banks are not legal tender in Nationalist areas of Manchuria, and there is a heavy fine and/or jail sentence given for any use of such currency in common business.'
				])
			),
			en(
				cigManchuria(2, [
					'the amount of exchange speculation and the scarcity of official exchange for converting this regional currency into U.S. dollars makes for a very fluctuating rate.'
				])
			)
		]
	},
	{
		id: 'X-MUL',
		excerpts: [
			en(
				read(
					'Grant, C. (1801). The History of Mauritius, or the Isle of France. London: W. Bulmer, pp. 195, 157 (from his father’s letter of 1741; and prices on Bourbon, now Réunion, about 1768, after Bernardin de Saint-Pierre; read on the page images)',
					'https://archive.org/details/historyofmauriti00vaux',
					[
						'The money of France is not current here, except pieces of two sous, which do not pass for more than eighteen deniers, by which valuation we are considerable losers.',
						'We have Spanish piastres, which with us pass for four livres ten sous, and in France are taken for five livres two sous, and sometimes more.',
						'We have, besides, a paper currency, which is confined to the island: it consists of parchment bills, from ten to an hundred livres.',
						'The King pays fifteen livres for an hundred weight of corn, and the inhabitants sold the quintal of coffee for forty-five livres in piastres, or seventy livres in paper.'
					]
				)
			),
			en(
				book('kelly-cambist-1821', 110, [
					'Accounts are kept here in two different ways, namely, in Dollars of 100 Cents, which is the mode generally adopted in public or government accounts',
					'in Dollars of 10 Livres or 200 Sols, which method is mostly used by merchants.',
					'These are called Colonial Livres, 2 of which equal 1 French Franc.'
				])
			),
			en(
				book('chalmers-1893', 361, [
					'in this French Colony accounts and calculations were invariably expressed in " livres coloniales," reckoned 10 to the dollar',
					'A decimal system was, therefore, in existence before British',
					'It was the paper money which depreciated the local livre of account.',
					'In the course of the next seven years the quotation rose to 10 livres, and sometimes as high as 12.'
				])
			)
		]
	},
	// R-155, R-024
	{
		id: 'X-LYM',
		excerpts: [
			en(
				read(
					'Rennell of Rodd, Lord (1948). British Military Administration of Occupied Territories in Africa during the Years 1941–1947. London: HMSO, pp. 282–283',
					'https://archive.org/details/brit-mil-admin-africa',
					'it was decided to introduce, as sole legal currency in Tripolitania, Military Authority Lire notes engraved in English and Arabic, and bearing the name of Tripolitania'
				)
			)
		]
	},
	{
		id: 'X-INB',
		excerpts: [
			en(
				wiki(
					'Kutch kori',
					"The last coins of Kutch, minted in 1947, at the time of state's merger with India, replaced the British monarch with the words Jai Hind."
				)
			)
		]
	},
	{
		id: 'X-INL',
		excerpts: [
			en(
				wiki(
					'Travancore rupee',
					'The Travancore Rupee was issued until the year 1946 remaining in circulation until 1949.'
				)
			)
		]
	},
	{
		id: 'X-ITA',
		excerpts: [
			en(
				wiki(
					'Parman lira',
					'After the re-establishment of Parman independence, a national currency was introduced in 1815.'
				)
			),
			en(
				wiki('Parman lira', [
					'It weighed 5 grams, and had a purity of 9/10 of silver.',
					'In 1815, silver coins were introduced in denominations of s.5 and s.10, L.1, L.2 and L.5, together with gold L.20 and L.40.',
					'All coins until the death of Marie Louise were minted by the Austrian State in Milan.'
				])
			),
			en(
				wiki('Parman lira', [
					'When the House of Bourbon rose to the throne in 1847, the Parman mint was re-opened but the intended issue of copper c.1, c.2 and c.5 was abandoned after the duke Charles III, whose effigy was presented on the coins, was assassinated in 1854. The only issued coin, L.5 of 1858, was struck in 1,000 copies.'
				])
			)
		]
	},
	{
		id: 'X-YUK',
		excerpts: [
			en(
				wiki(
					'Yugoslav krone',
					'The currency was first issued in 1919 in the form of rubber-stamped and tagged Austro-Hungarian krone notes, replacing them.'
				)
			)
		]
	},
	{
		id: 'X-ITJ',
		excerpts: [
			en(
				wiki(
					'Fiume krone',
					'It was introduced on 18 April 1919 by the National Council of Fiume who effectively exercised power in the City through stamping of the previous Austro-Hungarian krone notes.'
				)
			)
		]
	},
	{
		id: 'X-ZAT',
		excerpts: [
			en(
				read(
					'Theal, G. M. (1889). History of South Africa: The Republics and Native Territories from 1854 to 1872. London: Swan Sonnenschein, pp. 215–220',
					'https://archive.org/details/historysouthafr03theagoog',
					[
						'there were a number of outstanding notes of hand issued by the government to meet the most pressing wants, there were salaries of officials in arrear, and there was nothing in the treasury.',
						'As the paper previously issued was not current at more than half its nominal value, the volksraad passed a resolution that any licensed dealer who should refuse to receive the new notes as equal to gold or silver should lose his license.',
						'Notwithstanding the stringent laws making the notes a legal tender, their purchasing power was then only thirty per cent of that of gold; but there was no other resource, and a fresh issue was resolved upon.',
						'As security for the whole debt, one thousand farms — equal to three million morgen of land — were set apart'
					]
				)
			)
		]
	},
	{
		id: 'X-AOZ',
		excerpts: [
			en(
				read(
					'Pigafetta, F. (1591), from the account of D. Lopes, in M. Hutchinson’s translation, A Report of the Kingdom of Congo. London: John Murray, 1881, pp. 18–19 (read on the page images; long s modernised)',
					'https://archive.org/details/reportofkingdomo00lope',
					[
						'This island furnishes the money used by the King of Congo and the neighbouring people; for along its shores women dive under water, a depth of two yards and more, and, filling their baskets with sand, they sift out certain small shell-fish, called Lumache, and then separate the male from the female, the latter being most prized for its colour and brightness.',
						'It must be remembered that gold, silver, and other metals are not valued, nor used as money in these countries; and so it happens that with gold and silver in abundance, either in mass or in coin, yet nothing can be bought except with Lumache.'
					]
				)
			),
			en(
				wiki('Shell money', [
					'The shells of Olivella nana, the sparkling dwarf olive sea snail were harvested on Luanda Island for use as currency in the Kingdom of Kongo.',
					'In the Kongo they were called nzimbu or zimbo.'
				])
			)
		]
	},
	{
		id: 'X-CHZ',
		excerpts: [
			de(
				read(
					'Altherr, H. (1910). Das Münzwesen der Schweiz bis zum Jahre 1798. Bern: Stämpfli, pp. 60–61',
					'https://archive.org/details/dasmnzwesendersc00alth',
					[
						'Als Resultat der gegenseitigen Unterhandlungen ist der Münzvertrag vom 18. Mai 1425 zu betrachten, welchen die VII alten Orte Zürich, Luzern, Uri, Schwyz, Unterwalden, Zug und Glarus auf die Dauer von 50 Jahren abschlossen. Nach diesem Vertrage sollten 24 Blapharte einen rheinischen Gulden gelten; die Blapharte sollten zur Hälfte feines Silber enthalten'
					]
				)
			),
			en(
				book('kelly-cambist-1821', 374, [
					'Florins of 60 Creutzers, or 480 Hellers; or in Florins of 40 Shillings',
					'There were formerly here two sorts of money ; currency and money of exchange. Sales of merchandize and all daily transactions took place in currency, in which money the old French Louis d’or (coined before 1786) was reckoned at 9 Florins 45 Creutzers'
				])
			),
			en(
				wiki('Swiss franc', [
					'The cantons of Zurich, Schwyz and Glarus, however, maintained a stronger gulden worth 1⁄22 a Cologne mark of fine silver. The French écu was valued at 2+1⁄2 gulden, while the kronenthaler was valued at 2+18⁄40 gulden'
				])
			)
		]
	},
	{
		id: 'X-XGH',
		excerpts: [
			{
				lang: 'it',
				cite: doc(
					'pegolotti-evans-1936',
					'Alla Tana si spendono sommi e aspri d’argento, e pesa lo sommo saggi 45 della Tana, e sono di lega d’once 11 e denari 17 d’ariento fine per libbra.'
				)
			},
			en(
				DOC5(37, [
					'A huge silver hoard from the Dobrudja (Iliescu and Simion 1964) of 23,000 aspers of the Golden Horde and nearly 200 Byzantine hyperpyra included 92 sommi, 87 of them undamaged and varying between 177 g and 219 g but averaging at almost exactly 200 g.'
				])
			),
			en(
				wiki(
					'Golden Horde',
					"Toqta immediately accepted the supremacy of Yuan emperor Temür Öljeytü, and all yams (postal relays) and commercial networks across the Mongol khanates reopened. The Yuan influence seemed to have increased in the Golden Horde as some of Toqta's coins carried 'Phags-pa script in addition to Mongolian script and Persian characters."
				)
			)
		]
	},
	...Object.entries(GOODS_HISTORIES).map(([id, excerpts]) => ({ id, excerpts })),
	...OLDER_HISTORIES.map(([id, ...cites]) => ({
		id,
		excerpts: cites.map((cite) => ({ cite, lang: olderLanguage(id, cite) }))
	})),
	{
		id: 'X-XIK',
		excerpts: [
			en(
				wiki('Ilkhanate', [
					"Gaykhatu had to buy the support of his followers and as a result, ruined the realm's finances. His vizir Sadr-ud-Din Zanjani tried to bolster the state finances by adopting paper money from the Yuan dynasty, which remained largely unsuccessful."
				])
			),
			en(
				DINAR(4, [
					'the Il-khan Ḡāzān and his minister Rašīd-al-Dīn initiated a new system intended to standardize the coinage of all their realm',
					'It was a unit of account, not an actual coin.'
				])
			),
			en(
				DIRHAM(3, [
					'In the new system, the weight of the dirham was set at that of the meṯqāl, about 4.30 grams, and the dinar, formerly a gold coin of 4.25 grams, was defined as six silver dirhams.'
				])
			),
			en(
				PAMUK(7, [
					'went on to produce prodigious quantities of gold and silver coinage which included some of the most interesting examples of calligraphic engraving by an Islamic state. The network of Ilkhanid mints increased dramatically to more than 200 locations'
				])
			)
		]
	},
	{
		id: 'X-CNQ',
		excerpts: [
			en(
				book('peng-1994', 370, [
					'Within the borders of Sichuan, use is made of iron cash. Ten strings of the small cash weigh 65 catties, and large cash weigh 12 catties per string. To buy or sell goods on the streets or in the markets for as much as 3 to 5 strings, the money is hard to carry. Originally, the method of using Exchange Notes was and for long remained a convenience for the people.'
				])
			),
			en(
				book('peng-1994', 370, [
					'Every year when the silk worms matured and the rice and wheat ripened, merchants and others demanded circulatory media and means of payment, and so these were the times when the most Exchange Notes were issued.',
					'Later, however, these rich merchants used the cash they took in to expand their shops, homes, farms and holdings of precious goods. Their management deteriorated, and their wealth decayed. When holders of Exchange Notes brought them in for redemption, the merchants were sometimes unable to cash them, resulting in law suits.'
				])
			),
			en(
				wiki('Jiaozi (currency)', [
					'In 1024, the first series of standard government notes was issued',
					'Emperor Huizong decided in 1105 to replace the Jiaozi with a new form of banknote called the Qianyin (錢引).'
				])
			)
		]
	},
	{
		id: 'X-BZC',
		excerpts: [
			en(
				CHALMERS_SEEN(139, [
					'The first article of the popular Convention of 9th April 1765 (with which law began in British Honduras) provides that “whoever shall be found guilty of profane cursing and swearing shall',
					'forfeit and pay for every such offence the sum of 2s. 6d., Jamaica currency, or the same value in merchantable unchipped logwood',
					'all debts contracted in the Bay of Honduras shall be payable in logwood, unless there shall be a special agreement made between the parties in writing to the contrary.'
				])
			),
			en(
				CHALMERS(140, [
					'in Jamaica currency, and all former debts contracted in Bay currency shall be reduced to Jamaica currency',
					'that all wood under 15 inches shall be deemed unmerchantable, and not admitted in payment for debts',
					'The currency of the Bay was now on a metallic basis. As the system adopted was that of Jamaica, British Honduras suffered under the same disadvantages as that island from the over-rating of gold, and the consequent dearth of silver coin.'
				])
			)
		]
	},
	{
		id: 'X-INQ',
		excerpts: [
			en(
				read(
					'Thurston, E. (1890). History of the Coinage of the Territories of the East India Company in the Indian Peninsula. Madras: Government Press, p. 44',
					'https://archive.org/details/india.history.resource.89602',
					[
						'In 1811 a coinage from Spanish dollars took place at the Madras Mint, consisting of double rupees, single rupees, halves and quarters, and one, two, three, and five fanam pieces. A silver coinage of half and quarter pagodas of dollar silver fineness also took place then. The silver half pagoda weighed 326·73 grs. troy, and was equal to 1¾ Arcot rupee.',
						'The English inscription on the coins is sometimes blundered'
					]
				)
			),
			en(
				CHALMERS(337, [
					'Prior to 1818 the Madras Arcot rupee, of the Fort St. George Mint, as distinguished from other Arcot rupees of native coinage',
					'the silver rupee in Madras was less important than either the gold pagoda',
					'Government ordered the pagoda to pass for either 3½ Arcot rupees or 45 fanams'
				])
			),
			en(
				book('kelly-cambist-1821', 90, [
					'The Arcot Rupee, which is also coined at the Fort St. George Mint',
					'It is divided into 16 Annas or 192 Pice, like the other Rupees.'
				])
			),
			en(
				CHALMERS(338, [
					'proclamation was issued in Madras giving currency to the new standard coin, in lieu of the gold pagoda, at the rate of 350 rupees to 100 pagodas.'
				])
			)
		]
	},
	{
		id: 'X-XWA',
		excerpts: [
			en(
				CHALMERS(59, [
					'For some two centuries accounts were kept in £. s. d',
					'though the coins current were mainly Spanish',
					'mercantile accounts are kept in "dollars and cents," the dollar of account being 4s. 2d. sterling'
				])
			),
			en(
				read(
					'Chalmers, R. (1893). A History of Currency in the British Colonies. London: HMSO, p. 123, on Trinidad',
					'https://archive.org/details/historyofcurrenc00chaluoft',
					[
						'private persons continue to reckon exclusively by dollars and cents, whilst (ii) in the Government offices accounts are kept both in £. s. d. and in $ currency.',
						'the threepenny-piece, which is slowly creeping into use, is commonly called “six cents.”',
						'in the middle of the century a local barber, Francois Declos, stamped his initials on all pence and half-pence (2 cents and 1 cent) which came into his hands',
						'These “Stampees” were freely received at the barber’s valuation.'
					]
				)
			),
			en(
				wiki(
					'British West Indies dollar',
					'In the Eastern Caribbean territories the private sector preferred to use dollar accounts whereas the government preferred to use sterling accounts. In some of the Eastern Caribbean territories, notes were issued by various private banks, denominated in dollars equivalent to 4 shillings 2 pence.'
				)
			)
		]
	},
	{
		id: 'X-TRR',
		excerpts: [
			en(
				book('kalinski-dwilewicz', 176, [
					'The transferable rouble was created as a unit of account and bank money in the international trade of countries associated in the Comecon, without a link to their national currency system.',
					'There was no possibility of exchanging defined amount of national currency for international currency.'
				])
			),
			en(
				book('kalinski-dwilewicz', 176, [
					'But above all, it underlined the possibility of paying for goods and services not only in the country where the receivable was coming from, but also in the other member countries.',
					'Therefore the transferable rouble was not commonly accepted and not exchangeable into goods without limits.'
				])
			),
			en(
				book('kalinski-dwilewicz', 175, [
					'The gold content of the transferable rouble shall be 0.987412 gramme of fine gold.'
				])
			)
		]
	},
	{
		id: 'X-MDK',
		excerpts: [
			en(
				wiki(
					'Transnistrian ruble',
					"In an attempt to protect its financial system, in July 1993, the Transnistrian government bought used Goznak-printed Soviet and Russian notes dated 1961–1992 and modified these notes by applying adhesive stamps bearing the image of General Alexander Vasilyevich Suvorov, founder of Tiraspol, and the notes' corresponding denomination."
				)
			),
			en(
				wiki('Transnistrian ruble', [
					'This currency consisted solely of banknotes and suffered from high inflation, necessitating the issue of notes overstamped with higher denominations. Although issued in 1994, some notes (50 to 5,000 rubles) were issued dated 1993.'
				])
			)
		]
	},
	{
		id: 'X-MDR',
		excerpts: [
			en(
				wiki('Transnistrian ruble', [
					'In 2000, a new ruble was introduced at a rate of 1 new ruble = 1,000,000 second rubles. This new currency consists of both coins and banknotes.',
					'Coins dated 2000 were struck in Warsaw and transported via Ukraine to Transnistria in trucks belonging to the Transnistrian Republican Bank.',
					'on 18 November 2005, the Tiraspol Mint (Тираспольский монетный двор) was opened',
					'On 22 August 2014, the Transnistrian Republican Bank issued coins made of composite materials and come in denominations of 1, 3, 5 and 10 rubles.',
					'The Transnistrian ruble is generally not accepted as currency outside of Transnistria'
				])
			)
		]
	},
	{
		id: 'X-SOH',
		excerpts: [
			en(
				read(
					'Symes, P. “The Bank Notes of Somalia, Part 4”',
					'https://web.archive.org/web/2024/http://www.pjsymes.com.au/articles/somalia(part4).htm',
					[
						'The new currency was ultimately placed into circulation in November 1994 at an exchange rate of 50 Somaliland shillings to the US Dollar and one Somaliland shilling to 100 Somali shillings.',
						'The banknotes issued by the ‘Baanka Somaliland’ consisted of six denominations – 5, 10, 20, 50, 100 and 500 shillings.'
					]
				)
			),
			en(
				read(
					'The Financial Express (Dhaka), “Money sold in kilograms at a unique market in Somaliland”, 14 February 2024',
					'https://thefinancialexpress.com.bd/lifestyle/others/money-sold-in-kilograms-at-a-unique-market-in-somaliland',
					[
						'In Hargeisa, the capital of Somaliland, a peculiar market scene unfolds daily, challenging stereotypical commercial transactions.',
						'Amidst the typical transactions of vegetables and fruits, an unconventional exchange takes centre stage – the buying and selling money.'
					]
				)
			),
			en(
				read(
					'BBC Future, “Somaliland: the surprising place where cash is going extinct”, copy in the Horn Diplomat, 14 September 2017',
					'https://www.horndiplomat.com/?p=12616',
					[
						'With denominations of 500 and 1,000 being the most common, just paying for a few groceries can require a wad of notes, while a medium-sized transaction requires a bag stuffed with the currency. As for moneychangers who make their living exchanging US dollars and euro to shillings on the street, wheelbarrows are often used to move the piles of notes from one street to the next.'
					]
				)
			),
			en(
				read(
					'Radio Ergo, “Somaliland closes black markets with outcry from informal local money changers”, 25 August 2026',
					'https://radioergo.org/en/2026/08/somaliland-closes-black-markets-with-outcry-from-informal-local-money-changers/',
					[
						'Authorities said those exchanging money at rates not commensurate with the new official exchange rate of 11,000 (buying) to 11,100 (selling) Somaliland shillings per US dollar, were operating outside the law. Unlicensed money changers are no longer able to exchange cash through the popular Zaad and eDahab mobile money services.'
					]
				)
			)
		]
	},
	{
		id: 'X-ETS',
		excerpts: [
			en(
				wiki('Ethiopian birr', [
					'The most widely used medium of exchange was blocks of salt called amole tchew (አሞሌ), which were attested in circulation from their origins in the Danakil Depression to as far south as Lake Zway. Use of amole tchew is documented as late as 1911.'
				])
			),
			en(
				read(
					'Álvares, F., Narrative of the Portuguese Embassy to Abyssinia during the Years 1520–1527, trans. Lord Stanley (1881), ch. 44',
					'https://www.gutenberg.org/files/72622/72622-h/72622-h.htm',
					[
						'the salt, which in all the country is current as money',
						'it comes in the shape of bricks. Each stone is a span and a half in length, and four fingers in width and three in thickness, and so it goes loaded on beasts like faggots.',
						'in other parts one meets men laden with salt, which they carry for themselves, and others in order to make profit from fair to fair. So it is worth and current as money, and whoever carries it finds all that he requires.'
					]
				)
			),
			en(
				read(
					'Gobat, S. (1834). Journal of a Three Years’ Residence in Abyssinia, p. 76',
					'https://archive.org/details/journalathreeye00leegoog',
					'At present, the dollar is worth twenty-seven pieces of salt, of about ten inches long, two broad, and one thick. At Gondar it is worth twenty-two, but often not more than fifteen.'
				)
			),
			en(
				read(
					'Pearce, N. (1831). The Life and Adventures of Nathaniel Pearce, vol. II, pp. 199–200',
					'https://archive.org/details/lifeandadventur00coffgoog',
					[
						'the head interpreter',
						'began, as we sat together, to calculate the salt that he imagined the Abuna had received daily, from the time he came into the country till the end of last year',
						'He said that every day, upon an average, he had received one thousand pieces of salt per day, during two years',
						'In Gondar, the salt is more valuable, being sometimes ten pieces only per dollar, and at times as low as six.'
					]
				)
			)
		]
	},
	{
		id: 'X-JPS',
		excerpts: [
			ja(HARIGAMI),
			ja(
				read(HARIGAMI.citation, HARIGAMI.url, [
					'春（2月）1/4，夏（5月）1/4，冬（10月）1/2と3期に分けて支給された。全部を現米で支給することもあるが，通常は一部を金に代えて支給した。',
					'この相場は江戸市中の米価に準拠しているが，財政・米価・旗本救済などの諸点をも考慮して決定された。'
				])
			),
			en(
				wiki('Rice broker', [
					"Daimyōs (feudal lords) received most of their income in the form of rice. Merchants in Osaka and Edo thus began to organize storehouses where they would store a daimyō's rice in exchange for a fee, trading it for either coin or a form of receipt; essentially a precursor to paper money.",
					'The rice brokers in Edo were called fudasashi (札差, "note/bill exchange"), and were located in the kuramae (蔵前, "before the storehouses") section of Asakusa.'
				])
			),
			en(
				read(
					'Mitford, A. B. (1871; edition of 1891). Tales of Old Japan, London: Macmillan, p. 67',
					'https://archive.org/details/talesoldjapan00rede',
					[
						'The koku of rice, in which all revenue is calculated, is of varying value. At the cheapest it is worth rather more than a pound sterling, and sometimes almost three times as much. The salaries of officials being paid in rice, it follows that there is a large and influential class throughout the country who are interested in keeping up the price of the staple article of food.'
					]
				)
			)
		]
	},
	{
		id: 'X-YUL',
		excerpts: [
			it(
				book('bolzon-2014', 119, [
					'valuta introdotta dal colonnello Lenac nell’ottobre del 1945 nella zona jugoslava della Venezia Giulia',
					'Il cambio era fissato a 1 Lira Triestina = 2 Lire italiane.'
				])
			),
			it(
				book('bolzon-2014', 172, [
					'la “Lira B”, più comunemente nota come “jugolira”, la quale consentì all’amministrazione militare di favorire la circolazione di liquidità sul territorio e di tagliare i ponti con il sistema monetario italiano.'
				])
			),
			en(
				read(WORLD_TODAY.citation, WORLD_TODAY.url, [
					'In Zone B, however, various administrative, legal, fiscal, and economic modifications were introduced, all tending towards making the zone uniform with Yugoslavia. As early as October 1945 a special currency, the ‘yugolira’, had been introduced, originally of similar value to the Italian lira but by October 1946 equal to twice its value.'
				])
			),
			it(
				book('bolzon-2014', 278, [
					'Con l’istituzione del TLT le cose non sarebbero migliorate, e i poteri popolari tentarono di porre rimedio alla situazione con una serie di correttivi.',
					'Nel 1949 vennero ritirate le jugolire e nella Zona B entrò in vigore il dinaro, la valuta in uso nella RFPJ.'
				])
			)
		]
	},
	{
		id: 'X-INS',
		excerpts: [
			en(
				read(
					'Desai, G. H. and Clarke, A. B. (1923). Gazetteer of the Baroda State, vol. I, p. 354',
					'https://archive.org/details/in.ernet.dli.2015.94277',
					[
						'The annual output of silver coins from the mint amounted, nearly eighty years ago, to about 75 lakhs of rupees. Each rupee was intrinsically worth 13 annas 11 pies in British currency, but its exchange value was a little more or less than its intrinsic value.',
						'the currency circulated, with exceptions, throughout the Baroda dominion, and the Mahi and Rewa Kantha States.'
					]
				)
			),
			en(
				read(
					'Desai, G. H. and Clarke, A. B. (1923). Gazetteer of the Baroda State, vol. I, p. 360',
					'https://archive.org/details/in.ernet.dli.2015.94277',
					[
						'at about the close of the 19th century there were two silver coins, the Babashahi and the British rupees current in Baroda.',
						'The rate of exchange between the Baroda and British coin ordinarily ranged from 113 to 120 Babashahi coins for 100 British coins.'
					]
				)
			),
			en(
				read(
					'Desai, G. H. and Clarke, A. B. (1923). Gazetteer of the Baroda State, vol. I, p. 356',
					'https://archive.org/details/in.ernet.dli.2015.94277',
					[
						'His Highness’s Government decided upon the substitution of the British for the Babashahi silver coins, temporarily for a period of 50 years and the British coin was thus made a legal tender in the whole of the Raj from 13th February 1901.'
					]
				)
			)
		]
	},
	{
		id: 'X-INJ',
		excerpts: [
			en(
				read(
					'Lawrence, W. R. (1895). The Valley of Kashmír. London: Henry Frowde, p. 242 (read on the page image)',
					'https://archive.org/details/valleyofkashmir00lawr',
					[
						'There are three different rupees in currency in Kashmír besides the British rupee.',
						'The Nának Shahi rupee is passing out of circulation, and the British, or double rupee as it is called, is becoming more and more the coin of the country. The villagers, however, still make their calculations in Khám or Chilki rupees, and great confusion is caused, unless one carefully prefaces an inquiry into prices by a distinct understanding as to the value of the rupee. I have always found the Chilki rupee of 10 annas the best and easiest basis of calculation.'
					]
				)
			),
			en(
				read(
					'Khajuria, A. “Demonetisation of Jammu & Kashmir Currency: 1898”. Daily Excelsior, 1 December 2024',
					'https://www.dailyexcelsior.com/demonetisation-of-jammu-kashmir-currency-1898/',
					[
						'From 31st March 1898, the local currencies-chilkis (widely used in Jammu) and khams (circulated extensively in Kashmir)-would cease to be recognized as legal tender.',
						'To transition to the new currency, the people of J&K were required to deposit their chilkis and khams at royal treasuries in exchange for British rupees.',
						'100 chilkis = 59 British rupees',
						'The demonetisation affected a combined total of 44 lakh coins in circulation, of which 34 lakhs were chilkis and 10 lakhs were khams.',
						'The fixed exchange rates undervalued the local coins, leading to a perceived loss in wealth.'
					]
				)
			)
		]
	},
	{
		id: 'X-ITC',
		excerpts: [
			de(
				read(
					'Noback, C. and Noback, F. (1858). Münz-, Maass- und Gewichtsbuch, “Modena”, p. 489',
					'https://archive.org/details/10291470bsb',
					[
						'Das Werthverhältniss dieser Lira ist also das des französischen Franken',
						'Scudi nuovi zu 5 Lire nuove, ebenfalls wie in Frankreich ausgebracht'
					]
				)
			),
			it(
				read(
					'Crespellani, A. (1884). La zecca di Modena nei periodi comunale ed estense. Modena, p. 175',
					'https://archive.org/details/lazeccadimodena0cres',
					[
						'La caduta dell’Impero Francese, e con esso del primo regno italiano, non permise il totale ritiro delle monete estensi',
						'Francesco, ligio ai voleri dell’Austria, rivolte le sue cure a fare dei Ducati uno staterello austriaco non si curò di aprire la Zecca e di battervi moneta, ma lasciato in vigore il sistema monetario introdotto nel regno italico, riformò con decreto 15 aprile 1819 le tariffe vigenti'
					]
				)
			),
			en(
				read(
					'Liganda, “Monetary History – Modena”',
					'https://liganda.ch/ligmohi/ITMO_monhist.html',
					[
						'The 1819 coinage decree confirmed the prevailing standard. The production of Modenese coins could not be resumed.',
						'In February 1859, the Duchy finally resolved to introduce a distinct currency. The decree specified the Modena-Este Lira as a silver coin equal to the Italian Lire.',
						'The Estense currency for Modena and Reggio never came into being.'
					]
				)
			)
		]
	},
	{
		id: 'X-MDT',
		excerpts: [
			en(
				read(
					'Alsop, G. (1666). A Character of the Province of Maryland, in Hall, C. C., ed. (1910). Narratives of Early Maryland. New York: Scribner, p. 364 (read on the page image)',
					'https://archive.org/details/narrativesofearl00hall',
					[
						'The Inhabitants of this Province are seldom or never put to the affrightment of being robb’d of their money, nor to dirty their Fingers by telling of vast sums: They have more bags to carry Corn, then Coyn',
						'Tobacco is the currant Coyn of Mary-Land, and will sooner purchase Commodities from the Merchant, then money. I must confess the New-England men that trade into this Province, had rather have fat Pork for their Goods, then Tobacco or Furrs'
					]
				)
			),
			en(
				BROCK(221, [
					'In 1732 tobacco was made a legal tender in Maryland at 1d. a pound',
					'As by inspection tobacco is deemed one-fourth better than tobacco before the inspection took place, 12s. 6d. is now the rule and standard for the 100 pounds of tobacco.',
					'In the following year, in the same province, all “trash tobacco” was ordered to be burned, and the tax upon every hogshead of tobacco was 1s. 3d.'
				])
			),
			en(
				BROCK(223, [
					'In 1770 Virginia and Maryland sold 110,000 hogsheads of tobacco to England, the share of Maryland in that to the port of Bristol alone being £300,000. Tobacco was the great currency of Maryland until just before the Revolution.'
				])
			)
		]
	},
	{
		id: 'X-COA',
		excerpts: [
			es(
				read(
					'“Unidad de Poder Adquisitivo Constante”, Spanish Wikipedia',
					'https://es.wikipedia.org/wiki/Unidad_de_Poder_Adquisitivo_Constante',
					[
						'Fue creada el 15 de septiembre de 1972',
						'Con la implantación de la UPAC se estableció el sistema de la Corrección Monetaria',
						'que sería aplicado por las Corporaciones de Ahorro y Vivienda (CAV), para captar recursos del sector privado y luego canalizarlos a la construcción de vivienda.',
						'aumentaron las cuotas mensuales que se debían pagar por ellos, excediendo la capacidad de pago de los propietarios',
						'Como resultado, el 16 de septiembre de 1999 se creó una nueva unidad con la cual se calcularían y ajustarían los créditos. Aparece la Unidad de Valor Real (UVR).'
					]
				)
			),
			es(
				read(
					'Asobancaria. Semana Económica no. 211, 4 June 1999, “El fallo sobre el UPAC” (the view of the banks’ association)',
					'https://asobancaria.com/ws/semanas-economicas/211-BE.pdf',
					[
						'El ahora vilipendiado sistema de valor constante creado en 1972 tuvo la enorme virtud de servir como instrumento de movilización del ahorro de la comunidad hacia la financiación de vivienda. Los resultados son ampliamente exitosos: un millón quinientas mil viviendas financiadas, ochocientos mil créditos vigentes soportados con los ahorros de casi once millones de colombianos.'
					]
				)
			),
			es(
				read(
					'Corte Constitucional de Colombia. Sentencia C-700 of 16 September 1999, on the letters it received',
					'https://www.corteconstitucional.gov.co/relatoria/1999/C-700-99.htm',
					[
						'fueron remitidos numerosos escritos mediante los cuales los deudores del sistema UPAC informaron sobre sus obligaciones hipotecarias y acerca de las distorsiones causadas por la liquidación de las cuotas en valor constante y por los crecientes montos de los saldos.',
						'Densos oficios constan en el expediente, mediante los cuales los peticionarios solicitaron a esta Corporación la eliminación del sistema UPAC'
					]
				)
			)
		]
	},
	{
		id: 'X-CHR',
		excerpts: [
			fr(
				read(
					'Demole, E. (1892). Histoire monétaire de Genève de 1792 à 1848. Genève, pp. 52–53',
					'https://archive.org/details/memoiresetdocusocidarcgeninqu2',
					[
						'les négociants de la ville, impatients de voir se réaliser un changement qui, aux yeux de plusieurs, ne pouvait présenter que des avantages, formèrent une association pour substituer le 1er janvier 1836 le franc à la livre courante dans toutes leurs transactions',
						'le Conseil d’État genevois désormais certain de ne pas rester isolé, cédait enfin au mouvement croissant de l’opinion publique qui réclamait le système monétaire décimal.'
					]
				)
			),
			en(
				wiki('Geneva franc', [
					'The franc replaced the thaler in 1839. It was equal to the French franc. In 1850, the Swiss franc was introduced, with 1 Swiss franc = 1 Geneva franc.',
					'Billon coins were issued in denominations of 1, 2, 4, 5, 10 and 25 centimes. Small numbers of coins were struck in silver for 5 and 10 francs and in gold for 10 and 20 francs.'
				])
			)
		]
	},
	{
		id: 'X-SOL',
		excerpts: [
			en(
				wiki('Italian Somaliland lira', [
					'Decree No.1143 of 18 June 1925 authorized the introduction of the lira as legal tender, replacing the Italian rupee.',
					'During this period, the Bank of Italy at Mogadishu exchanged the rupees for lire at a rate of eight lire per rupee.',
					'Only coins of £5 and £10 were issued, which circulated alongside Italian coins and banknotes. From 1938, banknotes for the Italian East African lira also circulated.'
				])
			)
		]
	},
	{
		id: 'X-VNT',
		excerpts: [
			en(
				wiki('North Vietnamese đồng', [
					'In 1946, aluminium 20 xu, 5 hào and 1 đồng and bronze 2 đồng were issued, with the 20 xu coins dated 1945.',
					'The government (Việt Nam Dân Chủ Cộng Hòa) issued two forms of paper money for this currency, "Vietnamese banknotes" (Giấy Bạc Việt Nam) and "Credit notes" (Tín Phiếu).'
				])
			),
			{
				lang: 'vi',
				cite: read(
					'Thời báo Ngân hàng, “Tiền do các địa phương phát hành: Tín phiếu Trung Bộ (1947–1954) – Kỳ III” (4 February 2026)',
					'https://thoibaonganhang.vn/tien-do-cac-dia-phuong-phat-hanh-tin-phieu-trung-bo-1947-1954-ky-iii-177466.html',
					'Chính phủ quy định 1 đổi 1 nhưng nhân dân yêu quý đồng bạc Việt Nam đã đổi 1 đồng bạc Việt Nam ngang 1,2-1,3 tiền Đông Dương.'
				)
			}
		]
	},
	{
		id: 'X-GQP',
		excerpts: [
			en(
				wiki('Equatorial Guinean peseta', [
					'The coins were the same size as the corresponding Spanish peseta coins and were minted by Madrid.',
					'Three denominations of banknotes were issued dated 12 DE OCTUBRE DE 1969. These were 100, 500 and 1000 pesetas. In 1975, notes denominated in ekuele replaced the peseta guineana at par.'
				])
			),
			es(
				read(
					'El Orden Mundial, “¿Por qué dejó Guinea Ecuatorial de usar la peseta?”',
					'https://elordenmundial.com/por-que-dejo-guinea-ecuatorial-de-usar-la-peseta/',
					[
						'No obstante, esta utilizaba la peseta española como referencia, por lo que su valor era idéntico y su diseño muy similar, sustituyendo los emblemas españoles —escudos o retratos de figuras ilustres— por otros propios de Guinea Ecuatorial.',
						'Sin embargo, Guinea dio un nuevo cambio en 1975, cuando empezó a acuñarse una nueva moneda en un esfuerzo por africanizar el país y borrar el pasado colonial: el ekwele.'
					]
				)
			)
		]
	},
	{
		id: 'X-DZB',
		excerpts: [
			en(
				wiki('Algerian budju', [
					'In the early 19th century, copper coins were issued in denominations of 2 and 5 aspers, billon 1 kharub, silver 3, 4, 6, 8 and 12 muzuna, 1 and 2 budju, and gold 1⁄4, 1⁄2 and 1 sultani.'
				])
			),
			en(
				read(
					'Shaler, W. (1826). Sketches of Algiers. Boston: Cummings, Hilliard, p. 246 (read on the page image)',
					'https://archive.org/details/sketchesofalgier00shal',
					[
						'The basis of the Algerine Metallic Currency is the messoon, a small silver coin, sixty of which are equal to a Spanish dollar. The messoon is subdivided into twenty-nine asperos, a small base coin, resembling bits of tin.',
						'Spanish doubloons and dollars are always current in Algiers, but at a variable agio. The Algerines keep their accounts in pizettas, of eight messoons. Coffee is sold by an imaginary dollar of forty messoons per quintal. The sale and rent of houses and lands are made by an imaginary sequin of seventy-two messoons.'
					]
				)
			)
		]
	},
	{
		id: 'MDC',
		excerpts: [
			en(
				wiki(
					'Moldovan cupon',
					'The cupon was the temporary currency of Moldova between 1992 and 1993. It replaced the Soviet rouble at par and was replaced by the leu at a rate of 1 leu = 1,000 cupoane. Notes issued included 50, 200, 1,000, and 5,000 cupoane. It was issued only in paper form.'
				)
			),
			en(
				read(
					'US Library of Congress (1995). Moldova: A Country Study, “Banking and Finance”',
					'https://countrystudies.us/moldova/29.htm',
					[
						'the annual inflation rate had been 105 percent in 1994, 415 percent in 1993, and a staggering 1,500 percent in 1992.',
						'In the early years of its independence, Moldova used both the Russian ruble and the Moldovan coupon (issued only to residents of Moldova) as its currencies. The leu was introduced in November 1993 to replace these currencies and to escape the inflation in other former Soviet republics.'
					]
				)
			),
			en(
				read(
					'Moldpres, “29 November 1993: national currency Moldovan leu introduced in Moldova”',
					'https://www.moldpres.md/eng/other/29-november-1993-national-currency-moldovan-leu-introduced-in-moldova-',
					[
						'On 24 November 1993, President Mircea Snegur issued the decree, On the introduction of the national currency of the Republic of Moldova.',
						'Starting from 18:00, on 2 December 1993, the leu is regarded as the sole legal payment means on the territory of Moldova.'
					]
				)
			)
		]
	},
	{
		id: 'X-VNO',
		excerpts: [
			en(
				wiki('North Vietnamese đồng', [
					'In 1951, the National Bank of Vietnam (Ngân hàng quốc gia Việt Nam, not to be confused with its Southern counterpart) introduced notes for 20, 50, 100, 200, 500 and 1000 đồng, with 5000 đồng notes added in 1953. These were the only circulating currency between 1951 and 1958.'
				])
			),
			en(
				wiki('North Vietnamese đồng', [
					'In 1954, this became the currency of the newly recognized state of North Vietnam, with an exchange rate to the still circulating piastre and South Vietnamese đồng of 32 northern đồng = 1 piastre or southern đồng. In 1956, the đồng was pegged to the Chinese renminbi yuan at a rate of 1.47 đồng = 1 yuan. On 28 February 1959, another đồng replaced the second at a rate of 1 1959 đồng = 1000 1951 đồng.'
				])
			)
		]
	},
	{
		id: 'UYI',
		excerpts: [
			es(
				read(
					'Uruguay, Decreto N° 210/002 (12 June 2002), preamble and art. 1',
					'https://www.impo.com.uy/bases/decretos/210-2002',
					[
						'se estima conveniente introducir una nueva unidad de cuenta basada en la variación pasada del IPC, que contribuya al lanzamiento de Títulos Valores indexados según el referido índice.',
						'Créase la Unidad Indexada (UI) la que tendrá un valor de $ 1,oo (pesos uruguayos uno) el día 1º de junio de 2002.'
					]
				)
			),
			es(
				read(
					'Uruguay, Ley N° 17.761 (12 May 2004), arts. 1–2',
					'https://docs.uruguay.justia.com/nacionales/leyes/ley-17761-may-12-2004.pdf',
					[
						'Créase la Unidad Indexada (UI) la que tendrá un valor de $ 1,2841 (pesos uruguayos uno con dos mil ochocientos cuarenta y un diezmilésimos), al día 1º de agosto de 2003.',
						'la UI variará diariamente hasta acumular la misma variación que haya acumulado el Índice de Precios al Consumo durante el mes inmediato anterior'
					]
				)
			)
		]
	},
	{
		id: 'UYW',
		excerpts: [
			es(
				read(
					'Uruguay, Ley N° 19.608 (13 April 2018), arts. 1–2',
					'https://www.impo.com.uy/bases/leyes/19608-2018',
					[
						'Créase la Unidad Previsional (UP) la que tendrá un valor inicial de $ 1,00 (pesos uruguayos uno) el último día calendario del mes de entrada en vigencia de la presente ley.',
						'la UP variará diariamente hasta acumular la misma variación que haya acumulado el Índice Medio de Salarios Nominales durante el mes inmediato anterior'
					]
				)
			),
			es(
				read(
					'Uruguay, Ministerio de Economía y Finanzas (2019). Exposición de Motivos, § 2.1',
					'https://www.gub.uy/ministerio-economia-finanzas/node/1564',
					[
						'Con la oferta de títulos públicos denominados en UP de mediana y larga madurez, junto a los cambios normativos en materia actuarial y paramétrica dispuestos por el Banco Central, las compañías aseguradoras públicas y privadas de fondos previsionales (que operan en el mercado de rentas vitalicias), las cajas paraestatales (que tienen a su cargo el pago de las jubilaciones y pensiones profesionales) y el Fideicomiso de la Seguridad Social, cuentan ahora con instrumentos de mercado más idóneos para el calce de monedas y plazos entre sus activos y obligaciones.'
					]
				)
			)
		]
	},
	{
		id: 'X-TTD',
		excerpts: [
			en(
				wiki('Trinidad and Tobago dollar', [
					'Government offices kept their accounts in British pounds, shillings, and pence until the year 1935. The Currency Interpretation Ordinance of 1934 replaced the system of pounds, shillings and pence with the dollar, retaining the fixed exchange rate of 1 dollar for every 4 shillings 2 pence.',
					'From 1949, with the introduction of the British West Indies dollar, the currency of Trinidad and Tobago became officially tied up with that of the British Eastern Caribbean territories in general.'
				])
			)
		]
	},
	{
		id: 'X-PLF',
		excerpts: [
			en(
				wiki('Danzig gulden', [
					"From 1914 to 1923, Danzig used the German Papiermark and issued several local 'emergency notes'. Inflation during 1922–23 averaged roughly 2,440% per month.",
					'In July 1923 it was announced that a new and independent currency (the gulden) was being established with the approval of the League of Nations finance committee to replace the German mark.'
				])
			)
		]
	},
	{
		id: 'X-XIS',
		excerpts: [
			en(
				wiki('Indo-Scythians', [
					'Azes is connected to the Bimaran casket, one of the earliest representations of the Buddha. The reliquary was used for the dedication of a stupa in Bamiran, near Jalalabad in Afghanistan, and placed inside the stupa with several coins of Azes.',
					'Coinage of the period, such as that of Rajuvula, tends to be crude. It is also debased; the silver content becomes lower and bronze content higher, an alloying technique suggesting a lack of wealth.'
				])
			),
			en(
				read(
					'Whitehead, R. B. (1914). Catalogue of Coins in the Panjab Museum, Lahore, vol. I: Indo-Greek Coins, Oxford: Clarendon Press, p. 93',
					'https://archive.org/details/catalogueofcoins01lahouoft',
					[
						'I know it is generally held that Azes came before Azilises, but the coins are so far our only testimony, and the silver coins of Azilises are better executed and earlier in style than those of Azes.',
						'The dynasties of Maues and Vonones coined extensively in silver and copper, but like the Indo-Greek princes, they did not strike gold.'
					]
				)
			)
		]
	},
	{
		id: 'X-OMS',
		excerpts: [
			en(
				wiki('Omani rial', [
					'Until 1940, the Indian rupee and the Maria Theresa thaler (known locally as the rial due to its similar size to the Spanish eight-real coin) were the main currencies circulating in Muscat and Oman, as the state was then known, with Indian rupees circulating on the coast and thaler in the interior.'
				])
			),
			en(
				wiki('Omani rial', [
					'On 7 May 1970 the Saidi rial (named after the House of Al Said, not to be confused with Saudi riyal) was introduced as the currency of Oman to replace the Gulf rupee. It was equal to the British pound sterling and 1 Saidi rial = 21 Gulf rupees. The Saidi rial was subdivided into 1000 baisa. The Omani rial replaced the Saidi rial at par on 11 November 1972.'
				])
			)
		]
	},
	{
		id: 'COU',
		excerpts: [
			es(
				read(
					'Corte Constitucional de Colombia, Sentencia C-383 de 1999 (27 May 1999), §§ 4.7–4.8, as quoted in Sentencia C-700 de 1999 (on the UPAC, the unit that the UVR replaced)',
					'https://www.corteconstitucional.gov.co/relatoria/1999/c-700-99.htm',
					[
						'al incluír como factor de la actualización del valor de la deuda el de la variación de las tasas de interés en la economía, se incurre en un desbordamiento de la obligación inicial',
						'Semejante sistema para la financiación de vivienda, no resulta a juicio de la Corte adecuado para permitir la adquisición y conservación de la misma',
						'sobre todo si se tiene en cuenta que los reajustes periódicos de los ingresos de los trabajadores y de las capas medias de la población no se realizan conforme a la variación de las tasas de interés en la economía, sino bajo otros criterios'
					]
				)
			),
			es(
				read(
					'Colombia, Ley 546 de 1999, art. 3',
					'https://web.archive.org/web/20261209133439/http://www.secretariasenado.gov.co/senado/basedoc/ley_0546_1999.html',
					[
						'La Unidad de Valor Real (UVR) es una unidad de cuenta que refleja el poder adquisitivo de la moneda',
						'El Gobierno Nacional determinará la equivalencia entre la UVR y la Unidad de Poder Adquisitivo Constante, UPAC'
					]
				)
			)
		]
	},
	{
		id: 'X-CTC',
		excerpts: [FUNDING_ACT]
	},
	{
		id: 'X-NCC',
		excerpts: [FUNDING_ACT]
	},
	{
		id: 'X-NHC',
		excerpts: [FUNDING_ACT]
	},
	{
		id: 'X-RIC',
		excerpts: [FUNDING_ACT]
	},
	{
		id: 'X-CNK',
		excerpts: [
			en(
				book('morse-1908', 151, [
					'The Haikwan tael is the currency in which duties are levied by the Imperial Maritime Customs, but it is a purely fictitious and non-existent currency.',
					'the invariable practice is to pay all Customs obligations in local currency at a rate of conversion settled on the opening of each of the several Customs Offices, now forty in number.'
				])
			),
			en(
				doc('cij-1934-1', [
					'the China Maritime Customs employed the Haikwan tael, which was a silver unit of account. It was never minted nor was it used in any field apart from the Customs. In 1930 the Customs gold unit was adopted for the payment of duties'
				])
			)
		]
	},
	{
		id: 'X-MMJ',
		excerpts: [
			en(
				book('huff-2020', 85, [
					'In the rice-producing areas of Thailand, Indochina and Burma, peasant rice growers held Japanese notes as a store of value.'
				])
			),
			en(
				book('huff-2020', 105, [
					'As the war went on, scrip was, however, increasingly shunned as a store of value.'
				])
			),
			en(
				book('huff-2020', 110, [
					'The Philippines and Malaya both demonetized Japanese currency.',
					'Nor, contrary to expectations, was it accorded post-war value in Burma.'
				])
			)
		]
	},
	{
		id: 'X-SAH',
		excerpts: [
			en(
				wiki('Hejaz riyal', [
					'In 1916, bronze coins were issued for 1⁄8, 1⁄4, 1⁄2 and 1 qirsh together with silver 5, 10 and 20 qirsh. Gold 1 dinar coins were also minted. Turkish and Egyptian coins and Maria Theresa thaler, were countermarked for use in Hejaz, with the name of the kingdom in Arabic: الحجاز.'
				])
			)
		]
	}
];

/** The text shown: the source's words, its parts joined where some are left out. */
export const excerptText = (cite: Citation): string =>
	(Array.isArray(cite.quote) ? cite.quote : [cite.quote ?? '']).join(' […] ');

export const HISTORY_CITES = HISTORIES.flatMap((h) =>
	h.excerpts.map((e, i) => ({ label: `HISTORIES.${h.id} excerpt ${i + 1}`, cite: e.cite }))
);

/** Every passage with its currency, for other lists that cite the same source (held.ts). */
export const HISTORY_PASSAGES = HISTORIES.flatMap((h) =>
	h.excerpts.map((e) => ({ id: h.id, cite: e.cite }))
);

/** A work's key: passages from one work, next to each other, are shown as one quotation. */
const workOf = (c: Citation) => c.book ?? c.doc ?? c.article ?? c.url;

/** A work's citation with every page cited from it ("…, p. 179" or "…, pp. 181, 197"). */
function withPages(cites: Citation[]): string {
	const first = cites[0]!;
	const pages = [...new Set(cites.flatMap((c) => (c.page === undefined ? [] : [c.page])))];
	if (!first.book || !pages.length) return first.citation;
	const work = first.citation.replace(/, p\. \d+$/, '');
	return `${work}, ${pages.length > 1 ? 'pp.' : 'p.'} ${pages.join(', ')}`;
}

/** A sentence's end, with any closing quotation mark. */
const ENDS = /[.!?。]["”’」』]?$/u;

/**
 * One quotation's paragraphs, with "[…]" wherever the source's words are left out: between two
 * passages unless the second `follows` (then they are one paragraph), and where a passage starts
 * or stops mid-sentence.
 */
export function marked(excerpts: Excerpt[]): string[] {
	const paragraphs: string[] = [];
	for (const e of excerpts) {
		const text = excerptText(e.cite);
		if (e.follows && paragraphs.length) paragraphs[paragraphs.length - 1] += ` ${text}`;
		else paragraphs.push(text);
	}
	return paragraphs.map((p, i) => {
		const cutBefore = i > 0 || /^\p{Ll}/u.test(p);
		// A gap already marked at the end of the paragraph before needs no second mark.
		const before = cutBefore && !(i > 0 && !ENDS.test(paragraphs[i - 1]!)) ? '[…] ' : '';
		return `${before}${p}${ENDS.test(p) ? '' : ' […]'}`;
	});
}

/** A currency's passages as quotations: those next to each other from one work together. */
export function quotations(h: History): CurrencyHistory['quotes'] {
	const groups: Excerpt[][] = [];
	for (const e of h.excerpts) {
		const last = groups.at(-1)?.at(-1);
		if (last && workOf(last.cite) === workOf(e.cite) && last.lang === e.lang)
			groups.at(-1)!.push(e);
		else groups.push([e]);
	}
	return groups.map((g) => {
		const lang = g[0]!.lang;
		const context = g.flatMap((e) => e.cite.context ?? []).join(' ');
		return {
			paragraphs: marked(g),
			...(lang ? { lang } : {}),
			source: { citation: withPages(g.map((e) => e.cite)), url: g[0]!.cite.url },
			...(context ? { context } : {})
		};
	});
}

const wordsOf = (text: string): string[] => text.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];

/** Runs of this many words are compared; a shorter sentence is compared whole. */
const RUN = 8;
const runs = (words: string[]): string[] =>
	words.length <= RUN
		? [words.join(' ')]
		: words.slice(RUN - 1).map((_, i) => words.slice(i, i + RUN).join(' '));

/**
 * Whether `sentence` is already in `shown`, texts on the same page: at least half its runs of words
 * are. Not only word for word, as an article may have been edited since the passage was copied.
 */
export function repeats(sentence: string, shown: string[]): boolean {
	const own = runs(wordsOf(sentence));
	if (!own[0]) return false;
	const page = shown.map((t) => ` ${wordsOf(t).join(' ')} `);
	return own.filter((r) => page.some((t) => t.includes(` ${r} `))).length >= own.length / 2;
}

/**
 * Split after a sentence's end, where the next starts with a capital, a figure or a quotation mark.
 * A piece under five words stays with the one before: it is mostly an abbreviation's ("No. 14").
 */
export function sentencesOf(text: string): string[] {
	const out: string[] = [];
	for (const s of text.split(/(?<=[.!?]["”’)]?)\s+(?=["“‘(]?[\p{Lu}\p{N}])/u))
		if (out.length && (wordsOf(s).length < 5 || /\b(No|\p{Lu})\.$/u.test(out.at(-1)!)))
			out[out.length - 1] += ` ${s}`;
		else out.push(s);
	return out;
}

/**
 * A currency's passages without the sentences its page shows already: in `shown` (the article's
 * opening, a further section) or an earlier passage. What is left out is marked "[…]", as any gap.
 */
export function withoutRepeats(h: History, shown: string[]): History {
	const seen = [...shown];
	const excerpts: Excerpt[] = [];
	let cut = false;
	for (const e of h.excerpts) {
		const parts: string[] = [];
		let last = false;
		for (const part of [e.cite.quote ?? ''].flat()) {
			let run: string[] = [];
			const close = () => {
				if (run.length) parts.push(run.join(' '));
				run = [];
			};
			for (const s of sentencesOf(part)) {
				last = repeats(s, seen);
				if (last) close();
				else run.push(s);
			}
			close();
		}
		seen.push(excerptText(e.cite));
		if (parts.length) {
			const { follows, ...rest } = e;
			const unbroken = follows && !cut && excerptText(e.cite).startsWith(parts[0]!);
			const quote = parts.length === 1 ? parts[0]! : parts;
			excerpts.push({
				...rest,
				cite: { ...e.cite, quote },
				...(unbroken ? { follows } : {})
			});
		}
		cut = last;
	}
	return { ...h, excerpts };
}

/**
 * Currencies whose Wikipedia article is not about them first of all, but about a wider subject, a
 * neighbour, a successor or another period: their passages come before it, to say what the currency
 * was. Any other article introduces the currency and comes first. Judged by reading each page.
 */
export const ARTICLE_LAST: ReadonlySet<CurrencyId> = new Set(
	'ADP AFA ALK AOK AON AOR BGL BGM BUK BYB BYR COU CSD ISJ MKN MTP MVP MXP MZM NIC ROL SUR TMM TRL UGS UYI UYP UYW X-ALF X-AMT X-AOZ X-ARF X-ATC X-ATP X-AUC X-BCF X-BDT X-CNB X-CNG X-CNK X-CNL X-CNR X-CNT X-CWP X-DEF X-DKC X-DKM X-DKR X-DOR X-DOS X-EGQ X-ESE X-ESR X-GBP-AU X-GBP-ZA X-GRC X-HKJ X-HTA X-HTB X-HUD X-HUT X-IEO X-ING X-INM X-INT X-INW X-ITE X-ITM X-ITT X-KPA X-KRJ X-LBN X-LSP X-MGC X-MLC X-MMS X-MXC X-NGC X-NIR X-NLL X-OMS X-OTK X-PEB X-PLB X-PLF X-PLO X-QDR X-ROE X-ROU X-RSM X-RSN X-RSO X-RUE X-RUK X-RUM X-SAN X-THS X-TTD X-UGC X-USC X-USD-ZW X-USN X-UYN X-VNL X-VNQ X-XDH X-XFL X-XGK X-XIS X-XMA X-XMS X-XRG X-XTA X-XWG X-XWS X-YUF X-YUG X-YUO XAG XAU YUD YUM YUN YUR ZMK'.split(
		' '
	)
);

/**
 * The passages of a currency known by several codes (Currency.eras) under its entry, oldest code
 * first: the codes share one page, the entry's.
 */
export function byPage(
	histories: readonly History[],
	currencies: readonly Pick<Currency, 'id' | 'eras'>[]
): History[] {
	const of = new Map(histories.map((h) => [h.id, h]));
	const entryOf = new Map(currencies.flatMap((c) => (c.eras ?? []).map((e) => [e.id, c] as const)));
	const done = new Set<CurrencyId>();
	return histories.flatMap((h) => {
		const entry = entryOf.get(h.id);
		if (!entry) return [h];
		if (done.has(entry.id)) return [];
		done.add(entry.id);
		const excerpts = entry.eras!.flatMap((e) => of.get(e.id)?.excerpts ?? []);
		return [{ ...h, id: entry.id, excerpts }];
	});
}

/**
 * For the details file: each page's passages, less what `shown` says it has already. A currency
 * whose passages are all there has none.
 */
export function historiesByCurrency(
	shown: (id: CurrencyId) => string[] = () => [],
	currencies: readonly Pick<Currency, 'id' | 'eras'>[] = []
): Record<CurrencyId, CurrencyHistory> {
	return Object.fromEntries(
		byPage(HISTORIES, currencies)
			.map(
				(h) =>
					[
						h.id,
						{
							...(shown(h.id).length && !ARTICLE_LAST.has(h.id)
								? { articleFirst: true as const }
								: {}),
							quotes: quotations(withoutRepeats(h, shown(h.id)))
						}
					] as const
			)
			.filter(([, h]) => h.quotes.length)
	);
}
