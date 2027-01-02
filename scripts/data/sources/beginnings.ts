/**
 * Why a currency has no predecessor: it was the first money of its place, it came in beside money that
 * stayed in use, or what came before it is not in the app. Cited, and shown in its details where a
 * predecessor would be (Details.beginnings; R-199). The counterpart of endings.ts.
 */
import type { CurrencyId, CurrencyNote } from '../../../src/lib/domain/types.js';
import { wiki, type Citation } from '../cite.js';
import { STATE_PAPER } from './continental-prices.js';
import { CONFISCATION } from './ghetto-money.js';
import { held } from './held.js';
import { NO_EARLIER_COINS } from './khmer-coins.js';

interface Beginning {
	id: CurrencyId;
	text: string;
	cites: Citation[];
}

/** A beginning shown by passages already among the currency's own histories. */
const from = (id: CurrencyId, text: string, ...parts: string[]): Beginning => ({
	id,
	text,
	cites: parts.map((p) => held(id, p))
});
const by = (id: CurrencyId, text: string, ...cites: Citation[]): Beginning => ({ id, text, cites });

/** An American colony's pound: sterling's units at a lower value. Each article's words follow "Initially, ". */
const colony = (id: CurrencyId, place: string, paper: number, quote: string): Beginning =>
	by(
		id,
		`${place} counted in pounds, as England did, but its pound was worth less. At first sterling and foreign coin circulated, with the colony’s own paper money from ${paper}. Sterling went on, so this is not shown as replacing it.`,
		wiki(`${place} pound`, [`Initially, ${quote}`, 'less than sterling'])
	);

