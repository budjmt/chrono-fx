/**
 * Why a currency has no predecessor: it was the first money of its place, it came in beside money that
 * stayed in use, or nobody knows for sure what came before it. The reason is always history, never what this
 * catalogue holds (R-203; validate.ts checks). Cited, and shown in its details where a
 * predecessor would be (Details.beginnings; R-199). The counterpart of endings.ts.
 */
import type { CurrencyId, CurrencyNote } from '../../../src/lib/domain/types.js';
import { book, doc, read, wiki, type Citation } from '../cite.js';
import { STATE_PAPER } from './continental-prices.js';
import { CONFISCATION } from './ghetto-money.js';
import { held } from './held.js';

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
		`${place} counted in pounds, as England did, but its pound was worth less. At first sterling and foreign coin circulated, with the colony’s own paper money from ${paper}. Sterling went on beside it, so this was no change from one money to another.`,
		wiki(`${place} pound`, [`Initially, ${quote}`, 'less than sterling'])
	);

export const BEGINNINGS: Beginning[] = [
	// The ancient Near East and the Mediterranean.
	by(
		'X-EGB',
		'“The earliest evidence for deben is from the Early Dynastic Period.” It was a weight for valuing goods, not a coin, used beside grain and linen in what is called “money-barter”. Egypt struck no coins until its Late Period.',
		wiki('Deben (unit)', 'The earliest evidence for deben is from the Early Dynastic Period.'),
		read(
			'Haring, B. (2009). Economy. In E. Frood & W. Wendrich (Eds.), UCLA Encyclopedia of Egyptology. Los Angeles',
			'https://journalpub.escholarship.org/nelc_uee/article/3952/galley/2528/download',
			'The exchange of commodities in Pharaonic Egypt can best be characterized as money-barter—that is, barter with reference to fixed units of value.'
		),
		wiki(
			'Ancient Egypt',
			'Although the ancient Egyptians did not use coinage until the Late period'
		)
	),
	by(
		'X-EGG',
		'Gold was weighed on a deben of its own, beside the copper one, perhaps from the Early Dynastic Period. Before and beside it people bartered, with grain, copper and linen as the measure of value. No coin came before it.',
		wiki(
			'Ancient Egypt',
			'Although the ancient Egyptians did not use coinage until the Late period'
		),
		wiki(
			'Deben (unit)',
			'it was argued recently that copper and gold deben were used since Early Dynastic Period in ancient Egypt'
		),
		read(
			'Haring, B. (2009). Economy. In E. Frood & W. Wendrich (Eds.), UCLA Encyclopedia of Egyptology. Los Angeles',
			'https://journalpub.escholarship.org/nelc_uee/article/3952/galley/2528/download',
			'The exchange of commodities in Pharaonic Egypt can best be characterized as money-barter—that is, barter with reference to fixed units of value.'
		)
	),
	by(
		'X-XBS',
		'In the third millennium BCE, weighed copper and barley measured value in Mesopotamia before silver did. Early on, “the metal most used in economic transactions was copper (counted in minas)”. Silver, weighed in shekels, then replaced it.',
		read(
			'Peyronel, L. (2023). Metrology in action. Hacksilver and scale weights in Western Asia during the 3rd millennium BCE. In G. Chambon & A. Otto (Eds.), Weights and Measures as a Window on Ancient Near Eastern Societies. PeWe-Verlag, pp. 153–170, p. 155',
			'https://air.unimi.it/bitstream/2434/1028176/2/peyronel_2023_in%20weights%20and%20measures.pdf',
			'the metal most used in economic transactions was copper (counted in minas)'
		),
		read(
			'Encyclopedia.com. Money, Prices, and Banking',
			'https://encyclopedia.com/history/news-wires-white-papers-and-books/money-prices-and-banking',
			[
				'Grain, usually barley, seems to have been the common standard by which the values of other commodities were originally reckoned.',
				'Over time, silver, measured in increments of weight, came to be more widely used as the standard of value.'
			]
		)
	),
	from(
		'X-XLY',
		'It was the first coinage: Lydia’s king Alyattes “had put in place the first coinage in history”.',
		'had put in place the first coinage in history'
	),
	by(
		'X-XOX',
		'What came before is not settled. Homer already counts values in oxen. Iron spits (oboloi) may have served as money from about 1100 BCE, and scholars disagree whether Greeks also paid in weighed silver before they had coins.',
		wiki(
			'Ancient drachma',
			'There is archaeological evidence that oboloi were used as a form of currency, beginning around 1100 BC, being a form of bullion'
		),
		read(
			'Sherratt, E. S. (2023). Greek silver before coinage: medium of exchange, means of wealth accumulation, or commodity? In T. Wilkinson & S. Sherratt (Eds.), Circuits of Metal Value. Oxbow, pp. 54–76, pp. 54–56',
			'https://eprints.whiterose.ac.uk/id/eprint/227912/1/Circuits%20of%20Metal%20Value_Chapter%203.pdf',
			'the numismatist John Kroll (2001) believed that, pre-coinage, Greeks did use silver in this way; on the other side, the ancient historian David Schaps (2001) believed that they did not.'
		),
		doc('ridgeway-1892', 'in Homer, all values are expressed in so many oxen')
	),
	from(
		'X-XGA',
		'It was the first coinage of European Greece: Aegina was “the earliest state in European Greece to adopt the use of coined money”.',
		'was the earliest state in European Greece to adopt the use of coined money'
	),
	by(
		'X-XGK',
		'Corinth’s first coins, about 580–570 BCE, came “within a few years of that of Aegina”. What was paid with before is disputed: some scholars think silver by weight, others goods such as iron spits and bronze cauldrons.',
		read(
			'Coupar, S.-A. (2000). The chronology and development of the coinage of Corinth to the Peloponnesian War (PhD thesis, University of Glasgow), pp. 40–41',
			'https://theses.gla.ac.uk/2557/1/2000couper1phd.pdf',
			'within a few years of that of Aegina'
		),
		read(
			'Sherratt, E. S. (2023). Greek silver before coinage: medium of exchange, means of wealth accumulation, or commodity? In T. Wilkinson & S. Sherratt (Eds.), Circuits of Metal Value. Oxbow, pp. 54–76, pp. 54–56',
			'https://eprints.whiterose.ac.uk/id/eprint/227912/1/Circuits%20of%20Metal%20Value_Chapter%203.pdf',
			[
				'the numismatist John Kroll (2001) believed that, pre-coinage, Greeks did use silver in this way; on the other side, the ancient historian David Schaps (2001) believed that they did not.',
				'from utensils like iron spits and bronze cauldrons as media of exchange to (silver) coinage'
			]
		)
	),
	by(
		'X-XLS',
		'Lydia’s earlier coins were of electrum, a mixture of gold and silver. Croesus replaced them with separate gold and silver coins. The silver stater was new, and the gold one went on beside it at ten to one.',
		wiki('Croeseid', [
			'Croesus replaced all the electrum coins by gold and silver coins using a single coin type',
			'1 gold stater of 8.1 grams corresponded precisely in value to 10 silver staters of 10.7 grams'
		])
	),
	by(
		'X-XLC',
		'Lycia’s first coins were struck about 520 BCE, when its local rulers “began to mint their own coins based on Greek models”. The land was then under Persia, which reckoned its tribute in talents of silver, by weight.',
		read(
			'Nollé, J. The History and Coinage of Lycia. CoinsWeekly',
			'https://new.coinsweekly.com/?p=220396',
			'Around 520 BC, the dynasts began to mint their own coins based on Greek models.'
		),
		wiki('Lycia', 'together paid a tax of 400 silver talents')
	),
	by(
		'X-XKN',
		'No earlier coins are known for certain. Kaunos’s own early coins were recognised only lately, once the Carian script could be read. Inland Caria had “no coinage whatever before Alexander’s conquest”; a few coastal towns struck their own.',
		read(
			'CoinWeek, “Ancient Coins – The Sacred Stone of Kaunos Coinage”',
			'https://www.coinweek.com/ancient-coins-sacred-stone-kaunos/',
			'Until recently, it was not possible to decisively attribute any archaic or classical Kaunos coinage'
		),
		doc('head-1911-caria', [
			'there was no coinage whatever before Alexander’s conquest',
			'Cnidus and Chersonesus, Idyma, Termera, Astyra, and perhaps Caunus, appear to have been the only mints'
		])
	),
	by(
		'X-XTP',
		'Before Tyre struck coins, about 450 BCE, Phoenicians paid in silver by weight. Hoards of cut silver (Hacksilber) from southern Phoenicia hold “more than 10.3kg of pre-coinage silver”. Persia’s royal gold coins also passed in Phoenicia.',
		wiki(
			'Hacksilver',
			'earlier Phoenician expansion and domination of silver trade, which had been conducted with hacksilver'
		),
		read(
			'Thompson, C. M., & Skaggs, S. (2013). King Solomon’s Silver? Southern Phoenician Hacksilber Hoards and the Location of Tarshish. Internet Archaeology, 35',
			'https://intarch.ac.uk/journal/issue35/6/2.html',
			'these southern Phoenician hoards contain more than 10.3kg of pre-coinage silver'
		),
		doc(
			'head-1911-phoenicia',
			'appears to have begun to coin silver tetradrachms and small coins in the latter half of the fifth century B.C.'
		),
		doc(
			'head-1911-phoenicia',
			'the royal gold coinage of Persia probably passed current down to the age of Alexander the Great'
		),
		read(
			'CoinWeek, “CoinWeek Ancient Coin Series: Coinage of the Phoenicians”',
			'https://coinweek.com/ancient-phoenician-coins/',
			'The earliest date generally accepted by scholars is about 450 BCE.'
		)
	),
	by(
		'X-XSI',
		'Sidon was probably the first Phoenician city to strike coins. Before that, Phoenicians traded in silver by weight, cut and weighed for each payment (Hacksilber). Persia’s royal gold coins also passed there.',
		read(
			'CoinWeek, “CoinWeek Ancient Coin Series: Coinage of the Phoenicians”',
			'https://coinweek.com/ancient-phoenician-coins/',
			'was probably the first Phoenician city to issue coins'
		),
		wiki(
			'Hacksilver',
			'earlier Phoenician expansion and domination of silver trade, which had been conducted with hacksilver'
		),
		read(
			'Thompson, C. M., & Skaggs, S. (2013). King Solomon’s Silver? Southern Phoenician Hacksilber Hoards and the Location of Tarshish. Internet Archaeology, 35',
			'https://intarch.ac.uk/journal/issue35/6/2.html',
			'these southern Phoenician hoards contain more than 10.3kg of pre-coinage silver'
		),
		doc(
			'head-1911-phoenicia',
			'the royal gold coinage of Persia probably passed current down to the age of Alexander the Great'
		)
	),
	by(
		'X-XBY',
		'Byblos struck its first coins in the fifth century BCE, “Possibly as early as 480 BCE”. Before that, Phoenician trade was carried on in silver by weight (Hacksilber).',
		read(
			'CoinWeek, “CoinWeek Ancient Coin Series: Coinage of the Phoenicians”',
			'https://coinweek.com/ancient-phoenician-coins/',
			'Possibly as early as 480 BCE, Byblos issued coins'
		),
		wiki(
			'Hacksilver',
			'earlier Phoenician expansion and domination of silver trade, which had been conducted with hacksilver'
		),
		read(
			'Thompson, C. M., & Skaggs, S. (2013). King Solomon’s Silver? Southern Phoenician Hacksilber Hoards and the Location of Tarshish. Internet Archaeology, 35',
			'https://intarch.ac.uk/journal/issue35/6/2.html',
			'these southern Phoenician hoards contain more than 10.3kg of pre-coinage silver'
		)
	),
	by(
		'X-XAW',
		'Arwad began to strike coins in the later fifth century BCE, about the same time as Tyre and Sidon. Before that, Phoenician trade was carried on in silver by weight (Hacksilber).',
		doc(
			'head-1911-phoenicia',
			'Its coinage begins about the same time as that of Tyre and Sidon, towards the end of the fifth century B.C.'
		),
		wiki(
			'Hacksilver',
			'earlier Phoenician expansion and domination of silver trade, which had been conducted with hacksilver'
		),
		read(
			'Thompson, C. M., & Skaggs, S. (2013). King Solomon’s Silver? Southern Phoenician Hacksilber Hoards and the Location of Tarshish. Internet Archaeology, 35',
			'https://intarch.ac.uk/journal/issue35/6/2.html',
			'these southern Phoenician hoards contain more than 10.3kg of pre-coinage silver'
		)
	),
	by(
		'X-XCI',
		'Before the Persian governors’ coins, Tarsus struck silver for its own local kings on the Persian weight. Earlier still, until about 450 BCE, Cilicia’s coins were “silver Aeginetic staters”.',
		read(
			'Head, B. V. (1911). Historia Numorum (2nd ed.). Oxford: Clarendon Press, p. 715',
			'https://snible.org/coins/hn/cilicia.html',
			[
				'began to strike silver money on the Persic standard',
				'The coinage of Cilicia down to about the middle of the fifth century consisted of silver Aeginetic staters'
			]
		),
		read(
			'Head, B. V. (1911). Historia Numorum (2nd ed.). Oxford: Clarendon Press, p. 729',
			'https://snible.org/coins/hn/cilicia.html',
			'by whom the coins earlier than the time of Tiribazus must have been struck'
		)
	),
	by(
		'X-XNB',
		'Before they had coins of their own, the Nabataeans used their trading partners’, “particularly Ptolemaic Egypt and Phoenician Tyre”. Their first coins were struck over Ptolemaic bronzes. Silver with their king’s name began with Obodas I, about 96–86 BCE.',
		read(
			'CoinWeek, “CoinWeek Ancient Coin Series: Coins of the Nabataeans”',
			'https://coinweek.com/coinweek-ancient-coin-series-coins-of-the-nabataeans/',
			[
				'The first Nabataean ruler to issue coins bearing his name and portrait was Obodas I (ruled c. 96-86 BCE)',
				'Initially, Nabataeans used the coins of trading partners, particularly Ptolemaic Egypt and Phoenician Tyre. Early Nabataean coins are anonymous, overstruck on bronzes of the first three Ptolemies'
			]
		)
	),
	by(
		'X-XMK',
		'Macedon’s kings had no coins before about 480 BCE, by the usual account. Alexander I then took the land of the Bisaltae, with its mines, and put his own name on their coinage. The date is disputed: scholars put it anywhere from about 500 to 460. Thracian and Macedonian tribes had struck silver since the sixth century.',
		read(
			'Head, B. V. (1911). Historia Numorum (2nd ed.). Oxford: Clarendon Press, p. 194',
			'https://snible.org/coins/hn/macedon.html',
			'The earliest Thraco-Macedonian coins date from the earlier half of the sixth century B.C.'
		),
		read(
			'Head, B. V. (1911). Historia Numorum (2nd ed.). Oxford: Clarendon Press, p. 218',
			'https://snible.org/coins/hn/macedon.html',
			'there are no coins of Alexander I of an earlier date than B.C. 480'
		),
		read(
			'Head, B. V. (1911). Historia Numorum (2nd ed.). Oxford: Clarendon Press, p. 200',
			'https://snible.org/coins/hn/macedon.html',
			'adopted at the same time the Bisaltian coinage, placing upon it his own name'
		),
		read(
			'L. Laslett, The Making of Philip’s Macedonia (Oxford, 2020), p. 146',
			'https://ora.ox.ac.uk/objects/uuid:b07e4257-ccd4-4e82-9d11-0eb4e67824e2/files/dwh246s12d',
			'the introduction of Macedonian coinage is therefore currently dated variously between c.500 and 460BC.'
		)
	),
	by(
		'X-XRB',
		'Before coins, Italy measured value in livestock and in rough lumps of bronze (aes rude), weighed at each payment. The bronze was in use by the early eighth century BCE and went on beside fines set in oxen.',
		wiki(
			'Aes rude',
			'The earliest surviving piece of aes rude dates from the early 8th century BC'
		),
		wiki(
			'Roman Republican currency',
			'Before the introduction of coinage in Italy the two important forms of value in the economy were sheep (pecus)'
		),
		book(
			'hill-1899',
			45,
			'The oldest metallic medium of exchange employed by the Romans and Italians, the aes rude'
		)
	),
	by(
		'X-TNC',
		'Greek cities in Sicily had struck coins since about 540 BCE, but “Punic communities did not begin producing coins until around 425 BC”. Carthage’s own were first struck in western Sicily, to pay hired soldiers against the Greeks.',
		wiki(
			'Carthaginian currency',
			'Punic communities did not begin producing coins until around 425 BC'
		),
		read(
			'NGC. NGC Ancients: The Coinage of Ancient Carthage, Part 1',
			'https://ngccoin.com/news/article/9172/ngc-ancients',
			"The city's first coins were struck in Western Sicily to pay mercenaries they’d hired to fight the Greeks."
		)
	),
	by(
		'X-YES',
		'Athenian silver came first: “The earliest coins in the region were Athenian tetradrachms of the fifth century BCE.” The rulers of Saba and their neighbours then struck imitations of them.',
		read(
			'CoinWeek, “Ancient Coinage of Yemen”',
			'https://coinweek.com/coinweek-ancient-coin-series-ancient-coinage-of-yemen/',
			[
				'The earliest coins in the region were Athenian tetradrachms of the fifth century BCE.',
				'producing their own imitations of this coinage'
			]
		)
	),
	by(
		'X-XBR',
		'The first account of money at Aksum is the Periplus, a first-century CE trading guide. It has imported brass used there “in cut pieces instead of coin”, and a little coin for foreigners. Even after Aksum struck coins, villages traded mostly by barter.',
		read(
			'The Periplus of the Erythraean Sea, ch. 6, translated by W. H. Schoff (1912)',
			'https://sourcebooks.fordham.edu/ancient/periplus.asp',
			'in cut pieces instead of coin'
		),
		wiki('Aksumite currency', 'where trade would be more through barter and not coinage based'),
		wiki(
			'Kingdom of Aksum',
			'The first historical mention of Axum comes from the Periplus of the Erythraean Sea'
		)
	),

	// India, Iran and Central Asia.
	by(
		'X-INX',
		'The Rigveda, among the oldest Indian texts, describes sale as barter, with the cow as the usual unit. The older Indus cities left writing that has not been read, so how they paid is unknown.',
		read(
			'Macdonell, A. A., & Keith, A. B. (1912). Vedic Index of Names and Subjects, vol. 1. John Murray, pp. 196–197',
			'https://archive.org/details/vedicindexofname01macduoft',
			[
				'Sale appears to have regularly consisted in barter in the Rigveda',
				'When no specific mention is made of the standard, the unit was probably the cow.'
			]
		),
		wiki('Indus script', 'Despite many attempts, the script has not yet been deciphered')
	),
	by(
		'X-INA',
		'These were India’s first coins. Before them people bartered, with the cow as the larger unit and cowries for small purchases, or weighed out gold dust.',
		read(
			'Rapson, E. J. (1898). Indian Coins. Trübner, p. 2',
			'https://archive.org/details/indiancoins00raps',
			'The most ancient coinage of India, which seems to have been developed independently of any foreign influence'
		),
		read(
			'Brown, C. J. (1922). The Coins of India. Association Press, p. 13',
			'https://archive.org/details/in.ernet.dli.2015.106920',
			[
				'In Europe, then, and also in India, the cow stood as the higher unit of barter.',
				'in ancient India gold dust, washed out of the Indus and other rivers, served the purposes of the higher currency'
			]
		)
	),
	from(
		'X-IRO',
		'It came in beside silver coins, not in place of them: Sasanian law named a class of contract after the value of an ox.',
		'the fourth is the contract to the amount of an ox'
	),
	by(
		'X-AFS',
		'Before it, people in the Kabul valley used the silver coins of the Turk Shahis. Those had followed the coins of the Nezak Huns, and later the style of Sasanian Iran.',
		wiki('Turk Shahis', [
			'From the middle of the 7th century CE, the Turk Shahis emulated the coinage of their predecessors, the Hunnish Nezak-Alchons.',
			'Turk Shahi coins apparently circulated in Zabulistan, Kabulistan, Gandhara and Uddiyana.'
		])
	),
	by(
		'X-INW',
		'Cowries were used in Bengal long before 850, perhaps from the third century BCE. Gupta gold and silver passed beside them, and grew rare from the seventh century. The Pala and Sena kings are not known to have struck coins.',
		read('Karim, Md. R. Coins. Banglapedia', 'https://en.banglapedia.org/index.php/Coins', [
			'At its base were cowry-shells, the perennial currency in Bengal at least from the third century BC',
			'the Pala and the Sena kings are not known to have minted any metallic pieces as medium of exchange'
		]),
		read(
			'Islam, S. Currency System. Banglapedia',
			'https://en.banglapedia.org/index.php/Currency_System',
			'the widespread existence of gold and silver coins of the Gupta era almost disappeared from the seventh century onwards'
		)
	),
	by(
		'X-INC',
		'Before it, Gujarat used silver coins of the Gupta and Western Satrap kind. Coins of Sasanian type came with the Huna invasions of the late fifth century, and became the main type there.',
		read(
			'Brown, C. J. (1922). The Coins of India. Association Press, p. 49',
			'https://archive.org/details/in.ernet.dli.2015.106920',
			'The western silver coinage of the Guptas may have been imitated by some of the powerful Maitraka rulers of Valabhi'
		),
		read(
			'Rapson, E. J. (1898). Indian Coins. Trübner, p. 29',
			'https://archive.org/details/indiancoins00raps',
			'The Sassanian type thus introduced into India became predominant in the coinages of Gujarat, Rajputana'
		)
	),
	by(
		'X-INU',
		'The gold gadyāṇa is older than 1015: tenth-century records of the Rashtrakutas already count in it. Earlier the south used punch-marked silver, then Roman gold.',
		read(
			'Altekar, A. S. (1934). The Rāshṭrakūṭas and Their Times, p. 217 (from the running head in the text)',
			'https://archive.org/details/in.ernet.dli.2015.57217',
			'A gadyana was equal to two kalanjus'
		),
		read(
			'Brown, C. J. (1922). The Coins of India. Association Press, p. 58',
			'https://archive.org/details/in.ernet.dli.2015.106920',
			'even after the disappearance of the silver punch-marked coins, perhaps about A.D. 200, the currency of the south consisted chiefly of imported Roman gold'
		)
	),
	by(
		'X-XKH',
		'Before it, Sri Lanka used punch-marked silver from India, and later Roman coins and other imports. No coinage of the island’s own of a distinct kind is known just before it.',
		read(
			'Rapson, E. J. (1898). Indian Coins. Trübner, p. 37',
			'https://archive.org/details/indiancoins00raps',
			'Previous to this period the coins circulating in Ceylon have no distinctive character'
		),
		book(
			'codrington-1924',
			16,
			'I am, therefore, inclined ’ to the belief that all the eldlings current in Ceylon were imported from India.'
		)
	),
	from(
		'X-INR',
		'Kashmir’s kings struck coins before 855, heavier copper ones among them. How many dinnāras those were isn’t settled.',
		'in case the suggestion should prove correct that the Toramāṇa coins of circ. 110 grs. represent the Pūntshu of the earlier coinage.'
	),
	by(
		'X-CNV',
		'These are the first coins of China with a firm date: a mint in the state of Zheng cast them from some time between 640 and 550 BCE. They took the shape of a farming tool. Cowrie shells and raw bronze had been paid before, but no rate between them and the coins is known.',
		held('X-CNV', 'well-organised minting developed c. 640–550 BC'),
		book(
			'von-glahn-1996',
			25,
			'The earliest currencies issued by a ruling authority were made of bronze and cast in the shapes of spades and knives.'
		)
	),
	by(
		'X-CND',
		'These are among the first coins of China. They took the shape of a real knife, and were in wide use by 400 BCE. When they began is disputed. No rate between them and any earlier money is known.',
		book(
			'von-glahn-1996',
			25,
			'The earliest currencies issued by a ruling authority were made of bronze and cast in the shapes of spades and knives.'
		),
		book('peng-1994-early', 30, 'the system of knife-coins evolved from actual knives')
	),
	from(
		'X-CNI',
		'Silk and grain were paid in this region in the 9th and 10th centuries. When the sealed cloth took over isn’t settled. The one description of it is of the 1070s.',
		'used in commercial transactions'
	),
	from(
		'X-XAN',
		'Assyria’s merchants had counted in silver before. Why this metal took its place isn’t known.',
		'Its place as medium of exchange and value indicator is usually taken by another metal'
	),
	from(
		'X-XAB',
		'The first contract in bronze that survives is of 835 BCE. What was paid in the two centuries before isn’t known.',
		'Bronze is attested as currency over a period of 48 years (835-788 BC)'
	),
	by(
		'X-GBY',
		'Northumbria kept its small pennies when the kingdoms to the south took up broad ones of silver. Its own slowly lost their silver, so no one rate joins them to the earlier pennies.',
		read(
			'Moore, L. (2025). PhD thesis on the pennies of Northumbria, University of York, §4',
			'https://etheses.whiterose.ac.uk/id/eprint/38329/',
			[
				'In the late eighth century, all early medieval kingdoms who were using coinage, apart from Northumbria, shifted to a broad-flanned silver penny',
				'In Northumbria, smaller silver pennies continued to be used as coinage, although intermittently produced.'
			]
		)
	),
	from(
		'X-YED',
		'Its first coins copied the owl of Athens, whose silver had come to Arabia through trade. No rate between the two is known.',
		'issued crude bronze “owls” as early as the third century BCE'
	),
	from(
		'X-MYT',
		'A Chinese account of the early 15th century, soon after the sultanate began, has these blocks in use. No earlier money there is known.',
		'In all their trading transactions they use these pieces of tin instead of money.'
	),
	from(
		'X-XAS',
		'Assyrians paid in bronze before copper, and for some years in both. What the bronze was worth in copper is not known.',
		'bronze is widely used as currency before and during the reign of Adad-nērārī III'
	),
	by(
		'X-XEK',
		'The Karakhanids’ own silver dirhams came first, struck at Balasaghun from 1003–04 and at Kashghar a year later. Their silver was cut until coins of base metal replaced them in the mid-11th century.',
		read(
			'Fedorov, M. (2002). On the money circulation in the Qarakhanid khaqanate. Oriental Numismatic Society Newsletter, 173, p. 3',
			'https://www.orientalnumismaticsociety.org/archive/ONS_173.pdf',
			[
				'In 394 Muslim coins were minted in Quz Ordu (Balasaghun)',
				'These were the first mints opened by the Qarakhanids in the eastern part of their khaqanate'
			]
		),
		read(
			'Fedorov, M. (2002). On the money circulation in the Qarakhanid khaqanate. Oriental Numismatic Society Newsletter, 173, p. 5',
			'https://www.orientalnumismaticsociety.org/archive/ONS_173.pdf',
			'In the middle of the 11th century AD the first fiduciary dirhams appeared in the Eastern Qarakhanid khaqanate.'
		)
	),
	by(
		'X-XBA',
		'Before the Mongols made the silver ingot the standard for their taxes in 1229, trade between the steppe and China was mostly barter. Gold and silver were goods for trade: “they were not used as money”.',
		book(
			'von-glahn-1996',
			57,
			'the precious metals were merely trading commodities; they were not used as money.'
		),
		book('von-glahn-1996', 56, 'In 1229, the grand khan Ogodei')
	),
	by(
		'X-XGH',
		'The Golden Horde’s towns had struck silver dirhams since the mid-13th century, Bolghar first in the names of the caliph and the Great Khans. Khan Toqta’s reform of 1310 withdrew the earlier coins.',
		read(
			'Mukhametshin, D. G. (2021). Money circulation in the Bulgar Ulus in the second half of the 14th century (in Russian). Golden Horde Review, 9(2), 296–313, p. 296',
			'https://doi.org/10.22378/2313-6197.2021-9-2.296-313',
			'Самые ранние монеты чеканились от имени халифа ан-Насира и Великих каанов Мунке, Ариг-Буги.'
		),
		read(
			'Mukhametshin, D. G. (2021). Money circulation in the Bulgar Ulus in the second half of the 14th century (in Russian). Golden Horde Review, 9(2), 296–313, p. 300',
			'https://doi.org/10.22378/2313-6197.2021-9-2.296-313',
			'как и реформа Токты 1310 года, предполагала'
		),
		read(
			'Wikipedia (Russian), “Данг (монета)”',
			'https://ru.wikipedia.org/wiki/%D0%94%D0%B0%D0%BD%D0%B3_(%D0%BC%D0%BE%D0%BD%D0%B5%D1%82%D0%B0)',
			'В 1311 (710 год Хиджры) году, во времена его правления, в обращение была введена новая денежная единица — серебряный данг заменил название дирхам.'
		)
	),
	by(
		'X-XBD',
		'Counting in head of large livestock was older than the Mongol Empire. It grew out of the customary law of Central Asian peoples, whose herders are said to have counted this way since earliest times.',
		read(
			'Tyukhteneva, S. P. (2017). One Hyphen – One Hundred: Revisiting the Issue of Livestock Count among the Turko-Mongolian Peoples (in Russian). Bulletin of the Kalmyk Institute for Humanities of the RAS, 33(5), p. 130',
			'https://kigiran.elpub.ru/jour/article/download/533/1748',
			'Since earliest times to the present days Central Asian livestock breeders have been using the term bodo'
		),
		read(
			'Tyukhteneva, S. P. (2017). One Hyphen – One Hundred: Revisiting the Issue of Livestock Count among the Turko-Mongolian Peoples (in Russian). Bulletin of the Kalmyk Institute for Humanities of the RAS, 33(5), p. 132',
			'https://kigiran.elpub.ru/jour/article/download/533/1748',
			'сложилась до времени об'
		)
	),
	by(
		'X-XKS',
		'Kazakh herders had no coins of their own, and valued everything in horses or sheep. Counting in livestock was not new: among Central Asian peoples it took shape before the Mongol Empire.',
		read(
			'Pallas, P. S. (1771). Reise durch verschiedene Provinzen des Rußischen Reichs, vol. 1. St Petersburg, p. 390',
			'https://archive.org/details/11450093bsb/page/390',
			'Weil sie keine Münzen unter sich haben, so schätzen sie alles nach Pferden oder Schaafen'
		),
		read(
			'Tyukhteneva, S. P. (2017). One Hyphen – One Hundred: Revisiting the Issue of Livestock Count among the Turko-Mongolian Peoples (in Russian). Bulletin of the Kalmyk Institute for Humanities of the RAS, 33(5), p. 132',
			'https://kigiran.elpub.ru/jour/article/download/533/1748',
			'сложилась до времени об'
		)
	),
	by(
		'X-KGK',
		'Before it, and beside it, the Kyrgyz bartered. Caravans from Kashgar and Tatar traders took sheep for cloth and other goods; six sheep made an ox, and two kids a sheep.',
		read(
			'Valikhanov, Ch. Ch. Notes on the Kirghiz (in Russian)',
			'https://silkadv.com/en/content/zapiski-o-kirgizah',
			['6 баранов вымениваются на быка', 'два козленка (серкечь) равняются одному барану']
		)
	),
	by(
		'X-XSB',
		'Furs were already goods of exchange in Siberia before this. In the 14th century, merchants in the far north left their wares and found sable, miniver and ermine laid out against them. No coin is mentioned in that trade.',
		doc(
			'gibb-1929',
			'Next day they go back to seek their goods, and find opposite them skins of sable, minever, and ermine.'
		),
		read(
			'The Currency of the Russian Empire in the Culture of the Yugra Indigenous Peoples. Social Evolution & History 18 (1), 2019, 157–179, p. 161',
			'https://www.sociostudies.org/upload/socionauki.ru/journal/seh/2019_1/157-179.pdf',
			'both peoples used goods (mainly fish and also skins of squirrels'
		)
	),
	from(
		'X-XZD',
		'It was used at the Dzungar court for want of coin, as the good that others were priced in. The Dzungars’ copper pul passed mostly in southern Xinjiang.',
		'in Ermangelung des gemünzten Geldes eine gewisse Waare zu Bestimmung der Preise'
	),
	by(
		'X-XYP',
		'Coins with Arabic writing had been struck in the region since the Karakhanids, later under the Chagatai khans and the Yarkand khanate. In the northern towns of the Tarim Basin silver passed by weight, and goods were bartered.',
		wiki(
			'Xinjiang coins',
			'Islamic, Arabic-language coins were struck under the Kara-Khanid Khanate, Chagatai Khanate, Sayyidiya (Yarkand or Moghul Khanate), and even by the Buddhist Dzungar Khanate'
		),
		read(
			'Klimeš, O. (2004). Xinjiang cast cash in the collection of the Náprstek Museum, Prague. Annals of the Náprstek Museum, 25, p. 119',
			'https://publikace.nm.cz/file/a89f5fe0b6dd468a93e70057760f0c04/29696/ANpM_2004_7_Klimes_ocred.pdf',
			'The Junggar pul are an important transitive monetary type between the coinage of the Yarkend Khanate and the Qing red cash monetary system.'
		),
		read(
			'Millward, J. A. (1998). Beyond the Pass: Economy, Ethnicity, and Empire in Qing Central Asia, 1759–1864. Stanford University Press, p. 64',
			'https://openlibrary.org/works/OL2715632W',
			'In towns along the northern rim of the Tarim Basin, silver passed by weight; other forms of barter were also common.'
		)
	),
	from(
		'X-AFR',
		'Ahmad Shah Durrani put it into circulation for his new Afghan empire. The rupee came from India, where Sher Shah Suri first issued it, and Mughal rupees went on there.',
		'The rupee was put into circulation by Afghan Emperor Ahmad Shah Durrani in 1754.',
		'The rupee itself was first issued by Sher Shah Suri'
	),
	by(
		'X-NPM',
		'Before it, Indian silver was used in Nepal. In the mid-sixteenth century the kingdom of Dolakha and then Mahendra Malla of Kathmandu struck large silver coins. Older accounts call Mahendra Malla’s the first mohars. About 1640 the three kingdoms of the Valley replaced such coins of up to 10.4 g with a mohar of about 5.4 g, whose weight then never changed.',
		read(
			'Dolakha Coin: Myth And Reality. The Rising Nepal',
			'https://risingnepaldaily.com/news/80308',
			[
				'the first state to strike large silver coins in Nepal was the little ancient kingdom of Dolakha',
				'Dolakha Mudra together with Mahendra Malli replaced the Indian currency in circulation to a greater extent'
			]
		),
		read(
			'Walsh, E. H. (1908). The Coinage of Nepal. Journal of the Royal Asiatic Society, p. 688',
			'https://archive.org/details/coinageofnepal00wals',
			'The territories of the Bengal kings were conterminous with Nepal'
		),
		read(
			'Rhodes, N. G., Gabrisch, K., & Valdettaro, C. (1989). The Coinage of Nepal from the Earliest Times until 1911. London: Royal Numismatic Society, p. 64',
			'https://archive.org/details/coinageofnepalfr0000ngrh',
			'the weight standard adopted for the mohars after AD 1640 never changed from about 5.4 g.'
		),
		read(
			'Anything Anywhere, “Coins of Nepal”',
			'https://anythinganywhere.com/info/a2z/aznepal.htm',
			'Around 1640 there occurred a reform of the coinage in all three kingdoms. The tanka, which in Nepalese usage had varied from 10.4 grams down to about 8, was replaced with the "mohar" of 5.4 grams, more or less.'
		)
	),
	by(
		'X-XTB',
		'Before Tibet struck its own tangkas in 1763–64, its silver money was coin supplied by the kings of Nepal, from about 1640. Nepal’s own mohars were of the same type. Barter was common too.',
		wiki(
			'Historical money of Tibet',
			'The first coinage which was extensively used in southern Tibet was silver coins, which were supplied by the Nepalese Malla Kingdoms and the first kings of the subsequent Shah dynasty from about 1640 until 1791.'
		),
		wiki(
			'Tibetan tangka',
			'In 1763/4 and 1785 the first tangkas were minted in Tibet. These followed the Nepali fabric and type'
		)
	),
	by(
		'X-INP',
		'Before it, Goa used the xerafim, a silver coin of 300 reis struck from the 1560s and 1570s. The rupia began as a double xerafim, set equal to the rupee of the neighbouring lands.',
		wiki('Portuguese Indian rupia', [
			'Prior to 1668, the currency unit was Xerafim (xerafin, xeraphin).',
			'In 1666, the Portuguese administration struck a silver coin calling it double xerafin and this was declared equal to a rupia in circulation in India outside of Portuguese possessions.'
		]),
		book(
			'codrington-1924',
			92,
			'the first silver xerafim was struck at Cochin as the equivalent of the Hormuz xerafim of 300 reis'
		),
		read(
			'Da Cunha, J. G. (1883). Contributions to the Study of Indo-Portuguese Numismatics',
			'https://archive.org/details/contributionsto00cunhgoog',
			'he commanded the coining of xerafims of 5 tangas'
		)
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
	by(
		'X-INS',
		'Baroda’s first rupees were struck at the close of the eighteenth century in the name of the Mughal emperor Shah Alam II. The earliest known are of the regent Manaji Rao (1789–1793). The year they began is not known.',
		read(
			'Imperial Gazetteer of India, Provincial Series: Baroda (1908), p. 44',
			'https://archive.org/details/in.ernet.dli.2015.281522',
			[
				'nominally under the authority of Shah Alam II, at the close of the eighteenth century',
				'Subsequently the Darbar issued own money.'
			]
		),
		read(
			'Noble Numismatics, sale 47, lot 2235',
			'https://noble.com.au/auctions/search/?sale=47&s=s1&g=&q=&e=&p=10',
			'Baroda, Manaji Rao (Regent), (A.H. 1204-1208, A.D. 1789-1793), in the name of Shah Alam II'
		)
	),
	from(
		'X-INJ',
		'It was one of several rupees used in Kashmir at once: “There are three different rupees in currency in Kashmír besides the British rupee.”',
		'There are three different rupees in currency in Kashmír besides the British rupee.'
	),
	by(
		'X-INB',
		'Kutch is not known to have had coins of its own before, and probably used those of Gujarat and Delhi. Rao Bharmal I (1585–1631) struck the first known koris. They closely copied a silver coin of Gujarat’s last sultan, with the Rao’s own name added.',
		read(
			'Codrington, O. (1895). The Coinages of Cutch and Kathiawar. Numismatic Chronicle, 3rd series, 15, pp. 65, 69 (read on the page images)',
			'https://archive.org/details/numismaticser3v15royauoft/page/n80',
			[
				'We know of no special coinage in Cutch before the time of Bhārajī, and it is reasonable to conclude, after considering the circumstances of the country and times, that there was none, but that the currencies of Gujarāt and Dehli were in use there, together with some of Sind and Persia, immediately before then.',
				'a close imitation of this Gujarāt coin, differing only in having the name of the Rāo in Nagari'
			]
		),
		read(
			'Gujarat State Gazetteers: Kutch District (1971). Ahmedabad: Government of Gujarat, p. 288',
			'https://archive.org/details/dli.ministry.13697/page/n306',
			'Even during his regime coins of the Sultan of Gujarat were legal tender in Kutch.'
		)
	),
	by(
		'X-INL',
		'Travancore already had its own fanams, chuckrams and copper cash. The rupee was added for larger payments, and the smaller coins went on beside it.',
		wiki(
			'Travancore rupee',
			'The rupee was largely a newer currency in comparison to the older currencies of Travancore such as the Fanams, Achus, Chuckrams as well as the Kasu (or Cash).'
		),
		read(
			'Nagam Aiya, V. (1906). The Travancore State Manual, vol. 3, pp. 172–173',
			'https://archive.org/details/india.history.resource.117312',
			'16 cash make 1 chuckram'
		)
	),

	// East and South-East Asia.
	by(
		'X-CNS',
		'Strings of cowries were already the money of the Shang, whom the Zhou overthrew. They seem to have been the only medium of exchange of late Shang times. Scholars differ on when they became a true money.',
		book('von-glahn-1996', 24, 'only cowrie shells seem to have been used as a medium of exchange'),
		book('peng-1994-early', 12, [
			'In monetary terms, the early Zhou belonged to the same stage of development as Yin.',
			'Strings of cowry remained the main instruments of payment.',
			'We may even say that cowry had become a genuine money.'
		])
	),
	by(
		'X-CNO',
		'Other Chinese states had cast bronze spade and knife coins since about the 5th century BCE. Qin set up its own coinage in 336 BCE. What Qin used before is not settled: perhaps other states’ coins, perhaps cloth.',
		book(
			'von-glahn-1996',
			25,
			'The earliest currencies issued by a ruling authority were made of bronze and cast in the shapes of spades and knives.'
		),
		book('peng-1994-early', 76, [
			'It may be that other states’ coins were being used.',
			'The other states then mainly used knife and spade coins.'
		])
	),
	by(
		'X-XSK',
		'Silk was already a means of payment under the Eastern Han, beside bronze coins. In 221 Emperor Wen of Wei “abolished the Five-grainer coin”, and people paid in grain and silk. Coins came back, and silk went on as money beside them.',
		book('peng-1994-early', 209, [
			'During Eastern Han bolts of silk gradually took on the function of means of payment.',
			'Emperor Wen of Wei abolished the Five-grainer coin, causing the masses to use grain and silk for exchange'
		]),
		read(
			'Hansen, V., & Wang, H. (2013). Introduction. Journal of the Royal Asiatic Society, 23(2), pp. 155–163, p. 2nd page of the file',
			'https://history.yale.edu/sites/default/files/files/VALERIE%20HANSEN%20and%20HELEN%20WANG%20intro.pdf',
			'recognised grain, coins and textiles as money'
		)
	),
	by(
		'X-CNB',
		'Cowries were money in Yunnan long before the Mongols came. The Nanzhao kingdom used them in Tang times, with silk cloth, and the custom may have come from the Bay of Bengal.',
		book('peng-1994-early', 20, [
			'By Tang times there is documentary evidence for use of cowry by the Nanzhao kingdom.',
			'Silk fabrics and cowry were used in the market for exchange.'
		])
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
	by(
		'X-CNM',
		'Many local notes came before it: those of the Bank of the Three Eastern Provinces, other provincial and commercial banks, silver shops and pawnshops. The first were exchanged one for one by June 1934, others for less.',
		wiki(
			'Manchukuo yuan',
			'The currency that circulated in Manchuria prior to the introduction of the Manchukuo yuan consisted of the banknotes of various provincial banks as well as commercial banks, silver smelting shops (known as yinchang), and pawn shops.'
		),
		read(
			'Liganda. Monetary History: China (Manchuria)',
			'https://liganda.ch/ligmohi/CNMG_ccyunit.html',
			'Demonetization of the local paper money issued by the "Bank of the Three Eastern Provinces" at 1 : 1; notes of other local issuers were exchanged at lower rates.'
		)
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
	by(
		'X-KRC',
		'Iron came before it in the south. A Chinese history of the 3rd century says that every market there bought with iron, as China did with coins.',
		read(
			'Chen Shou. Records of the Three Kingdoms, ch. 30 (in Chinese). Wikisource',
			'https://zh.wikisource.org/wiki/三國志_(維基文庫點校本)/卷30',
			'諸巿買皆用鐵，如中國用錢'
		)
	),
	by(
		'X-JPK',
		'Two kinds of coin were made before it: plain silver pieces, and copper Fuhonsen of the late 7th century. An order of 683 told people to use copper, not silver. Whether the Fuhonsen really circulated is disputed.',
		read(
			'Bank of Japan, Currency Museum. History of Japanese currency',
			'https://www.imes.boj.or.jp/cm/english/history/content/',
			[
				'coins known as Fuhon-sen had been minted in the latter half of the seventh century',
				'From now on, use the copper coins instead of the silver coins.'
			]
		),
		read(
			'Wikipedia (Japanese), “富本銭”',
			'https://ja.wikipedia.org/wiki/%E5%AF%8C%E6%9C%AC%E9%8A%AD',
			'この貨幣が実際に流通したのか、厭勝銭（えんしょうせん：まじない用に使われる銭）として使われたに留まったかについては学説が分かれている。'
		)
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
	by(
		'X-MMP',
		'These are among the first coins of mainland Southeast Asia, from about the fifth century. The idea of coinage probably came from southern India. What people there paid with before is not known.',
		read(
			'Wicks, R. S. (1985). The ancient coinage of mainland Southeast Asia. Journal of Southeast Asian Studies, p. 195',
			'https://cdn.angkordatabase.asia/libs/docs/publications/the-ancient-coinage-of-mainland-southeast-asia/numismatic-ricks.pdf',
			'is the model for each mainland coinage issued over a period of more than five hundred years, from about AD 450 to 1000'
		),
		read(
			'Wicks, R. S. (1985). The ancient coinage of mainland Southeast Asia. Journal of Southeast Asian Studies, p. 196',
			'https://cdn.angkordatabase.asia/libs/docs/publications/the-ancient-coinage-of-mainland-southeast-asia/numismatic-ricks.pdf',
			'The idea of coinage came to Southeast Asia from the outside, most likely from southern India.'
		)
	),
	by(
		'X-MMA',
		'Arakan’s earlier coins stopped in about the tenth century, and none are known from its Launggyet kings (1250–1404). Cowries were current there in the 1510s. The tanka followed the coins of Bengal.',
		read(
			'Gutman, P. (1978). The ancient coinage of Southeast Asia. Journal of the Siam Society, 66(1), 8–21, p. 9',
			'https://thesiamsociety.org/wp-content/uploads/1978/03/JSS_066_1c_Gutman_AncientCoinageOfSoutheastAsia.pdf',
			'the last coins we have from Arakan belong to the ninth or tenth centuries'
		),
		read(
			'Robinson, M. (1982). Coins of the Mrohaung Dynasty of Arakan: 1430–1635 AD, part 1. Oriental Numismatic Society Newsletter 81',
			'https://esnible.github.io/jons/ONS_081.html',
			'there is no evidence for the use of coinage under the Launggyet dynasty (1250 - 1404)'
		),
		read(
			'Pires, T. (1944). The Suma Oriental of Tomé Pires (A. Cortesão, ed. and trans.). Hakluyt Society, p. 94',
			'https://archive.org/details/McGillLibrary-136385-182',
			'Cowries are current coinage in Orissa and in all the kingdom of Bengal, and Arakan'
		),
		read(
			'Phayre, A. P. (1882). Coins of Arakan, of Pegu, and of Burma. International Numismata Orientalia. Trübner, p. 1',
			'https://archive.org/details/internationalnu01marsgoog',
			'The system was then adopted from that existing in Bengal'
		)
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
	by(
		'X-XMA',
		'These are the earliest coins known from Java. They grew out of gold and silver ingots, valued by weight, that came into use in the late eighth century.',
		wiki(
			'Early Nusantara coins',
			'During the late 8th-century money took the form of ingots made of gold and silver. These are the earliest recorded coins in Indonesia.'
		)
	),
	by(
		'X-IDS',
		'Pasai was the first place in the archipelago to strike gold coins. Travellers of the 1340s saw tin coins and gold bars from China in use there.',
		read(
			'Leyten, J. (2004). Gold coins of Samudra-Pasai and Acheh. Jaarboek voor Munt- en Penningkunde 91, Summary',
			'https://jaarboekvoormuntenpenningkunde.nl/jaarboek/2004/2004a.pdf',
			'The influence and power of these Sultanates were so great that they were the first in the Indonesian archipelago to strike gold coins (mas).'
		),
		book('leyten-2004', 36, 'there were tin coins and gold bars from China')
	),
	by(
		'X-IDC',
		'Before it had coins, Makassar reckoned large sums by weight: the Gowa chronicle counts payments by conquered lands, about 1550, in katti and taels. Karaeng Matoaya, ruler of Tallo from 1593 to 1623, was the first to make gold coins. The chronicle gives no year.',
		read(
			'Cummings, W. P. (ed. and trans.) (2007). A Chain of Kings: The Makassarese Chronicles of Gowa and Talloq. KITLV Press, pp. 33, 88 and the list of rulers',
			'https://library.oapen.org/handle/20.500.12657/34660',
			[
				'made vassals of Saomata',
				'Camba who were charged five katti and five taels.',
				'It was he who first made gold coins, ordered tin coins made.',
				'ruled 1593 to 1623 (advised son to 1636)'
			]
		),
		read(
			'Reid, A. (1993). Southeast Asia in the Age of Commerce, 1450–1680, vol. 2. Yale University Press, p. 95',
			'https://archive.org/details/southeast-asia-in-the-age-of-commerce-1450-1680.-volume-2',
			'Before the age of commerce gold and silver were evaluated primarily by weighing'
		)
	),
	by(
		'X-MYC',
		'Before Malacca had coins, people paid with small blocks of tin of fixed weight, as a Chinese visitor recorded in the early fifteenth century.',
		read(
			'Groeneveldt, W. P. (1880). Notes on the Malay Archipelago and Malacca, p. 124',
			'https://archive.org/details/notes-on-the-malay-archipelago',
			'In all their trading transactions they use these pieces of tin instead of money.'
		)
	),
	by(
		'X-KHM',
		'In the thirteenth century Cambodia had no coins. People paid in goods, or by weight in gold and silver. Groslier found no mention of coins there before the fifteenth century.',
		read(
			'Groslier, G. (1921). Recherches sur les Cambodgiens. Challamel, pp. 29–30',
			'https://archive.org/details/recherchessurles01gros_0',
			[
				'siècle la monnaie était inconnue et que les paiements avaient lieu en nature',
				'dans les grandes transactions on se servait d’or et d’argent'
			]
		)
	),
	by(
		'X-PHK',
		'Before cloth served as money, Sulu traded by exchange: a Chinese book of 1617 says its people paid foreign merchants in their own goods, pearls among them. In 1578 its ruler gave Spain gold counted in taels. Cloth was money by 1761, but no date is known for the change.',
		read(
			'Zhang Xie 張燮 (1617). Dong Xi yang kao 東西洋考, juan 5, Sulu 蘇祿, on trade (read in Wikisource’s text)',
			'https://zh.wikisource.org/wiki/東西洋考/卷五',
			'或別販旁國，歸乃以夷貨償我。彼國值歲多珠時，商人得一巨珠攜歸，可享利數十倍。'
		),
		read(
			'Blair, E. H., & Robertson, J. A. (eds.) (1903). The Philippine Islands, 1493–1803, vol. 4, p. 218, a notary’s certificate of 14 June 1578 (read on the page image)',
			'https://archive.org/details/afk2830.0001.004.umich.edu',
			'In token of recognition and vassalage, he gave twelve pearls and thirty-five taes of gold for himself and his vassals'
		),
		read(
			'Dalrymple, A. (1793). Oriental Repertory, vol. 1, pp. 569–570',
			'https://archive.org/details/orientalrepertor01dalr',
			'In fmall Payments they make ufe of Paddy'
		)
	),
	by(
		'X-VNQ',
		'Cash coins had been official in Vietnam since 970. Six hundred of them already made a quan under the Later Lê, so the quan is older than 1812.',
		wiki('Vietnamese cash', [
			'an official currency of Vietnam from the Đinh dynasty in 970 until the Nguyễn dynasty in 1945',
			'During the Later Lê dynasty, 1 tiền was 60 đồng; therefore, 600 đồng was 1 quan.'
		]),
		read(
			'Dalrymple, A. (1793). Oriental Repertory, vol. 1, p. 245',
			'https://archive.org/details/orientalrepertor01dalr',
			'is the only Currency of the Country, 600 making a'
		)
	),
	by(
		'X-MYN',
		'Before the company’s dollar, trade in North Borneo was by barter, and in silver dollars. Inland, a tinokal, taken from a small gong, was the unit of value, at two dollars.',
		read(
			'Hatton, J. (1881). “The New Ceylon”. Chapman and Hall, p. 102',
			'https://archive.org/details/thenewceylonbein00hatt',
			'The tinokal at two dollars forms the unit of value, and is taken from a small gong-like instrument.'
		),
		read(
			'Hatton, J. (1881). “The New Ceylon”. Chapman and Hall',
			'https://archive.org/details/thenewceylonbein00hatt',
			'The Gonzogin people prefer in exchange for this produce brass of any shape or kind'
		)
	),
	by(
		'X-MNZ',
		'Before it, Mongolians used many moneys at once: Russian and Chinese currency, English, American and Mexican coins, silver ingots, livestock, tea and furs.',
		read(
			'Bank of Mongolia. History of Mongolian currency',
			'https://www.mongolbank.mn/en/p/1391',
			'silver blocks, Chinese or Manchu silver blocks called Yumbuu, yaks, camels, horses, other livestock, tea, and fur were functioning as medium of exchange'
		)
	),
	by(
		'X-IDB',
		'Before it, people in West Irian used the gulden of Netherlands New Guinea. When Indonesia took over on 1 May 1963, a presidential decree withdrew the gulden and replaced it at par.',
		wiki(
			'West Irian rupiah',
			'By Presidential decree of Sukarno, on the day of 1 May 1963, the existing Netherlands New Guinean gulden was to be withdrawn, replaced at par'
		)
	),

	// Europe.
	by(
		'X-IEB',
		'Nothing written about Irish money is older than the laws of the 7th and 8th centuries, and they already count in milch cows and female slaves. Silver by the ounce was added to that count later. What was used before is not known.',
		book(
			'naismith-2017',
			326,
			'founded on units of account equated with the bó mlicht (milch cow) and cumal (female slave), into which metal-based units such as the ungae'
		)
	),
	by(
		'X-DEY',
		'The ox was itself the older Saxon money. Blood-fines were paid in bullocks, by custom valued in gold at a solidus of two tremisses, the Frankish gold coins. Charlemagne’s law set the same animals against his new silver solidus of 12 pence.',
		read(
			'Seebohm, F. (1902). Tribal Custom in Anglo-Saxon Law. London: Longmans, Green',
			'https://www.gutenberg.org/ebooks/56145',
			[
				'Up to this time the wergelds had been paid in bullocks valued in gold at the solidus of two tremisses, and the equation was one no doubt of ancient custom.',
				'The Saxon solidus of two tremisses, representing the one-year-old bullock, was that in which according to the Lex Saxonum the Saxon wergelds had been traditionally paid.'
			]
		)
	),
	from(
		'X-GBB',
		'It was a value set in law beside silver pennies, not a money that replaced another. The Welsh laws fix what a cow is worth.',
		'and so it is three score pence in value'
	),
	by(
		'X-GBK',
		'No coins are known to have been made in Scotland before the 12th century. English, Viking and continental coins were familiar there, and in the Scandinavian areas silver passed by weight. Values in cows went on in the law beside coin.',
		book('naismith-2017', 310, [
			'There is no evidence that coins were made in Scotland at all prior to the twelfth century',
			'Yet coins of English, Viking and continental European origin were familiar in these areas'
		]),
		book(
			'naismith-2017',
			22,
			'Man and the Scandinavian-settled areas of Scotland were the last redoubts of the ‘bullion economy’'
		),
		read(
			'Scotland in the Middle Ages, ch. VI, “Vestiges of Ancient Law” (Electric Scotland)',
			'https://electricscotland.com/history/middleages/chapter6.htm',
			'was a thousand cows, or three thousand of the coin called ores'
		)
	),
	from(
		'X-ISG',
		'It was used beside homespun cloth, the other unit of Iceland: “in the fourteenth century these two units were equal”.',
		'The two most commonly used units of currency were the hundred',
		'in the fourteenth century these two units were equal'
	),
	by(
		'X-NOP',
		'Norwegians paid in goods such as cattle, butter and cloth, and in silver valued as metal, much of it foreign coins. The first Norwegian pennies, of the late 990s, were few. Harald Hardrada’s national coinage, from soon after 1047, had replaced foreign coins by about 1070.',
		read(
			'Gullbekk, S. H., O’Neill, S., & Walsh, M. J. (2025). Measuring trust: identifying attitudes towards money in the Eleventh Century. Viking Special Volumes 3, pp. 194, 201, 203',
			'https://doi.org/10.5617/vikingsv.12204',
			[
				'For the period before c.1050, foreign currencies constitute upwards of 99 % of the pool-of-currencies in circulation.',
				'But this was limited in scope and scale.',
				'King Harald Hardrada (r.1047–1066) would establish a standardised coinage along with an ambitious monetary system shortly after coming to the throne',
				'Foreign coins in circulation disappear (nearly entirely).',
				'within the prevailing bullion-economy, it was the precious metal (e.g., silver) and not the coin itself, that was valued.',
				'also slaves, hides, textiles, livestock, and commodities such as butter, timber, various crops, iron and a multitude of other «valuables» were regularly adopted for monetary purposes.'
			]
		),
		read(
			'Norges Bank, “800–1397” (Norges Banks historie)',
			'https://www.norges-bank.no/tema/Om-Norges-Bank/historie/norges-banks-historie/Epoke1-teaser/995-/',
			'Mellomalderen var eit pengesamfunn basert på fleire ulike typar varepengar.'
		)
	),
	by(
		'X-HUA',
		'No coin circulated as money in 10th-century Hungary: Arab dirhams came in by trade but were worn as jewels. King Stephen’s first denar, about 1001, replaced uncoined silver in trade. His regular denars, from about 1020, followed German ones.',
		read(
			'Gedai, I., “Dates of hoards in Sweden and the coinage of Stephen I, King of Hungary”, Hikuin 11, PDF p. 1',
			'https://tidsskrift.dk/Hikuin/article/download/151320/194016/333842',
			['in the 10th century Arabian dirhems occur in Hungary', 'tion but were used as jewels']
		),
		read(
			'Gedai, I., “Dates of hoards in Sweden and the coinage of Stephen I, King of Hungary”, Hikuin 11, p. 170 (PDF p. 2)',
			'https://tidsskrift.dk/Hikuin/article/download/151320/194016/333842',
			'the unminted silver was replaced by silver minted into coins'
		),
		read(
			'Markowitz, M., “Coins of Medieval Hungary: Part I”, CoinWeek',
			'https://coinweek.com/world-coins/coins-of-medieval-hungary-part-i/',
			'Stephen’s common regular coinage began around 1020, crude denars modeled on contemporary German coins'
		)
	),
	by(
		'X-RUK',
		'Before it, people in Rus’ paid in furs and in foreign silver coins, above all Arab dirhams. The grivna began as a weight of silver and a count of 25 dirhams, and its parts kept the names of furs.',
		wiki("Money of Kievan Rus'", [
			'The fur of small fur animals has long been one of the main types of monetary substitutes.',
			'Dirhams were used as a means of payment'
		]),
		read(
			'Encyclopedia.com (Encyclopedia of Russian History), “Grivna”',
			'https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/grivna',
			'Initially the grivna was a unit of account (twenty-five dirhams or Islamic silver coins) and a unit of weight'
		)
	),
	by(
		'X-NVD',
		'Just before it Novgorod paid in foreign silver. In 1410 the city gave up its old kuny for Lübeck pfennigs, Prague groschen and Livonian artigs. After nine years it sold the artigs back to the Germans and struck its own denga in 1420.',
		read(
			'Гиппиус, А. А. (2023). К истории реформирования новгородской денежной системы в первой четверти XV в, pp. 38–39',
			'https://publications.hse.ru/pubs/share/direct/896369021.pdf',
			[
				'В 1420 г. на смену иностранным монетам пришла собственная – деньга- новгородка',
				'а артуги попродаша Нѣмцом, а торговалѣ имы 9 лѣт'
			]
		)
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
	by(
		'X-RSM',
		'Before it, Byzantine coin was the money of the Serbian lands from the 5th to the 13th century. King Radoslav (1227–1234) struck the first Serbian coins on its pattern; the later silver dinars copied the Venetian grosso.',
		read(
			'National Bank of Serbia, “History of money in Serbia”',
			'https://nbs.rs/en/novac-i-placanja/numizmatika_str/istorijat-novca/',
			[
				'From the 5th to the 13th century, the presence of Byzantine money was strongly felt',
				'Those were silver and copper coins, modelled upon those minted by contemporary Byzantine emperors.'
			]
		),
		wiki('Coinage of Serbia in the Middle Ages', 'replicated Venetian grosso')
	),
	by(
		'X-XRP',
		'Under Byzantine rule Ragusa used Byzantine money, chiefly gold solidi, and then Venetian coin. The perpera took its name from the Byzantine gold hyperpyron. The city’s statute of 1272 already counts it as 12 denars, so it is older than 1331.',
		read(
			'Živković, P., “Pariteti dubrovačkog novca u srednjem vijeku” (Hrčak), PDF p. 2',
			'https://hrcak.srce.hr/file/353240',
			[
				'De duodecim denariis pro uno yperpero',
				'Kad je bizantsku vlast zamijenila mletačka, u opticaju se našao novac te moćne srednjovjekovne republike.'
			]
		),
		wiki(
			'Hyperpyron',
			'and the Slavic countries of the Balkans (perper, iperpero, etc.) designating various coins, usually silver, as well as moneys of account'
		)
	),
	by(
		'X-ATP',
		'Before the Viennese pfennig, Austria paid in the pennies that the Babenberg margraves struck at Krems from the early 12th century, and in those of Friesach. The Viennese pfennig replaced the Friesach one from about 1200.',
		read(
			'AEIOU Österreich-Lexikon, “Geldwesen” (English version), in the Austria-Forum',
			'https://austria-forum.org/af/AEIOU/Geldwesen/Geldwesen_english',
			[
				'The first pfennig coins (pennies) of the Babenbergs were produced in Krems',
				'They were the predecessors of the Viennese pfennigs.',
				'The Viennese pfennig, which eventually replaced the Friesach pfennig, was used from about 1200'
			]
		)
	),
	by(
		'X-DEL',
		'Lübeck had pennies before 1226, when it got the right to strike its own. Henry the Lion had them made there from 1159 at the earliest, and the king of Denmark’s mint struck thin one-sided ones between 1201 and 1225.',
		read(
			'Wikipedia (German), “Lübecker Münzgeschichte”',
			'https://de.wikipedia.org/wiki/L%C3%BCbecker_M%C3%BCnzgeschichte',
			[
				'Heinrich der Löwe begann als Stadtherr frühestens im Jahr 1159 mit der Prägung von beidseitig geprägten Denaren',
				'Während der Herrschaft des dänischen Königs Waldemar wurden zwischen 1201 und 1225 Brakteaten der königlich dänischen Münzstätte geprägt.'
			]
		)
	),
	by(
		'X-DEA',
		'Before it the Rhineland paid in its own small silver pfennigs, which the lords of the Empire struck before any larger coin. The new one was a “white pfennig” of better silver, first recorded in the treaty of Cologne and Trier in 1372.',
		doc('enwiki-albus-coin', [
			'is first documented in the coinage treaty between Cologne and Trier in 1372',
			'denarius albus (white pfennig)'
		]),
		doc(
			'dewiki-rheinischer-gulden',
			'Ursprünglich hatten die Stände nur das Recht, Pfennige zu prägen, nicht aber größere Silber- oder Goldmünzen.'
		)
	),
	by(
		'X-XRG',
		'The Rhine’s gold money before it was the florin of Florence. The Rhenish gulden began in 1354 as a copy of it, of the same weight and look. Silver pfennigs and groschen went on beside it for small sums.',
		wiki(
			'Rhenish gulden',
			'The Rhenish gulden or florin began in 1354 as a copy of the Florentine florin'
		),
		doc('dewiki-rheinischer-gulden', 'nach Gewicht und Gepräge noch echte Florine')
	),
	by(
		'X-PLT',
		'The mark is older than 1374: the Teutonic Order struck pennies to the Kulm mark from the 1230s, a compromise between the Cologne penny and local thin ones. Before that, and into the 14th century, the native Prussians lived without coin.',
		read(
			'Musiałowski, A., review of B. Paszkiewicz, Brakteaty – pieniądz średniowiecznych Prus (Wrocław 2009), Wiadomości Numizmatyczne, p. 230',
			'https://czasopisma.pan.pl/Content/93800',
			'Nowy ustrój był kompromisem pomiędzy denarem'
		),
		read(
			'Musiałowski, A., review of B. Paszkiewicz, Brakteaty – pieniądz średniowiecznych Prus (Wrocław 2009), Wiadomości Numizmatyczne, p. 231',
			'https://czasopisma.pan.pl/Content/93800',
			'Prusowie do XIV wieku pozostawali społe- czeństwem bezmonetarnym'
		),
		read(
			'Musiałowski, A., review of B. Paszkiewicz, Brakteaty – pieniądz średniowiecznych Prus (Wrocław 2009), Wiadomości Numizmatyczne, p. 232',
			'https://czasopisma.pan.pl/Content/93800',
			'czas jego produkcji na lata ok. 1236/7-1247/8'
		)
	),
	by(
		'X-CZG',
		'Before it Bohemia paid in silver pennies (denars), in the 13th century the thin one-sided kind called bracteates. Wenceslaus II’s reform of July 1300 set six of them to the new groschen and forbade uncoined silver as money.',
		read(
			'Wikipedia (Czech), “Pražský groš”',
			'https://cs.wikipedia.org/wiki/Pra%C5%BEsk%C3%BD_gro%C5%A1',
			[
				'Přepočet na starší brakteátovou měnu byl stanoven 6 brakteátů = 1 groš.',
				'Tou se zaváděla ražba pražského groše a zakazoval se oběh neraženého stříbra.'
			]
		),
		wiki('Prague_groschen', 'replaced old coins called denar')
	),
	by(
		'X-CHZ',
		'Before it Zurich paid in silver pennies struck there since Carolingian times, counted in pounds of 240. The gold florin came in at about one pound of local money. As pennies sank it became a unit of two pounds, and the old pounds went on beside it.',
		read(
			'Schmutz, D., & Zäch, B., “Florin”, Dictionnaire historique de la Suisse',
			'https://hls-dhs-dss.ch/fr/articles/013675/2007-03-13/',
			[
				'A son introduction au bas Moyen Age, le F. valait généralement une livre de la monnaie locale.',
				'on comptait en anciennes livres et en florins'
			]
		),
		read(
			'Geiser, A., “Monnaie”, Dictionnaire historique de la Suisse',
			'https://hls-dhs-dss.ch/fr/articles/013663/',
			"à Zurich de Louis l'Enfant"
		)
	),
	by(
		'X-CHG',
		'The florin of account is far older than 1750: it came from the lands of the house of Savoy, as 12 sols of 12 deniers each. Before florins, Geneva’s bishops had struck silver deniers, under a right granted in 1020.',
		read(
			'Schmutz, D., & Zäch, B., “Florin”, Dictionnaire historique de la Suisse',
			'https://hls-dhs-dss.ch/fr/articles/013675/2007-03-13/',
			'Dans les territoires de la Suisse romande ayant relevé de la maison de Savoie, le florin de compte valait 12 sols (ou gros) divisés chacun en 12 deniers.'
		),
		read(
			'Geiser, A., “Monnaie”, Dictionnaire historique de la Suisse',
			'https://hls-dhs-dss.ch/fr/articles/013663/',
			'Genève (depuis 1020)'
		)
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
	by(
		'X-SEM',
		'Before coin was counted, silver was weighed: the silver coins passing up to the 12th century “had to be weighed and were worth just their value as silver metal”. The mark began as that weight, and the mark of pennies fell below it as the coins lost silver.',
		book(
			'edvinsson-2010-ch3',
			77,
			'The silver coins that circulated up to the 12th century were not fully monetary objects.45 They had to be weighed and were worth just their value as silver metal.'
		),
		book(
			'edvinsson-2010-ch3',
			73,
			'Due to successive debasement of the coin, the mark penningar deteriorated relative to the silver mark during the Middle Ages, from 1:3 in the second half of the 13th century'
		)
	),
	by(
		'X-BEG',
		'Before the silver groot, Flanders counted in the older parisis money, and paid in the small pennies its counts struck in the 12th and 13th centuries. The first counts’ pennies copied those of Charles the Bald. About 1320 a groot was fixed at 12 pence parisis.',
		read(
			'Munro, J. H. (1988). Deflation and the Petty Coinage Problem in the Late-Medieval Economy: The Case of Flanders, 1334–1484, PDF p. 6',
			'https://www.economics.utoronto.ca/munro5/MunroPettyCoinageEEH1988.pdf',
			'In the older parisis money-of-account system, fixed in value at 1/12th of the gros system from 1318-1320'
		),
		read(
			'Nieus, J.-F., “Les comtes de Flandre et la monnaie aux Xe-XIe siècles: un tour d’horizon”, PDF p. 3',
			'https://pure.unamur.be/ws/files/41491408/Nieus_Les_comtes_de_Flandre_et_la_monnaie.pdf',
			'qui imitent les deniers de Charles le Chauve'
		),
		read(
			'Nieus, J.-F., “Les comtes de Flandre et la monnaie aux Xe-XIe siècles: un tour d’horizon”, PDF p. 2',
			'https://pure.unamur.be/ws/files/41491408/Nieus_Les_comtes_de_Flandre_et_la_monnaie.pdf',
			'« petits deniers » de Flandre aux XIIe-XIIIe siècles'
		)
	),
	by(
		'X-BEB',
		'Before the groot Brabant paid in small pennies of fine silver. Under Duke John I (1268–1294) larger coins joined them: first the esterlin, worth four old pennies, then its double, then the gros, copied from the gros tournois of France.',
		doc('engel-serrure-1891-3', [
			'valant 4 vieux deniers',
			'enfin le gros et le demi-gros copiés sur le gros tournois de France'
		])
	),
	from(
		'X-NLL',
		'It was a new silver coin, brought in by a resolution of 25 August 1575. Its face value was above its silver, and the difference helped to pay for the war. The guilder went on beside it.',
		'Hij werd ingevoerd met een resolutie van 25 augustus 1575.',
		'werd beschouwd als een belasting ten bate van de oorlogvoering'
	),
	by(
		'X-XLP',
		'It is older than 1203: the name parisis is known from the reign of Philip I (1060–1108), when other royal mints took the rules of Paris. It was meant to compete with the pennies of the lords, who had taken over the king’s right to coin.',
		read(
			'Dérens, J. “Parisis, monnaie”, Encyclopædia Universalis',
			'https://www.universalis.fr/encyclopedie/parisis-monnaie/',
			[
				'le nom de parisis ne paraît pas antérieur au règne de Philippe Ier (1060-1108)',
				'destinée à concurrencer les monnaies féodales'
			]
		)
	),
	by(
		'X-ESN',
		'While Navarre shared a king with Aragon (1076–1134) it used the pennies of Jaca, and Muslim gold dinars for large sums. García IV struck the first pennies of its own after 1134; Muslim gold stayed in use beside them.',
		doc('eswiki-sanchete', 'era de uso habitual la moneda jaquesa'),
		read(
			'Ibáñez Artica, M., Catálogo numismático de Navarra II',
			'https://dialnet.unirioja.es/descarga/articulo/78976.pdf',
			[
				'mente) la moneda de oro musulmana o dinar',
				'En primer lugar García IV acuña dineros y óbolos'
			]
		)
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
	by(
		'X-PTL',
		'Before it, Portugal counted in morabitinos. These were first the gold dinars of the Almoravids, struck in the south of the peninsula; King Sancho I struck his own in the late 12th century. The royal will of 1271 still counts in morabitinos, that of 1299 in libras.',
		read(
			'Gouveia, M. de, “Usos do morabitino pré-nacional na documentação do século XII”, Imprensa Nacional-Casa da Moeda, p. 1',
			'https://www.museucasadamoeda.pt/storage/paper/file/7.pdf',
			'a moeda de ouro circulante era principalmente a moeda muçulmana batida'
		),
		read(
			'Henriques, A. M. B. de M. de Castro (2008). State Finance, War and Redistribution in Portugal, 1249–1527 (doctoral thesis, University of York), table of royal wills (PDF p. 47)',
			'https://etheses.whiterose.ac.uk/14207/1/508450.pdf',
			'78,000 morabitinos (money of account)'
		)
	),
	by(
		'X-ITM',
		'Before it Milan paid in the gold tremisses of the Lombard kings. Charlemagne, who conquered them in 774, went on striking such coins at Milan until 781, when silver deniers took their place.',
		book('devroey-2015', 185, [
			'Charlemagne a poursuivi la frappe de tremisses d’or sur le modèle lombard jusque 781 à Bergame, Coire, Lucques, Milan',
			'la démonétisation de l’or par Charlemagne en 781'
		])
	),
	by(
		'X-ITG',
		'Before the 1130s the Genoese used the pennies of Pavia, one of the four imperial mints of northern Italy. As those were debased, Genoa set up a mint of its own.',
		read(
			'Stahl, A. M. (2001). Genova e Venezia, la moneta dal XII al XIV secolo. Atti della Società Ligure di Storia Patria, n.s. 41(1), PDF p. 3',
			'https://memoriedigitaliliguri.it/Docs/Biblioteca_Digitale/SB/396b22c37e8bbc6c44c30828fc127900/Estratti/b2e9744e58d3a4ff278364a6a46bb356.pdf',
			[
				'Prima degli anni Trenta del dodicesimo secolo i Genovesi si servivano delle monete di Pavia',
				'i denari pavesi furono sottoposti ad una serie di svilimenti'
			]
		)
	),
	by(
		'X-ITP',
		'Before it had a mint, Pisa used the pennies of Lucca: in the 1140s a share of Livorno was sold for 1,000 shillings of them. Frederick I granted or confirmed its right to strike coins in 1155. Its early pennies copied Lucca’s, until he forbade that in 1175.',
		read(
			'Vivoli, G. (1842). Annali di Livorno, vol. I. Livorno, pp. 120–121, printing the deed (read on the page images)',
			'https://archive.org/details/annalidilivorno01vivogoog/page/n136',
			[
				'a vobis pretium recepi bonorum denariorum Lucensium solidos mille in prefinito',
				'Actum Pisa, Porta Maris'
			]
		),
		read(
			'Zanetti, G. A. (1779). Nuova raccolta delle monete e zecche d’Italia, vol. II. Bologna, p. 416, printing Frederick’s privilege (read on the page image)',
			'https://archive.org/details/nuovaraccoltadel02zane',
			'habeat Pisana Civitas nunc & in perpetuum jus & potestatem monetandi & cudendi proprium nummisma'
		),
		read(
			'Annali genovesi di Caffaro e de’ suoi continuatori, vol. II. Fonti per la storia d’Italia, p. 9, year 1175 (read on the page image)',
			'https://archive.org/details/annaligenovesidi02caff/page/n86',
			'Pisanis uero monetam lucensem, quam maliciose cudebant et falsificabant, sub iuramenti debito interdixit'
		),
		book(
			'locatelli-2025',
			57,
			'Tuscany had only one mint, that of Lucca, which had been operating almost uninterruptedly since the Lombard rule'
		)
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
	by(
		'X-ITO',
		'The onza is far older than 1531. Under the Norman kings large dealings were in tarì and onze: the gold tarì, a coin the Arabs had struck in Sicily, was the real money, and the onza of 30 tarì a unit for accounts only.',
		book(
			'bianchini-sicilia-v1',
			319,
			'In generale tutte le principali contrattazioni facevansi in tari ed in oncia ; il tari, moneta effettiva coniata, l’oncia, moneta immaginaria e di conto'
		),
		book(
			'bianchini-sicilia-v1',
			318,
			'Ma una delle principali monete battute dagli Arabi fu senza dubbio il tari di oro.'
		)
	),
	by(
		'X-ITR',
		'The scudo is far older than 1753. Pope Sixtus V had the first silver one struck in 1588, and it was counted as ten paoli, the popes’ smaller silver coin.',
		read(
			'Wikipedia (Italian), “Scudo pontificio”',
			'https://it.wikipedia.org/wiki/Scudo_pontificio',
			["Il primo scudo d'argento papale fu fatto coniare da Sisto V", 'da dieci Paoli']
		)
	),
	by(
		'X-ITD',
		'The lira is older than 1755. On 13 March 1562 Duke Emmanuel Philibert forbade counting in florins and grossi, the money until then, and brought back the lira of 20 soldi. People kept to grossi for a while, and florins were struck again.',
		read(
			'Promis, D. (1841). Monete dei Reali di Savoia. Torino',
			'https://archive.org/details/bub_gb_w6OrEr4KLvYC',
			[
				'con ordine del 13 marzo 1562 vietò l’uso de’ fiorini e de’ grossi, ed in loro vece ri-',
				'la lira di venti soldi'
			]
		)
	),
	by(
		'X-ITB',
		'The lira is far older than 1781: it was 240 of Lucca’s own pennies. The city’s mint had worked almost without a break since the Lombard kings of the 7th and 8th centuries, and for long was the only one in Tuscany.',
		book(
			'locatelli-2025',
			57,
			'Tuscany had only one mint, that of Lucca, which had been operating almost uninterruptedly since the Lombard rule'
		),
		read(
			'Locatelli, S. (2025). The Florentine Florin: The Politics and Culture of Money in the Middle Ages. Manchester University Press, xvii',
			'https://library.oapen.org/handle/20.500.12657/101219',
			'The first is the system of librae, solidi, and denarii (£.s.d.), which was introduced by Charlemagne in the late eighth century'
		)
	),
	by(
		'X-ITU',
		'From 1814 to 1826 Lucca had no official currency. French francs and Tuscan lire and florins passed side by side, at the worth of their silver. The lira of 1826 took up that of the old republic, which the French years had ended.',
		wiki(
			'Luccan lira',
			'the Luccan State remained without an official currency, using both old francs and Tuscan lira and Tuscan fiorino'
		),
		doc('itwiki-lira-lucchese', [
			'gli abitanti finirono per accettare varie valute, affidandosi al loro valore argenteo intrinseco',
			"riprendeva di fatto quella in uso presso l'antico regime repubblicano"
		])
	),
	by(
		'X-MTS',
		'The scudo is older than 1755: the Knights struck their own coins in Malta after they came in 1530. Before them, and beside them, the island used the money of its rulers, Arab, then Norman and later Sicilian kings, whose tarì stayed a part of the scudo.',
		read(
			'Guide Me Malta, on the history of money in Malta',
			'https://www.guidememalta.com/en/conquest-and-colonizers-a-closer-look-at-the-history-of-coins-in-malta',
			'the money used within the country reflected those rulers'
		),
		wiki('Maltese lira', '1 scudo = 20 tari = 240 grani'),
		wiki('Tarì', 'minted in Sicily, Malta and Southern Italy')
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
		'X-XCB',
		'It copied the dinars of Muslim rulers, which went on beside it.',
		'Saracen bezants continued to be produced in the Crusader states'
	),
	by(
		'X-AMT',
		'Before the kings struck silver trams, the barons of Cilicia struck only copper: Roupen I, Toros I and Levon II in the 11th and 12th centuries. Foreign coins, such as the besant and the Arab dirham, were also taken by merchants.',
		doc(
			'anj-1994',
			'Cilician Armenia, baronial coppers of Roupen I (1080-1095), Toros I (1100-1123), Levon II (1187-1199)'
		),
		wiki(
			'Armenian Kingdom of Cilicia',
			'Foreign coins such as the Italian ducat, florin, and zecchino, the Greek besant, the Arab dirham, and the French livre were also accepted by merchants.'
		)
	),
	by(
		'X-XTA',
		'Trebizond’s emperors first followed the Byzantine pattern, with trachea of electrum and billon. The silver asper, first struck under Manuel I (1238–63), was part of a turn to an Anatolian pattern.',
		book('hendy-doc4-1999', 36, [
			'The coinage of the empire of Trebizond, while at first following the Comnenian pattern and consisting of electrum and billon trachea',
			'shortly afterward took on an altogether more Anatolian pattern'
		]),
		book(
			'grierson-doc5-1999',
			37,
			'first struck under Manuel I (1238-63) and not under John I as Wroth believed'
		)
	),
	from(
		'X-MAF',
		'It was the copper small change used beside the gold and silver of Morocco.',
		'The Fluce is a Copper Coyn'
	),
	by(
		'X-NGK',
		'The cloth was the measure of value, and cowries, beads, copper pieces and coined silver passed beside it, “all valued in terms of that cloth”. Barth in the 1850s called the pound of copper the country’s ancient standard, long fallen into disuse.',
		read(
			'African History Extra, “A forgotten African empire: the history of medieval Kānem”',
			'https://www.africanhistoryextra.com/p/a-forgotten-african-empire-the-history',
			'They also use cowries, beads, copper in round pieces and coined silver as currency, but all valued in terms of that cloth.'
		),
		read(
			'Barth, H. (1857). Travels and Discoveries in North and Central Africa, vol. 2. London: Longman (Project Gutenberg ebook 76317), pp. 310–311',
			'https://www.gutenberg.org/files/76317/76317-h/76317-h.htm',
			'the ancient standard of the country, viz. the pound of copper, has long since fallen into disuse, though the name, “rotl,” still remains.'
		)
	),
	by(
		'X-NGC',
		'Shells were already money in Benin when the Portuguese first described it, about 1505. They bought everything there. Brass and copper bracelets, which the Portuguese brought, passed beside them in the coast’s trade.',
		read(
			'Pacheco Pereira, D. (c. 1505–08). Esmeraldo de Situ Orbis, tr. G. H. T. Kimble (1937). London: Hakluyt Society, p. 145',
			'https://archive.org/stream/in.gov.ignca.1658/1658_djvu.txt',
			'they use as money shells which they call “ iguou,” a little larger than these “ zimbos ” of Maniconguo ; they use them to buy everything and he who has most of them is the richest.'
		),
		read(
			'Pacheco Pereira, D. (c. 1505–08). Esmeraldo de Situ Orbis, tr. G. H. T. Kimble (1937). London: Hakluyt Society, p. 126',
			'https://archive.org/stream/in.gov.ignca.1658/1658_djvu.txt',
			'whom we buy at twelve or fifteen brass bracelets each, or for copper bracelets which they prize more'
		)
	),
	by(
		'X-MLC',
		'Gold by weight and salt were money in Mali beside the shells. Ibn Battuta, there in 1352–53, saw salt cut into pieces and used “as gold and silver is used” elsewhere. Gold was counted in mithqals.',
		doc(
			'gibb-1929',
			'The negroes use salt as a medium of exchange, juft as gold and silver is used [elsewhere]; they cut it up into pieces and buy and sell with it.'
		),
		wiki(
			'Mali Empire',
			'The most common measure for gold within the realm was the mithqal (4.5 grams of gold).'
		)
	),
	by(
		'X-AOZ',
		'The shells were already Kongo’s money when the Portuguese first wrote of it, about 1505: fifty bought a hen and three hundred a goat. What was used before them is not recorded in that account.',
		read(
			'Pacheco Pereira, D. (c. 1505–08). Esmeraldo de Situ Orbis, tr. G. H. T. Kimble (1937). London: Hakluyt Society, p. 145',
			'https://archive.org/stream/in.gov.ignca.1658/1658_djvu.txt',
			'These are used as money in the country of Mani¬ conguo ; fifty of them will buy a hen, and three hundred a goat and so forth'
		),
		read(
			'African History Extra, “A history of currencies and monetary systems in the southern half of Africa”',
			'https://www.africanhistoryextra.com/p/a-history-of-currencies-and-monetary',
			'which the first Portuguese visitors in 1491 received from government officials'
		)
	),
	by(
		'X-ETS',
		'Aksum’s coinage declined in the 7th century. In the 1520s no coined money passed in Ethiopia, “only gold by weight”. Salt was current throughout the country, and iron pieces in Angot.',
		doc(
			'alvares-1881',
			'In all the kingdoms of Prester John money is not current, but only gold by weight'
		),
		doc('alvares-1881', 'that is the salt, which in all the country is current as money'),
		doc(
			'alvares-1881',
			'In this country, and in all the kingdom of Angote, iron is current as money.'
		),
		wiki('Aksumite currency', 'until it began its decline in the first half of the 7th century')
	),
	from(
		'X-GHA',
		'It was used beside cowries, which were “only in use throughout a comparatively small portion of the Gold Coast”. Gold dust passed “as money by weight”.',
		'its customary use as money by weight',
		'cowries are only in use throughout a comparatively small portion of the Gold Coast'
	),
	by(
		'X-SNG',
		'Iron bars were the most used money of the Senegal trade in the 17th century, and the “bar” lived on as a unit of account. By the 1780s the piece of guinée had become the river’s standard money, above all for gum.',
		read(
			'Sene, C. (2026). Organizing and Regulating the Captive and Gum Arabic Markets in Senegambia. African Economic History Network',
			'https://aehnetwork.substack.com/p/organizing-and-regulating-the-captive',
			[
				'Iron bars were the most widely used currency during the 17th century.',
				'In the Senegal River Valley, the pièce de guinée had become the standard currency for transactions, especially those involving gum arabic.',
				'The iron bar gave rise to the term “bar”, a fictitious monetary unit'
			]
		)
	),
	by(
		'X-XDF',
		'Darfur had no single money. About 1800 cloth passed beside tin rings at the sultan’s seat, El Fasher, and glass beads at Kobe. Districts differed. The traveller who describes this does not say what came before.',
		doc('el-tounsy-1851', [
			'on en fabrique les anneaux qui servent de monnaie au Fâcher',
			'Au Därfour, à Kòbeih , le harich sert de monnaie.'
		]),
		read(
			'Einzig, P. (1949). Primitive Money in its Ethnological, Historical and Economic Aspects. London: Eyre & Spottiswoode, pp. 121–122',
			'https://archive.org/details/in.ernet.dli.2015.190322',
			'At Fader, in addition to tin rings, cotton cloth also played the part of currency, four pieces being equal to a Spanish dollar.'
		)
	),
	by(
		'X-TDT',
		'Trade in Wadai about 1811 was by barter or reckoned in enslaved people, and gold and silver were little used. Bundles of cotton served as money. The traveller who describes this does not say when that began.',
		doc('el-tounsy-1851', "ou à prix d'esclaves; l'or et l'argent y sont peu en usage"),
		doc(
			'el-tounsy-1851',
			'une charge de tékäki (liasses de fil ou de coton dont on se sert comme de monnaie)'
		)
	),
	by(
		'X-UGC',
		'Blue beads and then ivory discs were Buganda’s money before cowries, and barkcloth may have been the first. Cowries replaced the discs by the mid-19th century. One disc was worth a hundred shells.',
		wiki('Buganda', [
			'Ivory discs placed on strings called obusanga were circulated as currency under Kabaka Junju (c.1790–1800).',
			'Blue beads became the state curency during the reign of Kyabaggu of Buganda (c.1750–1780).',
			'These gradually replaced glass beads. Cowries in turn, replaced obusanga by the mid-19th century.',
			'Barkcloth may have been the first currency in Buganda according to historian E. Bakaluba.'
		]),
		read(
			'Einzig, P. (1949). Primitive Money in its Ethnological, Historical and Economic Aspects. London: Eyre & Spottiswoode, p. 133',
			'https://archive.org/details/in.ernet.dli.2015.190322',
			'It was equated to one ivory disc or a hundred cowrie shells'
		)
	),
	by(
		'X-NGM',
		'Manillas were money on this coast long before 1900: their use at Calabar is recorded in 1505. They went on beside British coin, though a proclamation of 1902 banned their import without a permit.',
		read(
			'Einzig, P. (1949). Primitive Money in its Ethnological, Historical and Economic Aspects. London: Eyre & Spottiswoode, p. 150',
			'https://archive.org/details/in.ernet.dli.2015.190322',
			'Reference is made to their use as a medium of exchange in 1505 at Calabar.'
		),
		read(
			'Einzig, P. (1949). Primitive Money in its Ethnological, Historical and Economic Aspects. London: Eyre & Spottiswoode, p. 151',
			'https://archive.org/details/in.ernet.dli.2015.190322',
			'The Native Currency Proclamation of 1902 prohibited the import of manillas except with the High Commissioner’s permit.'
		)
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
	by(
		'X-MUL',
		'Mauritius had no inhabitants when France claimed it in 1715; settlers came at the end of 1721. Accounts were in livres, but French coin never circulated there. The Spanish dollar was the standard, at ten colonial livres after 1781.',
		wiki('Isle de France (Mauritius)', [
			'the act of possession recorded that it was uninhabited',
			'French coin never circulated on the island: the Spanish piastre was the standard of value, fixed at six livres in 1771, and after 1781 accounts were kept in a "colonial livre", ten of which made a piastre.'
		]),
		book(
			'chalmers-1893',
			361,
			'It was the paper money which depreciated the local livre of account.'
		)
	),

	// The Americas before and beside coin.
	by(
		'X-MXC',
		'When cacao beans became money isn’t settled. Archaeologists say they may have served from about the eighth century CE. Among the Classic Maya, woven cloth, maize and green stones may have been money too.',
		read(
			'Archaeology Magazine, “Maya Chocolate Money” (news item, 27 June 2018)',
			'https://archaeology.org/news/2018/06/27/180627-maya-chocolate-money',
			[
				'may have been used as currency beginning around the eighth century A.D.',
				'Other goods, such as woven cloth, maize, and green stones may also have been used as money by the Maya during the Classic Period.'
			]
		)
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
	by(
		'X-BOC',
		'Coca came into use beside goods bartered for goods, and later beside silver. Acosta wrote in 1590 that Andean people “no tenían dinero” (had no money) but exchanged things, and that silver first passed by weight.',
		read(
			'Acosta, J. de (1590), quoted in Medina, J. T. (1912). Las monedas usadas por los indios de América al tiempo del descubrimiento. Buenos Aires: Coni, p. 11',
			'https://archive.org/details/monedasusadaspor00medi',
			'no tenían dinero sino trocaban unas cosas con otras'
		),
		read(
			'Acosta, J. de (1590), quoted in Medina, J. T. (1912). Las monedas usadas por los indios de América al tiempo del descubrimiento. Buenos Aires: Coni, p. 14',
			'https://archive.org/details/monedasusadaspor00medi',
			'á los principios no había moneda sino la plata por peso'
		)
	),
	by(
		'X-COT',
		'Cotton cloths were already a money of the Muisca before the Spanish conquest, and 1555 is only when prices in them are first known. People bartered beside them, and went on doing so afterwards.',
		read(
			'Vanegas Durán, C. M. (2018). Los textiles indígenas en la época colonial. Tributo, comercio e intercambio de mantas de algodón en los Andes centrales neogranadinos, siglos XVI y XVII. Historia y Sociedad 35, 33–60, p. 37',
			'https://www.redalyc.org/articulo.oa?id=380370401002',
			'las características que como moneda ya tenía en la época prehispánica'
		),
		read(
			'Vanegas Durán, C. M. (2018). Los textiles indígenas en la época colonial. Tributo, comercio e intercambio de mantas de algodón en los Andes centrales neogranadinos, siglos XVI y XVII. Historia y Sociedad 35, 33–60, p. 53',
			'https://www.redalyc.org/articulo.oa?id=380370401002',
			'lo que no quiere decir que el trueque hubiera desaparecido'
		)
	),
	by(
		'X-COQ',
		'The beads are older than these years. Finds in graves suggest that people round Pasto used them in payment before the Spanish conquest too. They also exchanged goods by barter.',
		read(
			'Calero, L. F. (1997). Chiefdoms under Siege: Spain’s Rule and Native Adaptation in the Southern Colombian Andes, 1535–1700. Albuquerque: University of New Mexico Press, p. 45',
			'https://openlibrary.org/books/OL987283M',
			'as well as during pre-conquest times, as demonstrated by multiple findings in burial places'
		),
		read(
			'Calero, L. F. (1997). Chiefdoms under Siege: Spain’s Rule and Native Adaptation in the Southern Colombian Andes, 1535–1700. Albuquerque: University of New Mexico Press, p. 33',
			'https://openlibrary.org/books/OL987283M',
			'exchanged products through barter'
		)
	),
	by(
		'X-ECQ',
		'Strings of bone beads are the first money described among the Quijos. Spanish reports of the 16th century say that people also bartered. How old the strings were by then isn’t known.',
		read(
			'Oberem, U. (1980). Los Quijos: Historia de la transculturación de un grupo indígena en el Oriente Ecuatoriano. Otavalo: Instituto Otavaleño de Antropología, p. 203',
			'https://www.ioaotavalo.com.ec/download/pendoneros_n16/',
			'la compra y venta no se efectuaba sólo por trueque, sino que conocían también una moneda llamada "carato"'
		)
	),
	by(
		'X-VER',
		'Before pearls, people in Caracas paid in gold dust, as elsewhere in the Spanish Indies. By 1589 that was a memory. Coin was hardly seen there, and pearls took the place of the gold that had run short.',
		read(
			'Chaunu, P. (1959). Séville et l’Atlantique, 1504–1650: Structures et conjoncture, vol. 1, ch. 12, para. 41',
			'https://books.openedition.org/iheal/5745',
			[
				'En 1589, par contre, on se souvient d’une période où l’on avait eu recours à la poudre d’or comme partout, ailleurs, aux Indes.',
				'L’utilisation des perles pour les transactions intérieures à la place de l’or défaillant'
			]
		)
	),
	from(
		'X-CRM',
		'It was used beside silver, which was scarce. Cacao was “la moneda corriente en esta provincia” because no silver came in.',
		'que es la moneda corriente en esta provincia por carecerse en ella de toda entrada de plata'
	),
	by(
		'X-PYH',
		'Before it, people in Paraguay used iron wedges as money, as Acosta wrote in 1590.',
		read(
			'Acosta, J. de (1590), quoted in Medina, J. T. (1912). Las monedas usadas por los indios de América al tiempo del descubrimiento. Buenos Aires: Coni, p. 11',
			'https://archive.org/details/monedasusadaspor00medi',
			'raguay usan cuños de hierro por moneda'
		)
	),
	by(
		'X-CLT',
		'No coin circulated in colonial Chiloé, and trade was by barter. Boards of alerce wood became its money, and served as such for at least two centuries.',
		read(
			'Urbina, M. X. (2011). Análisis histórico-cultural del alerce en la Patagonia septentrional occidental, Chiloé, siglos XVI al XIX. Magallania 39 (2), p. 62',
			'https://www.redalyc.org/pdf/506/50621641005.pdf',
			'Estas tablas fueron la moneda de Chiloé colonial, donde no existía circulante sino que el comercio se practicaba como trueque'
		),
		read(
			'Urbina, M. X. (2011). Análisis histórico-cultural del alerce en la Patagonia septentrional occidental, Chiloé, siglos XVI al XIX. Magallania 39 (2), p. 65',
			'https://www.redalyc.org/pdf/506/50621641005.pdf',
			'fue moneda en Chiloé durante, al menos, dos siglos'
		)
	),
	by(
		'X-BRA',
		'Sugar came beside coin, which went on. Spanish silver was plentiful in Salvador in 1612, and contracts in Rio in 1609–10 were for ready money. In 1614 Rio’s governor ordered sugar to pass as legal money, valued in Portuguese réis.',
		read(
			'Lima, F. C. G. C. (2012). A “escassez de numerário” e a adoção do açúcar como moeda no Brasil colonial. Revista Econômica (Niterói) 14 (1), 63–71, p. 64',
			'https://www.ie.ufrj.br/images/IE/TDS/2012/008_2012_IE_TD_008.pdf',
			'o francês Pyrard de Laval mostrou-se surpreso com a grande quantidade de moedas de prata espanholas circulando na cidade'
		),
		read(
			'Lima, F. C. G. C. (2012). A “escassez de numerário” e a adoção do açúcar como moeda no Brasil colonial. Revista Econômica (Niterói) 14 (1), 63–71, p. 65',
			'https://www.ie.ufrj.br/images/IE/TDS/2012/008_2012_IE_TD_008.pdf',
			'corresse como moeda legal, fixando-lhe os valores por arroba em 1$000 para os brancos'
		)
	),
	by(
		'X-BRP',
		'Cloth was used beside a little Portuguese coin. About 1653 Maranhão still had some coin, but goods served as money, and cloth above all.',
		read(
			'Galante, L. A. V. (2009). Uma história da circulação monetária no Brasil do século XVII. Dissertation, Universidade de Brasília, p. 116',
			'https://repositorio.unb.br/bitstream/10482/4247/1/2009_LuisAugustoVicenteGalante_reduzida.pdf',
			'no Estado do Maranhão havia algum numerário mas a moeda em espécie, pano sobretudo, prevalecia'
		)
	),
	from(
		'X-BRK',
		'It was used beside cotton cloth: cloth was the main money in Maranhão, and cacao more in Pará.',
		'enquanto que o cacau era mais utilizado no Pará'
	),
	by(
		'X-BBS',
		'Before sugar, people in Barbados paid in cotton and tobacco. Penalties were set in them from at least 1631. Sugar took their place as the staple, and as the main means of exchange, about 1640.',
		book('chalmers-1893', 46, [
			'penalties are expressed in terms of these commodities from at least 1631 onwards',
			'About 1640, sugar supplanted cotton and tobacco as the staple commodity, and became the principal medium of exchange'
		])
	),
	by(
		'X-AGS',
		'Before sugar, the Leeward Islands paid in tobacco, as Barbados had done. A fine in Antigua in 1644 was a thousand pounds of it. Sugar took its place as the staple about 1670–71.',
		book(
			'chalmers-1893',
			60,
			'In the earliest years it was tobacco which formed the monetary standard here, as in Barbados.'
		),
		book('chalmers-1893', 61, 'sugar supplanted tobacco as the general staple')
	),
	by(
		'X-VAT',
		'Before tobacco became money, the settlers of Virginia exchanged goods for goods. Shell beads, roanoke and wampumpeke, were used in the colony too, and came from its Indigenous peoples.',
		read(
			'Bruce, P. A. (1896). Economic History of Virginia in the Seventeenth Century, vol. 2. New York: Macmillan, p. 496',
			'https://archive.org/details/economichistoryo02brucuoft',
			'In the beginning, there was no need for a medium of exchange. It was the exchange only which was wanted.'
		),
		read(
			'Bruce, P. A. (1896). Economic History of Virginia in the Seventeenth Century, vol. 2. New York: Macmillan, p. 520',
			'https://archive.org/details/economichistoryo02brucuoft',
			'These had a legal circulation in the Colony, having come down from the aborigines.'
		)
	),
	by(
		'X-MDT',
		'Barter and tobacco were Maryland’s means of payment from early on, beside English and foreign coin and a little of Lord Baltimore’s own. In 1671 trade was “chiefly by Barter or Exchange”.',
		book('chalmers-1893', 5, [
			'The general way of Traffick and Commerce there is chiefly by Barter or Exchange of one Commodity for another',
			'there wants not, besides English and other foraign Coyns, some of his Lordship',
			'Tobacco being the Standard of that'
		])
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
	by(
		'X-NFC',
		'No money came before it: the trade of Newfoundland was by barter from 1583. A writer of 1741 says the people had “no money” and “truck with one another”. The Spanish dollar was the first coin to set a standard.',
		book('chalmers-1893', 170, [
			'much of the trade has been effected by barter throughout the history of the Island from 1583 to the present day',
			'the early metallic standard of Newfoundland, as of other British Colonies on the mainland of America, was the Spanish dollar',
			'The inhabitants have not much land, and no money. They truck with one another for what they want and have.'
		])
	),
	by(
		'X-MBV',
		'Before it, people round Hudson Bay traded by barter. The Hudson’s Bay Company, chartered in 1670, made one prime beaver skin its unit for trade with Indigenous peoples.',
		wiki('Made beaver', [
			'most trade was carried out through the practice of bartering',
			'In order to trade with Indigenous peoples, the HBC standardized the unit of account as the made beaver, or one high quality beaver skin.',
			'In 1670, England chartered the HBC.'
		])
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
	by(
		'X-USH',
		'Before the chalk there was the deerskin itself. Chalks were a way of counting debts in the skin trade with the Creek towns, not coins. In claims of 1796, ten deerskins were 20 chalks, and 4 chalks were a dollar.',
		read(
			'Letters of Benjamin Hawkins, 1796–1806 (1916). Collections of the Georgia Historical Society IX, p. 229',
			'https://archive.org/details/lettersofbenjami00hawk',
			['Valued in chalks, 4 to the dollar', '10 Deer skins 20']
		)
	),
	by(
		'X-USM',
		'Shell beads were probably the first money in southern California, from about 2,000 years ago. Beads made to a standard, like those described in 1792, go back at least 1,000 years. No earlier money there is known.',
		read(
			'Fauvelle, M. (2024). Shell Money. Cambridge: Cambridge University Press (Cambridge Elements), figure 9',
			'https://www.cambridge.org/core/books/shell-money/59F5D361C6CA7C596A8C168C84A960D0',
			'These were the first type of shell beads that were likely used as money in southern California, starting around 2,000 years ago'
		),
		read(
			'Fauvelle, M. (2024). Shell Money. Cambridge: Cambridge University Press (Cambridge Elements)',
			'https://www.cambridge.org/core/books/shell-money/59F5D361C6CA7C596A8C168C84A960D0',
			'Highly standardized beads like those reported in these historical texts can be found in the archaeological record from at least 1,000 years ago'
		)
	),
	by(
		'X-USB',
		'Before clam-shell disks, people in central California exchanged beads of Olivella shell. Clam disks came into wide use about 1500 CE, long before the prices recorded from 1871.',
		read(
			'Von der Porten, P., Dixon, K. and DeGeorgey, A. (2014). Seriation of Clam Shell Disk Beads in Central California. SCA Proceedings 28, p. 267',
			'https://www.californiaprehistory.com/wp-content/uploads/2014/10/Proceedings.28VonderPorten.pdf',
			[
				'Olivella shell beads, which were the dominant mode of bead-based exchange from the Early period through Phase 1 of the Late period',
				'In central California, CSDB appear in widespread use around A.D. 1500.'
			]
		)
	),
	by(
		'X-USY',
		'Dentalium shells were the Yurok’s own money before contact with white settlers. They came from the north, through many hands. When people on the Klamath River began to pay in them isn’t dated.',
		read(
			'Kroeber, A. L. (1925). Handbook of the Indians of California. Washington: Bureau of American Ethnology, Bulletin 78, p. 22',
			'https://archive.org/details/handbookofindian00kroe_0',
			'The money of the Yurok was dentalium shells.'
		),
		read(
			'Kroeber, A. L. (1925). Handbook of the Indians of California. Washington: Bureau of American Ethnology, Bulletin 78, pp. 22–23',
			'https://archive.org/details/handbookofindian00kroe_0',
			'received their supply of the “ tusk ” shells from the north'
		),
		read(
			'Kroeber, A. L. (1925). Handbook of the Indians of California. Washington: Bureau of American Ethnology, Bulletin 78, p. 23',
			'https://archive.org/details/handbookofindian00kroe_0',
			'every piece in Yurok possession had traveled many miles, probably hundreds, and passed through a series of mutually unknown nations'
		),
		read(
			'Kroeber, A. L. (1925). Handbook of the Indians of California. Washington: Bureau of American Ethnology, Bulletin 78, p. 824',
			'https://archive.org/details/handbookofindian00kroe_0',
			'All sizes of dentalia have depreciated since first contact with the whites'
		)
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
	by(
		'X-GBV',
		'Before capsules, prisoners in England paid in tobacco. Closed prisons went smoke-free between 2015 and 2018, and capsules “have replaced tobacco as a form of currency”.',
		doc('jayes-2023', [
			'Our findings suggest that e-cigarette capsules have replaced tobacco as a form of currency in English prisons.',
			'Between 2015 and 2018, HMPPS introduced a complete smoke-free policy in all closed prisons'
		])
	),

	// Colonies and new states in the Americas and the Pacific.
	colony('X-NJC', 'New Jersey', 1709, 'sterling coin and some foreign currencies circulated'),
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
		'Georgia counted in pounds, as England did. “Initially, sterling coin circulated”, with the colony’s own paper money from 1735. Sterling went on beside it, so this was no change from one money to another.',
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
	by(
		'X-BMC',
		'Before coin, people in Bermuda paid in tobacco. It was the main currency under the Somers Islands Company, until 1684. The Company’s brass “hogge mony” of about 1616 was short-lived. From 1658 coin tended to take tobacco’s place.',
		book('chalmers-1893', 151, [
			'tearmed by the people hogge mony',
			'currency of the Bermudas under the domination of the Somer Islands Company (i.e. until 1684), was principally tobacco',
			'From 1658 onwards coin tended to supplant tobacco for external, if not for internal, payments'
		])
	),
	by(
		'X-BSC',
		'How people in the Bahamas first paid is hardly recorded: for the years before 1750 “there is little evidence of the state of the currency”. In 1700 the Spanish piece of eight already passed there at about five shillings, as in Carolina.',
		book('chalmers-1893', 161, [
			'to the year 1750 there is little evidence of the state of the currency in these islands',
			'a peice of eight in the Bahamy Islands being about five shillings',
			'The rating was stated to be " the same in Carolina,"'
		])
	),
	by(
		'X-VGC',
		'The islands’ pounds were a way of counting Spanish and other foreign coin. The act of 1801 stamped cut dollars that had “for some time been in circulation”, at their old values. What was used there before these coins is not described in it.',
		book('chalmers-1893', 75, [
			'pieces of money, such as have for some time been in circulation',
			'" at the same rates and values as heretofore accustomed."'
		])
	),
	by(
		'X-DMC',
		'Before Britain gained it in 1763 Dominica was officially neutral: Kalinago land where French planters had settled. In 1721 merchants from Martinique bought enslaved people there with coin, cacao and indigo. By 1778 sums were reckoned in pounds of the island’s “current money”.',
		read(
			'Atwood, T. (1791). The History of the Island of Dominica. London, pp. 2, 114 (p. 114 read on the page image)',
			'https://archive.org/details/historyofislando06037atwo',
			[
				'Dominica was considered as a neutral island, by three Crowns',
				'of four thousand four hundred pounds current money, which was distributed among them a few days after the surrender of the island.'
			]
		),
		read(
			'Raynal, G. T. F. (1783). A Philosophical and Political History of the Settlements and Trade of the Europeans in the East and West Indies, vol. 6. London, p. 401 (read on the page image)',
			'https://archive.org/details/b2877100x_0006',
			'They had obtained or purchased it from the Indians, and had been confirmed in their possession by the government of Martinico'
		),
		read(
			'Murphy, T. (2016). The Creole Archipelago: Colonization, Experimentation, and Community in the Southern Caribbean, c. 1700–1796. PhD thesis, University of Chicago, p. 59, quoting the Governor General of 1721',
			'https://knowledge.uchicago.edu/records/c2nzh-8ye56',
			'some with money, others with cacao and indigo to barter, according to their means, for the slaves that they wish to buy'
		)
	),
	by(
		'X-GDC',
		'French Grenada reckoned in livres, and most coin in France’s colonies was Spanish. In 1680 its governor was paid in sugar. France ceded the island to Britain in 1763, and by December 1766 its laws set sums in pounds, “Current Money of this Island”.',
		read(
			'Labat, J.-B. (1742). Nouveau voyage aux isles de l’Amérique, new ed., vol. 6. Paris, p. 221 (read on the page image)',
			'https://archive.org/details/nouveauvoyageau06laba',
			'M. du Parquet ayant vendu la Grenade au Comte de Cerillac en 1657. pour la somme de quatre-vingt-dix mille livres'
		),
		read(
			'Petit, É. (1771). Droit public, ou Gouvernement des colonies françoises, ed. A. Girault (1911). Paris, pp. 434–435',
			'https://archive.org/details/droitpublicougo00peti',
			'La circulation n’est que de monnoies d’Espagne, dont la quantité, néanmoins, ne répond pas aux besoins.'
		),
		read(
			'Dessalles, A. (1847). Histoire générale des Antilles, vol. 2. Paris, p. 28 (read on the page image)',
			'https://archive.org/details/histoiregnraled02dessgoog',
			'Les appointements du gouverneur de la Martinique se montaient, en 1680, à soixante-quatre mille livres de sucre. Le gouverneur de la Grenade n’en recevait que vingt-quatre mille.'
		),
		read(
			'The Laws of Grenada and the Grenadines, from the Year 1766 to the Year 1852, No. I, 1 December 1766, clause III, p. 2 (read on the page image)',
			'https://archive.org/details/lawsgrenadaandg00grengoog',
			'shall forfeit for every offence, Thirty Pounds Current Money of this Island'
		)
	),
	by(
		'X-VCC',
		'St Vincent was Kalinago and Garifuna land, with French settlers who sold crops at Martinique. The Garifuna bartered tobacco, food and hammocks for guns and powder, still in 1769. Britain gained it in 1763, and in 1767 one of its officials proposed a land price in pounds “currency”.',
		read(
			'Authentic Papers relative to the Expedition against the Charibbs, and the Sale of Lands in the Island of St. Vincent (1773). London, pp. 10, 30 (read on the page images)',
			'https://archive.org/details/authenticpapersr00unse',
			[
				'there they sell tobacco, Indian provisions, hammocks, ozier baskets, in exchange for guns, cutlasses, gunpowder, and a few manufactures.',
				'at the rate of four Johannes, or 13l. 4s. currency per acre'
			]
		),
		read(
			'Raynal, G. T. F. (1783). A Philosophical and Political History of the Settlements and Trade of the Europeans in the East and West Indies, vol. 6. London, p. 383 (read on the page image)',
			'https://archive.org/details/b2877100x_0006',
			'breeding poultry, and cultivating vegetables, cassava, maize, and tobacco, in order to sell them at Martinico.'
		),
		book('chalmers-1893', 82, 'was derived from, and identical with, that of the Leewards')
	),
	by(
		'X-LCC',
		'Before the pound, St Lucia counted in French livres, sols and deniers, with cut Spanish dollars as coin. The livre stayed in use beside the pound: in 1835 the sovereign was rated at 48 livres, or 48 shillings currency.',
		book(
			'chalmers-1893',
			87,
			'the denominations used were the French livre, sol, and denier, instead of the £. s. d. currency of the British Islands'
		),
		book('chalmers-1893', 90, [
			'the sovereign at 960 sous, or 48 livres (48 s. currency)',
			'Difficulty was experienced in getting rid of the old French denominations in St. Lucia.'
		]),
		wiki(
			'Saint Lucia livre',
			'The Saint Lucia livre was a French colonial currency, distinguished by the use of various cut Spanish and Spanish colonial coins.'
		)
	),
	by(
		'X-BZC',
		'Before it, the settlers of the Bay of Honduras counted in “Bay currency”, paid in logwood and mahogany and apparently worth a quarter of Jamaica currency. A meeting at Belize on 12 June 1784 ended it: all business was to be in Jamaica currency.',
		book('chalmers-1893', 140, [
			'apparently Bay currency was worth only a quarter of Jamaica currency',
			'" Resolved, that all business in future shall be kept and transacted in Jamaica currency, and all former debts contracted in Bay currency shall be reduced to Jamaica currency'
		])
	),
	from(
		'X-SRC',
		'It was the colony’s card money, first issued in 1761. Everyone in the colony had to take it in payment.',
		'tot de eerste uitgifte van dit kaartengeld besloten',
		'Dit kaartengeld moest ieder in de kolonie in betaling ontvangen'
	),
	by(
		'X-VIR',
		'Before it, most coins in the Danish West Indies were Spanish. Paper bills of the Danish West India and Guinea Company were used too, for about ten years until 1727.',
		read(
			'Westergaard, W. (1917). The Danish West Indies under Company Rule (1671–1754). New York: Macmillan, p. 196',
			'https://archive.org/details/danishwestindies01west',
			'The greater number of the coins that were in circulation in the West Indies in the seventeenth and eighteenth centuries bore on their face the titles of the king of Spain.'
		),
		read(
			'Westergaard, W. (1917). The Danish West Indies under Company Rule (1671–1754). New York: Macmillan, p. 197',
			'https://archive.org/details/danishwestindies01west',
			'after a decade of experience the Company went back to a hard money footing'
		)
	),
	from(
		'X-HTL',
		'It was the French livre at a colonial rate: 133⅓ colonial livres to 100 livres tournois. The French livre went on, so this one did not replace it.',
		'133⅓ livres colonial currency'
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
		'X-PEL',
		'It was a new gold coin, used beside the silver sol at ten soles. It was struck “to the same standard as the British sovereign”.',
		wiki('Peruvian libra', 'to the same standard as the British sovereign')
	),
	by(
		'X-HIP',
		'Before it, foreign trade in Hawaiʻi was largely by barter. Sandalwood was the main article, almost “the standard coin”, and Spanish silver dollars passed beside it.',
		read(
			'Images of Old Hawaiʻi, “Sandalwood Era”, quoting J. Hunnewell',
			'https://imagesofoldhawaii.com/sandalwood-era/',
			[
				'Business seems to have been conducted, to a very considerable extent, by barter.',
				'it might almost have been called the standard coin, although Spanish silver more nearly reached that definition'
			]
		)
	),
	by(
		'X-AUC',
		'Before it, exchange in the colony was by barter, for want of coin. The Commissary’s “store receipts”, given for supplies and payable in bills on London, passed from hand to hand as money.',
		book('chalmers-1893', 242, 'there was a dearth of coin ; exchange was by barter'),
		book(
			'chalmers-1893',
			243,
			'The real currency of the infant colony consisted of the Commissary\'s "store receipts," given in acknowledgment of supplies furnished, and eventually convertible into bills on the London Treasury at par.'
		)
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
	),
	by(
		'X-UZV',
		'Khiva was a khanate of its own, apart from Bukhara. It struck poor silver in the 17th century, then only copper. Muhammad Rahim Khan’s reform, between 1806 and 1825, began regular gold, silver and copper coins.',
		read(
			'Davidovich, E. A., Rtveladze, E. V., & Moosvi, S. Monetary systems and prices. In History of Civilizations of Central Asia, vol. V. UNESCO, p. 452',
			'https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_V%20silk%20road_monetary%20systems%20and%20prices.pdf',
			[
				'debased silver coins were issued. Until the end of the century only copper coins were minted.',
				'It was only as a result of the monetary reform carried out by'
			]
		)
	),
	by(
		'X-DOT',
		'It was a new paper issue, decreed on 23 October 1865, after Spanish rule (1861–1865). The first republic’s paper had ended under that rule: a witness told the American commission of 1871 that Spain guaranteed it, and that it was redeemed at 250.',
		read(
			'Report of the Commission of Inquiry to Santo Domingo (1871). Washington: Government Printing Office, p. 274',
			'https://archive.org/details/cu31924021083344',
			'the Spaniards guaranteed the Dominican currency, which was afterward redeemed at 250.'
		),
		read(
			'García, J. G. Compendio de la historia de Santo Domingo, vol. 4, p. 190',
			'https://archive.org/details/compendiodelahis04garc',
			'de las emisiones correspondientes á las decretadas el 23: de octubre de 1865'
		)
	),
	by(
		'X-LKR',
		'Before it the island used larins, silver from the trade of the Arabian Sea, with gold and silver fanams from India. The Portuguese struck both at Colombo in the 1580s. The Dutch East India Company brought its own small change and came to reckon in rix-dollars.',
		book('codrington-1924', 95, [
			'was the current coin of the interior when Sebald de Wirt visited Ceylon in 1602',
			'both larins and fanams were struck by the Captain of Colombo'
		])
	),
	by(
		'X-XGZ',
		'Before it, coins had gone out of use under the kings of Pagan, and payments were in lumps of metal by weight, mostly silver, or by barter. Ganza, lumps of base metal, was itself money of that kind. When it began to pass is not known.',
		wiki('Pagan Kingdom', [
			'The common medium of exchange was lump silver "coinage", followed by gold and copper lump coinage',
			'people also used a system of barter to conduct commerce'
		]),
		read(
			'Gutman, P. (1978). The ancient coinage of Southeast Asia. Journal of the Siam Society, 66(1), 8–21, p. 9',
			'https://thesiamsociety.org/wp-content/uploads/1978/03/JSS_066_1c_Gutman_AncientCoinageOfSoutheastAsia.pdf',
			'use of a coin currency apparently dwindled to nothing during the Pagan period'
		)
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
