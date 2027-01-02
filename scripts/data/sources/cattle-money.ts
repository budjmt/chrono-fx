/**
 * Cattle as a measure of worth in seven more places (R-181): Rome, Wales, Scotland and Iceland (agreed by the
 * user on 2026-12-31), and ancient India, Sasanian Iran and Old Saxony (2027-01-01), beside the ox of early Greece
 * (`X-XOX`) and the milch cow of Ireland (`X-IEB`).
 *
 * Each is a currency of its own, as its law set its own value: a cow was an ounce of silver in Ireland,
 * three in Wales, three ores in Scotland and 120 ells of cloth in Iceland. One for all would have no value.
 * What they share is the animal, so each is tied, one to one, to the good "cattle" (`X-XCT`), for the method
 * "in cattle" (SAME_ANIMAL, read by livestock.ts). That works in years with no value in metal too.
 *
 * The evidence, and what was left out, are in docs/research/m0-data-sources.md, "Cattle as money".
 */
import type { Currency, CurrencyId, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, doc, read, type Citation } from '../cite.js';
import type { AncientAnchor, AncientSeries } from './ancient.js';
import { TROY_OUNCE } from './bullion.js';

const cow = {
	// No sign of its own: a cow (Noto Emoji; drawn by the app's font).
	symbol: '🐄',
	symbolSource: 'emoji',
	minorUnits: 0,
	issuers: [],
	region: 'europe',
	kind: 'national',
	metal: 'XAG'
} as const satisfies Partial<Currency>;

export const CATTLE_MONEY: Currency[] = [
	{
		...cow,
		id: 'X-XRB', // bos
		name: 'Ox (early Rome)',
		symbol: '🐂',
		issuers: [],
		aliases: ['ox', 'oxen', 'bos', 'boves', 'cattle', 'pecus', 'pecunia', 'Roman Republic'],
		// From the Aternian law, which priced the cattle of fines, to the Julian-Papirian, which had them paid in bronze
		validFrom: -453,
		validTo: -429
	},
	{
		...cow,
		id: 'X-GBB', // buwch
		name: 'Cow (Wales)',
		issuers: [],
		aliases: ['cow', 'kine', 'buwch', 'cattle', 'galanas', 'Wales', 'Hywel Dda', 'Welsh law'],
		// From Hywel Dda's laws, by tradition of about 945, to the Statute of Rhuddlan
		validFrom: 945,
		validTo: 1284
	},
	{
		...cow,
		id: 'X-GBK', // ky, kine
		name: 'Cow (Scotland)',
		issuers: [],
		aliases: ['cow', 'ky', 'kine', 'cattle', 'cro', 'Scotland', 'Brets and Scots'],
		// The laws of the Brets and Scots, usually put under David I (from 1124), and banned by Edward I in 1305
		validFrom: 1124,
		validTo: 1304
	},
	{
		...cow,
		id: 'X-ISG', // kúgildi
		name: 'Cow-value (Iceland)',
		issuers: [],
		aliases: ['kúgildi', 'kugildi', 'kvígildi', 'cow', 'cow value', 'cattle', 'Iceland'],
		// From a church charter of 1186 to the 15th century; leases counted in it later still
		validFrom: 1186,
		validTo: 1500
	},
	{
		...cow,
		id: 'X-INX', // go
		name: 'Cow (ancient India)',
		issuers: [],
		region: 'asia',
		aliases: ['cow', 'cows', 'go', 'dhenu', 'cattle', 'Vedic', 'Rigveda', 'India', 'dakshina'],
		// By the Rigveda's latest usual date, to the last price used (R-187). Law books count penances in cows later still.
		validFrom: -999,
		validTo: 700
	},
	{
		...cow,
		id: 'X-IRO', // ox
		name: 'Ox (Sasanian Iran)',
		symbol: '🐂',
		issuers: [],
		region: 'asia',
		aliases: [
			'ox',
			'oxen',
			'staora',
			'cattle',
			'Avesta',
			'Vendidad',
			'Videvdad',
			'Sasanian',
			'Zoroastrian'
		],
		// The Sasanian empire's years: its Avesta had the Vendidad among its books of law. The text is older.
		validFrom: 224,
		validTo: 651
	},
	{
		...cow,
		id: 'X-DEY', // a yearling
		name: 'Yearling ox (Old Saxony)',
		symbol: '🐂',
		issuers: [],
		aliases: [
			'ox',
			'bullock',
			'yearling',
			'bos anniculus',
			'solidus',
			'cattle',
			'Saxons',
			'Saxony'
		],
		// From Charlemagne's capitulary of 797 to the Law of the Saxons, about 803
		validFrom: 797,
		validTo: 803
	}
];

