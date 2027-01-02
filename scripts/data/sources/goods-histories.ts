/**
 * Passages for the goods that were money: grain, livestock, furs and skins, sugar, cacao, cloth
 * (R-128; the user, 2026-12-29). They have no Wikipedia article of their own, so these passages are
 * the whole of their text. Each says who used the good, for what and when, in order of time. The
 * quote that proves a rate is seldom enough: see docs/research/sourcing-guide.md, "Quoted histories".
 */
import { DELIA_CITE } from './athens-cattle.js';
import type { CurrencyId } from '../../../src/lib/domain/types.js';
import { book, doc, read, wiki, type Citation } from '../cite.js';
import { ACOSTA, CLOAK_MONEY, ROJAS, URBINA, VANEGAS_THESIS } from './american-goods.js';
import {
	CHAUNU,
	HOUCK,
	LIMA_CLOTH,
	LIMA_SUGAR,
	SC_TRADE,
	SKIN_MONEY,
	SWAN,
	VIEIRA,
	ZEISBERGER
} from './american-goods-more.js';
import { BATTUTA, CURTLER, PRAVDA, TREPAVLOV } from './livestock.js';
import { LISTED } from './older-money.js';
import { TAN_HORSES } from './rice-silk.js';

interface Passage {
	cite: Citation;
	lang?: string;
}
const en = (cite: Citation): Passage => ({ cite });
const es = (cite: Citation): Passage => ({ cite, lang: 'es' });
const pt = (cite: Citation): Passage => ({ cite, lang: 'pt' });
const de = (cite: Citation): Passage => ({ cite, lang: 'de' });
const fr = (cite: Citation): Passage => ({ cite, lang: 'fr' });
const ru = (cite: Citation): Passage => ({ cite, lang: 'ru' });

const CHALMERS = (page: number, quote: string | string[]) => book('chalmers-1893', page, quote);
const FELT = (quote: string | string[]) => doc('felt-1839-corn', quote);
const JAPAN = (quote: string | string[]) =>
	read(
		'A history of money in Japan (course reader, University of Delaware)',
		'https://www1.udel.edu/History-old/figal/Hist138/Text/er/rjh4.pdf',
		quote
	);
const PLUTARCH = (quote: string | string[]) => doc('plutarch-publicola', quote);