export const BEGINNINGS: Beginning[] = [
	// The ancient Near East and the Mediterranean.
	from(
		'X-EGB',
		'The app has no earlier money. Egypt had no coins until its Late Period: the deben was a weight of metal that goods were valued in.',
		'Although the ancient Egyptians did not use coinage until the Late period'
	),
	by(
		'X-EGG',
		'The app has no earlier money of Egypt. Like the copper deben, which is as old, it was a weight of metal and not a coin.',
		held('X-EGB', 'Although the ancient Egyptians did not use coinage until the Late period')
	),
	from(
		'X-XBS',
		'The app has no earlier money of Babylonia. The shekel was a weight before it was money: “The earliest shekels were a unit of weight”.',
		'The earliest shekels were a unit of weight'
	),
	from(
		'X-XLY',
		'It was the first coinage: Lydia’s king Alyattes “had put in place the first coinage in history”.',
		'had put in place the first coinage in history'
	),
	from(
		'X-XOX',
		'The app has no earlier money of Greece. Homer’s poems already give values in oxen.',
		'in Homer, all values are expressed in so many oxen'
	),
	from(
		'X-XGA',
		'It was the first coinage of European Greece: Aegina was “the earliest state in European Greece to adopt the use of coined money”.',
		'was the earliest state in European Greece to adopt the use of coined money'
	),
	from(
		'X-XGK',
		'The app has no earlier money of Corinth. Its staters became “the principal medium of exchange along all the coasts of the Corinthian Gulf”.',
		'were the principal medium of exchange along all the coasts of the Corinthian Gulf'
	),
	from(
		'X-XLS',
		'The app has no earlier silver coin of Lydia. Croesus’s silver was struck beside gold: “1 gold stater of 8.1 grams corresponded precisely in value to 10 silver staters of 10.7 grams”.',
		'1 gold stater of 8.1 grams corresponded precisely in value to 10 silver staters of 10.7 grams'
	),
	from(
		'X-XLC',
		'The app has no earlier money of Lycia. The early coins were struck by the local rulers, “more or less under Persian suzerainty”.',
		'the majority of the early coins represent individual dynasts',
		'more or less under Persian suzerainty'
	),
	from(
		'X-XKN',
		'The app has no earlier money of Kaunos.',
		'which is also depicted on old Kaunian coins'
	),
	from(
		'X-XTP',
		'The app has no earlier money of Tyre. Its early coins show a dolphin and an owl.',
		'Early Tyrian coins show a dolphin leaping over waves'
	),
	from('X-XSI', 'The app has no earlier money of Sidon.', 'Sidon issued heavy double-shekels'),
	from(
		'X-XBY',
		'The app has no earlier money of Byblos. Its name in Greek became the word for a book, after the papyrus it traded.',
		'The name of the city became so closely associated with the writing material'
	),
	from(
		'X-XAW',
		'The app has no earlier money of Arwad. The coins show a sea god, half man and half fish.',
		'On the obverse of its coinage is a sea god, half man and half fish'
	),
	from(
		'X-XCI',
		'The app has no earlier money of Cilicia. The mint at Tarsos struck these coins for Persian governors, to pay for an expedition against Egypt.',
		"In the 370's the mint at Tarsos issued coins for the satraps"
	),
	from(
		'X-XTY',
		'Tyre began these shekels when it became independent in 126 BCE. They kept up the older Phoenician shekel, and the app has nothing of Tyre’s own for the two centuries between.',
		'when it gained its independence in 126 BCE and began to issue shekels'
	),
	from(
		'X-XNB',
		'The app has no earlier money of the Nabataeans. Their coinage “began under the reign of Aretas II, c. 110 – 96 BC”.',
		'The coinage of Nabataea began under the reign of Aretas II, c. 110 – 96 BC'
	),
	from(
		'X-XMK',
		'The app has no earlier money of Macedon. Philip II’s gold mines paid for this coinage.',
		'The exploitation by Philip II of Macedon of the mines of Crenides gave him a gold coinage'
	),
	from(
		'X-XRB',
		'The app has no earlier money of Rome. Early fines were set in sheep and oxen, before a law gave each a price in bronze.',
		'consisting of two sheep and thirty oxen each day'
	),
	from(
		'X-TNC',
		'The app has no earlier money of Carthage. Its first coins seem to have been struck in 410 or 409 BCE, to pay for the war in Sicily.',
		'The first Carthaginian coinage seems to have been minted in 410 or 409 BC'
	),
	from(
		'X-YES',
		'The app has no earlier money of Yemen. Arabia had no silver mines, “so silver was an exotic import”.',
		'so silver was an exotic import'
	),
	from(
		'X-XBR',
		'The app has no earlier money of Aksum. Brass was used there “in cut pieces instead of coin”.',
		'in cut pieces instead of coin'
	),

	// India, Iran and Central Asia.
	from(
		'X-INX',
		'The app has no earlier money of India. In the Rigveda sale was barter, and where no standard is named “the unit was probably the cow”.',
		'the unit was probably the cow'
	),
	from(
		'X-INA',
		'It is the app’s first coin of India. It was “created” “around 600BC in the lower Ganges valley”, though proposals for its origin run from 1000 to 500 BCE.',
		'Sometime around 600BC in the lower Ganges valley'
	),
	from(
		'X-AFB',
		'The app has no earlier money of Bactria. Diodotus first struck these coins as governor for the Seleucid king Antiochus II, then as king himself.',
		'As satrap, Diodotus continued to issue these coins, in the name of Antiochus II.'
	),
	from(
		'X-IRO',
		'It came in beside silver coins, not in place of them: Sasanian law named a class of contract after the value of an ox.',
		'the fourth is the contract to the amount of an ox'
	),
	from(
		'X-AFS',
		'The app has no money of the Kabul valley just before it.',
		'The Hindu Shahis issued silver jital coinage which underwent wide circulation'
	),
	from(
		'X-INW',
		'The app has no earlier money of Bengal. The conquerors of the early 13th century “found the ordinary currency composed exclusively of cowries”.',
		'they found the ordinary currency composed exclusively of cowries'
	),
	from(
		'X-INC',
		'The app has no earlier money of Gujarat. The coins copied those of Sasanian Iran.',
		'Indo-Sasanian coinage was major type of coinage of the post-Gupta Empire period'
	),
	from(
		'X-INU',
		'The app has no earlier money of the Deccan. The Western Chalukyas punch-marked these gold coins.',
		'The Western Chalukyas minted punch-marked gold pagodas'
	),
	from(
		'X-XKH',
		'The app has no earlier money of Sri Lanka. The coins seem to have been “initiated shortly before Rajaraja Chola invaded Lanka in 990 AD”.',
		'The coinage appears to have been initiated shortly before Rajaraja Chola invaded Lanka in 990 AD'
	),
	from(
		'X-INR',
		'Kashmir’s kings struck coins before 855, heavier copper ones among them. How many dinnāras those were isn’t settled, and the app has no entry for them.',
		'in case the suggestion should prove correct that the Toramāṇa coins of circ. 110 grs. represent the Pūntshu of the earlier coinage.'
	),
	from(
		'X-XAS',
		'Assyrians paid in bronze before copper, and for some years in both. No rate has been found for the bronze, so the app has no entry for it.',
		'bronze is widely used as currency before and during the reign of Adad-nērārī III'
	),
	from(
		'X-XEK',
		'The eastern Karakhanids issued dirhams of low silver during a shortage of silver. The app has no earlier money of Kashgar and the Chu valley.',
		'In the middle of the 11th century AD the first fiduciary dirhams appeared in the Eastern Qarākhānid khaqanate.'
	),
	from(
		'X-XBA',
		'The app has no earlier money of the Mongols. In 1229 Ögedei reorganised their taxes, and subject peoples had to pay tribute in silver.',
		'by requiring the subject peoples to submit tribute in silver'
	),
	from(
		'X-XGH',
		'The app has no earlier money of the Golden Horde.',
		'Alla Tana si spendono sommi e aspri d’argento'
	),
	from(
		'X-XBD',
		'The app has no earlier unit of the steppe herders. Values were counted in large animals, a practice the source dates to “earliest times”.',
		'Since earliest times to the present days Central Asian livestock breeders have been using the term bodo'
	),
	from(
		'X-XKS',
		'The app has no money of the Kazakh steppe for the three centuries before it. A German account says people there had no coins and valued everything in horses or sheep.',
		'Weil sie keine Münzen unter sich haben, so schätzen sie alles nach Pferden oder Schaafen'
	),
	from(
		'X-KGK',
		'The app has no money of the Kyrgyz just before it. Goods brought by caravans were bartered for sheep.',
		'Все эти товары с большою выгодою вымениваются на баранов.'
	),
	from(
		'X-XSB',
		'The app has no earlier money of Siberia. Ibn Battuta’s account has traders leaving goods and finding furs set against them.',
		'find opposite them skins of sable, minever, and ermine'
	),
	from(
		'X-XZD',
		'It was used at the Dzungar court for want of coin, as the good that others were priced in. The Dzungars’ copper pul passed mostly in southern Xinjiang.',
		'in Ermangelung des gemünzten Geldes eine gewisse Waare zu Bestimmung der Preise'
	),
	from(
		'X-XYP',
		'The app has no earlier copper money of the Tarim Basin. The Dzungars had these coins made from about 1700.',
		'since the initiation of their manufacture, ie. 1700 roughly'
	),
	from(
		'X-AFR',
		'Ahmad Shah Durrani put it into circulation for his new Afghan empire. The rupee came from India, where Sher Shah Suri first issued it, and Mughal rupees went on there.',
		'The rupee was put into circulation by Afghan Emperor Ahmad Shah Durrani in 1754.',
		'The rupee itself was first issued by Sher Shah Suri'
	),
	from(
		'X-NPM',
		'The app has no earlier money of Nepal. The mohar “was first coined by Mahendra Malla, King of Kathmandu”.',
		'The mohar was first coined by Mahendra Malla, King of Kathmandu'
	),
	from(
		'X-XTB',
		'The app has no earlier money of Tibet. Nepal had struck silver coins for Tibet before this one.',
		'the Nepal Government stopped the coining of silver for Tibet'
	),
	by(
		'X-INP',
		'What came before is not in the app: “Prior to 1668, the currency unit was Xerafim”. The rupia began as a coin of two xerafins.',
		wiki('Portuguese Indian rupia', 'Prior to 1668, the currency unit was Xerafim')
	),
	from(
		'X-INF',
		'French India’s rupee was worth the same as the Indian one. Both were used in the region, so it did not take the other’s place.',
		'La roupie française est égale à la roupie indienne et britannique.'
	),
	from(
		'X-INQ',
		'It was struck at Madras beside the gold pagoda, which was the more important coin until 1818.',
		'the silver rupee in Madras was less important than either the gold pagoda'
	),
	from(
		'X-INO',
		'The app has no earlier money of Hyderabad of its own. The state’s mint struck silver freely until 1893.',
		'Free coinage was allowed in the mint up to 1893'
	),
	from(
		'X-INS',
		'The app has no earlier money of Baroda of its own. The state’s rupee passed beside the British Indian one, at a value of its own.',
		'Each rupee was intrinsically worth 13 annas 11 pies in British currency'
	),
	from(
		'X-INJ',
		'It was one of several rupees used in Kashmir at once: “There are three different rupees in currency in Kashmír besides the British rupee.”',
		'There are three different rupees in currency in Kashmír besides the British rupee.'
	),
	by(
		'X-INB',
		'The app has no earlier money of Kutch. “Only coins were issued.”',
		wiki('Kutch kori', 'Only coins were issued.')
	),
	by(
		'X-INL',
		'What came before is not in the app: the rupee was newer than “the older currencies of Travancore such as the Fanams, Achus, Chuckrams as well as the Kasu”.',
		wiki(
			'Travancore rupee',
			'the older currencies of Travancore such as the Fanams, Achus, Chuckrams as well as the Kasu'
		)
	),

	// East and South-East Asia.
	from(
		'X-CNS',
		'The app has no earlier money of China. Cowries “began to assume the role of a standard of value only during the Middle Western Zhou period”.',
		'cowries began to assume the role of a standard of value only during the Middle Western Zhou period'
	),
	from(
		'X-CNO',
		'The app has no earlier coin of China. The Records of the Grand Historian say Qin first put coins into use in the king’s second year: “初行錢”.',
		'初行錢'
	),
	from(
		'X-XSK',
		'It took the place of coins for a time: Emperor Wen of Wei “abolished the Five-grainer coin, causing the masses to use grain and silk for exchange”. Coins came back, and later the Tang state “recognised grain, coins and textiles as money”. The app does not show silk as what cash became.',
		'abolished the Five-grainer coin, causing the masses to use grain and silk for exchange',
		'recognised grain, coins and textiles as money'
	),
	from(
		'X-CNB',
		'The app has no earlier money of Yunnan. Its use of cowries “may have derived from South Asian rather than from ancient Chinese practice”.',
		'may have derived from South Asian rather than from ancient Chinese practice'
	),
	from(
		'X-CNQ',
		'It came in beside coin, because Sichuan’s iron cash was too heavy to carry. The first government notes were issued in 1024.',
		'In 1024, the first series of standard government notes was issued',
		'the money is hard to carry'
	),
	from(
		'X-CNK',
		'It was a unit for paying customs duty, beside the money in use: “a purely fictitious and non-existent currency”.',
		'it is a purely fictitious and non-existent currency'
	),
	from(
		'X-CNT',
		'It was Shanghai’s own unit for counting silver, beside the other taels of China. Its rule was a convention of the city’s merchants.',
		'The proper name for the Shanghai tael is "Convention Currency,"'
	),
	from(
		'X-CNM',
		'It was the money of Manchukuo, the state Japan set up in north-east China. The app has no money of that region just before it; China’s own dollar went on in the rest of the country.',
		'Manchukuo took the yuan off the silver standard in 1935'
	),
	from(
		'X-CNJ',
		'The Bank of Mengjiang issued it under the Japanese occupation, at par with the yen. China’s own yuan went on elsewhere.',
		'The Bank of Mengjiang issued Mengjiang yuan from 1937'
	),
	from(
		'X-CNF',
		'It was issued under the Japanese occupation at par with China’s own yuan, which was banned there in 1939 but went on elsewhere.',
		'The FRB issued notes in 1938 at par with Kuomintang fabi.'
	),
	from(
		'X-KRC',
		'The app has no earlier money of Korea. Hemp cloth was “the most widely used currency for everyday transactions” in 997.',
		'was the most widely used currency for everyday transactions'
	),
	from(
		'X-JPK',
		'The app has no earlier money of Japan. The coins were “first minted in 708 CE on order of Empress Genmei”.',
		'It was first minted in 708 CE on order of Empress Genmei'
	),
	from(
		'X-JPM',
		'Silver passed by weight beside the other moneys of Japan. The source dates these ingots from the late Muromachi period (“室町時代後期から”).',
		'室町時代後期から明治維新まで流通した銀貨である'
	),
	from(
		'X-JPS',
		'It was a measure of the rice that the shogun’s retainers were paid in, beside coin. An official price turned it into gold.',
		'旗本・御家人の俸禄米を金で支給する際の公定換算値段'
	),
	from(
		'X-MMP',
		'The app has no earlier money of Burma. The coins “date from the 5th century and were the model for most first millennium coinage in mainland Southeast Asia”.',
		'these coins date from the 5th century and were the model for most first millennium coinage in mainland Southeast Asia'
	),
	from(
		'X-MMA',
		'The app has no earlier money of Arakan. King Narameikla came back from exile in Bengal in 1430, and his successors’ coins had Persian writing so that neighbours would take them.',
		'The Bengal Sultan helped Narameikla to get back the Arakanese throne in 1430',
		'The inclusion of the foreign inscriptions was meant for the easy acceptance by the neighbouring countries'
	),
	from(
		'X-MMJ',
		'The Japanese army of occupation issued it in 1942 and after. It did not replace Burma’s rupee, which came back in 1945.',
		'peasant rice growers held Japanese notes as a store of value'
	),
	from(
		'X-MYJ',
		'The Japanese occupiers issued it. The dollars used before the invasion were hidden, not exchanged, and became valid again when the British returned.',
		'had hidden Straits dollars and Malayan dollars, the currencies in use before the Japanese invaded'
	),
	from(
		'X-PHJ',
		'The Japanese army issued it in 1942 and ordered “that these military notes be accepted at par with Philippine pesos”. The peso itself was not replaced.',
		'ordered that these military notes be accepted at par with Philippine pesos'
	),
	from(
		'X-THC',
		'It was small change beside Siam’s silver tical, “used for purchase and sale, as well as serving as a store of wealth”.',
		'were a currency used for purchase and sale, as well as serving as a store of wealth'
	),
	from(
		'X-XMA',
		'The app has no earlier money of Java. The coins followed local units of weight, the tahil, masa and kupang.',
		'The currency in Indonesia is based on weight'
	),
	from(
		'X-IDS',
		'The app has no earlier money of Pasai. Pires describes “very small gold coins which they call dramas”, beside coins of tin.',
		'There are very small gold coins which they call dramas.'
	),
	from(
		'X-IDC',
		'The app has no earlier money of Makassar. It was “the Money in Gold of the King of Macassar”.',
		'is the Money in Gold of the King of Macassar'
	),
	from(
		'X-MYC',
		'The app has no earlier money of Malacca. Before coins, tin there was cast into small blocks of fixed weight.',
		'it is cast into small blocks weighing one catti eight taels'
	),
	by(
		'X-KHM',
		'The app has no earlier currency of Cambodia. Groslier found no mention of money there before the 15th century, and thought that silver was paid by weight.',
		NO_EARLIER_COINS
	),
	from(
		'X-PHK',
		'The app has no earlier money of Sulu. A coarse Chinese cotton cloth “goes in payment of Goods”.',
		'which goes in payment of Goods, and are reckoned equal to a Dollar'
	),
	from(
		'X-PHF',
		'The app has no earlier coin of the Philippines. Spanish and Mexican pesos were used there, and Mexican ones went on beside this one.',
		'the Mexican pesos, because of the monetary demand'
	),
	from(
		'X-VNQ',
		'The app has no earlier money of Vietnam. The quan was a string of 600 zinc coins.',
		'600 sapèques de zinc'
	),
	by(
		'X-MYN',
		'The app has no earlier money of North Borneo. The dollar was “at par with the Straits dollar” “from its introduction”.',
		wiki('British North Borneo dollar', 'The dollar had remained at par with the Straits dollar')
	),
	by(
		'X-SKD',
		'The app has no earlier money of Sarawak. The dollar was at par with the Straits dollar “from its introduction”, and that went on beside it.',
		wiki(
			'Sarawak dollar',
			'The dollar remained at par with the Straits dollar and its successor the Malayan dollar'
		)
	),
	by(
		'X-MNZ',
		'The app has no earlier money of Mongolia under the Bogd Khan. The notes “were issued under Baron Ungern in 1921”.',
		wiki('Mongolian dollar', 'The treasury notes were issued under Baron Ungern in 1921.')
	),
	by(
		'X-IDB',
		'What came before is not in the app: it “replaced the West New Guinea gulden at par”.',
		wiki('West Irian rupiah', 'It replaced the West New Guinea gulden at par')
	),

	// Europe.
	from(
		'X-IEB',
		'The app has no earlier money of Ireland. A cow was “a very general standard of value, not only in Ireland, but all over the civilised world”.',
		'was in ancient times a very general standard of value, not only in Ireland, but all over the civilised world'
	),
	from(
		'X-XMS',
		'The Merovingian kings went on striking gold in the names of the Byzantine emperors. The app does not show the emperors’ own coin as replaced, since it went on.',
		'Les Mérovingiens continuèrent à frapper en Provence aux noms des empereurs byzantins'
	),
	from(
		'X-XVT',
		'The Visigoths’ kings put their own names on a gold coin that had copied the emperors’. Those copies are not in the app.',
		'The coins bear the name of the king and also the name of the mint where they were struck.'
	),
	by(
		'X-XEE',
		'The app has no earlier money of the Anglo-Saxons. The coin “originated as a copy of Merovingian tremisses and earlier Roman coins”.',
		wiki('Thrymsa', 'It originated as a copy of Merovingian tremisses and earlier Roman coins')
	),
	from(
		'X-DEY',
		'The app has no earlier money of the Saxons. Charlemagne’s law for them set the value of their solidus in oxen.',
		'The one-year-old bullock of either sex in autumn, as it is sent into the stable, for 1 solidus.'
	),
	from(
		'X-GBB',
		'It was a value set in law beside silver pennies, not a money that replaced another. The Welsh laws fix what a cow is worth.',
		'and so it is three score pence in value'
	),
	from(
		'X-GBK',
		'The app has no earlier money of Scotland. The law gave compensation in cows first: a king’s life was “a thousand cows, or three thousand of the coin called ores”.',
		'was a thousand cows, or three thousand of the coin called ores'
	),
	from(
		'X-ISG',
		'It was used beside homespun cloth, the other unit of Iceland: “in the fourteenth century these two units were equal”.',
		'The two most commonly used units of currency were the hundred',
		'in the fourteenth century these two units were equal'
	),
	from(
		'X-NOP',
		'The app has no earlier money of Norway. King Harald “introduced a royal monopoly on the minting of coins”; before that people used “primarily foreign-minted coins”.',
		'Norway introduced a royal monopoly on the minting of coins',
		'continued use of primarily foreign-minted coins'
	),
	from(
		'X-HUA',
		'The app has no earlier money of Hungary. A rare silver denar was probably struck for Stephen, its first king.',
		'This relic appears on a rare silver denar, probably issued at the royal capital'
	),
	from(
		'X-RUK',
		'The app has no earlier money of Rus’. The names of its parts are thought to come from furs.',
		'these names derived from various types of fur that these coins could be exchanged for'
	),
	from(
		'X-NVD',
		'Novgorod struck “local dengi from the 1420s”. The app has no money of the city for the years just before.',
		'Novgorod also struck local dengi from the 1420s'
	),
	from(
		'X-RUA',
		'It was paper money issued beside the silver rouble, which went on. The notes came out in 1769.',
		'In 1769, Assignation rubles were introduced'
	),
	from(
		'X-FRA',
		'It was paper issued beside coin: “Originally meant as bonds, the assignats were re-defined as legal tender” in April 1790. The livre went on as the unit.',
		'Originally meant as bonds, the assignats were re-defined as legal tender'
	),
	from(
		'X-RSM',
		'The app has no earlier money of Serbia. The first Serbian ruler to strike coins is held to be King Radoslav (1227–1234).',
		'the first Serbian ruler who minted own coins is considered King Radoslav (1227–1234)'
	),
	from(
		'X-XRP',
		'The app has no earlier money of Ragusa. It counts the unit from 1331; the silver coin of that name was “minted between 1683 and 1803”.',
		'It was minted between 1683 and 1803'
	),
	from(
		'X-ATP',
		'The app has no earlier money of Austria. The pfund was 240 pfennigs, the only coin then struck.',
		'the pfennig was the only stamped coin'
	),
	from(
		'X-DEL',
		'The app has no earlier money of Lübeck. Its coinage later became the rule for the Hanse towns nearby.',
		'The Wendish standard was established by the adoption in 1325 of the Hamburg-Lübeck treaty'
	),
	from(
		'X-DEA',
		'It was a new, larger silver coin of the Rhineland, “introduced around the middle of the 14th century”. The app has no money of the region just before it.',
		'The albus was introduced around the middle of the 14th'
	),
	from(
		'X-XRG',
		'The app has no earlier gold money of the Rhineland. The four electors struck gold coins of their own from 1354 at the latest.',
		'die spätestens ab 1354 begannen'
	),
	from(
		'X-PLT',
		'The app has no earlier money of Prussia. The mark was a unit for accounts only, and the Teutonic Order struck shillings and pfennigs.',
		'Alle drei waren aber bloße Rechnungsmünzen'
	),
	from(
		'X-PLK',
		'The app has no earlier money of Poland.',
		'a long period of very modest emission of silver half-groschen'
	),
	by(
		'X-CZG',
		'The app has no earlier money of Bohemia. The coin followed the French gros tournois and “replaced old coins called denar”.',
		wiki('Prague groschen', 'replaced old coins called denar')
	),
	from(
		'X-CHZ',
		'The app has no earlier money of Zurich. A treaty of 1425 among seven cantons set 24 blapharts to the Rhenish gulden.',
		'Nach diesem Vertrage sollten 24 Blapharte einen rheinischen Gulden gelten'
	),
	from(
		'X-CHG',
		'The app has no earlier money of Geneva. Two units were in use at once, the livre for bankers and the florin for shopkeepers.',
		'shopkeepers and other local traders mostly keep their accounts in Florins'
	),
	from(
		'X-DEH',
		'It was the unit of Hamburg’s bank, used beside the city’s ordinary money.',
		"with Hamburg's Reichsthaler Banco worth 1.5169 Vereinsthaler"
	),
	from(
		'X-DEB',
		'Bremen counted in gold while its neighbours counted in silver. It “accepted the gold standard at 5 Thaler Gold to the 6.0-gram pistole”.',
		'Bremen accepted the gold standard at 5 Thaler Gold to the 6.0-gram pistole'
	),
	from(
		'X-SEM',
		'The app has no earlier money of Sweden. The mark was eight öre.',
		'the öre was a unit of Swedish currency equal to 1/8 of a mark'
	),
	from(
		'X-BEG',
		'The app has no money of Flanders for the centuries just before it. Its pound of 240 pence goes back to a system “devised by Charlemagne’s government”.',
		'were all based on one devised by Charlemagne’s government'
	),
	from(
		'X-BEB',
		'The app has no earlier money of Brabant. Its first large silver coins came under Duke John I and copied the French gros tournois.',
		'copiés sur le gros tournois de France'
	),
	from(
		'X-NLL',
		'It was a new silver coin, brought in by a resolution of 25 August 1575. Its face value was above its silver, and the difference helped to pay for the war. The guilder went on beside it.',
		'Hij werd ingevoerd met een resolutie van 25 augustus 1575.',
		'werd beschouwd als een belasting ten bate van de oorlogvoering'
	),
	from(
		'X-XLP',
		'The app has no money of France for the centuries just before it. Like the livre tournois it was a unit for accounts, and the two were used together.',
		'subsistent comme monnaie de compte concurremment avec le sou et la livre tournois'
	),
	from(
		'X-ESB',
		'It came with Frankish rule: silver pennies were struck at Barcelona for Charlemagne and his successors. The app has no money of Catalonia just before it.',
		'Carlemany, Lluís el Piadós i Carles el Calb van encunyar diners i òbols a Barcelona'
	),
	from(
		'X-ESN',
		'The app has no earlier money of Navarre. Its system was the one “common to all 11th-century Europe” (“común a toda la Europa del siglo XI”), from the Carolingians.',
		'común a toda la Europa del siglo XI, como recuerdo del sistema carolingio'
	),
	from(
		'X-ESV',
		'In 1247 the king created a coinage for his kingdoms of Valencia and Majorca. Its system came from Barcelona’s, which went on in Catalonia.',
		'el 1247, el rei va crear el ral de València',
		'derivava del sistema barceloní'
	),
	by(
		'X-ESY',
		'The kingdom of Majorca gave itself its own money in 1300. It had used the coinage of Valencia, which went on in Valencia.',
		held('X-ESY', "es va dotar el Regne de Mallorca a partir de l'any 1300"),
		held(
			'X-ESV',
			'varen ser les primeres monedes cristianes de curs obligatori a les Illes Balears'
		)
	),
	from(
		'X-PTL',
		'The app has no earlier money of the kingdom of Portugal.',
		'no substitution of coinage could ever be performed without their consent'
	),
	from(
		'X-ITM',
		'The app has no earlier money of Milan. The lira of 20 soldi came with Charlemagne’s conquest of the Lombards.',
		'Il valore nominale delle nostre monete ha origine da Carlo Magno'
	),
	from(
		'X-ITG',
		'The app has no earlier money of Genoa. Its mint “began its production around 1138”.',
		'began its production around 1138'
	),
	from(
		'X-ITP',
		'The app has no earlier money of Pisa. Its mint was the first of the new Tuscan ones, in 1155.',
		'new mints were opened first in Pisa in 1155'
	),
	from(
		'X-XFF',
		'It was a new gold coin, struck from 1252 beside Florence’s silver lira and worth one lira at first.',
		'The first minting of the florin occurred in 1252 in Florence.'
	),
	by(
		'X-XVD',
		'It was a new gold coin, used beside the Venetian lira. It “originated in Venice in 1284”.',
		wiki('Ducat', 'originated in Venice in 1284')
	),
	from(
		'X-ITO',
		'The app has no earlier money of Sicily. Accounts there were kept in onze of 30 tarì.',
		'Accounts are kept in Onzie, of 30 Tari'
	),
	from(
		'X-ITR',
		'The app’s values for it start in 1753, and it has no money of papal Rome before that. The scudo “was restored as the currency” in 1814, after the French years.',
		'the scudo was restored as the currency'
	),
	from(
		'X-ITD',
		'The app has no earlier money of Piedmont.',
		'Accounts are kept here in Lire, Soldi, and Denari, Piedmontese currency.'
	),
	by(
		'X-ITB',
		'The app has no earlier money of Lucca. The lira was the republic’s currency until 1800.',
		wiki('Luccan lira', 'The lira circulated until 1800, when the French franc was introduced')
	),
	by(
		'X-ITU',
		'Duke Charles Louis brought the lira back in 1826, “replacing all circulating currencies”. The app does not say which of them was the main one.',
		wiki(
			'Luccan lira',
			'The Luccan lira reappeared in 1826 by order of Duke Charles Louis, replacing all circulating currencies.'
		)
	),
	from(
		'X-ITA',
		'The app has no earlier money of Parma. Its silver coins “were introduced” in 1815.',
		'In 1815, silver coins were introduced'
	),
	by(
		'X-MTS',
		'The app has no earlier money of Malta. The Knights brought the coin with them: it “was first minted in Rhodes in 1318”.',
		wiki('Maltese scudo', 'The scudo was first minted in Rhodes in 1318.')
	),
	from(
		'X-MEP',
		'The app has no earlier money of Montenegro. The perper was made equal to the Austrian crown.',
		'the value of Montenegrin and Austrian coins was equalised'
	),
	from(
		'X-LVU',
		'The new republic issued it in 1919, while several older moneys were in use: “the first currency notes of the Republic of Latvia”.',
		'to issue the first currency notes of the Republic of Latvia'
	),
	from(
		'X-RUS',
		'The White government of Siberia issued it in 1919, during the Russian Civil War. It “flooded all Siberia and the Far East with a stream of paper money”.',
		'залило всю Сибирь и Дальний Восток потоком бумажных денег'
	),
	from(
		'X-RUV',
		'The White government of the south issued it during the Russian Civil War. Kerensky and Don roubles were in use beside it.',
		'because people were hoarding it against the coming of the Bolsheviks'
	),
	from(
		'X-SUD',
		'The State Bank issued it from November 1922 as a steady money, beside the falling paper rouble: one chervonets for ten roubles of the old coinage.',
		'one chervonetz being equal to ten rubles of the former Russian coinage'
	),
	by(
		'X-HUT',
		'The government brought it in on 1 January 1946, at par with the pengő, “originally as an indexed unit of account for budget planning”. The two were used side by side until the forint.',
		wiki('Hungarian pengő', [
			'originally as an indexed unit of account for budget planning',
			'The value of the adópengő in terms of regular pengős started at par'
		])
	),
	by(
		'X-PLE',
		'The German authorities forced it on the people shut in the Łódź ghetto. It was a way to take their money from them, not a change of currency.',
		CONFISCATION
	),
	by(
		'X-LBN',
		'It was a new kind of money, used beside sterling, with an hour’s work as its unit.',
		wiki('Labour voucher', 'Labour vouchers (also known as labour cheques, labour notes')
	),

	// The Islamic world and Africa.
	from(
		'X-EGF',
		'It was the coin of a new caliphate. Abdallah al-Mahdi “put his name and claimed titles on the coins” when he took the throne in 910. The Abbasid dinar went on in the east.',
		'When Abdallah al-Mahdi assumed the throne in 910, he put his name and claimed titles on the coins'
	),
	from(
		'X-XCB',
		'It copied the dinars of Muslim rulers, which went on beside it.',
		'Saracen bezants continued to be produced in the Crusader states'
	),
	from(
		'X-AMT',
		'The app has no earlier money of Cilician Armenia. The coin was modelled on the Islamic dirham.',
		'The Armenian national coinage was modelled instead on the Islamic dirham'
	),
	from(
		'X-XTA',
		'The app has no earlier money of Trebizond. The coins were “first struck under Manuel I (1238-63)”.',
		'first struck under Manuel I (1238-63)'
	),
	from(
		'X-MAF',
		'It was the copper small change used beside the gold and silver of Morocco.',
		'The Fluce is a Copper Coyn'
	),
	from(
		'X-NGK',
		'The app has no earlier money of Kanem. Al-Umari wrote in the 14th century that “Their currency is a cloth that they weave”.',
		'Their currency is a cloth that they weave, called dandi'
	),
	from(
		'X-NGC',
		'The app has no earlier money of the Guinea coast. Cowries were threaded in strings of forty.',
		'thread them, forty Boejies in a string'
	),
	from(
		'X-MLC',
		'The app has no earlier money of the Niger Bend. Ibn Battuta saw cowries there in the 1350s “at the rate of 1,150 for a gold dinar”.',
		'at the rate of 1,150 for a gold dinar'
	),
	from(
		'X-AOZ',
		'The app has no earlier money of Kongo. The shells were gathered on Luanda Island for the king.',
		'This island furnishes the money used by the King of Congo'
	),
	from(
		'X-ETS',
		'The app has no earlier money of Ethiopia after Aksum’s coins ended, centuries before. A traveller of the 1520s found salt “current as money” in all the country.',
		'the salt, which in all the country is current as money'
	),
	from(
		'X-GHA',
		'It was used beside cowries, which were “only in use throughout a comparatively small portion of the Gold Coast”. Gold dust passed “as money by weight”.',
		'its customary use as money by weight',
		'cowries are only in use throughout a comparatively small portion of the Gold Coast'
	),
	from(
		'X-SNG',
		'The app has no earlier money of the Senegal river. The blue cloth was “l’unité monétaire” of the trade there.',
		"l'unité monétaire au Sénégal"
	),
	from(
		'X-XDF',
		'The app has no earlier money of Darfur. The cloth passed at four pieces to the Spanish dollar.',
		'Quatre toukkiyéh de chykéh valent un talari'
	),
	from(
		'X-TDT',
		'The app has no earlier money of Wadai. Bundles of cotton served “comme de monnaie”.',
		'dont on se sert comme de monnaie'
	),
	from(
		'X-UGC',
		'The app has no earlier money of Buganda. “Cowries reached Buganda during the reign of Semakookiro (ca. 1800–1812)”.',
		'Cowries reached Buganda during the reign of Semakookiro (ca. 1800–1812)'
	),
	from(
		'X-NGM',
		'It was used beside British money, and people “kept using them well until the 1940s”. The app’s values for it start in 1900.',
		'but the locals kept using them well until the 1940s'
	),
	from(
		'X-TZS',
		'Zanzibar’s first coins of its own came in 1882. Foreign dollars and Indian rupees were used beside them.',
		'In 1882 (A.H. 1299), coins were introduced',
		'The dollar has a fixed value of 2 rupees 2 annas'
	),
	from(
		'X-SDM',
		'The Mahdi “began to make his own coinage” while he was fighting Egyptian rule.',
		'he began to make his own coinage'
	),
	from(
		'X-ERT',
		'It was made for Italy’s colony beside the lira and “patterned after the Maria Theresa thaler”, which people went on using.',
		'patterned after the Maria Theresa thaler'
	),
	from(
		'X-SAH',
		'The new kingdom of Hejaz struck it in 1916. Turkish and Egyptian coins and the Maria Theresa thaler stayed in use, stamped with the kingdom’s name.',
		'were countermarked for use in Hejaz'
	),
	from(
		'X-ZAR',
		'It was the colony’s first paper money, issued in 1782 beside coin. The rix-dollar had been “a money of account”.',
		'Governor Joachim Van Plettenberg issued the first paper-money in the colony'
	),
	from(
		'X-ZAT',
		'The republic had no money in its treasury and paid with notes. They passed beside coin, “not current at more than half its nominal value”.',
		'the paper previously issued was not current at more than half its nominal value'
	),
	by(
		'X-LRL',
		'It was the first money of the new republic: “The first Liberian dollar was issued in 1847.” It was at par with the US dollar, which went on beside it.',
		wiki('Liberian dollar', 'The first Liberian dollar was issued in 1847.')
	),
	from(
		'X-MUL',
		'The app has no earlier money of Mauritius. The colonial livre was worth half a French franc.',
		'2 of which equal 1 French Franc'
	),

	// The Americas before and beside coin.
	from(
		'X-MXC',
		'The app has no earlier money of Mesoamerica. Cacao was “the commodity most generally used as a medium of exchange and a standard of value”.',
		'cacao was the commodity most generally used as a medium of exchange and a standard of value in New Spain'
	),
	from(
		'X-MXH',
		'It was used beside cacao. Copper axes were “moneda” in Oaxaca.',
		'Hachuelas de cobre ques moneda de Guaxaca'
	),
	from(
		'X-MXQ',
		'Cloaks were used beside cacao, which they were valued in.',
		'The value of one small cape was one hundred cacao beans'
	),
	from(
		'X-BOC',
		'The app has no earlier money of the Andes. Acosta wrote that coca served in Peru as cacao did in Mexico.',
		'En el Perú sirve de lo mismo la coca'
	),
	from(
		'X-COT',
		'The app has no earlier money of the Muisca. Cotton cloth served as money “en un espacio de escasez de metálico” (where coin was scarce).',
		'en un espacio de escasez de metálico'
	),
	from(
		'X-COQ',
		'The app has no earlier money of Pasto. The beads were made in great numbers, for tribute among other uses.',
		'eran producidos en enormes cantidades para el tributo'
	),
	from(
		'X-ECQ',
		'The app has no earlier money of Quijos. People there bartered at a market every eight days.',
		'trocando uno por otro'
	),
	from(
		'X-VER',
		'The app has no earlier money of Caracas. The town asked to trade in pearls because it had so little gold.',
		'tratando y contratando con perlas, por ser genero de que hay mas cantidad'
	),
	from(
		'X-CRM',
		'It was used beside silver, which was scarce. Cacao was “la moneda corriente en esta provincia” because no silver came in.',
		'que es la moneda corriente en esta provincia por carecerse en ella de toda entrada de plata'
	),
	from(
		'X-PYH',
		'The app has no earlier money of Paraguay. A royal order of October 1618 set a value for the “moneda de la tierra”, goods used as money.',
		'a la moneda de la tierra Felipe II le fijó por Real Cédula de Octubre de 1618 un valor en pesos huecos'
	),
	from(
		'X-CLT',
		'The app has no earlier money of Chiloé. Alerce boards “llegó a ser la moneda de la provincia” (became the money of the province).',
		'El alerce llegó a ser la moneda de la provincia'
	),
	from(
		'X-BRA',
		'The app has no earlier money of Bahia. Planters asked for their debts to be payable in sugar.',
		'to be able to carry on living and to pay their debts'
	),
	from(
		'X-BRP',
		'The app has no earlier money of Maranhão. A Jesuit wrote that the money of the land was cotton cloth.',
		'O dinheiro desta terra é pano de algo'
	),
	from(
		'X-BRK',
		'It was used beside cotton cloth: cloth was the main money in Maranhão, and cacao more in Pará.',
		'enquanto que o cacau era mais utilizado no Pará'
	),
	from(
		'X-BBS',
		'The app has no earlier money of Barbados. Cotton and tobacco were used before sugar, from at least 1631, but have no values here.',
		'cotton and tobacco, as in other colonies in the New World at the same date, formed the staple produce'
	),
	from(
		'X-AGS',
		'The app has no earlier money of the Leeward Islands. Tobacco came first: “sugar supplanted tobacco as the general staple”.',
		'sugar supplanted tobacco as the general staple'
	),
	from(
		'X-VAT',
		'The app has no earlier money of Virginia. Officials tried to hold up the price of tobacco by limiting how much was grown.',
		'government officials would help stabilize tobacco by reducing the amount of tobacco produced'
	),
	from(
		'X-MDT',
		'The app has no earlier money of Maryland: “Tobacco is the currant Coyn of Mary-Land”.',
		'Tobacco is the currant Coyn of Mary-Land'
	),
	from(
		'X-MAI',
		'It was made lawful beside coin and beaver: “corne shall passe for payment of all debts at the vsuall rate it is solde for”.',
		'corne shall passe for payment of all debts at the vsuall rate it is solde for'
	),
	from(
		'X-USW',
		'It came into use beside corn, beaver and English money: Europeans “adopted wampum as money to trade with the native peoples”.',
		'they adopted wampum as money to trade with the native peoples of New England and New York'
	),
	from(
		'X-NFC',
		'The app has no earlier money of Newfoundland: “For centuries in Newfoundland, the primary unit of currency was salted cod.”',
		'For centuries in Newfoundland, the primary unit of currency was salted cod.'
	),
	by(
		'X-MBV',
		'The app has no earlier money of the lands round Hudson Bay. The unit was a male beaver skin taken in winter.',
		wiki('Made beaver', 'The made beaver was a unit of account')
	),
	from(
		'X-USS',
		'It was a unit for trade with Native nations, beside Carolina’s own money. Goods were priced in pounds of dressed deerskin.',
		'A Table of Rates to barter by'
	),
	from(
		'X-USK',
		'It was a unit for trade on the frontier, beside coin: “A large buckskin is valued at a Spanish dollar”.',
		'A large buckskin is valued at a Spanish dollar'
	),
	from(
		'X-USL',
		'It was used because coin was scarce. The government came “to consider peltry as the medium of trade, and as a legal tender”.',
		'to consider peltry as the medium of trade, and as a legal tender in the payment of debts'
	),
	from(
		'X-USH',
		'The app has no earlier money of the Muscogee. Debts to traders were counted in chalks: a letter of 1790 speaks of one of 170.',
		'when Lang owed him 170 chalks'
	),
	from(
		'X-USM',
		'The app has no earlier money of the Chumash. Santa Cruz Island has been called the region’s “mint”.',
		'many archaeologists have described the island as the “mint”'
	),
	from(
		'X-USB',
		'The app has no earlier money of central California, and its first value for the beads is of 1871. The Pomo were the main makers.',
		'The Pomo were the principal purveyors of money to central California.'
	),
	from(
		'X-USY',
		'The app has no earlier money of the Klamath River. The largest shells “were exceedingly scarce”.',
		'Dentalia of the largest size were exceedingly scarce.'
	),
	from(
		'X-BRC',
		'Prisoners used it beside cash: they paid with packs “ou, disfarçadamente, com dinheiro mesmo” (or, discreetly, with actual money).',
		'pagas com maços de cigarro ou, disfarçadamente, com dinheiro mesmo'
	),
	from(
		'X-PTT',
		'It is used beside euros, and can be turned back into “their (more or less) equivalent price in euros”.',
		'their (more or less) equivalent price in euros'
	),
	from(
		'X-GBT',
		'Employers issued tickets beside sterling, in place of wages.',
		'was issued by employers to pay workers'
	),
	from(
		'X-UST',
		'Mining companies issued it beside the US dollar, as an advance on wages.',
		'This scrip is issued between pay days'
	),
	from(
		'X-USP',
		'It is used beside dollars, which are hard to get in prison: “We can’t get dollars easily here, so we use stamps.”',
		'We can’t get dollars easily here, so we use stamps.'
	),
	from(
		'X-USG',
		'Prisoners used it beside dollars, which they weren’t allowed to hold.',
		'Possession of cash (legal tender) is illegal inside.'
	),
	from(
		'X-USR',
		'Cigarettes came before: they were “the earlier gold standard” until federal prisons banned smoking in about 2004. The app has values for them in two state prisons, up to 1977.',
		'the cigarette pack, which was the earlier gold standard'
	),
	from(
		'X-GBV',
		'What came before is not in the app: the capsules “have replaced tobacco as a form of currency in English prisons”.',
		'e-cigarette capsules have replaced tobacco as a form of currency in English prisons'
	),

	// Colonies and new states in the Americas and the Pacific.
	colony('X-NYC', 'New York', 1709, 'sterling coin circulated along with foreign currencies'),
	colony('X-CTC', 'Connecticut', 1709, 'sterling coin circulated along with foreign currencies'),
	colony(
		'X-NHC',
		'New Hampshire',
		1709,
		'sterling coin circulated, supplemented from 1709 by local paper money'
	),
	colony(
		'X-RIC',
		'Rhode Island',
		1710,
		'sterling coin and foreign coins circulated, supplemented by local paper money from 1710'
	),
	colony('X-DEC', 'Delaware', 1723, 'sterling coin circulated along with foreign currencies'),
	colony(
		'X-PAC',
		'Pennsylvania',
		1723,
		'sterling and certain foreign coins circulated, supplemented from 1723 by local paper money'
	),
	by(
		'X-GAC',
		'Georgia counted in pounds, as England did. “Initially, sterling coin circulated”, with the colony’s own paper money from 1735. Sterling went on, so this is not shown as replacing it.',
		wiki('Georgia pound', 'Initially, sterling coin circulated')
	),
	from(
		'X-USF',
		'It was the money of a new state that had broken away from North Carolina. With little coin to be had, its taxes and salaries were set in skins and other goods.',
		'all the salaries and allowances hereby made'
	),
	by(
		'X-USC',
		'The Continental Congress issued it beside the states’ own paper, which was “largely supplanted by continental notes” but “remained in use”.',
		STATE_PAPER
	),
	by(
		'X-XCD',
		'The Confederate government issued it from March 1861, when the southern states had left the Union. The US dollar went on, so this is not shown as replacing it.',
		wiki(
			'Confederate States dollar',
			'The first series of Confederate paper money, issued in March 1861'
		)
	),
	from(
		'X-TXD',
		'The republic’s treasury issued the notes beside silver. When first issued, in spring 1839, they were worth 37½ cents in the dollar.',
		'When first issued, in the spring of 1839'
	),
	from(
		'X-JMC',
		'The island counted in pounds, as England did, but rated silver coin higher, so its pound was worth less than sterling. Sterling went on beside it.',
		'meerly occasioned by makeing it currant below the Intrinsick value'
	),
	from(
		'X-BMC',
		'The app has no earlier money of Bermuda. Tobacco was used first, and coin “tended to supplant” it from 1658.',
		'From 1658 onwards coin tended to supplant tobacco'
	),
	from(
		'X-BSC',
		'The app has no earlier money of the Bahamas: “Prior to the year 1750 there is little evidence of the state of the currency”.',
		'Prior to the year 1750 there is little evidence of the state of the currency'
	),
	from(
		'X-KNC',
		'The app has no earlier money of St Christopher alone. Goods were still taken for taxes there in 1784.',
		'Still later evidence of the internal circulation of commodities as money'
	),
	from(
		'X-KNN',
		'The app has no earlier money of Nevis alone. An inflow of coin “deposed sugar from being the standard”; the app counts sugar for the Leeward Islands together.',
		'This step deposed sugar from being the standard'
	),
	from(
		'X-MSC',
		'The app has no earlier money of Montserrat alone.',
		'dollars and other Spanish coin were cut by order of the Legislature'
	),
	from(
		'X-VGC',
		'The app has no earlier money of the British Virgin Islands. An act of 1801 set the values of stamped coins.',
		'On 3rd February 1801, the Assembly of the Virgin Islands passed'
	),
	from(
		'X-DMC',
		'The app has no earlier money of Dominica. An act of 1798 had a piece cut out of each Spanish dollar.',
		'In the autumn of 1798 Dominica likewise passed a Currency Act'
	),
	from(
		'X-GDC',
		'The app has no earlier money of Grenada. Its currency “was derived from, and identical with, that of the Leewards”.',
		'was derived from, and identical with, that of the Leewards'
	),
	from(
		'X-VCC',
		'The app has no earlier money of St Vincent.',
		'the money of one Island is not current in anot'
	),
	from(
		'X-LCC',
		'The app has no earlier money of St Lucia. Accounts there were kept in French livres, sols and deniers.',
		'the denominations used were the French livre, sol, and denier'
	),
	from(
		'X-BZC',
		'What came before is not in the app: debts in “Bay currency”, settled in logwood, were “reduced to Jamaica currency”.',
		'all former debts contracted in Bay currency shall be reduced to Jamaica currency'
	),
	from(
		'X-GYG',
		'The app has no earlier money of Demerara and Berbice. As in all Dutch colonies, “accounts were kept in guilders and stivers”.',
		'accounts were kept in guilders and stivers'
	),
	from(
		'X-SRC',
		'It was the colony’s card money, first issued in 1761. Everyone in the colony had to take it in payment.',
		'tot de eerste uitgifte van dit kaartengeld besloten',
		'Dit kaartengeld moest ieder in de kolonie in betaling ontvangen'
	),
	from(
		'X-CWP',
		'The app has no earlier money of Curaçao. Spanish silver pesos were cut into quarters there.',
		'had 8,000 Spanish silver pesos (8 reales) cut into four pieces'
	),
	from(
		'X-VIR',
		'The app has no earlier money of the Danish West Indies. Coins for the islands were struck from 1766, marked to tell them from Danish ones.',
		'In 1766 and 1767, 6, 12 and 24 skilling coins were struck in silver for the Danish West Indies.'
	),
	from(
		'X-HTL',
		'It was the French livre at a colonial rate: 133⅓ colonial livres to 100 livres tournois. The French livre went on, so this one did not replace it.',
		'133⅓ livres colonial currency'
	),
	from(
		'X-TTS',
		'The app has no earlier money of Trinidad. It was the Spanish dollar, cut so that it would not leave the island.',
		'constantly made as to the exportation of all the dollars'
	),
	from(
		'X-TTB',
		'The app has no earlier money of Tobago. Gold johannes were the coin in use there in 1798.',
		'there is at present in circulation in this Island above 8,000 Johannes'
	),
	by(
		'X-PEC',
		'It was sterling counted at a local rate: “Initially sterling coin circulated, together with locally produced coins and paper money.” Sterling went on beside it.',
		wiki(
			'Prince Edward Island pound',
			'Initially sterling coin circulated, together with locally produced coins and paper money.'
		)
	),
	by(
		'X-NSC',
		'It began as a way of counting Spanish dollars, “circa 1750, after a customary valuation of silver Spanish dollars was established at five shillings”.',
		wiki(
			'Nova Scotian pound',
			'The origins of a distinctly Nova Scotian currency began circa 1750, after a customary valuation of silver Spanish dollars was established'
		)
	),
	from(
		'X-NFP',
		'It was a way of counting Spanish dollars, “rated at 5 s. currency”. Dried cod went on beside it as a means of payment.',
		'was the Spanish dollar, rated at 5 s. currency'
	),
	from(
		'X-XWA',
		'It was a way of counting used beside sterling: merchants kept accounts in dollars of 4s 2d.',
		'mercantile accounts are kept in "dollars and cents,"'
	),
	by(
		'X-ARC',
		'It was paper money, issued beside silver coin: “In 1826, the peso moneda corriente and peso fuerte were introduced in paper money only.”',
		wiki(
			'Argentine real',
			'In 1826, the peso moneda corriente and peso fuerte were introduced in paper money only.'
		)
	),
	by(
		'X-ARF',
		'It was a unit for paper worth its full value in coin, beside the falling paper peso: “In 1826, the peso moneda corriente and peso fuerte were introduced in paper money only.”',
		wiki(
			'Argentine real',
			'In 1826, the peso moneda corriente and peso fuerte were introduced in paper money only.'
		)
	),
	by(
		'X-VEP',
		'The app has no earlier money of Venezuela as a separate state. The Spanish colonial real was used until 1821, then Colombia’s real, which “remained in use until 1837”.',
		wiki('Venezuelan peso', [
			'Until 1821, the Spanish colonial real circulated in Venezuela.',
			'The Colombian real remained in use until 1837'
		])
	),
	by(
		'X-PEL',
		'It was a new gold coin, used beside the silver sol at ten soles. It was struck “to the same standard as the British sovereign”.',
		wiki('Peruvian libra', 'to the same standard as the British sovereign')
	),
	from(
		'X-HIP',
		"The app has no earlier money of Hawaiʻi. “The first official coinage issued by the Kingdom of Hawai'i was in 1847.”",
		"The first official coinage issued by the Kingdom of Hawai'i was in 1847."
	),
	from(
		'X-AUC',
		'The app has no earlier money of New South Wales. For want of sterling, people paid with promissory notes, which were worth less.',
		'Owing to a shortage of sterling, "currency" circulated freely'
	),
	from(
		'X-PGM',
		'The New Guinea Company’s own coins had the same value as Germany’s and passed beside them.',
		'Diese Neuguineamünzen waren fortan neben den Reichsmünzen erlaubtes Zahlungsmittel mit gleichem Wert.'
	),

	// Units of account that follow prices or a basket of currencies.
	by(
		'CLF',
		'It is a unit of account used beside the Chilean peso and “constantly adjusted for inflation”. It replaced nothing.',
		wiki('Unidad de Fomento', 'is constantly adjusted for inflation')
	),
	from(
		'MXV',
		'It is a unit of account used beside the Mexican peso, for loans. It replaced nothing.',
		'Las UDI no han logrado obtener la confianza'
	),
	from(
		'UYI',
		'It is a unit of account that follows prices, used beside the Uruguayan peso. A law set it at one peso on 1 June 2002. It replaced nothing.',
		'se estima conveniente introducir una nueva unidad de cuenta'
	),
	from(
		'UYW',
		'It is a unit of account that follows wages, used beside the Uruguayan peso. It replaced nothing.',
		'Créase la Unidad Previsional (UP)'
	),
	from(
		'X-COA',
		'It was a unit of account for savings and home loans, used beside the Colombian peso and “created on 15 September 1972”. It replaced nothing.',
		'Fue creada el 15 de septiembre de 1972'
	),
	by(
		'XDR',
		'The IMF created it as a unit of account and a reserve asset: it is “not a currency” and its value “is based on a basket of currencies”. It replaced nothing.',
		wiki('Special drawing rights', 'SDRs are the units of account for the IMF, and not a currency')
	),
	by(
		'X-EUA',
		'It was a unit of account used between European institutions, beside each country’s own money. It replaced nothing.',
		wiki(
			'European Unit of Account',
			'was a unit of account most notably used in the European Communities from 1975 to 1979'
		)
	),
	from(
		'X-TRR',
		'It was “a unit of account and bank money” for trade between the countries of Comecon, beside their own currencies. It replaced nothing.',
		'was created as a unit of account and bank money in the international trade'
	),
	by(
		'CUC',
		'Cuba issued it beside the Cuban peso, at par with the US dollar. It replaced nothing at first; in 2004 it took over from the dollar in Cuban shops.',
		wiki('Cuban convertible peso', [
			'It had been in limited use since 1994, when its value was pegged 1:1 to the United States dollar.',
			'On 8 November 2004, the U.S. dollar ceased to be accepted in Cuban retail outlets'
		])
	)
];

export const BEGINNING_CITES = BEGINNINGS.flatMap((b) =>
	b.cites.map((cite) => ({ label: `BEGINNINGS.${b.id}`, cite }))
);

/** For the details file. */
export function beginningsByCurrency(): Record<CurrencyId, CurrencyNote> {
	return Object.fromEntries(
		BEGINNINGS.map((b) => [
			b.id,
			{ text: b.text, sources: b.cites.map((c) => ({ citation: c.citation, url: c.url })) }
		])
	);
}