const THAYER = 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts';
const GELLIUS = read(
	'Aulus Gellius, Attic Nights 11.1.2 (Loeb Classical Library, vol. II, 1927; LacusCurtius)',
	`${THAYER}/Gellius/11*.html`,
	[
		'consisting of two sheep and thirty oxen each day',
		'oxen and sheep were brought, now of small, again of greater value',
		'Therefore later, by the Aternian law, the value of a sheep was fixed at ten pieces of brass, of the cattle at a hundred apiece.'
	]
);
const FRANK = read(
	'Frank, T. (1923). A History of Rome. New York: Henry Holt, ch. V (LacusCurtius)',
	`${THAYER}/secondary/FRAAHR/5*.html`,
	[
		'An average ox was considered worth 100 bronze asses, and a head of sheep 10 asses.',
		'A pound of silver was considered worth about 120 pounds of bronze'
	]
);
const SEEBOHM = (quote: string | string[]) =>
	read(
		'Seebohm, F. (1902). Tribal Custom in Anglo-Saxon Law. London: Longmans, Green',
		'https://www.gutenberg.org/ebooks/56145',
		quote
	);
// Both passages read on the page images, 2027-01-01.
const WELSH_LAW = (page: number, quote: string) =>
	read(
		`The Laws of Howel the Good, from Harleian MS 4353, about 1285, in Welsh Medieval Law, translated by A. W. Wade-Evans (Oxford, 1909), p. ${page}`,
		'https://archive.org/details/welshmedievallaw00howeuoft',
		quote
	);
const GALANAS = WELSH_LAW(
	168,
	'The galanas of each of them is paid with six kine and six score kine with three augmentations.'
);
const WELSH_COW = WELSH_LAW(
	218,
	'two pence for the season and four legal pence for the second calf bearing, and so it is three score pence in value'
);
const WELSH_POUNDS = SEEBOHM(
	'The galanas of the uchelwr or breyr being 120 cows, and the cow being reckoned at three scores or ounces of silver, the galanas would equal 360 scores or ounces, or thirty pounds of silver.'
);
/** A court in Dyffryn Clwyd, 10 June 1295, read on the page image, 2027-01-01 (R-187). */
const RUTHIN_COW = read(
	'Roberts, R. A. (Ed.) (1893). The Court Rolls of the Lordship of Ruthin or Dyffryn-Clwydd of the Reign of King Edward the First. London: C. J. Clark, p. 4',
	'https://archive.org/details/courtrollsoflord00ruth',
	'the cow by judgment remains to the lord, price 5s.'
);
const CRO = read(
	'Leges inter Brettos et Scottos, in Seebohm, F. (1902). Tribal Custom in Anglo-Saxon Law. London: Longmans, Green',
	'https://www.gutenberg.org/ebooks/56145',
	'Cro le rei descoce est · mile vaches · u · treis mil ores · e fet a sauer treis ores · a la vache.'
);
const INNES = read(
	'Scotland in the Middle Ages, ch. VI, “Vestiges of Ancient Law” (Electric Scotland)',
	'https://electricscotland.com/history/middleages/chapter6.htm',
	"The system of compensation prescribed in it, commences at the top of society. The estimation, or appraising as we should say in vulgar parlance, of the king of Scots, was a thousand cows, or three thousand of the coin called ores, each of which was equal to sixteen pennies. The king's son, or an earl, was estimated at seven score cows and ten. An earl's son, or a thane, at a hundred cows."
);
/** The king of Scots' accounts of 1264–66, read on the page images, 2027-01-01 (R-187). */
const EXCHEQUER = (page: number, quote: string) =>
	read(
		`Stuart, J., & Burnett, G. (Eds.) (1878). The Exchequer Rolls of Scotland, vol. I. Edinburgh: H.M. General Register House, p. ${page}`,
		'https://archive.org/details/rotuliscaccariir01scot',
		quote
	);