export const GOODS_HISTORIES: Record<CurrencyId, Passage[]> = {
	// ── Cloth of Korea and Bornu ─────────────────────────────────────────────
	'X-KRC': [
		// Goguryeo, 6th century: five bolts from each person.
		{
			cite: read(
				'隋書, vol. 81 (Goguryeo)',
				'https://zh.wikisource.org/wiki/隋書/卷81',
				'人稅布五匹，穀五石。遊人則三年一稅，十人共細布一匹。租戶一石，次七斗，下五斗。'
			),
			lang: 'zh'
		},
		en(
			wiki('Goryeo coinage', [
				'The government made many efforts to promote the use of coins instead of commodity money; in 997, Mokjong of Goryeo prohibited the monetary use of hemp cloth, which, at the time, was the most widely used currency for everyday transactions. However, because of opposition, including from the nobility, the government repealed the prohibition and shifted its policy in 1002: The distribution of the coins was stopped and the public was allowed to use any currency.',
				'The ŭnbyŏng was widely used as a currency by the nobility, whereas grain and cloth were used by the common people.',
				"Yuan paper money was abolished in 1356 with Goryeo's independence from the Yuan dynasty. Instead, silver currency and hemp cloth stamped with a government seal were used as currencies."
			])
		)
	],
	'X-NGK': [
		// Al-Umari, 1337–38, on Kanem.
		en(
			read(
				'Al-Umari, 14th century, in “A forgotten African empire: the history of medieval Kānem”, African History Extra',
				'https://www.africanhistoryextra.com/p/a-forgotten-african-empire-the-history',
				[
					'Regarding the Kānem heartland itself, the 14th century account of Al-Umari notes that “Their currency is a cloth that they weave, called dandi. Every piece is ten cubits long. They make purchases with it from a quarter of a cubit upwards. They also use cowries, beads, copper in round pieces and coined silver as currency, but all valued in terms of that cloth.'
				]
			)
		),
		// 1823: a present to the ship's carpenter who had built the sheikh a chair.
		en(
			read(
				'Denham, D., & Clapperton, H. (1826). Narrative of Travels and Discoveries in Northern and Central Africa. Boston: Cummings, Hilliard, p. 154 (at Kuka in Bornu in 1823; Hillman was the expedition’s carpenter; “gubbuk” is the gabaga; read on the page image)',
				'https://archive.org/details/narrativetravel00browgoog',
				[
					"On one occasion, after he had finished a large chair, which pleased the sheikh excessively, he sent him a bag of gubbuk (money of the country): this, after inquiring what it was, he returned with the true and honest pride of an English seaman, saying, “No! the king of England pays me—I don't want that; but I am much obliged to the sheikh, nevertheless.”"
				]
			)
		),
		en(
			read(
				'Denham, D., & Clapperton, H. (1826). Narrative of Travels and Discoveries in Northern and Central Africa (2nd ed.), vol. II. London: John Murray, p. 157 (read on the page image)',
				'https://archive.org/details/narrativetravel01salagoog',
				[
					'The money of Bornou is the manufacture of the country. Strips of cotton, about three inches wide, and a yard in length, are called gubbuk; and three, four, and five of these, according to their texture, go to a rottala. Ten rottala are now equal to a dollar.'
				]
			)
		),
		// 1851: a village market, then the capital's.
		en(
			read(
				'Barth, Travels and Discoveries in North and Central Africa, vol. 2 (1857), pp. 212, 311',
				'https://www.gutenberg.org/files/76317/76317-h/76317-h.htm',
				[
					'the people refused to accept shells (“kúngona” in Kanúri), of which we had still a small supply, and wanted gábagá, or cotton stripes, of which we had none.',
					'nobody can deny that they are very useful for buying small articles, and infinitely more convenient than cotton strips.'
				]
			)
		)
	],
	'X-TDT': [
		// The sultan's gift to a guest, before 1811.
		fr(
			doc(
				'el-tounsy-1851',
				'liasses de fil ou de coton dont on se sert comme de monnaie), un cheval gris tout sellé et bridé'
			)
		),
		// Sultan Sabun had to give up coins of his own (from the preface).
		fr(
			doc('el-tounsy-1851', [
				'Notre auteur cite des exemples de ce qui est arrivé à Säboûn lui-même, ce sultan exceptionnel. Il voulut une fois changer la mesure des grains, et plus tard battre monnaie; ces mesures étaient utiles toutes deux, cependant',
				"fut forcé d'y renoncer.",
				'il y avait pour lui du danger à résister.'
			])
		),
		// 1873: swimmers hired to carry baggage over a river, then the market at Abéché, whose sellers wanted beads.
		de(
			doc('nachtigal-1889-3', [
				'Endlich wurde ein Vertrag mit sechs Leuten abgeschlossen, die für ihre Mühe 4 Teqäqi oder den Werth derselben, 20 Pfund Salz und 6 Bogen Papier, erhalten sollten.',
				'Man konnte verhältnissmässig noch so viel für einen Gegenstand in Teqäqi bieten, man erlangte denselben nicht, wenn die Eigenthümerin oder der Eigenthümer gerade Kawadem',
				'Für eine Ferda kaufte man ein Bündel Stroh, das für meine Pferde etwa zwei Tage genügte, für eine Toqqija vier Hühner und für eine Ferda eine Hammelkeule.'
			])
		)
	],
	// ── Grain ────────────────────────────────────────────────────────────────
	'X-XRI': [
		en(
			JAPAN([
				'rice had been used as currency in the Kinai region and the rest of western Japan from early on as the primary means of exchange and measure of value. At the end of the Heian period, there even appeared rice promissory notes known as “kaemai” (exchange rice). With the appearance of these notes, rice itself did not have to be transported, to make “rice” payments.'
			])
		),
		en(
			wiki('Goryeo coinage', [
				"Taejo's prohibition in 942 indicates that, to some degree, coins had been circulating in Goryeo. Following the prohibition, rice and cloth were the medium of exchange.",
				'The ban on coins lasted until 996, three years after Goryeo had resumed diplomatic relations with the Liao dynasty.'
			])
		),
		// The Maldives, 1343–44.
		en(
			doc('gibb-1929', [
				'The inhabitants of the Maldives are all Muslims',
				'their ruler is a woman',
				'Her army comprises about a thousand men, recruited from abroad, though some are natives. They come to the palace every day, make obeisance, and retire, and they are paid in rice monthly.'
			])
		),
		en(
			wiki('Koku', [
				'The amount of rice production measured in koku was the metric by which the magnitude of a feudal domain (han) was evaluated.',
				'As a rule of thumb, one koku was considered a sufficient quantity of rice to feed one person for one year.'
			])
		),
		en(
			wiki('Dōjima Rice Exchange', [
				'Since members of the samurai class, including daimyō (feudal lords) were paid in rice, not cash, the rice brokers and moneychangers played a crucial, and incredibly profitable, role in the emerging early modern economy of Japan.',
				'In the first years of the 1730s, as the result of poor harvests and trade issues, the exchange rate of rice into coin plummeted. Samurai, whose income was in rice, panicked over the exchange rate into coin'
			])
		),
		en(
			doc('schuler-asia-2005', [
				'Until 1873, taxes were paid in rice, so rice functioned as a sort of currency and rice receipts were the foundation of a kind of banking. Paper money was frequently at a discount to silver.'
			])
		)
	],
	'X-XBL': [
		en(
			book('englund-2011', 45, [
				'pictographic representation of the bevelled',
				'rim bowl, a clay bowl with a capacity equal to a standardized daily ration in Mesopotamia'
			])
		),
		en(
			book(
				'englund-2011',
				45,
				'It therefore seems reasonable to assume that the numerical sign N 1 represents one month-ration for one labourer in the archaic period.'
			)
		),
		en(
			book(
				'englund-2012',
				427,
				'A shekel of silver (ca. 8.33 g) fetched 300 liters of barley, 30 liters of fish oil, 10 liters of clarified butter, or a healthy sheep.'
			)
		),
		en(
			doc('cripps-2017', [
				'gold was not so widely available as silver in the Ur III period, so that silver prevailed as the standard and store of value.',
				'barley fulfilled the fourth function of money as a standard of deferred payment. Debts were repaid with both barley and silver'
			])
		),
		// Hammurabi's wages, about 1750 BCE.
		en(
			read(
				'The laws of Hammurabi, §§ 239, 257 and 258, in C. H. W. Johns, The Oldest Code of Laws in the World (1903)',
				'https://www.gutenberg.org/ebooks/17150',
				[
					'If a man has hired a boatman, he shall give him six GUR of corn per year.',
					'If a man has hired a harvester, he shall give him eight GUR of corn per year.',
					'If a man has hired an ox-driver, he shall give him six GUR of corn per year.'
				]
			)
		),
		en(
			book(
				'jursa-2015',
				361,
				'a hired hand employed by Eanna in Babylon for work on the North Palace building project could be paid about five times as much barley (450–540 liters) as was issued to his unfree colleagues, the temple serfs (ninety liters).'
			)
		)
	],
	'X-MAI': [
		en(
			FELT([
				'It is ordered that corne shall passe for payment of all debts at the vsuall rate it is solde for, except money or beauer be expressly named.',
				'This rule was far from being a dead letter. For over a half century, it continued in full force and operation.'
			])
		),
		en(
			FELT([
				'good merchantable corne shall passe for payment in this rate at 5s the bushell, to bee so delivered at Boston at the appointment of the Treasurer'
			])
		),
		en(
			FELT([
				'doth make corne, cattle and fish equall with money and to be payd as money, when money is indented for, which, at that time, when the law was made, was as good as money, but now is otherwise'
			])
		),
		en(
			FELT([
				'Indian at 2/8. Barley Malt 5/6. Rye and Pease 5/. Wheat 5/6. All good and merchantable, to be paid into the Treasurer and all other things at money prize, no leane cattle to be paid in at all.'
			])
		)
	],

	// ── Livestock ────────────────────────────────────────────────────────────
	'X-XOV': [
		en(
			PLUTARCH([
				'it imposed upon disobedience the penalty of ten oxen and two sheep; the price of a sheep being ten obols, of an ox, a hundred. For the use of money was then infrequent amongst the Romans, but their wealth in cattle great',
				'they had stamped upon their most ancient money an ox, a sheep, or a hog'
			])
		),
		ru(
			PRAVDA([
				'за свинью — 5 кун, за поросенка — ногату, за овцу — 5 кун, за барана — ногату',
				'По этим урочным ценам платят истцам за украденный скот вместо поличного, когда воры будут простые свободные люди, которые платят за воровство пеню князю.'
			])
		),
		ru({
			...read(LISTED.XKS.citation, LISTED.XKS.url, [
				'Выгоды, получаемые киргизом от овцы, чрезвычайно важны: он питается мясом ее, он укрывается от холода шубою, выделанною из ее кожи, покрывает жилище свое войлоками из ее шерсти',
				'Овца служит ему для определения цены вещам вместо денег, и наконец, она же составляет главнейший предмет торговли его со всеми соседними народами'
			]),
			context:
				'“Киргизы” here are the Kazakhs, whom Russian writers of the time called by that name.'
		})
	],
	'X-XCT': [
		en(
			wiki(
				'History of money',
				'After the domestication of cattle and the start of cultivation of crops in 9000–6000 BC, livestock and plant products were used as money.'
			)
		),
		en(
			PLUTARCH([
				'the use of money was then infrequent amongst the Romans, but their wealth in cattle great; even now pieces of property are called peculia, from pecus, cattle; and they had stamped upon their most ancient money an ox, a sheep, or a hog; and surnamed their sons Suillii, Bubulci, Caprarii, and Porcii, from caprae, goats, and porci, hogs.'
			])
		),
		en(
			wiki(
				'Cattle',
				"The term cattle was borrowed from Anglo-Norman catel (replacing native Old English terms like kine, now considered archaic, poetic, or dialectal), itself from Medieval Latin capitāle 'principal sum of money, capital', itself derived in turn from Latin caput 'head'. Cattle originally meant movable personal property, especially livestock of any kind, as opposed to real property"
			)
		),
		en(
			doc(
				'joyce-1913-2-cattle',
				'cows formed one of the principal articles of wealth of the inhabitants of this country ; they were in fact the standard of value, as money is at the present day ; and prices, wages, and marriage portions were estimated in cows by our ancestors'
			)
		),
		en(DELIA_CITE),
		ru(
			PRAVDA([
				'За кобылу — 60 кун, за вола — гривну (50 кун), за корову — 40 кун, за трехлетку (кобылу или корову) — 30 кун, за двухлетку — ½ гривны (25 кун), за теленка — 5 кун',
				'за коровье молоко — 6 ногат.',
				'По этим урочным ценам платят истцам за украденный скот вместо поличного, когда воры будут простые свободные люди, которые платят за воровство пеню князю.'
			])
		),
		en(
			book('cochran-patrick-1876-1-intro', 127, [
				'In the early Scottish laws some regulations are found relating to money, but',
				'none that can be carried further back than the reign of David I. In his time offenders',
				'punished more commonly by fines of cattle than of money, though pecuniary penalties are also mentioned.'
			])
		),
		en(
			CURTLER([
				'In 1194 Roger of Hoveden',
				'an ox, a cow, and a plough horse were the same price, 4s.; a sheep with fine wool 10d., with coarse wool 6d.; a sow 12d., a boar 12d.'
			])
		)
	],
	'X-XHO': [
		// Bai Juyi's poem of 809 on the horses the Uighurs sold the Tang.
		en(
			TAN_HORSES('64 and 68–69', 'fifty bolts of ribbed-weave silk tabby in exchange for one horse')
		),
		en({
			...TAN_HORSES('64 and 68–69', [
				'But when the Uighur troops bring the horses in, For one thousand li along the road not one blade of grass can remain. Horses sicken as grasses are used up and fountains exhausted; The stamps of “flying” and “dragon” are branded on skin and bones.'
			]),
			context:
				'The second passage is from a poem by Bai Juyi, a Chinese writer of the Tang, and gives one side’s view of the trade.'
		}),
		en(
			CURTLER(
				'In the time of Athelstan a horse was worth 120d., an ox 30d., a cow 20d., a sheep 5d., a hog 8d.'
			)
		),
		ru(
			read(
				BATTUTA.citation,
				BATTUTA.url,
				'Лошадей в этой земле чрезвычайно много и стоят они безделицу. Так отличному коню цена 50 или 60 дирхемов тамошних, равняющихся одному нашему динару или около того.'
			)
		),
		ru(
			read(
				TREPAVLOV.citation,
				TREPAVLOV.url,
				'Таможенные книги первой половины XVII в. фиксируют диапазон цен на ногайских жеребцов в 3-8 руб., на ногайских кобыл - в 1,5-5 руб.'
			)
		)
	],

	// ── Furs and skins ───────────────────────────────────────────────────────
	'X-XSB': [
		// The silent trade beyond Bulghar, as told to Ibn Battuta about 1334.
		en(
			doc('gibb-1929', [
				'Each one of them leaves the goods he has brought there and they return to their usual camping-ground. Next day they go back to seek their goods, and find opposite them skins of sable, minever, and ermine. If the merchant is satisfied with the exchange he takes them, but if not he leaves them.',
				'Those who go there do not know whom they are trading with or whether they be jinn or men, for they never see anyone.'
			])
		),
		ru({
			...read(LISTED.XSBt.citation, LISTED.XSBt.url, [
				'били челом государю ото князя Едигера и ото всей земли, чтобы государь их князя и всю землю Сибирскую взял во своё имя и от сторон ото всех заступил и дань свою на них наложил',
				'давати государю со всякого чёрного человека по соболю, да дороге государеву по белке с человека, а чёрных у собя людей сказали 30 тысящь семьсот'
			]),
			context:
				'This is Moscow’s own account of an embassy from the Khanate of Sibir; the “black people” (чёрные люди) were the khanate’s ordinary taxpayers.'
		}),
		ru(
			read(
				LISTED.XSB.citation,
				LISTED.XSB.url,
				'При сборе ясаков слово соболь, как в рыбной торговле слово рыба, имело вообще значение меха, так что, например, три бобра зачислены были за восемь соболей; шкуры других зверей измерялись также единицею названия соболь'
			)
		)
	],
	'X-USS': [
		en(
			SC_TRADE('241 and 269', '218%20thru%20321', [
				'that the said Musgrove be supplied out of the Store with two Pieces of Strouds; he paying for the same, after the Rate of seventy-six Pounds of Skins per Peece, or the same Sum of current Money.'
			])
		),
		en(
			SC_TRADE('241 and 269', '218%20thru%20321', [
				'A Table of Rates to barter by; viz., Quantity and Quality of Goods for Pounds of heavy drest Deer Skins.',
				'A Gun 16 A Pound Powder 1 Four Pounds Bullets or Shot 1',
				'A laced Hat 3 A plain Hat 2 A white Duffield Blanket 8'
			])
		),
		en(
			SC_TRADE('241 and 269', '218%20thru%20321', [
				'all light drest Deer Skins (under a Pound Weight, each) after the Rate of three Hides, for two Pounds of heavy Skins'
			])
		),
		// The public store at Keowee, 1762.
		en(
			read(SKIN_MONEY.citation, SKIN_MONEY.url, [
				'An alphabetical Table of the several Species of Goods, Wares and Merchandizes, and of the several Prices, the same are to be sold at, to the Indians, for clean, dry, well-drest and merchantable heavy Deer Skins, each weighing a Pound, and upwards, or a Pound of Bever Skins or Pelts, for each heavy drest Deer Skin, or two good light drest Deer Skins (under a Pound each) for one heavy drest Deer Skin',
				'Or for good and lawful paper Currency of this Province, allowing ten Shillings, in lieu of every Pound of heavy drest Deer Skins, as above mentioned.'
			])
		)
	],
	'X-USK': [
		en(
			ZEISBERGER('57 and 94', [
				'they are hunted so persistently at the call of trade, their numbers diminish with each year, even though the forests are of vast extent, for the hunters are many. A large buckskin is valued at a Spanish dollar ; two doeskins are regarded as equal in value to one buckskin.'
			])
		),
		en(
			ZEISBERGER('57 and 94', [
				'Wampum constitutes the money of the Indians. Two hundred shells cost a buck hide, or a Spanish dollar.'
			])
		),
		en(
			read(
				'Hildreth, S. P. (1848). Pioneer History, p. 138',
				'https://archive.org/details/pioneerhistorybe00hild',
				[
					'the value of property was estimated in bucks, instead of dollars, or pounds — a buck was valued at one dollar.',
					'I do certify, that I am indebted to the bearer, Captain Johnny, seven bucks and one doe, for the use of the states, this 12th April, 1779.',
					'The above is due to him for pork, for the use of the garrison at Fort Laurens.'
				]
			)
		)
	],
	'X-USL': [
		en(
			HOUCK('259 and 308', [
				'Furs were the principal currency of the pioneers, up almost to the time Missouri was admitted into the Union.',
				"tobacco, bees-wax, potash, maple-syrup, salt, feathers, bear's oil, venison, fish, wood and lead could be exchanged for merchandise. All these commodities had a value measured by the various furs of the country. Thus a pound of shaved deer skin of good quality represented about twice the value of a livre"
			])
		),
		// The first church of St. Louis, 1776.
		en(
			HOUCK('259 and 308', [
				'the contract to build the church to Juan Cambas as the lowest bidder, the work to be completed for 1,480 livres, which was to be paid in shaved deer skins.'
			])
		),
		en(
			read(
				'Stoddard, A. (1812). Sketches, Historical and Descriptive, of Louisiana. Philadelphia: Carey, p. 282 (read on the page image)',
				'https://archive.org/details/sketcheshistoric00stod',
				[
					'Even the public officers and troops received their pay of the traders, generally in foreign produce, in exchange for bills drawn on the treasury at New Orleans. This deficiency of money induced the government to consider peltry as the medium of trade, and as a legal tender in the payment of debts, except in cases where it infringed the express stipulation of the parties.',
					'A note, for instance, of one hundred dollars was payable in peltry, unless it expressly stipulated, that the payment should be in Spanish milled dollars. The specification in contracts was the more necessary, as one silver dollar was always deemed equal to one dollar and twenty five cents in peltry.'
				]
			)
		)
	],
	'X-USH': [
		// John Kinnard, a Creek leader, to the Spanish governor of St Augustine, August 1790.
		en(
			SWAN('261, 263 and 281', [
				'Kinnard is a noted trader, farmer, and herdsman.',
				'The following is a copy of a letter he dictated and sent to Don Juan Nepomecena de Quesada, the Governor of St. Augustine, in August, 1790.',
				'Our people have had a talk given out here, that our beloved white man, James Allen, is put in jail by your talk, for making the red men take away Lang’s cattle, when Lang owed him 170 chalks, which was right. James Allen is our beloved white man, and must be given to us in twenty days back again, to buy our horses, as he did before.'
			])
		),
		en(
			SWAN('261, 263 and 281', [
				'If the Indians were able to purchase for themselves, they would, however, prefer rifles in all cases, because they find them more sure and lasting : a good one will, at any time, command the price of 100 chalks, or $50, to be paid in skins or horses in the country.'
			])
		),
		en(
			SWAN('261, 263 and 281', [
				'If an Indian steals a horse, he is liable, by this law, to return him, or another of equal value, and pay a fine of thirty chalks, or fifteen dollars'
			])
		)
	],

	// ── Sugar, cacao, coca ───────────────────────────────────────────────────
	'X-BBS': [
		en(
			CHALMERS(46, [
				'During the first years of the history of Barbados as a British colony, cotton and tobacco, as in other colonies in the New World at the same date, formed the staple produce',
				'as penalties are expressed in terms of these commodities from at least 1631 onwards, it may be assumed that they formed part, if not the whole, of the circulatory medium of the infant colony.',
				'About 1640, sugar supplanted cotton and tobacco as the staple commodity, and became the principal medium of exchange'
			])
		),
		// Undated in the book; the act before it is put between 1642 and 1650.
		en(
			read(
				'Acts, Passed in the Island of Barbados. From 1643, to 1762, Inclusive (1764), no. 3, “An Act concerning Morning and Evening Prayer in Families”, pp. 4–5',
				'https://archive.org/details/bim_eighteenth-century_acts-passed-in-the-isla_barbados_1764',
				[
					'all Masters and Overseers of Families, have Prayers openly said or read every Morning and Evening with his Family, upon penalty of forty pounds of Sugar; the one half to the Informer, the other half to the public Treasury of this Island.',
					'Whosoever shall Swear or Curse, whereby the Name of God is blasphemed, if a Master or Freeman, he shall forfeit for every such offence, four pounds of Sugar; if a servant, two pounds of Sugar; and if the Servant hath not wherewithal, then to be put into the Stocks.'
				]
			)
		),
		en(
			CHALMERS(47, [
				'merchants reproached the islanders with having no money except brown sugar; and similarly Lord (Francis) Willoughby of Parham, writing in 1664, states that the circulating medium of the island consisted of',
				'goods, for they have no money.'
			])
		),
		en(
			CHALMERS(
				47,
				'Before the close of that century, coin would appear to have displaced commodities to a considerable extent.'
			)
		)
	],
	'X-AGS': [
		en(
			CHALMERS(61, [
				'when the Leeward Islands were formed into a separate Government, sugar supplanted tobacco as the general staple',
				'many contests daily doe arise for that there hath not beene any certaine prefixed rate put upon Sugar whereby it might passe between party and party at a currant price in lieu of Money Sterling'
			])
		),
		en(
			CHALMERS(61, [
				'The Colonial Acts levy taxes, prescribe fees, and impose fines',
				'in sugar ; and private property was measured by the same standard of value.'
			])
		),
		en(
			CHALMERS(61, [
				'an able preaching Orthodox Minister be procured',
				'the just and full Quantity of fourteen thousand pounds of Sugar, or the value thereof in Tobacco'
			])
		),
		en(
			read(
				'Jeaffreson, J. C. (1878). A Young Squire of the Seventeenth Century. London: Hurst and Blackett, vol. 1, pp. 74–75, on St Christopher’s in 1676 (read on the page images)',
				'https://archive.org/details/ayoungsquiresev00jeafgoog',
				[
					'They had things in abundance, but no money. Trade, retail as well as wholesale, was for the most part done on long credits; and when a customer paid for goods delivered, he made payment in tobacco, indigo, or sugar.',
					'When a planter bought a piece of cloth, or his wife a silk dress newly imported from London, the article was paid for in kind. Servants took their wages in sugar. Estates were sold for sugar or tobacco. When Christopher bought a choice mare for his own riding, he agreed to pay so many thousand pounds of sugar for the animal. With the same product of the soil he cleared his account with the agent of the Royal African Company, who supplied him with slaves. In barter any commodity did service for money; but indigo and sugar were the recognized currency of the Island, and universal substitutes for gold and silver—the pound of indigo being rated as two shillings, whilst the pound of sugar had the value of three halfpence.'
				]
			)
		)
	],
	'X-BRA': [
		en(
			LIMA_SUGAR(17, [
				'the “good men and noble people of the captaincy” appealed to the local Camara, which was controlled by the sugar-mill owners and farmers. They demanded that, in order for them “to be able to carry on living and to pay their debts, because otherwise the sugar mills and the farms will be empty and without capital”, the price of sugar should be officially set at 800 réis, and that “for such a price the creditors will be forced to accept it in payment of debts as if it was current money”.',
				'In Salvador, also in 1642, the local Council informed the king that due to the lack of money, which was being sent to Portugal by the merchants, there occurred a sharp drop in the price of sugar and other products.',
				'white sugar was set at one thousand réis an arroba. The governor and the bishop were among those who signed the agreement'
			])
		)
	],
	'X-BRK': [
		pt(
			LIMA_CLOTH('35, 36, 41 and 69', [
				'O pano era a moeda corrente mais importante no Maranhão, enquanto que o cacau era mais utilizado no Pará.'
			])
		),
		pt(
			LIMA_CLOTH('35, 36, 41 and 69', [
				'em 1736, ao chegar do reino uma determinada quantidade de objetos e ferramentas como machados, ferros, pregos e munições ao custo total de 226$940 réis; a capitania do Pará deveria remeter a dita quantia em gêneros da terra em contrapartida. Foram enviadas dezessete sacas de cacau, contendo 70 arrobas',
				'No Pará o mesmo ofício de escrivão dos contos recebia 160$000 réis, pagos em cacau que era considerado “bom dinheiro”.'
			])
		),
		// La Condamine, who reached Pará in 1743.
		pt(
			LIMA_CLOTH('35, 36, 41 and 69', [
				'Em 1743 o viajante francês La Condamine aportou no Pará e deu uma descrição do comércio que havia com a metrópole.',
				'Recebem as mercadorias da Europa em troca dos gêneros do país, que são, além de algum ouro em pó que transportam do interior das terras do lado do Brasil, todos os diferentes produtos úteis',
				'e sobretudo, o cacau, que é a moeda corrente do país, e que constitui a riqueza dos habitantes'
			])
		)
	],
	'X-BOC': [
		es(
			read(ACOSTA.citation, ACOSTA.url, [
				'Como en las provincias de Méjico usan de cacao, que es una frutilla, en lugar de dinero, y con ella rescataban lo que quieren. En el Perú sirve de lo mismo la coca, que es una hoja que los indios precian mucho.'
			])
		),
		en(
			read(
				'Acosta, J. de (1590). The Natural and Moral History of the Indies, trans. E. Grimston (1604), ed. C. R. Markham (1880), vol. I. London: Hakluyt Society, p. 245',
				'https://archive.org/details/naturalmoralhist01acos',
				[
					'the trafficke of Coca in Potosi doth yearley mount to above half a million of dollars, for that they vse foure scoure and tenne, or foure score and fifteen thousand baskets every yeare.',
					'A basket of Coca in Cusco is woorth two peeces and a halfe and three ; and in Potosi it is readily worth foure peeces, and five Tomines, and five peeces tried.',
					'It is a kinde of marchandise, by the which all their Markets and Faires are made with great expedition.'
				]
			)
		)
	],

	// ── Cloth, boards, pearls ────────────────────────────────────────────────
	'X-MXQ': [
		// Said to a bride by the old women of her husband's family.
		es(
			ROJAS('78–79', [
				'las ancianas parientes de la novia la aconsejaban sobre su futura vida marital, y en un momento le decían: «Veis aquí cinco mantas que os da vuestro marido para que con ellas tratéis en el mercado y compréis el chilli y la sal y las teas, y la leña con que habéis de guisar la comida»'
			])
		),
		es(
			ROJAS('78–79', [
				'Quien robaba era esclavo, a menos que pagara cierto número de mantas',
				'Para que los muchachos pudieran abandonar el telpochcalli o centro donde recibían instrucción, cuando llegaban a la edad indicada para casarse, debían efectuar un pago, cifrado entre 10 y 20 mantas grandes'
			])
		),
		es(
			ROJAS('78–79', [
				'Ahuitzotl, quien dio la importante suma de 1.600 quachtli o mantas de algodón a los pochtecas, para que negociaran en su nombre'
			])
		),
		en(CLOAK_MONEY[1]!)
	],
	'X-COT': [
		es(
			VANEGAS_THESIS(130, [
				'incluso cumplió varias de las funciones de la moneda, en un espacio de escasez de metálico como lo era el de los Andes centrales neogranadinos. La manta de algodón cumplió con su valor de uso, fue un medio de cambio, modo de pago y medida de valor.'
			])
		),
		es(
			VANEGAS_THESIS(130, [
				'Los naturales de Sogamoso, por ejemplo, manifestaban a mediados de 1580 que “en volviéndose cristianos los hacían casar por la fuerza los clérigos por llevarles mantas y que a esta causa no querían muchos de ellos ser cristianos”',
				'Mientras que en el primer año cada indio recibió una sola manta, entre los 12 tipos de manta que aparecen en la relación, en el segundo, se dieron varios casos en los que una sola persona recibió dos, tres y hasta cuatro mantas por los servicios prestados.'
			])
		)
	],
	'X-BRP': [
		pt({
			...read(VIEIRA.citation, VIEIRA.url, [
				'Só resta saber qual será o preço destes',
				'que chamamos meio cativos ou meio livres, com que se lhes pagará o trabalho do seu serviço. É matéria de que se rirá qualquer outra nação do mundo e só nesta terra não se admira. O dinheiro desta terra é pano de algodão e o preço ordinário porque servem os índios e servirão cada mês são duas varas deste pano, que valem dois tostões, onde se segue que por menos de sete réis de cobre, servirá um índio cada dia, coisa que é indigna de se dizer'
			]),
			context:
				'The price asked about is the pay for Indigenous people’s work, not a price for the people themselves.'
		}),
		pt(
			LIMA_CLOTH('51, 106 and 132–134', [
				'Segundo a lei de 1688, um novelo de fio de algodão deveria valer 2 tostões (200 réis), como se fosse em moeda de prata ou em qualquer outra moeda, e o rolo de pano de algodão de cem varas deveria correr por 20$000 réis da mesma forma.',
				'Ressaltavam os oficiais da Câmara que o pano de algodão era a “única moeda instituída no Estado”, devendo ser mantidos os valores citados.'
			])
		),
		// The crown on soldiers' pay, 1712; a judge paid in yarn, 1725; the governor's report, 1748.
		pt(
			LIMA_CLOTH('51, 106 and 132–134', [
				'A medida determinada pelo rei em 1708 estava sendo plenamente realizada.',
				'sugeria que o pagamento deveria ser realizado sempre à vista dos oficiais de mostra, como se fazia no reino, dando-se a cada soldado 10 varas de pano e o mais nos quatro gêneros que corriam por dinheiro, que eram o cravo, o cacau, o açúcar e o tabaco.'
			])
		),
		pt(
			LIMA_CLOTH('51, 106 and 132–134', [
				'Em 1725, o ouvidor-geral da capitania do Maranhão, Matias da Silva Freitas, escreveu uma carta',
				'“na moeda da terra, e novelos de fio de algodão, em que todos eu tenho experimentado grandes prejuízos por achar por dentro cheio de fio podre, de redes velhas, de meias e trapos, muitas e muitas vezes sem o peso, que se requer',
				'Em 1748, o governador Francisco Pedro de Mendonça Gurjão comentava sobre a sua chegada em São Luís',
				'Segundo ele, o pano de algodão já era falsificado havia muito tempo',
				'o rolo de cem varas se vendia com somente oitenta.',
				'Esta deveria ser confiscada e queimada em praça pública como exemplo para os falsificadores'
			])
		)
	],
	'X-CLT': [
		es(
			URBINA('60, 62 and 65', [
				'El alerce llegó a ser la moneda de la provincia y el efecto que movía el comercio con el Perú.'
			])
		),
		es(
			URBINA('60, 62 and 65', [
				'En los siglos XVII y XVIII las tablas de alerce eran apreciadas en Lima, único lugar con el que los chilotes practicaban el comercio, cuando en verano llegaban los barcos desde el Callao a la feria de Chacao.',
				'en 1743 el cabildo de Castro se lamentaba porque los alerzales están muy acabados'
			])
		),
		es(
			URBINA('60, 62 and 65', [
				'Claudio Gay escribió en 1849 que en Calbuco las tablas de alerce son tan comunes que sirven de moneda y están recibidas como tal en todos los almacenes y bodegones',
				'Es decir, fue moneda en Chiloé durante, al menos, dos siglos.',
				'En Calbuco decir una tabla era lo mismo que decir un real, aunque en realidad 4 tablas equivalían a un real en 1842'
			])
		)
	],
	'X-VER': [
		// The council of Caracas, 1589 and 1595.
		es(
			CHAUNU([
				'esta necessidad se podría evitar tratando y contratando con perlas, por ser genero de que hay mas cantidad.'
			])
		),
		es(
			CHAUNU([
				'atento al poco horo que al presente alcançan los vezinos desta ciudad y muchos pobres que hay en ella, de que padecen gran necessidad, lo qual se rremediava con que vuestras mercedes mandasen corriessen perlas por moneda y que se diessen onze granos de rrostrillo por un real'
			])
		),
		es(
			CHAUNU([
				// The web edition's OCR has “camicería”, “pulperfas”, and “cou” for “con” above.
				'en la carnicería como en las demas pulperías, tavernas y las demas cosas'
			])
		),
		// The council in 1603, asking the king for small coin that would not leave.
		es(
			CHAUNU([
				'en reales sensillos, de a 2 y de a 4, para que dandoles el valor de los d(i)chos reales en oro o perlas o plata se repartan entre los vecinos della',
				'se les pueda echar contramarca y señal de esta ciudad para que no puedan salir della'
			])
		)
	]
};