const KINROSS_COWS = EXCHEQUER(16, 'Inde venduntur quadraginta vacce pro decem libris');
const KINTYRE_COWS = EXCHEQUER(11, 'viginti vaccas pro tribus libris');
const KUGILDI = read(
	'Love, J. and others (2020). A Lexicon of Medieval Nordic Law. Cambridge: Open Book Publishers, appendix D1 (CC BY 4.0)',
	'https://books.openbookpublishers.com/10.11647/obp.0188/appendixD1.xhtml',
	'120 alnar, which was the value of one cow (1 kúgildi), the equivalent of 1 hundrað'
);
const SIGURDSON = read(
	'Sigurdson, E. (2011). The Church in Fourteenth-Century Iceland (thesis, University of Leeds), table 1 and the text beside it',
	'https://etheses.whiterose.ac.uk/id/eprint/2610/1/Erika_Sigurdson_Thesis_2011.pdf',
	[
		'The two most commonly used units of currency were the hundred (hundráð) which represented 120 ells of vaðmál, or homespun woollen cloth, and the kúgildi, the value of a cow.',
		'in the fourteenth century these two units were equal'
	]
);
const MCCOOEY = book('mccooey-2017', 83, [
	'a kúgildi became fixed at this value in the first half of the fourteenth century',
	'a kúgildi could fluctuate in value between 72 álnir (12 aurar) and 120 álnir (20 aurar), based on máldagar evidence',
	'the Árnes price-list shows that a kúgildi could have been valued as high as 33 aurar'
]);
const MCCOOEY_USE = book('mccooey-2017', 83, [
	'Sometimes in the sagas, the value of property might be given in kúgildi, as in Sturlunga saga, when it records that an individual had investments worth a hundred kúgildi in addition to ten estates.',
	'This does not mean that the character had under his control 100 cows, but that it was the value assigned to his rents, which made him a wealthy individual.'
]);
const VEDIC_INDEX = read(
	'Macdonell, A. A., & Keith, A. B. (1912). Vedic Index of Names and Subjects, vol. I. London: John Murray, p. 196',
	'https://archive.org/details/vedicindexofname01macduoft',
	[
		'Sale appears to have regularly consisted in barter in the Rigveda',
		'There is little evidence of a standard of value in currency having been adopted. When no specific mention is made of the standard, the unit was probably the cow.'
	]
);
const KANE = (volume: number, page: string, quote: string | string[]) =>
	read(
		`Kane, P. V. (1930–1962). History of Dharmaśāstra, vol. ${volume}. Poona: Bhandarkar Oriental Research Institute, p. ${page}`,
		`https://archive.org/details/HistoryOfDharmasastraancientAndMediaevalReligiousAndCivilLawV.${volume}`,
		quote
	);
const KANE_COWS = KANE(
	4,
	'128',
	'one should substitute the gift of one cow for Prājāpatya penance, of two cows for Sāntapana, of three cows for Parāka, Tapta-kṛcchra and Ati-kṛcchra and eight for Cāndrāyaṇa'
);
/**
 * The price of an ox in a Buddhist birth story (R-187, 2027-01-01). It replaces the 32 paṇas that Kane's "Kātyāyana"
 * gives for a cow: those words open the Mūlyādhyāya, a ritual list of money for priests in place of animals, which
 * Kashikar puts in the 10th to 16th century, not in the time of the jurist Kātyāyana.
 */
const JATAKA_OXEN = read(
	'The Jātaka, or Stories of the Buddha’s Former Births, vol. II, no. 257, translated by W. H. D. Rouse (Cambridge, 1895), p. 212',
	'https://ancient-buddhist-texts.net/English-Texts/Jataka/257.htm',
	'you shall yourself pay him twenty-four pieces of money as the price of the oxen'
);
const JATAKA_KAHAPANA = read(
	'Rhys Davids, C. A. F. (1901). Notes on early economic conditions in Northern India. Journal of the Royal Asiatic Society, pp. 859–888',
	'https://buddhism.lib.ntu.edu.tw/FULLTEXT/JR-ENG/car.htm',
	[
		'the unit of current money in Buddhist times was evidently the bronze kahapana',
		'A pair of oxen cost 24 pieces.'
	]
);
const JATAKA_DATE = read(
	'Wikipedia, “Jataka tales”',
	'https://en.wikipedia.org/wiki/Jataka_tales',
	'The tales are dated between 300 BCE and 400 CE.'
);
/** A cow's price in a Jain teaching story of the later 7th century (R-187, 2027-01-02), read on the page images. */
const CURNI_COW = read(
	'Āvaśyakacūrṇi, part I (Ratlam: Rishabhdev Kesharimal, 1928), leaf 117, in Prakrit: “How is she to be had? For fifty.”',
	'https://jainqq.org/explore/006203/123',
	'किह लब्भति ?, पंचासतेण'
);
const CURNI_JAIN = read(
	'Jain, J. C. (1947). Life in Ancient India as Depicted in the Jain Canons. Bombay: New Book Company, p. 121',
	'https://jainqq.org/explore/011077/123',
	'a cow for fifty coins'
);
const CURNI_DATE = read(
	'Chatterjee, A. K. (2000). A Comprehensive History of Jainism. New Delhi: Munshiram Manoharlal, p. 229',
	'https://jainqq.org/explore/022803/255',
	[
		'he wrote this work in Śaka 598 corresponding to AD 676',
		'The following cūrṇīs are generally attributed to him'
	]
);
const CURNI_RUPAKAS = read(
	'Sen, M. (1975). A Cultural Study of the Niśītha Cūrṇi. Amritsar: Sohanlal Jaindharma Pracharak Samiti, pp. 225–226',
	'https://jainqq.org/explore/001743/246',
	'the prices of all the articles in the NC. are given according to this standard of Pāḍaliputtaga money'
);
const VENDIDAD = (page: string, quote: string | string[]) =>
	read(
		`The Zend-Avesta, part I: The Vendîdâd, translated by J. Darmesteter (Sacred Books of the East IV, Oxford, 1880), p. ${page}`,
		'https://archive.org/details/MullerSacredBooksOfTheEastVolIV1880TheZendAvesta',
		quote
	);
const OX_CONTRACT = VENDIDAD('35', [
	'the third is the contract to the amount of a sheep; the fourth is the contract to the amount of an ox',
	'he shall give in pledge the amount of the ox-contract'
]);
const OX_ISTIRS = VENDIDAD('35, notes 2 and 3, from the Pahlavi commentary', [
	'To the amount of 12 istîrs (=48 dirhems)',
	'An istîr (στατήρ) is as much as 4 dirhems (δραχμή).'
]);
const OX_GRADES = read(
	'Gignoux, P. (1995). Dirham i. In Pre-Islamic Iran. Encyclopædia Iranica, VII/4, pp. 424–428',
	'https://www.iranicaonline.org/articles/dirham/dirham-i-in-pre-islamic-iran/',
	'a cow 12, 14, or 30 stērs, depending on whether it was of inferior, medium, or superior quality (Vd. 7.41)'
);
const HEALER = VENDIDAD(
	'85',
	'he shall heal the master of a house for the value of an ox of low value; he shall heal the lord of a borough for the value of an ox of average value; he shall heal the lord of a town for the value of an ox of high value'
);
const HEALER_HERDS = VENDIDAD(
	'85',
	'he shall heal an ox of high value for the value of an ox of average value; he shall heal an ox of average value for that of an ox of low value; he shall heal an ox of low value for the value of a sheep; he shall heal a sheep for the value of a meal of meat.'
);
const CLEANSER = VENDIDAD(
	'129',
	'These are the different cattle that the worshippers of Mazda shall give to him who has cleansed them, if they can afford it; if they cannot afford it, they shall give him any other reward'
);
const SAXON = SEEBOHM([
	'Moreover, it is to be noted what the solidi of the Saxons ought to be',
	'The one-year-old bullock of either sex in autumn, as it is sent into the stable, for 1 solidus. Likewise in spring, when it leaves the stable, and afterwards as it grows in age, so its price increases.',
	'In silver let them make twelve pence the solidus.'
]);
const SAXON_LAW = SEEBOHM([
	'The solidus is of two kinds; one has two tremisses, which is the one-year-old bullock, or a sheep with lamb.',
	'The other solidus, three tremisses: that is, the ox of sixteen months.'
]);
const SAXON_GROWN = SEEBOHM(['The four-year-old ox, two solidi.', 'Year-old calf, one solidus.']);
/** What an ox stood for when a debt of blood was paid in the Ripuarian Franks' law: a price, for Cattle. */
export const RIPUARIAN_OX = SEEBOHM('The ox, horned, seeing, and sound, for 2 solidi');

export const RIGVEDA_DATE = read(
	'Wikipedia, “Rigveda”',
	'https://en.wikipedia.org/wiki/Rigveda',
	'most likely between c. 1500 and 1000 BCE, although a wider approximation of c. 1900–1200 BCE has also been given'
);
export const SAXON_WARS = read(
	'Wikipedia, “Saxon Wars”',
	'https://en.wikipedia.org/wiki/Saxon_Wars',
	'32 years of campaigns and insurrections from 772, when Charlemagne first entered Saxony with the intent to conquer, to 804'
);

/** All that a page's note rests on, and what the page quotes: the passages that say most. */
export const CATTLE_MONEY_QUOTES: Record<CurrencyId, Citation[]> = {
	'X-XRB': [GELLIUS, FRANK],
	'X-GBB': [GALANAS, WELSH_COW, WELSH_POUNDS],
	'X-GBK': [CRO, INNES],
	'X-ISG': [SIGURDSON, KUGILDI, MCCOOEY],
	'X-INX': [
		VEDIC_INDEX,
		KANE_COWS,
		JATAKA_OXEN,
		JATAKA_KAHAPANA,
		JATAKA_DATE,
		CURNI_COW,
		CURNI_DATE
	],
	'X-IRO': [OX_CONTRACT, OX_ISTIRS, HEALER, CLEANSER],
	'X-DEY': [SAXON, SAXON_LAW]
};
export const CATTLE_MONEY_PASSAGES: Record<CurrencyId, Citation[]> = {
	'X-XRB': [
		read(
			'Pliny the Elder, Natural History, book 33, chapter 13 (trans. J. Bostock and H. T. Riley), on a king of the 6th century BCE',
			'https://www.gutenberg.org/ebooks/62704',
			[
				'King Servius was the first to make an impress upon copper. Before his time, according to Timæus, at Rome the raw metal only was used. The form of a sheep was the first figure impressed upon money, and to this fact it owes its name, “pecunia.”'
			]
		),
		GELLIUS,
		FRANK
	],
	'X-GBB': [
		read(
			'The Venedotian Code, in Ancient Laws and Institutes of Wales, ed. A. Owen (1841), pp. 131–132 (“Of the worth of a cow, and her teithi”, her proper qualities)',
			'https://archive.org/details/bub_gb_4_qi_6p1ZucC',
			[
				'A she calf, from the time she is calved until the calends of winter, is worth four legal pence.',
				'The worth of her ear, her horn, her eye, and her tail, is four legal pence for each of them.',
				'If there be a dispute concerning her milk, she is to be taken, on the ninth day of May, to a luxuriant place, wherein no animal has been before her, and the owner is to milk her, without leaving any for the calf, and put the milk in the measure vessel; and if it be full twice a day, that is sufficient'
			]
		),
		{
			...read(GALANAS.citation, GALANAS.url!, [GALANAS.quote as string, WELSH_COW.quote as string]),
			context:
				'Galanas was the compensation owed for killing a person, set by rank; this sum is for fifteen officers and servants of the royal court, and is not a sale price.'
		},
		{
			...WELSH_POUNDS,
			context:
				'Galanas was the compensation owed for killing a person, set by rank; it was not a sale price.'
		}
	],
	'X-GBK': [
		{
			...INNES,
			context: 'These sums were compensation set by law according to rank, not sale prices.'
		},
		{
			...read(
				'Skene, W. F. (1880). Celtic Scotland, vol. III. Edinburgh: David Douglas, p. 218 (on the same law; the cro was the payment for a killing, and “ky” are cows)',
				'https://archive.org/details/celticscotlandh03sken',
				[
					'the Cro of a Carl is sixteen ‘ky,’ that he has no Kelchyn, and that the ‘Blud’ of a Carl is one cow.',
					'‘Giff ony man be slayn in the peis of our lord the Kyng, til him perteins nine score ky.’'
				]
			),
			context: 'These sums were compensation set by law according to rank, not sale prices.'
		}
	],
	'X-ISG': [
		read(
			'A Lexicon of Medieval Nordic Law, “kúgildi”',
			'https://www.dhi.ac.uk/lmnl/nordicheadword/displayPage/2861',
			[
				'A cow which was kúgildi is defined in Grg Misc 246; it had to be medium-sized, aged between three and ten winters, horned, without blemish and in milk. Interest-bearing loans could be assessed in kúgildi. Values of other animals could be expressed in kúgildi, such as twelve one-year-old sheep being worth one kúgildi, though some fluctuations on this standard are attested.'
			]
		),
		SIGURDSON,
		MCCOOEY_USE
	],
	'X-INX': [
		read(
			'Rigveda, book 4, hymn 24, verse 10 (trans. R. T. H. Griffith), where a seller offers the god Indra',
			'https://rigveda-online.github.io/4/24.html',
			[
				'Who for ten milch-kine purchaseth from me this Indra who is mine? When he hath slain the Vṛtras let the buyer give him back to me.'
			]
		),
		VEDIC_INDEX,
		KANE_COWS
	],
	'X-IRO': [OX_CONTRACT, HEALER, HEALER_HERDS, CLEANSER],
	'X-DEY': [
		SAXON,
		SAXON_LAW,
		{
			...read(
				'Lex Saxonum, chapter 66, in Leges Saxonum und Lex Thuringorum, ed. C. von Schwerin (1918). Hannover: Hahn, p. 34 (a four-year-old ox is 2 solidi, a pair that can plough 5, a good ox 3, a cow with her calf 2½, a yearling calf 1)',
				'https://archive.org/details/legessaxonumundl00schwuoft',
				[
					'Quadrimus bos duo solidi. Duo boves, quibus arari potest, V solidi. Bos bonus III solidi. Vacca cum vitulo solidi duo et semis. Vitulus anniculus solidus I.'
				]
			),
			lang: 'la'
		}
	]
};

interface Value {
	years: [Year, Year];
	/** What one animal was worth, in `hub`. */
	each: number;
	low?: number;
	high?: number;
	hub?: CurrencyId;
	tier: Tier;
	source: string;
	how: string;
	cites: Citation[];
}

/** Grams in a Roman pound, and the bronze that a pound of silver bought. */
const ROMAN_POUND = 322.8;
const BRONZE_TO_SILVER = 120;
/**
 * A society's first or last value, carried up to 50 years beyond its own years where none is known, always E. The
 * user agreed to this in principle on 2027-01-01 (R-187). At the pace of Athens's ox after 594 BCE, a value is
 * nearly 2 times out after 50 years (the report).
 */
const JATAKA_CARRIED = (way: 'back' | 'on'): Omit<Value, 'years'> => ({
	each: (12 * KAHAPANA) / TROY_OUNCE,
	hub: 'XAG',
	tier: 'E',
	source: 'jataka-257',
	how: `No price of a cow or an ox is known for these years. This is the birth story’s, carried ${way} up to 50 years: 12 kahāpaṇas, ${(12 * KAHAPANA).toFixed(0)} g of silver (derived). The story doesn’t name the coin’s metal.`,
	cites: [JATAKA_OXEN, JATAKA_KAHAPANA]
});
const OX_OF_ROME = (100 * ROMAN_POUND) / BRONZE_TO_SILVER;

/** Grams of silver in a punch-marked kārṣāpaṇa (KARSHAPANA_STANDARDS, ancient.ts); kahāpaṇa is its name in Pali. */
const KAHAPANA = 3.3;

const WALES =
	'A cow in Welsh law: three score pence, a quarter of a pound of silver. The law sets it, in a manuscript of about 1285, and tradition gives the laws to Hywel Dda, who died about 950.';
const SCOTLAND =
	'A cow in the laws of the Brets and Scots: 3 ores, of 16 pennies each, so 48 pence or a fifth of a pound (derived). The laws are usually put under David I, from 1124, and Edward I of England, who then held Scotland, banned them in 1305. A sum set by law, not a price.';
const VALUES: Record<CurrencyId, Value[]> = {
	'X-XRB': [
		{
			years: [-453, -429],
			each: OX_OF_ROME / TROY_OUNCE,
			hub: 'XAG',
			tier: 'E',
			source: 'gellius-frank',
			how: `An ox for a fine at Rome, 454–430 BCE: 100 pounds of bronze, ${OX_OF_ROME.toFixed(0)} g of silver at 120 to 1 (derived). Gellius wrote six centuries later. The pound of 322.8 g and the rate for bronze are those of later centuries.`,
			cites: [GELLIUS, FRANK]
		}
	],
	'X-GBB': [
		{
			years: [945, 1208],
			each: 60,
			hub: 'X-XEP',
			tier: 'D',
			source: 'welsh-law',
			how: `${WALES} In English pennies of the time.`,
			cites: [WELSH_COW, WELSH_POUNDS]
		},
		{
			years: [1209, 1284],
			each: 0.25,
			hub: 'GBP',
			tier: 'D',
			source: 'welsh-law',
			how: `${WALES} In sterling. A court at Ruthin put the same price on a real cow in 1295: 5 shillings.`,
			cites: [WELSH_COW, WELSH_POUNDS, RUTHIN_COW]
		}
	],
	'X-GBK': [
		{
			years: [1124, 1208],
			each: 48,
			hub: 'X-XEP',
			tier: 'D',
			source: 'brets-and-scots',
			how: `${SCOTLAND} In English pennies, which Scotland’s equalled.`,
			cites: [CRO, INNES]
		},
		{
			years: [1209, 1304],
			each: 48 / 240,
			low: 36 / 240,
			high: 60 / 240,
			hub: 'GBP',
			tier: 'D',
			source: 'brets-and-scots',
			how: `${SCOTLAND} In sterling, which Scotland’s money equalled. Real cows bear it out: in the king’s accounts of 1264–66, 40 were sold at 60 pence each and 20 taken at 36 (derived).`,
			cites: [CRO, INNES, KINROSS_COWS, KINTYRE_COWS]
		}
	],
	'X-ISG': [
		{
			years: [1186, 1300],
			each: 120,
			low: 72,
			high: 33 * 6,
			hub: 'X-ISV',
			tier: 'D',
			source: 'mccooey-2017',
			how: 'The cow-value, kúgildi, in Iceland before it was fixed: 120 ells of cloth, or 20 ounces of 6 ells, is the usual figure. Church charters have from 72 to 120, and the Árnes assembly’s list of about 1200 has 33 ounces, 198 ells (derived).',
			cites: [MCCOOEY, KUGILDI]
		},
		{
			years: [1301, 1500],
			each: 120,
			hub: 'X-ISV',
			tier: 'C',
			source: 'mccooey-2017',
			how: 'The cow-value, kúgildi, in Iceland: 120 ells of cloth, a value fixed in the first half of the 14th century. The year isn’t known.',
			cites: [MCCOOEY, SIGURDSON]
		}
	],
	'X-INX': [
		{
			years: [-299, 400],
			each: (12 * KAHAPANA) / TROY_OUNCE,
			hub: 'XAG',
			tier: 'E',
			source: 'jataka-257',
			how: `An ox in a Buddhist birth story, where a king orders 24 kahāpaṇas paid for two: 12 each, ${(12 * KAHAPANA).toFixed(0)} g of silver by the punch-marked coin’s 3.3 g (derived). The stories are dated between 300 BCE and 400 CE. The story doesn’t name the metal. C. Rhys Davids thought the common coin was bronze, but 12 of those would be worth only about a gram of silver.`,
			cites: [JATAKA_OXEN, JATAKA_KAHAPANA, JATAKA_DATE]
		},
		{ ...JATAKA_CARRIED('back'), years: [-349, -300] },
		{ ...JATAKA_CARRIED('on'), years: [401, 450] },
		{
			years: [601, 650],
			each: 50,
			low: 50,
			high: 200,
			hub: 'X-INZ',
			tier: 'E',
			source: 'avasyaka-curni',
			how: 'No price of a cow or an ox is known for these years. This is the one of the later 7th century, carried back up to 50 years: fifty coins in a Jain teaching story, taken as silver rūpakas. The story doesn’t name the coin.',
			cites: [CURNI_COW, CURNI_DATE]
		},
		{
			years: [651, 700],
			each: 50,
			low: 50,
			high: 200,
			hub: 'X-INZ',
			tier: 'E',
			source: 'avasyaka-curni',
			how: 'A cow in a Jain teaching story: a rogue sells a good milker that can no longer stand, as if she were sound, for fifty. The coin isn’t named. It is taken as the silver rūpaka of the Deccan, 1.88 g, so 94 g (derived). The text is generally given to Jinadāsa, who dated another work to 676, so the later 7th century is used. Another of his works puts its prices in rūpakas of Pāṭaliputra, each worth four of the Deccan’s: the high figure.',
			cites: [CURNI_COW, CURNI_JAIN, CURNI_DATE, CURNI_RUPAKAS]
		}
	],
	'X-IRO': [
		{
			years: [501, 651],
			each: 48,
			low: 48,
			high: 120,
			hub: 'X-XSN',
			tier: 'D',
			source: 'vendidad-1880',
			how: 'An ox in the Vendidad, the Avesta’s book of law: 12 stērs, or 48 drachms, by the commentary in Middle Persian. The commentary isn’t dated and may be later than the Sasanian empire. It doesn’t say whose drachms these are; the last Sasanian ones are used. This is an ox of low value: another passage has a cow at 12, 14 or 30 stērs, and 30 is the high figure.',
			cites: [OX_ISTIRS, OX_GRADES]
		},
		{
			years: [451, 500],
			each: 48,
			low: 48,
			high: 120,
			hub: 'X-XSN',
			tier: 'E',
			source: 'vendidad-1880',
			how: 'No price of an ox is known for these years. This is the Vendidad commentary’s, carried back up to 50 years from 501: 12 stērs, or 48 drachms. The commentary isn’t dated.',
			cites: [OX_ISTIRS]
		}
	],
	'X-DEY': [
		{
			years: [797, 803],
			each: 12,
			hub: 'X-XFD',
			tier: 'C',
			source: 'capitulare-saxonicum',
			how: 'A year-old ox in Saxony: one solidus, or 12 pence of silver, by Charlemagne’s capitulary of 797. The law set it, so what one sold for may have differed.',
			cites: [SAXON]
		}
	]
};

const CITES: { label: string; cite: Citation }[] = Object.entries(CATTLE_MONEY_QUOTES).flatMap(
	([id, list]) => list.map((cite) => ({ label: `CATTLE_MONEY ${id}`, cite }))
);
export const CATTLE_MONEY_CITES = CITES;

const points = (list: Value[]): AncientAnchor[] =>
	list.map(({ years: [from, to], each, low, high, hub, tier, source, how, cites }) => ({
		year: (from + to) / 2,
		span: (to - from) / 2,
		value: 1 / each,
		...(low && high ? { low: 1 / high, high: 1 / low } : {}),
		...(hub ? { hub } : {}),
		tier,
		source,
		alone: true,
		note: `${how} ${cites.map(citeText).join(' ')}`
	}));

/** Each point says what it is quoted in. */
export const CATTLE_MONEY_SERIES: AncientSeries[] = Object.entries(VALUES).map(([id, list]) => ({
	id,
	hub: 'XAG',
	reach: 0,
	anchors: points(list)
}));

/** Each money that is an animal, and the years it was one: one of it is a head of the good, whatever its price. */
export interface SameAnimal {
	id: CurrencyId;
	years: [Year, Year];
	/** How many of it made a grown head, where it was a younger animal. */
	each?: number;
	source: string;
	how: string;
	cites: Citation[];
}
export const SAME_CATTLE: SameAnimal[] = [
	{
		id: 'X-XOX',
		years: [-749, -593],
		source: 'ridgeway-1892',
		how: 'An ox of early Greece, from Homer to Solon, taken as a head of cattle.',
		cites: [
			doc('ridgeway-1892', 'in Homer, all values are expressed in so many oxen'),
			doc(
				'ridgeway-1892',
				'in the laws of Draco there is the expression, to pay back the price of twenty kine'
			)
		]
	},
	{
		id: 'X-XRB',
		years: [-453, -429],
		source: 'gellius-frank',
		how: 'An ox of early Rome’s fines, taken as a head of cattle.',
		cites: [GELLIUS]
	},
	{
		id: 'X-IEB',
		years: [600, 1500],
		source: 'kelly-1997',
		how: 'A milch cow of early Irish law, taken as a head of cattle.',
		cites: [
			read(
				'Kelly, F. (1997). Early Irish Farming. Dublin Institute for Advanced Studies, p. 587',
				'https://archive.org/details/earlyirishfarmin0000kell',
				'1 ungae or ounce (of silver) = 24 scruples = 2 séts = ⅓ cumal'
			)
		]
	},
	{
		id: 'X-GBB',
		years: [945, 1284],
		source: 'welsh-law',
		how: 'A cow of Welsh law, taken as a head of cattle.',
		cites: [GALANAS]
	},
	{
		id: 'X-GBK',
		years: [1124, 1304],
		source: 'brets-and-scots',
		how: 'A cow of the laws of the Brets and Scots, taken as a head of cattle.',
		cites: [CRO]
	},
	{
		id: 'X-ISG',
		years: [1186, 1500],
		source: 'kugildi',
		how: 'Iceland’s cow-value, taken as a head of cattle.',
		cites: [SIGURDSON]
	},
	{
		id: 'X-INX',
		years: [-999, 700],
		source: 'vedic-index',
		how: 'A cow of ancient India’s prices, fees and penances, taken as a head of cattle.',
		cites: [VEDIC_INDEX]
	},
	{
		id: 'X-IRO',
		years: [224, 651],
		source: 'vendidad-1880',
		how: 'An ox of the Vendidad’s pledges and fees, taken as a head of cattle.',
		cites: [OX_CONTRACT]
	},
	{
		id: 'X-DEY',
		years: [797, 803],
		each: 2,
		source: 'capitulare-saxonicum',
		how: 'Saxony’s year-old ox, taken as half a head of cattle: a list added to the Saxons’ law has a year-old calf at one solidus and a four-year-old ox at two. A good ox was three.',
		cites: [SAXON_GROWN]
	}
];
