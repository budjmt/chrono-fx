/**
 * Old money of states that the map had without any (R-166; the user, 2026-12-27): the drachm of the
 * Western Satraps and the Indo-Scythians' tetradrachm; and medieval money: the Timurid tanga, the Chagatai dinar, the Mongols' balish, the Hafsids' and Marinids' gold dinar, the pennies
 * of Norway, Hungary and Germany, and Java's massa. Each is valued by the metal in it, in the years
 * with a weight only. The evidence is in docs/research/m0-data-sources.md, "Medieval money for the map".
 */
import type { Currency, Tier, Year } from '../../../src/lib/domain/types.js';
import { doc, book, citeText, read, wiki, type Citation } from '../cite.js';
import type { AncientAnchor, AncientSeries } from './ancient.js';
import { TROY_OUNCE } from './bullion.js';

export const OLDER_MONEY: Currency[] = [
	{
		id: 'X-XAL',
		name: 'Alexander’s drachma',
		aliases: ['drachm', 'drachma', 'tetradrachm', 'Alexander the Great', 'Macedon', 'Babylon'],
		minorUnits: 2,
		issuers: [],
		region: 'international',
		// His conquests, to the years in which his successors' own kingdoms are on the map.
		validFrom: -334,
		validTo: -291,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-JPK',
		name: 'Japanese imperial coin (kōchōsen)',
		aliases: [
			'kōchōsen',
			'kocho junisen',
			'wadō kaichin',
			'mon',
			'皇朝十二銭',
			'和同開珎',
			'Nara',
			'Heian'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// First struck in 708; out of use by about 1000.
		validFrom: 708,
		validTo: 1000,
		kind: 'national'
	},
	{
		id: 'X-YER',
		name: 'Rasulid dirham',
		aliases: ['dirham', 'Rasulid', 'Yemen', 'Aden', 'Zabid', 'Taizz'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The state's years on the map.
		validFrom: 1236,
		validTo: 1458,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-CNS',
		name: 'Cowrie (Western Zhou)',
		aliases: [
			'cowrie',
			'cowries',
			'cowry',
			'shell money',
			'bei',
			'peng',
			'string',
			'貝',
			'贝',
			'朋',
			'Zhou'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// From the first year the Kang ding can have (King Cheng's reign) to the end of King Gong's, the
		// Qiu Wei he's. No price in cowries is known from the Shang or after (R-178).
		validFrom: -1041,
		validTo: -899,
		kind: 'national',
		unvalued: true
	},
	{
		id: 'X-THC',
		name: 'Cowrie (Siam)',
		aliases: [
			'cowrie',
			'cowries',
			'cowry',
			'shell money',
			'bia',
			'เบี้ย',
			'Sukhothai',
			'Ayutthaya',
			'Lan Na'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// In inscriptions of the 14th century, to the fall of Ayutthaya.
		validFrom: 1300,
		validTo: 1768,
		kind: 'national'
	},
	{
		id: 'X-MMA',
		name: 'Arakan tanka',
		aliases: ['tanka', 'tankah', 'Arakan', 'Mrauk U', 'Mrohaung', 'Rakhine'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// “From the late fifteenth or early sixteenth century right up to the Burmese conquest of 1784”.
		validFrom: 1500,
		validTo: 1784,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-YES',
		name: 'South Arabian silver unit (Saba and Qataban)',
		aliases: ['Saba', 'Sheba', 'Sabaean', 'Qataban', 'drachm', 'owl', 'Marib', 'Timna', 'Yemen'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Saba's from the “late 4th” century BCE; Qataban's to the end of its borders on the map.
		validFrom: -324,
		validTo: -66,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-TDT',
		name: 'Wadai cotton strip (tekaki)',
		aliases: [
			'tekaki',
			'tékâki',
			'toqqiya',
			'tokkiya',
			'ferda',
			'cotton',
			'cloth',
			'Ouaddaï',
			'Abéché'
		],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// The sultan Sabun, who gave El-Tounsy a load of them, died in 1811.
		validFrom: 1811,
		validTo: 1885,
		kind: 'national'
	},
	{
		id: 'X-KRC',
		name: 'Korean hemp cloth (bolt)',
		aliases: ['cloth', 'hemp', 'poye', 'pohwa', 'pil', 'Goguryeo', 'Baekje', 'Silla', 'Goryeo'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Taxes in cloth in Goguryeo (in or before the 240s), to the paper money planned in its place in 1391.
		validFrom: 244,
		validTo: 1391,
		kind: 'national'
	},
	{
		id: 'X-MMP',
		name: 'Pyu silver coin',
		aliases: ['Pyu', 'Funan', 'rising sun', 'srivatsa', 'Sri Ksetra', 'Halin', 'Oc Eo', 'Burma'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// “Appear to have begun circulating in the fifth century”; Nanzhao plundered the Pyu in 832.
		validFrom: 500,
		validTo: 832,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-YEH',
		name: 'Himyarite silver coin',
		aliases: ['Himyar', 'Raydan', 'Amdan Bayyin', 'quinarius', 'denarius', 'South Arabia', 'Yemen'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The Raydan series, “early first to late second century CE”.
		validFrom: 1,
		validTo: 199,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-NGK',
		name: 'Kanem and Bornu cotton strip (gabaga)',
		aliases: ['gabaga', 'gábagá', 'gabag', 'dandi', 'cotton', 'cloth', 'Kanem', 'Bornu', 'Borno'],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// Al-Umari's account, 1337–38, to the map's last borders of Bornu.
		validFrom: 1337,
		validTo: 1885,
		kind: 'national'
	},
	{
		id: 'X-XIS',
		name: 'Indo-Scythian tetradrachm',
		aliases: ['tetradrachm', 'drachm', 'Azes', 'Saka', 'Indo-Scythian', 'Gandhara', 'Taxila'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Azes I, about 58 BCE, to the debased coins of the kingdom's end, about 20 CE.
		validFrom: -57,
		validTo: 20,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Indo-Scythians'
	},
	{
		id: 'X-XWS',
		name: 'Western Satraps drachm',
		aliases: [
			'drachm',
			'karshapana',
			'kārṣāpaṇa',
			'Kshatrapa',
			'Western Kshatrapas',
			'Saka',
			'Nahapana',
			'Rudradaman',
			'Ujjain',
			'Gujarat',
			'Malwa'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Nahapana's coins to the Guptas' conquest.
		validFrom: 43,
		validTo: 409,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Western Satraps'
	},
	{
		id: 'X-XTT',
		name: 'Timurid tanga',
		aliases: [
			'tanga',
			'tanka',
			'shahrukhi',
			'Timur',
			'Tamerlane',
			'Shah Rukh',
			'Samarkand',
			'Herat'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Timur's reform of 1392–94 to the fall of Herat, 1507.
		validFrom: 1392,
		validTo: 1507,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XSH',
		name: 'Shaybanid and Janid tanga',
		aliases: [
			'tanga',
			'tanka',
			'tenga',
			'Bukhara',
			'Samarkand',
			'Balkh',
			'Tashkent',
			'Uzbek',
			'Abdullah Khan',
			'Ashtarkhanid',
			'Khanate of Bukhara'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Muhammad Shaybani's reform of 1507 to that of 1785, which began the emirate's tenga (X-UZB).
		validFrom: 1507,
		validTo: 1784,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XKH',
		name: 'Gold kahavanu',
		aliases: [
			'kahavanu',
			'kalanda',
			'massa',
			'Anuradhapura',
			'Anurādhapura',
			'Sri Lanka',
			'Ceylon'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// From the first inscriptions that give sums in it to the Chola conquest.
		validFrom: 853,
		validTo: 1017,
		kind: 'national',
		metal: 'XAU'
	},
	{
		id: 'X-XYU',
		name: 'Yuezhi tetradrachm',
		aliases: [
			'tetradrachm',
			'Heraus',
			'Heraios',
			'Eucratides',
			'Heliocles',
			'Yuezhi',
			'Bactria',
			'Kushan'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// From the taking of Bactria to the Kushan empire.
		validFrom: -126,
		validTo: 29,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-CNO',
		name: 'Ban liang',
		aliases: ['banliang', 'half ounce', '半兩', '半两', 'cash', 'qian', 'Qin', 'Han', 'Lü'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Qin’s first coins, in 336 BCE, to the wu zhu of 118 BCE (X-CNW).
		validFrom: -335,
		validTo: -118,
		kind: 'national'
	},
	{
		id: 'X-AFB',
		name: 'Bactrian drachm',
		aliases: [
			'drachm',
			'tetradrachm',
			'Bactria',
			'Greco-Bactrian',
			'Diodotus',
			'Euthydemus',
			'Demetrius',
			'Eucratides'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// From the kingdom’s first borders on the map to the Yuezhi conquest.
		validFrom: -246,
		validTo: -126,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-PKJ',
		name: 'Lahore jital',
		aliases: ['jital', 'Ghaznavid', 'Lahore', 'bull and horseman', 'billon'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// After Mahmud’s dirham, to the Ghurids’ conquest of Lahore.
		validFrom: 1031,
		validTo: 1186,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-INU',
		name: 'Deccan gadyāṇa',
		aliases: [
			'gadyana',
			'gadyāṇa',
			'honnu',
			'pagoda',
			'varaha',
			'Chalukya',
			'Hoysala',
			'Yadava',
			'Seuna',
			'Devagiri',
			'Kakatiya',
			'Warangal',
			'mada',
			'māḍa'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Jayasimha II’s coins to the last of the Hoysalas.
		validFrom: 1015,
		validTo: 1351,
		kind: 'national',
		metal: 'XAU'
	},
	{
		id: 'X-XIG',
		name: 'Indo-Greek drachm',
		aliases: ['drachm', 'tetradrachm', 'Indo-Greek', 'Menander', 'Apollodotus', 'Strato', 'Yavana'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// In the years the kingdom has borders on the map before the Indo-Scythians; its later coins were debased.
		validFrom: -125,
		validTo: -77,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-INZ',
		name: 'Krishnaraja rupaka',
		aliases: ['rupaka', 'rūpaka', 'Krishnaraja', 'Kṛṣṇarāja', 'Kalachuri', 'drachm', 'Chalukya'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Krishnaraja’s reign, about 550, to the grant that names his coin, 710–711.
		validFrom: 550,
		validTo: 711,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XRN',
		name: 'Roman and Byzantine nummus',
		aliases: ['nummus', 'nummi', 'AE4', 'third brass', 'Indo-Roman', 'Naimana', 'small bronze'],
		minorUnits: 2,
		issuers: ['X-ROM', 'X-BYZ'],
		region: 'europe',
		// The empire’s division, to the reign that gave up the small denominations (Constans II, from 641).
		validFrom: 395,
		validTo: 641,
		kind: 'national'
	},
	{
		id: 'X-UAC',
		name: 'Crimean akçe',
		aliases: ['akçe', 'akce', 'Kefevi akçe', 'Caffa', 'Kaffa', 'Giray', 'Crimean Khanate', 'Tatar'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// The khans’ first silver to the Russian annexation. The kuruş was the chief coin from 1774, but the
		// last khan still struck akçes (R-207).
		validFrom: 1441,
		validTo: 1783,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XMD',
		name: 'Masud Beg’s dirham',
		aliases: [
			'dirham',
			'Masʿud Beg',
			'Mas‘ud Beg',
			'Chagatai Khanate',
			'Otrar',
			'Bukhara',
			'Samarkand',
			'Almaliq'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The reform of 670 AH to Kebek's (X-XKB).
		validFrom: 1271,
		validTo: 1317,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XEK',
		name: 'Eastern Karakhanid dirham',
		aliases: [
			'dirham',
			'yarmaq',
			'Karakhanid',
			'Qarakhanid',
			'Kara-Khanid',
			'Kashgar',
			'Kashghar',
			'Yarkand',
			'Balasaghun'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The eastern khanate's own years on the map; valued only while Balasaghun's silvered coin is dated.
		validFrom: 1046,
		validTo: 1138,
		kind: 'national'
	},
	{
		id: 'X-INR',
		name: 'Kashmir dinnāra',
		aliases: [
			'dinnara',
			'dinnāra',
			'dinara',
			'hath',
			'hāth',
			'sasun',
			'pantshu',
			'Kashmir',
			'Kaśmīr',
			'Lohara',
			'Utpala',
			'Kashmir Sultanate',
			'Rajatarangini'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// From Avantivarman, whose dynasty struck the later coinage, to the Mughal conquest.
		validFrom: 855,
		validTo: 1586,
		kind: 'national'
	},
	{
		id: 'X-CNV',
		name: 'Spade coin (Zhou China)',
		aliases: [
			'spade',
			'spade money',
			'bu',
			'布',
			'布币',
			'布幣',
			'Zhou',
			'Zheng',
			'Jin',
			'Zhao',
			'Wei',
			'Han',
			'Spring and Autumn',
			'Warring States'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// R-175: from the latest date of Zheng’s mint at Guanzhuang (about 640–550 BCE) to Qin’s conquest of Wei.
		validFrom: -549,
		validTo: -224,
		kind: 'national',
		unvalued: true
	},
	{
		id: 'X-CND',
		name: 'Knife coin (Warring States)',
		aliases: ['knife', 'knife money', 'dao', '刀', '刀币', '刀幣', 'Qi', 'Yan', 'Warring States'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// R-175: from their wide circulation by 400 BCE (von Glahn) to Qin’s conquest of Qi.
		validFrom: -399,
		validTo: -220,
		kind: 'national',
		unvalued: true
	},
	{
		id: 'X-CNI',
		name: 'Qocho sealed cloth',
		aliases: [
			'qamdu',
			'quanpu',
			'official cloth',
			'cotton cloth',
			'官布',
			'Uyghur',
			'Uighur',
			'Qocho',
			'Gaochang',
			'Turfan'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// R-175: the years in which the map had this cloth as a note.
		validFrom: 1001,
		validTo: 1138,
		kind: 'other',
		unvalued: true
	},
	{
		id: 'X-XAN',
		name: 'Assyrian annaku (lead or tin)',
		aliases: ['annaku', 'lead', 'tin', 'mina', 'Assyria', 'Assur', 'Middle Assyrian'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// R-175: the period of Rosa’s study, from the mid-14th to the 11th century BCE.
		validFrom: -1349,
		validTo: -1049,
		kind: 'other',
		unvalued: true
	},
	{
		id: 'X-XAB',
		name: 'Assyrian mina of bronze',
		aliases: [
			'mina',
			'bronze mina',
			'siparru',
			'Assyria',
			'Neo-Assyrian Empire',
			'Nimrud',
			'Kalhu'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// R-175: the first and last contracts in bronze, 835 and 788 BCE.
		validFrom: -834,
		validTo: -787,
		kind: 'other',
		unvalued: true
	},
	{
		id: 'X-GBY',
		name: 'Northumbrian penny (styca)',
		aliases: ['styca', 'stycas', 'sceat', 'penny', 'Northumbria', 'York', 'Anglo-Saxon'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// R-175: after the early pennies the app values, to the last years Moore gives them.
		validFrom: 791,
		validTo: 878,
		kind: 'national',
		unvalued: true
	},
	{
		id: 'X-YED',
		name: 'Hadhramaut bronze coin',
		aliases: ['Hadhramaut', 'Hadramawt', 'Hadramaut', 'Shabwa', 'Sumhuram', 'Khor Rori', 'Yemen'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// R-175: from the first bronze “owls” to the end of the kingdom on the map.
		validFrom: -299,
		validTo: 305,
		kind: 'national',
		unvalued: true
	},
	{
		id: 'X-MYT',
		name: 'Malacca tin block',
		aliases: ['tin', 'tin block', 'Melaka', 'Malacca', 'Malaysia'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// R-175: to the first tin coins (X-MYC).
		validFrom: 1402,
		validTo: 1455,
		kind: 'other'
	},
	{
		id: 'X-XAS',
		name: 'Assyrian mina of copper',
		aliases: [
			'mina',
			'copper mina',
			'manû',
			'Assyria',
			'Neo-Assyrian Empire',
			'Nimrud',
			'Kalhu',
			'Nineveh',
			'Assur'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// A weight, not a coin: from the first contract paid in copper to the end of the empire.
		validFrom: -802,
		validTo: -608,
		kind: 'other'
	},
	{
		id: 'X-XBD',
		name: 'Bodo (head of large livestock)',
		aliases: [
			'bodo',
			'bod',
			'бод',
			'horse',
			'livestock',
			'Mongols',
			'Northern Yuan',
			'Tümed',
			'Khalkha'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The first price found to the last of the Tümed's own years.
		validFrom: 1571,
		validTo: 1699,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XSB',
		name: 'Sable skin (Siberia)',
		aliases: ['sable', 'fur', 'furs', 'pelt', 'yasak', 'соболь', 'пушнина', 'Sibir', 'Siberia'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The khanate's years on the map.
		validFrom: 1429,
		validTo: 1587,
		kind: 'other'
	},
	{
		id: 'X-XKS',
		name: 'Sheep (Kazakh steppe)',
		aliases: ['sheep', 'баран', 'овца', 'қой', 'Kazakh Khanate', 'Kazakh'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// As Tauke's laws, which count in sheep, were kept, to the end of the khanate.
		validFrom: 1700,
		validTo: 1847,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-KGK',
		name: 'Sheep (Kyrgyz)',
		aliases: ['sheep', 'баран', 'овца', 'кой', 'Kyrgyz', 'Issyk-Kul'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The two years in which travellers saw it used: Valikhanov in 1856 and Semenov in 1857 (R-180).
		validFrom: 1856,
		validTo: 1857,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XYP',
		name: 'Yarkand pul',
		aliases: [
			'pul',
			'普尔',
			'普爾',
			'tenge',
			'tengge',
			'腾格',
			'Yarkand',
			'Yarkent',
			'Tarim Basin',
			'Dzungar Khanate',
			'Moghulistan'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The first khan named on it to the Qing conquest.
		validFrom: 1635,
		validTo: 1756,
		kind: 'national'
	},
	{
		id: 'X-XZD',
		name: 'Dzungar cotton cloth',
		aliases: [
			'kitschik bojak',
			'zenden',
			'zendens',
			'sendin',
			'зендень',
			'mata',
			'cloth',
			'Dzungar Khanate',
			'Junggar',
			'Zunghar'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The first prices in it that were found, to the khanate's end; cloth was still counted in Qing treasuries after it.
		validFrom: 1723,
		validTo: 1756,
		kind: 'national'
	},
	{
		id: 'X-XDF',
		name: 'Darfur cotton cloth (toukkiyeh)',
		aliases: [
			'toukkiyeh',
			'toukkiyéh',
			'takiya',
			'cloth',
			'cotton strips',
			'Darfur',
			'Fur',
			'El Fasher'
		],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// Browne's visit to the last years of the sultanate on the map.
		validFrom: 1793,
		validTo: 1876,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XBR',
		name: 'Brass by weight (Aksum)',
		aliases: ['brass', 'orichalcum', 'aurichalcum', 'Aksum', 'Axum', 'Adulis', 'Periplus'],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// The century of the Periplus to Aksum's first coins (X-ETA).
		validFrom: 1,
		validTo: 269,
		kind: 'national'
	},
	{
		id: 'X-XCO',
		name: 'Dirham of Córdoba',
		aliases: [
			'dirham',
			'dírhem',
			'dirhem',
			'Córdoba',
			'Cordoba',
			'al-Andalus',
			'Umayyad',
			'Emirate of Córdoba',
			'Caliphate of Córdoba'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// The earliest of its coins on the list used, to the end of the caliphate. The taifas' dirhams after it
		// are the separate coinages of over 20 states, soon nearly all copper (Album 2011, p. 66; R-207).
		validFrom: 772,
		validTo: 1031,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XNB',
		name: 'Nabataean drachm',
		aliases: ['drachm', 'sela', 'Nabataeans', 'Nabataea', 'Petra', 'Aretas IV', 'Malichus II'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The first of the kings' silver to Rome's annexation.
		validFrom: -95,
		validTo: 105,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XMK',
		name: 'Macedonian stater',
		aliases: [
			'stater',
			'tetradrachm',
			'Archelaus',
			'Philip II',
			'Alexander I',
			'Pella',
			'Macedon',
			'Macedonia'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Alexander I's first coins to Alexander the Great's, on Athens's standard. Head has none before 480
		// BCE; others date the first between about 500 and 460 (R-207). 498 was only Alexander I's accession.
		validFrom: -479,
		validTo: -335,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-NVD',
		name: 'Novgorod denga',
		aliases: ['denga', 'dengi', 'деньга', 'новгородка', 'Novgorod Republic', 'Great Novgorod'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// The first coins of the republic's own to Moscow's taking of it.
		validFrom: 1420,
		validTo: 1478,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XGZ',
		name: 'Ganza of Pegu (viss)',
		aliases: [
			'ganza',
			'gansa',
			'ganse',
			'byza',
			'biza',
			'viss',
			'Pegu',
			'Bago',
			'Toungoo',
			'Burma'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Tomé Pires's account to Alexander Hamilton's book: seen as the money of Pegu by both.
		validFrom: 1512,
		validTo: 1727,
		kind: 'national'
	},
	{
		id: 'X-XKB',
		name: 'Chagatai dinar',
		aliases: ['dinar', 'dirham', 'kebeki', 'Kebek', 'Chagatai Khanate', 'Bukhara', 'Samarkand'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Kebek's second reign to Timur's taking of Transoxania.
		validFrom: 1318,
		validTo: 1370,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XBA',
		name: 'Mongol balish (of silver)',
		aliases: [
			'balish',
			'yastuq',
			'sukhe',
			'silver ingot',
			'sycee',
			'Mongol Empire',
			'Genghis Khan'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Chinggis Khan's payments before he took Turkestan to Wassaf's valuation of about 1312.
		validFrom: 1218,
		validTo: 1312,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XHF',
		name: 'Hafsid and Marinid dinar',
		aliases: [
			'Zayyanid',
			'Tlemcen',
			'dinar',
			'dobla',
			'Hafsid',
			'Marinid',
			'Tunis',
			'Fez',
			'Tlemcen',
			'Ifriqiya',
			'Maghreb'
		],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// The first Hafsid to strike in his own name, to the Ottomans' taking of Tunis.
		validFrom: 1229,
		validTo: 1574,
		kind: 'national',
		metal: 'XAU'
	},
	{
		id: 'X-XEE',
		name: 'Gold shilling (thrymsa)',
		aliases: ['thrymsa', 'shilling', 'scilling', 'Anglo-Saxon England', 'Kent', 'East Anglia'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// From Eadbald of Kent's coins to the end of gold striking, when the early penny takes over.
		validFrom: 620,
		validTo: 675,
		kind: 'national',
		metal: 'XAU'
	},
	{
		id: 'X-XSC',
		name: 'Early penny (sceat)',
		aliases: [
			'sceat',
			'sceatta',
			'early penny',
			'Anglo-Saxon England',
			'Kent',
			'East Anglia',
			'Northumbria',
			'Frisia',
			'Ribe'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// From the first silver after the gold shillings to the last at Ribe that the borders can show.
		validFrom: 675,
		validTo: 799,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-NOP',
		name: 'Norwegian penny',
		aliases: ['penning', 'penny', 'Harald Hardrada', 'Harald Hardråde', 'Norway', 'Trondheim'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Harald Hardrada's coinage to the end of Norway's own, 1387.
		validFrom: 1047,
		validTo: 1387,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-HUA',
		name: 'Hungarian denár (medieval)',
		aliases: ['denar', 'denár', 'denier', 'penny', 'Árpád', 'Stephen I', 'Hungary', 'Esztergom'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Stephen I's regular coinage to the gold florin.
		validFrom: 1020,
		validTo: 1325,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-DEO',
		name: 'German pfennig (medieval)',
		aliases: [
			'pfennig',
			'denar',
			'penny',
			'Otto-Adelheid-Pfennig',
			'Sachsenpfennig',
			'Holy Roman Empire',
			'Germany'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Otto I's empire to about when groschen took the pfennig's place in larger payments.
		validFrom: 962,
		validTo: 1400,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Regional pfennig'
	},
	{
		id: 'X-XMA',
		name: 'Javanese massa (of silver)',
		aliases: [
			'massa',
			'masa',
			'māṣa',
			'sandalwood flower',
			'Java',
			'Srivijaya',
			'Shailendra',
			'Sumatra'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		validFrom: 800,
		validTo: 1299,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Early Nusantara coins'
	}
];

interface Point {
	years: [Year, Year];
	/** Of fine metal in one. */
	grams: number;
	low?: number;
	high?: number;
	tier: Tier;
	source: string;
	how: string;
	cites: Citation[];
}
const CITES: { label: string; cite: Citation }[] = [];
/** Both read on the page images (R-175, 2027-01-01). */
const FEDOROV = (page: number, quote: string | string[]) =>
	read(
		`M. Fedorov, “On the money circulation in the Qarakhanid khaqanate”, Oriental Numismatic Society Newsletter 173 (2002), p. ${page}`,
		'https://www.orientalnumismaticsociety.org/archive/ONS_173.pdf',
		quote
	);
const FEDOROV_KASHGAR = (quote: string | string[]) =>
	read(
		'M. Fedorov, “Qarakhanid coins as a source for the history of Kashghar and Yarkend”, Oriental Numismatic Society Newsletter 171 (2002), p. 7',
		'https://www.orientalnumismaticsociety.org/archive/ONS_171.pdf',
		quote
	);
/** Read on the page images (R-175, 2027-01-02). */
const STEIN = (page: number, quote: string | string[]) =>
	read(
		`M. A. Stein, Kalhaṇa’s Rājataraṅgiṇī (1900), vol. II, Note H, p. ${page}`,
		`https://archive.org/details/dli.pahar.1528/page/n${page + 4}`,
		quote
	);
const RADNER_1999 = (page: number, quote: string | string[]) =>
	read(
		`K. Radner, “Money in the Neo-Assyrian Empire”, in Dercksen (ed.), Trade and Finance in Ancient Mesopotamia (1999), p. ${page}`,
		'https://epub.ub.uni-muenchen.de/25070/',
		quote
	);
const RADNER_2015 = (quote: string | string[]) =>
	read(
		'K. Radner, “A Neo-Assyrian Slave Sale Contract of 725 BC from the Peshdar Plain”, Zeitschrift für Assyriologie 105 (2015), p. 193',
		'https://epub.ub.uni-muenchen.de/26267/',
		quote
	);
const points = (id: string, list: Point[]): AncientAnchor[] =>
	list.map(({ years: [from, to], grams, low, high, how, cites, ...p }) => {
		for (const cite of cites) CITES.push({ label: `OLDER ${id} ${from}–${to}`, cite });
		return {
			...p,
			alone: true,
			value: TROY_OUNCE / grams,
			...(low && high ? { low: TROY_OUNCE / high, high: TROY_OUNCE / low } : {}),
			year: (from + to) / 2,
			span: (to - from) / 2,
			note: `${how} ${cites.map(citeText).join(' ')}`
		};
	});

// ── The Indo-Scythian tetradrachm ─────────────────────────────────────────────
const AZES: Point[] = [
	{
		years: [-50, -34],
		grams: 9.6,
		tier: 'D',
		source: 'azes-berlin',
		how: 'One tetradrachm of Azes: 9.60 g, counted as pure silver, as its fineness is not given (inference). Others weigh 8.5–9.9 g. Later ones held less silver, by an unknown amount, so later years have no value.',
		cites: [
			read(
				'Münzkabinett, Staatliche Museen zu Berlin, no. 144991 of museum-digital: a tetradrachm of Azes, 51–35 BCE',
				'https://smb.museum-digital.de/pdf/object/144991.pdf?lang=en',
				'Weight: 9.60 g'
			)
		]
	}
];

// ── The Western Satraps' drachm ───────────────────────────────────────────────
export const BUD = (quote: string | string[]) =>
	read(
		'Bud, G., “Evidence for Cultural Influence and Trade in the Coinage of the Western Kshatrapas”',
		'https://escholarship.org/content/qt4hf6h077/qt4hf6h077.pdf',
		quote
	);
const SATRAPS: Point[] = [
	{
		years: [43, 409],
		grams: 2.2 * 0.87,
		low: 2.2 * 0.8,
		high: 2.2 * 0.94,
		tier: 'D',
		source: 'western-satraps',
		how: '2.2 g at 80–94% silver: 1.9 g (derived), the middle of the two.',
		cites: [
			read(
				'National Museum of Finland, “Western Satraps’ ‘drachma’ from India”',
				'https://www.kansallismuseo.fi/en/digitaalinen-kokoelma/tutkijan-valinta/antiikin-rahoja/lantisten-satraappien-drakma-intiasta',
				'The coin is silver, 14 mm in diameter and 2,2 g in weight.'
			),
			BUD('The purity of silver remained reasonably constant')
		]
	}
];

// ── The Timurid tanga ─────────────────────────────────────────────────────────
export const TIMURID = (quote: string | string[]) =>
	read(
		'“Timurid Coinage and Money”, Ancient History Sites, after S. Album, “Coins and Coinage”, Encyclopædia Iranica',
		'https://www.ancient-history-sites.com/timurid/context/economy/coinage/',
		quote
	);
const tanga = (years: [Year, Year], grams: number, how: string, quote: string): Point => ({
	years,
	grams,
	tier: 'D',
	source: 'timurid-coinage',
	how: `${how}: about ${grams} g, counted as pure silver, as its fineness is not given (inference).`,
	cites: [TIMURID(quote)]
});
const TANGA: Point[] = [
	tanga([1392, 1405], 6.2, 'Timur’s own', 'about 6.2 grams'),
	tanga(
		[1406, 1423],
		5.65,
		'After Timur',
		'After his death in 1405, the tanga’s weight fell to about 5.65 grams.'
	),
	tanga(
		[1424, 1489],
		5.15,
		'Shah Rukh’s, of 1424',
		'Shah Rukh established the lighter shahrokhi tanga at roughly 5.15 grams.'
	),
	tanga(
		[1490, 1507],
		4.78,
		'Husayn Bayqara’s, of 1490',
		'Sultan Husayn Bayqara reduced the tanga again in 1490, to about 4.78 grams.'
	)
];

// ── The Shaybanid and Janid tanga ─────────────────────────────────────────────
export const DAVIDOVICH = (page: string, quote: string | string[]) =>
	read(
		`E. A. Davidovich, “Monetary Policy and Currency Circulation under the Shaybanid and the Janid Dynasties”, History of Civilizations of Central Asia, vol. V (UNESCO), p. ${page}`,
		'https://web.archive.org/web/20210514160337/https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_V%20silk%20road_monetary%20systems%20and%20prices.pdf',
		quote
	);
const MISQAL = DAVIDOVICH(
	'443',
	'The standard weight for the base denomination remained at 1 misqāl (4.8 g).'
);
const bukhara = (
	years: [Year, Year],
	[low, grams, high]: [number, number, number],
	how: string,
	...cites: Citation[]
): Point => ({
	years,
	grams,
	...(low < high && { low, high }),
	tier: 'D',
	source: 'davidovich-tanga',
	how,
	cites
});
const BUKHARAN: Point[] = [
	bukhara(
		[1507, 1510],
		[5.15, 5.15, 5.15],
		'Muhammad Shaybani’s after his reform: 5.15 g on average, counted as pure silver, as its fineness is not given (inference).',
		DAVIDOVICH('434', 'around 90 per cent weigh 5.1–5.2 g (average: 5.15 g)')
	),
	bukhara(
		[1511, 1539],
		[4.55, 4.7, 4.8],
		'Kuchkunji’s and his followers’: 4.8 g by the standard, and 4.7 to 4.55 g on average, counted as pure silver (inference).',
		DAVIDOVICH('438', 'the standard weight actually remained unchanged, at 1 misqāl (4.8 g)')
	),
	bukhara(
		[1583, 1598],
		[4.5, 4.5, 4.5],
		'Abdullah Khan II’s: 4.5 g on average, and pure silver at Bukhara.',
		DAVIDOVICH('439', 'minted in 991/1583 is equal to 4.5 g.'),
		DAVIDOVICH('440', 'reached the highest level of purity – 960 carats.')
	),
	bukhara(
		[1605, 1614],
		[4.32, 4.32, 4.32],
		'The first Janids’: 4.8 g by the standard at 90% silver, as deeds of 1608 and 1609 have it: 4.32 g (derived).',
		MISQAL
	),
	bukhara(
		[1615, 1655],
		[2.88, 3.36, 3.84],
		'Imam Quli’s and Nadr Muhammad’s: 4.8 g by the standard at 60–80% silver, as deeds of 1615–42 have it: about 3.36 g (derived).',
		MISQAL,
		DAVIDOVICH('444', 'their silver content was not less than 60 per cent.')
	),
	bukhara(
		[1680, 1698],
		[1.08, 1.14, 1.2],
		'Subhan Quli’s: 4.8 g by the standard at 22.5–25% silver, as deeds of 1680–95 have it: about 1.14 g (derived).',
		MISQAL,
		DAVIDOVICH(
			'444',
			'During the third stage, tangas were minted with 35–22.5 per cent silver content.'
		)
	),
	bukhara(
		[1753, 1758],
		[0.72, 0.95, 1.17],
		'Muhammad Rahim’s: 2.4–3.9 g at about 30% silver: about 0.95 g (derived).',
		DAVIDOVICH('446', 'had around 30 per cent silver content and 70 per cent copper content.')
	)
];

// ── The to-do list of the blank states (2026-12-28) ──────────────────────────
export const LISTED = {
	YESw: read(
		'CoinWeek, “Ancient Coinage of Yemen”',
		'https://coinweek.com/coinweek-ancient-coin-series-ancient-coinage-of-yemen/',
		'for centuries, South Arabian silver coins were based on a local unit of about 5.5 grams'
	),
	YESf: read(
		'Kirfel, Kockelmann and Yule, “Non-destructive chemical analysis of Old South Arabian coins”, Archaeometry 53 (2011), p. 947',
		'https://d-nb.info/1231947721/34',
		[
			'16 Old Style Athenian Imitations with 86.5%',
			'16 New Style Athenian Imitations with 99.7% silver'
		]
	),
	XAL: wiki('Attic weight', [
		'The Attic weight was based on a drachma of 4.31 grams',
		'Alexander the Great also minted on the Attic standard during his reign.'
	]),
	JPK: read(
		'Shoku Nihongi, book 5, 5th month of 711 (in Chinese)',
		'https://zh.wikisource.org/wiki/續日本紀/卷第五',
		'以穀六升當錢一文。令百姓交關各得其利'
	),
	JPKl: read(
		'Peng Xinwei (1994). A Monetary History of China (E. H. Kaplan, Trans.), Historical Table of Weights and Measures, p. xl',
		'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703',
		'1 liang (ounce) = 37.3 grams (Tang, Song, Yuan Dynasties)'
	),
	JPKs: read(
		'Shoku Nihongi, book 8, 1st month of 721 (in Chinese)',
		'https://zh.wikisource.org/wiki/續日本紀/卷第八',
		'以銀一兩當一百錢'
	),
	JPKt: read(
		'Shoku Nihongi, book 9, 2nd month of 722 (in Chinese)',
		'https://zh.wikisource.org/wiki/續日本紀/卷第九',
		'其用二百錢。當一兩銀'
	),
	JPKm: read(
		'Kushiki, Y. (2002). Nagaya-ōke no shōhi to ryūtsū keizai. Bulletin of the National Museum of Japanese History, 92, p. 27 (in Japanese)',
		'https://rekihaku.repo.nii.ac.jp/record/1020/files/kenkyuhokoku_092_02.pdf',
		'上記の功直と対比できる時点の米価'
	),
	JPKr: wiki(
		'Kocho Junisen',
		'By the middle of the 9th century, the value of a coin in rice had fallen to 1/150th of its value of the early 8th century.'
	),
	YER: read(
		'Album, S. (2011). Checklist of Islamic Coins, 3rd edition, p. 123',
		'https://www.stevealbum.com/pdfs/ChecklistOfIslamicCoins3rdEdition2011Free.pdf',
		'Rasulid coinage consists principally of silver dirhams to a standard of about 1.85g'
	),
	THC: read(
		'Kaempfer in 1690, in History of Ayutthaya, “Ayutthayan Currency”',
		'https://www.ayutthaya-history.com/Misc_Currency1.html',
		[
			'The Fueang was worth 1/8 of a Baht',
			'The Cowers differ very much in value; One may buy for a Phuang from 500 to 800.'
		]
	),
	THCv: read(
		'Van Vliet, J. (1910). Description of the Kingdom of Siam [1638], translated by L. F. van Ravenswaay. Journal of the Siam Society, 7(1), p. 96',
		'https://thesiamsociety.org/wp-content/uploads/2020/02/JSS_007_1b_Ravenswaay_VanVlietsDescriptionOfTheKingdomOfSiam-2.pdf',
		[
			'each tical 4 maas or 8 foeangs',
			'for the use of the common people, small shells are used, which come from Manilla and Borneo. 600 to 700 of these are worth one foeang'
		]
	),
	MMAw: read(
		'Robinson, M., “Four new coins of the Mrohaung Dynasty of Arakan”, Oriental Numismatic Society Newsletter 77 (1982)',
		'https://orientalnumismaticsociety.org/archive/ONS_077.pdf',
		'silver coins of around 10 gm. weight from the late fifteenth or early sixteenth century right up to the Burmese conquest of 1784'
	),
	MMAf: read(
		'Robinson, M., “The coinage of the Mrohaung dynasty of Arakan”, part 1, Oriental Numismatic Society Newsletter 81',
		'https://orientalnumismaticsociety.org/archive/ONS_081.pdf',
		'X-ray fluorescence analysis on the 8.52 gm. coin gave a reading of 94% silver'
	),
	TDT: doc('nachtigal-1889-3', ['auf dem Markte ausgeboten wurde, kaum mehr als 6 Teqäqi']),
	MMPf: read(
		'Harris and others, “Rising Sun/Srivatsa coins”, Antiquity (2025)',
		'https://www.cambridge.org/core/product/D230C1E8E1D8F71B8E4E5B7D31885C91/core-reader',
		'Chemical analyses reveal a typical silver purity for these coins of 80–90 per cent, in some cases as high as 99.7 per cent'
	),
	KRC: read(
		'高麗史, vol. 79, 食貨二, 貨幣 (1356)',
		'https://zh.wikisource.org/wiki/高麗史/卷七十九',
		'今銀一兩，其直八匹'
	),
	KRCb: read(
		'高麗史, vol. 79, 食貨二, 貨幣 (1356)',
		'https://zh.wikisource.org/wiki/高麗史/卷七十九',
		'一銀甁，其重一斤，其直布百餘匹'
	),
	MMP: read(
		'J. Guy (ed.), Lost Kingdoms: Hindu-Buddhist Sculpture of Early Southeast Asia (Metropolitan Museum of Art, 2014), pp. 88–89',
		'https://resources.metmuseum.org/resources/metpublications/pdf/Lost_Kingdoms_Hindu_Buddhist_Sculpture_of_Early_Southeast_Asia.pdf',
		'Pyu silver coins are remarkably consistent in weight, at about 9 grams'
	),
	YEHw: read(
		'CoinWeek, “Ancient Coinage of Yemen”',
		'https://coinweek.com/coinweek-ancient-coin-series-ancient-coinage-of-yemen/',
		'The most common Himyarite coins are small (two to three grams) silver pieces, often cup-shaped'
	),
	YEHf: read(
		'Kirfel, Kockelmann and Yule, “Non-destructive chemical analysis of Old South Arabian coins”, Archaeometry 53 (2011), p. 948',
		'https://d-nb.info/1231947721/34',
		'The mean silver content is lower than for the New Style Athenian Imitations (88.02% versus 99.7%)'
	),
	NGK: read(
		'Barth, Travels and Discoveries in North and Central Africa, vol. 2 (1857), pp. 310–312',
		'https://www.gutenberg.org/files/76317/76317-h/76317-h.htm',
		[
			'Eight cowries or kúngona are reckoned equal to one gábagá, and four gábagá, or two-and-thirty kúngona, to one rotl.',
			'the dollar would suddenly fall as low as to five-and-forty or fifty rotls'
		]
	),
	CNO: read(
		'Wakae Kenzō 若江賢三, 秦律における爵価と贖刑の制度 (Ehime University, 2014), p. 9, on the Yuelu Academy’s Qin slips, vol. 2',
		'https://ehime-u.repo.nii.ac.jp/record/2000381/files/AN10579404_2014_37-1.pdf',
		'１両が576銭であることが明らかとなった'
	),
	CNOh: read(
		'Wakae Kenzō 若江賢三, 秦律における爵価と贖刑の制度 (Ehime University, 2014), p. 2',
		'https://ehime-u.repo.nii.ac.jp/record/2000381/files/AN10579404_2014_37-1.pdf',
		'漢においては　１６両＝１斤＝１万銭　と制定されていたのである'
	),
	CNOs: read(
		'The Suan shu shu 算數書, problem 17, in HPM 通訊 3(11)',
		'https://hpmsociety.tw/wp-content/uploads/hpmletters/hpm3%2811%29.pdf',
		'金賈（價）兩三百一十五錢'
	),
	AFB: wiki('Euthydemus I', [
		"He produced significantly more coins than any of his successors and was the last Greco-Bactrian coinage to include gold denominations until the time of Eucratides I (ca. 170-145 BC). Euthydemus' gold and silver issues are all minted on the Attic weight standard with a tetradrachm of ca. 16.13 g and all have the same basic design. On the obverse, his face is depicted in profile, clean-shaven, with unruly hair, and a diadem"
	]),
	PKJ: read(
		'Ancient Indian coin collection, “Bull & Horseman Jitals” (2018)',
		'https://ancient-indian-coins.blogspot.com/2018/05/bull-horseman-jitals.html',
		'a 3.2 gram coin of about 18% silver'
	),
	PKJa: read(
		'S. Album, Checklist of Islamic Coins (3rd ed., 2011), p. 178',
		'https://www.stevealbum.com/pdfs/ChecklistOfIslamicCoins3rdEdition2011Free.pdf',
		'Jitals were struck in a copper alloy that usually contains a few percent of silver'
	),
	INUp: read(
		'S. R. Sarma, The Dravyaparīkṣā of Ṭhakkura Pherū (2021), v. 59, p. 62',
		'https://srsarma.in/pdf/mybooks/The_Dravyapariksa_of_Thakkura_Pheru.pdf',
		[
			'Of the Acchū / Āchū gold coins of Devagiri, Siṃghaṇī / Siṃghaṇa and Mahādevī contain ten and a quarter vannī gold',
			'Vāṇakara / Rāmabāṇa ten less by a quarter vannī gold'
		]
	),
	XIG: read(
		'CoinIndia, “Bactria: Apollodotus I”',
		'https://coinindia.com/galleries-apollodotus1.html',
		[
			'He pioneered the "Indian standard" coinage that became the normal standard among all subsequent Indo-Greek kings.',
			'a new weight standard of about 2.45 gm.'
		]
	),
	INZ: wiki('Kalachuris of Mahishmati', [
		"Krishnaraja's extant coins are all of silver, round in shape, and 29 grains in weight."
	]),
	XRN: wiki('Nummus', [
		'The term nummus is now usually applied solely to the 5th–7th century Byzantine issues. These were small, badly struck coins, weighing less than 1 gram, forming the lowest denomination of Byzantine coinage.',
		'They were valued officially at 1⁄7,200 of the gold solidus but more usually rated to 1⁄6,000 or 1⁄12,000.'
	]),
	INU: read(
		'Lakdiva, “Coins of Marathas”, on the Deccan’s gold before them',
		'https://lakdiva.net/nupam/maratha1.html',
		['Weight: 3.72 gms', 'Weight: 3.88 gm', 'Weight: 3.8 gm']
	),
	INUh: wiki('Hoysala Kingdom', [
		'King Vishnuvardhana\'s coins had the legends "victor at Nolambavadi"',
		'Their gold coin was called Honnu or Gadyana and weighed 62 grains of gold.'
	]),
	XKHc: read(
		'Lakdiva, “RajaRaja Chola – Kahavanu”',
		'https://coins.lakdiva.org.lk/medievalindian/rajaraja_chola_kahavanu_au.html',
		'The type found only in mainland with a crescent on top the four annulets on the right of obverse.'
	),
	XKH: read(
		'Lakdiva, “Kahavanu”',
		'https://coins.lakdiva.org.lk/medievalgold/kahavanu_omrs.html',
		'Gold purity between 18 Karat (75% Au) and 8 Karat (33% Au).'
	),
	XYU: read(
		'D. W. MacDowall, “Heraus”, Encyclopaedia Iranica',
		'https://www.iranicaonline.org/articles/heraus/',
		'tetradrachms and obols in relatively good silver (80 to 87 percent fine).'
	),
	XMD: read(
		'E. A. Davidovich and A. H. Dani, “Coinage and the monetary system”, History of Civilizations of Central Asia, vol. IV (UNESCO)',
		'https://www.yumpu.com/en/document/view/16564758/history-of-civilizations-of-central-asia-v-4-the-age-of-achievement-/395',
		'the standard of fineness (approximately 80% fine silver)'
	),
	XBD: read(
		'The Precious Summary (Columbia University Press, 2023), a note citing Serruys',
		'https://dokumen.pub/the-precious-summary-a-history-of-the-mongols-from-chinggis-khan-to-the-qing-dynasty-9780231556736.html',
		'purchased 1,370 horses for 10,545 taels of silver'
	),
	XKS: read(
		'A. Levshin, Описание киргиз-казачьих… орд и степей (1832), pp. 375–376 and 394–396',
		'https://vostlit.narod.ru/Texts/Dokumenty/M.Asien/XIX/1820-1840/Levschin/text18.htm',
		[
			'Овца служит ему для определения цены вещам вместо денег.',
			'по средней цене минувшего 1827 года, именно по 6 руб. 50 коп.'
		]
	),
	KGK: read(
		'Ch. Ch. Valikhanov, Записки о киргизах, “Мена и торговля”, on the Kyrgyz of Issyk-Kul in 1856',
		'https://silkadv.com/en/content/zapiski-o-kirgizah',
		[
			'В торговле баран принимается за 1 р. сер., барашек за 50 коп. сер.',
			'Баран же в Кашгаре стоит от 5 до 10 тенга *68, вообще средняя цена барану 8 тенег.',
			'6 тенга составляют наш целковый'
		]
	),
	KGKs: read(
		'P. P. Semenov-Tyan-Shansky, Путешествие в Тянь-Шань в 1856–1857 годах, July 1857',
		'https://ru.wikisource.org/wiki/Путешествие_в_Тянь-Шань_в_1856-1857_годах_(Семёнов-Тян-Шанский)',
		'Получен был очень характерный ответ на мое письмо от моего «тамыра» — верховного манапа сарыбагишей Умбет-Али. Он отвечал мне, что не соглашается ни на какую частную выкупную сделку со своим врагом Бурамбаем впредь до общего примирения обоих племён, в котором должны быть окончательно сведены счёты в том, кто перед кем останется в долгу. Основой таких счётов, по киргизскому обычному праву, служит прежде всего подсчёт потерь каждой стороны в баранах, рогатом скоте, лошадях, верблюдах и, наконец, людях — «чёрной» и «белой» кости. Все эти потери переводятся на число баранов, служивших в то время как бы монетной единицей при денежных расчётах.'
	),
	XYP: read(
		'Shaanxi Provincial Library, 清朝统一新疆后新疆铸造和流通的货币',
		'https://www.sxlib.org.cn/dfzy/sczl/wwgjp/qt_5799/201808/t20180806_929563.html',
		['初以五十普尔为一腾格', '以钱五十文合银一两']
	),
	XYPm: read(
		'J. A. Millward, Beyond the Pass: Economy, Ethnicity, and Empire in Qing Central Asia, 1759–1864 (Stanford, 1998), p. 66',
		'https://openlibrary.org/works/OL2715632W',
		'a tael of silver fetched a market price of 100–110 pul, as opposed to the 50:1 official rate'
	),
	XSB: read(
		'N. I. Kostomarov, Очерк торговли Московского государства в XVI и XVII столетиях (1857), on furs, after the Trade Book',
		'https://ru.wikisource.org/wiki/Очерк_торговли_Московского_государства_в_XVI_и_XVII_столетиях_(Костомаров)',
		'В конце XVI века в Холмогорах соболи, которые обходились в Перми по 10 р. за сорок, продавались по 25 р.'
	),
	XSBt: read(
		'The Nikon Chronicle on the embassy of 1555, in a study of Ivan IV and Siberia (DrevLit)',
		'https://drevlit.ru/docs/russia/XVI/1560-1580/Ivan_IV/1/text.php',
		'давати государю со всякого чёрного человека по соболю, да дороге государеву по белке с человека'
	),
	// Read on the page images (R-189); the scan's own text is too poor to check against.
	XZD: read(
		'J. P. Falk, Beyträge zur topographischen Kenntniss des Russischen Reichs, vol. 3 (St Petersburg, 1786), pp. 506–507',
		'https://archive.org/details/falkjpbeytragezurtopographischenkenntn54',
		[
			'Ein Stück oder Mata ist 8 Ellen lang ½ Elle breit. Es ward nicht nur in der Bucharey, sondern auch in der Urga oder dem Hoflager des Soongorischen Chans als Scheidemünze, das Stück ohngefähr einem Rußischen Grieven (10 Kop. 3 Gl. 4 Pf.) gleich, genutzet.'
		]
	),
	XZDm: read(
		'G. F. Müller, “Nachricht von der Handlung in Sibirien”, Sammlung Russischer Geschichte, vol. 3 (St Petersburg, 1758), pp. 599–601',
		'https://archive.org/details/mullergfsammlungrussischergeschichte42',
		[
			'In der Urga ist eben die Gewohnheit, wie zu Kiachta bey den Chinesern, im Schwange, daß in Ermangelung des gemünzten Geldes eine gewisse Waare zu Bestimmung der Preise für die übrigen Waaren angenommen wird. Diese Waare heisset Senden',
			'Nach Rußischem Gelde wird eine Mata auf 10 Copeken gerechnet.',
			'Einige aber sind feiner, als andere, und daher ist der Unterscheid des Preises in der Urga von 3 bis 5 Mat.'
		]
	),
	XZDb: read(
		'A. Burton, The Bukharans: A Dynastic, Diplomatic and Commercial History 1550–1702 (Richmond, 1997), p. 365, note 7',
		'https://openlibrary.org/works/OL2653386W',
		'the market value at Yamysh fair (100 as against 50 den’gi for dyumendi and 130 as against 80 den’gi for semendi)'
	),
	XZDq: read(
		'平定準噶爾方略, the Qing’s official history of the Dzungar campaigns, 續編 ch. 18, 1762',
		'https://zh.wikisource.org/wiki/平定準噶爾方略_(四庫全書本)/續編卷18',
		'葉爾羌布每疋二丈計値銀四錢一二分'
	),
	XZDu: read(
		'I. Unkovsky’s journal of his embassy to the Dzungar ruler, 1722–24, ed. N. I. Veselovsky (St Petersburg, 1887), pp. 73, 78 and 79, March 1723',
		'https://archive.org/details/1722-1724',
		[
			'за юфть кожъ по 36 зенденей и выбоекъ, за одного бобра по тому жъ, за выдру—по 31 зендени и выбоекъ.',
			'наши торговые и служилые покупали верблюда по 150 и по 160 зенденей.',
			'Еще мы наняли на три переѣзда 10 верблюдовъ, да 5 лошадей, а заплатили 75 зенденей.'
		]
	),
	XDF: read(
		'Mohammed ibn-Omar El-Tounsy, Voyage au Darfour (1845), ch. IX',
		'https://www.gutenberg.org/ebooks/79165',
		"Quatre toukkiyéh de chykéh valent un talari d'Espagne"
	),
	XBR: read(
		'Diocletian’s Edict on Maximum Prices, XV.63a and XXX.9, translated by A. Kropff',
		'https://kark.uib.no/antikk/dias/priceedict.pdf',
		['63a Brass 1 lb 100', '9 Refined silver of the first quality 1 lb 6.000']
	),
	XCO: read('Colección Tonegawa, note 5, from Miles 1950', 'https://feluses.ucm.es/tone_nota5', [
		'‘Abd al-Raḥman I, 0,990; Hišām I, 0,958; al-Ḥakam I, 0,958',
		'al-Ḥakam II, 0,778; Hišām II, 0,728, y Sulaymān, 0,730.',
		'2,72-2,69 g'
	]),
	XNB: read(
		'R. Barkay, “The Coinage of the Nabataean King Malichus II (40–70 AD)”, Israel Numismatic Journal 18, p. 111',
		'https://www.academia.edu/11133189/The_Coinage_of_the_Nabataean_King_Malichus_II_40_70_AD_',
		['the average is thus 3.58 gr.', 'The lowest silver content found in Malichus II coins was 47%']
	),
	XNBf: read(
		'Forum Ancient Coins, after Schmitt-Korte and Price',
		'https://www.forumancientcoins.com/catalog/roman-and-greek-coins.asp?vpar=976&pos=102&iop=10&sold=1',
		[
			'single bust on the reverse are about 75% silver',
			'two jugate busts on the reverse are about 50% silver'
		]
	),
	XMKa: read(
		'L. Laslett, The Making of Philip’s Macedonia (Oxford, 2020), p. 163',
		'https://ora.ox.ac.uk/objects/uuid:b07e4257-ccd4-4e82-9d11-0eb4e67824e2/files/dwh246s12d',
		'deliberately debased, containing, on average, 70-83% silver.'
	),
	XMKp: read(
		'L. Laslett, The Making of Philip’s Macedonia (Oxford, 2020), p. 188',
		'https://ora.ox.ac.uk/objects/uuid:b07e4257-ccd4-4e82-9d11-0eb4e67824e2/files/dwh246s12d',
		'silver tetradrachms (of 14.52g) minted on the weight standard of the Chalcidic League'
	),
	XMKs: read(
		'V. Kantarelou and others, Spectrochimica Acta Part B (2011)',
		'https://www.sciencedirect.com/science/article/abs/pii/S0584854711001686',
		'the compositional results showed a very high fineness (Ag > 97.5%)'
	)
};
/** A liang of the Han catty, 245 g (Peng Xinwei 1994, p. xl); no weight of Qin's own is taken. */
/** The Korean liang, taken as China's of the time, about 40 g; sixteen to the catty. */
const GORYEO_LIANG = 40;
const KRC_POINTS: Point[] = [
	{
		years: [1101, 1330],
		grams: (16 * GORYEO_LIANG) / 100,
		tier: 'E',
		source: 'goryeosa-money',
		how: 'One bolt of hemp cloth: “a hundred bolts and more” to the silver bottle of one catty, about 640 g, as officials remembered it in 1356: 6.4 g or less (derived; the liang is taken as 40 g, as in China). The rate of each year isn’t known.',
		cites: [LISTED.KRCb]
	},
	{
		years: [1331, 1391],
		grams: GORYEO_LIANG / 8,
		tier: 'D',
		source: 'goryeosa-money',
		how: 'One bolt of hemp cloth: eight to the liang of silver in 1356, by the officials who advised the king on money: 5 g (derived; the liang is taken as 40 g, as in China).',
		cites: [LISTED.KRC]
	}
];
const MMP_POINTS: Point[] = [
	{
		years: [500, 832],
		grams: 9 * 0.85,
		low: 9 * 0.8,
		high: 9 * 0.997,
		tier: 'D',
		source: 'met-lost-kingdoms',
		how: 'One coin: about 9 g, of which 80 to 90% is silver in most of those tested, taken as 85%: 7.65 g (derived).',
		cites: [LISTED.MMP, LISTED.MMPf]
	}
];
const YES_POINTS: Point[] = [
	{
		years: [-324, -149],
		grams: 5.5 * 0.865,
		tier: 'D',
		source: 'kirfel-himyar',
		how: 'One unit of about 5.5 g, with the 86.5% silver found on average in 16 copies of Athens’s old owls: 4.76 g (derived). The coins’ dates are approximate.',
		cites: [LISTED.YESw, LISTED.YESf]
	},
	{
		years: [-148, -66],
		grams: 5.5 * 0.997,
		tier: 'D',
		source: 'kirfel-himyar',
		how: 'One unit of about 5.5 g, with the 99.7% silver found on average in 16 copies of Athens’s new style of owl, the pattern of Qataban’s coins by then: 5.48 g (derived).',
		cites: [LISTED.YESw, LISTED.YESf]
	}
];
CITES.push({ label: 'OLDER X-TDT 1873', cite: LISTED.TDT });
const TEKAKI: AncientAnchor[] = [
	{
		alone: true,
		value: 6.25,
		low: 6,
		high: 10,
		tier: 'D',
		source: 'nachtigal-wadai',
		year: 1873,
		span: 1,
		note: `Fifty strips, a gift of the king’s, were worth about eight Maria Theresa thalers at Abéché in 1873: 6.25 to the thaler (derived; Nachtigal, p. 67). On the market it fetched hardly more than 6, and he also counts half a strip as a twentieth of a thaler, or 10. ${citeText(LISTED.TDT)}`
	}
];
const XAL_POINTS: Point[] = [
	{
		years: [-334, -291],
		grams: 4.31,
		tier: 'D',
		source: 'wiki-attic',
		how: 'The drachm of the Attic standard, on which Alexander struck: 4.31 g of silver, as the Athenian drachma. Each mint’s own weights are not given.',
		cites: [LISTED.XAL]
	}
];
/** The liang of the Tang, 37.3 g ("Tang, Song, Yuan Dynasties"), after which Japan's was made. */
const NARA_LIANG = 37.3;
const JPK_POINTS: Point[] = [
	{
		years: [721, 721],
		grams: NARA_LIANG / 100,
		tier: 'E',
		source: 'shoku-nihongi',
		how: 'One coin at a hundred to the liang of silver, set by the court in 721: 0.373 g (derived; the liang is taken as the Tang’s 37.3 g).',
		cites: [LISTED.JPKs, LISTED.JPKl]
	},
	{
		years: [722, 722],
		grams: NARA_LIANG / 200,
		tier: 'E',
		source: 'shoku-nihongi',
		how: 'One coin at two hundred to the liang of silver, for buying and selling, set by the court in 722: 0.187 g (derived; the liang is taken as the Tang’s 37.3 g).',
		cites: [LISTED.JPKt, LISTED.JPKl]
	}
];
const YER_POINTS: Point[] = [
	{
		years: [1236, 1458],
		grams: 1.85,
		tier: 'E',
		source: 'album-yemen',
		how: 'One dirham of about 1.85 g, taken as fine silver. No test of its silver was found, so the value is a ceiling.',
		cites: [LISTED.YER]
	}
];
const MMA_POINTS: Point[] = [
	{
		years: [1500, 1784],
		grams: 10 * 0.94,
		tier: 'D',
		source: 'robinson-arakan',
		how: 'One coin of about 10 g, with the 94% silver found in the one early coin tested that isn’t of base metal: 9.4 g (derived). Another early coin held only 13%.',
		cites: [LISTED.MMAw, LISTED.MMAf]
	}
];
/** 2 kg of rice, from six shō of grain in the husk: three of rice, at about 0.7 to 0.8 litres a shō. */
const NARA_RICE = 2 / 83.15;
for (const [label, cite] of [
	['X-JPK 711', LISTED.JPK],
	['X-JPK 729', LISTED.JPKm],
	['X-JPK 850', LISTED.JPKr],
	['X-THC 1638', LISTED.THCv],
	['X-THC 1690', LISTED.THC]
] as const)
	CITES.push({ label: `OLDER ${label}`, cite });
/** Cash to the tō (ten shō) of rice at Nara, the middle of each year's prices in Kushiki's table. */
const NARA_PRICES: [year: number, cash: number, about: string][] = [
	[729, 20, 'The price was a liang of silver to the koku, here at 200 coins to the liang.'],
	[751, 50, ''],
	[760, 45, 'Counted in the older coin: the new one of that year passed for ten.'],
	[762, 60, 'In the extra twelfth month it was 90.'],
	[
		772,
		65,
		'Of 771 and 772, in the newer coins, which had by then replaced the older at ten to one.'
	]
];
const KOCHOSEN: AncientAnchor[] = [
	...NARA_PRICES.map(([year, cash, about]): AncientAnchor => ({
		alone: true,
		hub: 'X-XRI',
		value: cash / ((NARA_RICE * 10) / 3),
		tier: 'D',
		source: 'kushiki-2002',
		year,
		span: 0,
		note: `Rice at Nara was about ${cash} coins to the tō of ten shō, from accounts of the time: ${Math.round(cash / ((NARA_RICE * 10) / 3))} to the hectolitre, at 2 kg of rice to three shō (derived). The size of the shō then is uncertain. ${about ? `${about} ` : ''}${citeText(LISTED.JPKm)}`
	})),
	{
		alone: true,
		hub: 'X-XRI',
		value: 1 / NARA_RICE,
		tier: 'E',
		source: 'shoku-nihongi',
		year: 711,
		span: 0,
		note: `Six shō of grain to the coin, set by the court in 711. In the husk, that is about three shō of rice, or 2 kg: about 42 coins to the hectolitre (derived). The size of the shō then is uncertain. ${citeText(LISTED.JPK)}`
	},
	{
		alone: true,
		hub: 'X-XRI',
		value: 150 / NARA_RICE,
		tier: 'E',
		source: 'shoku-nihongi',
		year: 850,
		span: 5,
		note: `A coin bought about 1/150 of the rice it had in the early 8th century, here reckoned from the court’s rate of 711: about 6,200 coins to the hectolitre (derived). ${citeText(LISTED.JPKr)} ${citeText(LISTED.JPK)}`
	}
];
const BIA: AncientAnchor[] = [
	{
		alone: true,
		value: 5200,
		low: 4800,
		high: 5600,
		tier: 'C',
		source: 'van-vliet-1638',
		year: 1638,
		span: 0,
		note: `600 to 700 cowries to the fuang, an eighth of a tical, in 1638: 4,800 to 5,600 to the tical, taken as 5,200 (derived). ${citeText(LISTED.THCv)}`
	},
	{
		alone: true,
		value: 5200,
		low: 4000,
		high: 6400,
		tier: 'D',
		source: 'kaempfer-siam',
		year: 1690,
		span: 0,
		note: `500 to 800 cowries to the fuang, an eighth of a tical, in 1690: 4,000 to 6,400 to the tical, taken as 5,200 (derived). ${citeText(LISTED.THC)}`
	}
];
const YEH_POINTS: Point[] = [
	{
		years: [1, 199],
		grams: 2.5 * 0.88,
		low: 2 * 0.8,
		high: 3 * 0.97,
		tier: 'E',
		source: 'kirfel-himyar',
		how: 'One coin of the common size, 2 to 3 g, with the 88% silver found on average in tested coins: 2.2 g (derived). Many were smaller, and the last held much less silver.',
		cites: [LISTED.YEHw, LISTED.YEHf]
	}
];
CITES.push({ label: 'OLDER X-NGK 1851', cite: LISTED.NGK });
/** The strip in 1823–24 (R-174): still a quarter of the rotl of account, which was ten to the dollar then. */
const DENHAM_STRIPS = [
	read(
		'Denham, D. and Clapperton, H. (1826). Narrative of Travels and Discoveries in Northern and Central Africa (2nd ed.), vol. 2. London: Murray, p. 157, read on the page image',
		'https://archive.org/details/narrativetravel01salagoog',
		'three, four, and five of these, according to their texture, go to a rottala'
	),
	read(
		'The same, p. 189 (Clapperton, December 1823), read on the page image',
		'https://archive.org/details/narrativetravel01salagoog',
		'eight or ten of which are equivalent to a Spanish dollar'
	)
];
for (const cite of DENHAM_STRIPS) CITES.push({ label: 'OLDER X-NGK 1823–24', cite });
const GABAGA: AncientAnchor[] = [
	{
		alone: true,
		hub: 'X-XSD',
		value: 40,
		low: 24,
		high: 50,
		tier: 'D',
		source: 'denham-1826',
		year: 1823.5,
		span: 0.5,
		note: `Three to five strips to the rotl of account, by their texture, and ten rotls to the dollar in Bornu in 1823–24, by Dixon Denham: 40 at the middle (derived). Hugh Clapperton, on the same journey, has eight or ten rotls to the Spanish dollar, so the range is 24 to 50. By 1851 the rotl had fallen to 45 to 100 to the dollar. ${DENHAM_STRIPS.map(citeText).join(' ')}`
	},
	{
		alone: true,
		value: 270,
		low: 180,
		high: 400,
		tier: 'D',
		source: 'barth-bornu',
		year: 1851,
		span: 1,
		note: `Four strips to the rotl of account, and 45 to 100 rotls to the Austrian dollar at Kukawa in 1851: 180 to 400 strips, taken as 270 (derived). ${citeText(LISTED.NGK)}`
	}
];

const LIANG = 245 / 16;
const CNO_POINTS: Point[] = [
	{
		years: [-220, -206],
		grams: LIANG / 576,
		tier: 'D',
		source: 'wakae-qin-gold',
		how: 'One ban liang in Qin’s laws, which put a liang of gold (15.3 g, by the Han weight) at 576 coins: 0.027 g of gold (derived). It is the state’s own rate, for fines and rewards; what markets paid isn’t known.',
		cites: [LISTED.CNO]
	},
	{
		years: [-205, -185],
		grams: 245 / 10_000,
		low: 245 / 10_000,
		high: LIANG / 315,
		tier: 'D',
		source: 'wakae-qin-gold',
		how: 'One ban liang in the early Han’s laws, to Empress Lü: a catty of gold (245 g) at 10,000 coins: 0.0245 g (derived). An exercise in arithmetic buried about 186 BCE has a liang at 315 coins, or 0.049 g. Coins of very different weights were in use.',
		cites: [LISTED.CNOh, LISTED.CNOs]
	}
];
const AFB_POINTS: Point[] = [
	{
		years: [-229, -199],
		grams: 16.13 / 4,
		tier: 'D',
		source: 'wiki-euthydemus',
		how: 'One drachm under Euthydemus I: a quarter of a tetradrachm of about 16.13 g, counted as pure silver, as its fineness isn’t known: 4.03 g (derived).',
		cites: [LISTED.AFB]
	}
];
const PKJ_POINTS: Point[] = [
	{
		years: [1031, 1048],
		grams: 3.2 * 0.18,
		low: 3.2 * 0.03,
		high: 3.2 * 0.18,
		tier: 'E',
		source: 'jitals-collector',
		how: 'One jital of the first Ghaznavids to strike them, Masud I and Mawdud: 3.2 g of about 18% silver: 0.58 g (derived), by a collector’s account that names no assay. A standard catalogue says that jitals usually hold only a few percent.',
		cites: [LISTED.PKJ, LISTED.PKJa]
	},
	{
		years: [1049, 1186],
		grams: 3.2 * 0.03,
		low: 3.2 * 0.01,
		high: 3.2 * 0.18,
		tier: 'E',
		source: 'album-checklist',
		how: 'One jital: 3.2 g with “a few percent of silver”, taken as 3%: 0.1 g (derived). The silver fell through the period and almost none was left at the end; the year of each step isn’t known.',
		cites: [LISTED.PKJa, LISTED.PKJ]
	}
];
/** Pherū’s fineness of Devagiri’s gold, in twelfths (vannī). */
const SINGHANA = 10.25 / 12;
const RAMABANA = 9.75 / 12;
const INU_POINTS: Point[] = [
	{
		years: [1015, 1199],
		grams: 3.8 * SINGHANA,
		low: 3.8 * RAMABANA,
		high: 3.88,
		tier: 'E',
		source: 'lakdiva-deccan',
		how: 'One gadyāṇa: coins of 3.72 g (Jayasimha II) and 3.88 g (Someshvara I), taken as 3.8 g, with the 85% gold of Devagiri’s coins of the next century: 3.25 g (derived). The fineness of these earlier coins isn’t known.',
		cites: [LISTED.INU, LISTED.INUp]
	},
	{
		years: [1200, 1271],
		grams: 3.8 * SINGHANA,
		low: 3.8 * (8 / 12),
		high: 4.02 * SINGHANA,
		tier: 'D',
		source: 'pheru-dravyapariksha',
		how: 'One gadyāṇa of the Yadavas Singhana and Mahadeva: gold of 10¼ parts in 12, or 85%, by a mint assayer’s manual of 1318, at the 3.8 g of a coin of their line: 3.25 g (derived). Other coins of Devagiri were of 8 parts in 12. The Hoysalas’ weighed 62 grains, or 4.02 g.',
		cites: [LISTED.INUp, LISTED.INU, LISTED.INUh]
	},
	{
		years: [1272, 1351],
		grams: 3.8 * RAMABANA,
		low: 3.8 * (8 / 12),
		high: 4.02 * SINGHANA,
		tier: 'E',
		source: 'pheru-dravyapariksha',
		how: 'One gadyāṇa: 3.8 g, as a coin of the Yadava Ramachandra, with the 9¾ parts in 12, or 81%, of the Rāmabāṇa coins, which its translator thinks may be his: 3.09 g (derived). Taken for the Hoysalas’ last coins too, whose fineness isn’t known.',
		cites: [LISTED.INUp, LISTED.INU, LISTED.INUh]
	}
];
/** A troy grain in grams. */
const GRAIN = 0.06479891;
const XIG_POINTS: Point[] = [
	{
		years: [-125, -77],
		grams: 2.45,
		tier: 'D',
		source: 'coinindia-indo-greek',
		how: 'One drachm of the “Indian standard” that the Indo-Greek kings kept from Apollodotus I: about 2.45 g, counted as pure silver, as few of these coins have been tested. Four made a tetradrachm.',
		cites: [LISTED.XIG]
	}
];
const INZ_POINTS: Point[] = [
	{
		years: [550, 711],
		grams: 29 * GRAIN,
		tier: 'E',
		source: 'wiki-kalachuri-rupaka',
		how: 'One rupaka: 29 grains, or 1.88 g, counted as pure silver, as the fineness isn’t known, so it may be too high. Worn coins, long after Krishnaraja, weighed less.',
		cites: [LISTED.INZ]
	}
];
CITES.push({ label: 'OLDER X-XRN 395–641', cite: LISTED.XRN });
const NUMMUS: AncientAnchor[] = [
	{
		alone: true,
		value: 7200,
		low: 6000,
		high: 12_000,
		tier: 'D',
		source: 'wiki-nummus',
		year: 518,
		span: 123,
		note: `The official rate of 7,200 nummi to a gold solidus; 6,000 or 12,000 were more usual. The rate moved with the state’s reforms, and what the coins bought in Sri Lanka isn’t known. ${citeText(LISTED.XRN)}`
	}
];
/** The Crimean akçe by the Ottoman one: how many of it went to one. */
const PAMUK = (page: number, quote: string | string[]) => book('pamuk-2000', page, quote);
const crimean = (
	[from, to]: [Year, Year],
	value: number,
	tier: Tier,
	how: string,
	cite: Citation
): AncientAnchor => {
	CITES.push({ label: `OLDER X-UAC ${from}–${to}`, cite });
	return {
		alone: true,
		value,
		tier,
		source: 'pamuk-2000',
		year: (from + to) / 2,
		span: (to - from) / 2,
		note: `${how} ${citeText(cite)}`
	};
};
const CRIMEA: AncientAnchor[] = [
	crimean(
		[1480, 1489],
		2,
		'D',
		'Two Crimean akçes, called Kefevi, to one Ottoman akçe, in court records from Bursa.',
		PAMUK(106, ['cite commercial transactions and debt in Kefevi', 'one Ottoman'])
	),
	crimean(
		[1540, 1549],
		2,
		'E',
		'Two Crimean akçes to one Ottoman akçe when the Ottoman state paid them out. It took them in at five to one, so in trade they may have been worth less.',
		PAMUK(106, ['exchange rate of two Kefevi', 'payments made to the Ottoman treasury'])
	),
	crimean(
		[1570, 1570],
		9.5,
		'D',
		'Nine or ten Crimean akçes to one Ottoman akçe (the table is read this way, as the text has up to eleven to one).',
		PAMUK(97, ['Exchange rates for Ottoman silver currencies', 'Crimean'])
	)
];
const XKH_POINTS: Point[] = [
	{
		years: [853, 1017],
		grams: 2.4,
		low: 1.47,
		high: 3.34,
		tier: 'D',
		source: 'lakdiva-kahavanu',
		how: 'One kahavanu: about 4.45 g, one kalanda, of 33–75% gold: 1.5–3.3 g, or about 2.4 g (derived). The first kind was the finest and the last the basest; when each was struck isn’t known. Two of the Chola king Rajaraja’s have 47–48%, or about 2 g.',
		cites: [LISTED.XKH, LISTED.XKHc]
	}
];
const XYU_POINTS: Point[] = [
	{
		years: [1, 29],
		grams: 12.9,
		low: 12,
		high: 13.9,
		tier: 'D',
		source: 'macdowall-heraus',
		how: 'One tetradrachm of Heraus: 15–16 g of 80–87% silver: 12–13.9 g (derived). The silver in the earlier copies of Greek coins, of about 16 g, isn’t known.',
		cites: [LISTED.XYU]
	}
];
const XMD_POINTS: Point[] = [
	{
		years: [1271, 1317],
		grams: 1.68,
		tier: 'D',
		source: 'davidovich-masud',
		how: 'One dirham by Masʿud Beg’s standard: 2.1 g of about 80% silver: 1.68 g (derived). Coins that were weighed have 1.9–2.2 g.',
		cites: [LISTED.XMD]
	}
];
/** The mithqal by which Fedorov counts the rate of about 1066, and the silver he reports, of a decreed 25%. */
const KARAKHANID_RATE = 4.464 / 47;
const XEK_POINTS: Point[] = [
	{
		years: [1062, 1068],
		grams: KARAKHANID_RATE,
		low: (KARAKHANID_RATE * 17.8) / 25,
		high: KARAKHANID_RATE,
		tier: 'E',
		source: 'fedorov-karakhanid',
		how: 'One dirham of the silvered kind struck at Balasaghun: 47 to a mithqal of 4.464 g of gold, by documents of Samarkand of about 1066: 0.095 g of gold (derived). The low figure is for coins with 17.8% silver in place of the 25% decreed (derived). Samarkand was in the western khanate, and the rate is taken for coins of the same kind in the eastern one (inference). Whether Kashgar struck them isn’t known. Its later coins look like the earlier ones of copper and lead, whose value isn’t known.',
		cites: [
			FEDOROV(5, [
				'Two vaqf-nāmas have survived written around 1066 in Samarqand in the name of Ṭafghāch Khān Ibrahīm.',
				'47 Mu’ayīdī dirhams were equal to one mithqāl of gold',
				'The canonical mithqāl was 4.464 g'
			]),
			FEDOROV(7, '26 Quz Ordū (Balāsāghūn) 460/1067-68.'),
			FEDOROV_KASHGAR([
				'started to mint there billon (silverplated) dirhems of Mu’ayīdī type.',
				'It is not clear whether dirhems of Mu’ayīdī type were minted after that in Eastern Turkestan as well.'
			])
		]
	}
];
/** A hundred dinnāras were four of the copper coins, each of so many grains; copper is worth 1/ratio of silver. */
const DINNARA = (coinGrains: number, ratio: number) => (4 * coinGrains * GRAIN) / ratio / 100;
/** Copper to silver in Delhi’s coins of 1318: 20 māṣas of copper a damma, 60 dammas a silver ṭaṃka of 12 māṣas. */
const COPPER_1318 = (20 * 60) / 12;
/** And in Akbar’s, as Stein takes it from Thomas: 40 dams of 323.5 grains to a rupee. */
const COPPER_AKBAR = 72.7;
/** Abu’l-Fazl's: a lakh of 100,000 was a thousand dams, 25 rupees of 11.40 g of silver. */
const DINNARA_RUPEE = 31.1034768 / 2.72801 / 4000;
const PHERU = (page: number, quote: string | string[]) =>
	read(
		`Ṭhakkura Pherū, Dravyaparīkṣā (1318), tr. Sarma (2021), p. ${page}`,
		'https://srsarma.in/pdf/mybooks/The_Dravyapariksa_of_Thakkura_Pheru.pdf',
		quote
	);
const INR_POINTS: Point[] = [
	{
		years: [855, 1343],
		grams: DINNARA(91, COPPER_1318),
		low: DINNARA(85, COPPER_1318),
		high: DINNARA(91, COPPER_AKBAR),
		tier: 'E',
		source: 'stein-dinnara',
		how: 'One dinnāra: a 25th part of a copper coin of 91 grains, with copper at 100 to one of silver: 0.0024 g of silver (derived). That ratio is of Delhi’s coins in 1318: 20 māṣas of copper to the damma, and 60 dammas to the silver ṭaṃka of 12 māṣas (derived). Stein’s, 72.7 to one, is of Akbar’s coins: 0.0032 g, the high figure. Delhi’s copper coins may have passed for more than their metal, and no ratio from Kashmir itself was found. A Kashmiri form of contract, undated, puts gold at 8,000 dinnāras the tola, which would make the dinnāra about five times as much; Stein takes that gold for debased.',
		cites: [
			STEIN(314, [
				'The vast majority of the coins range in weight from eighty-five to ninety-five grains each',
				'being ninety-one grains.'
			]),
			STEIN(
				315,
				'If we take the relative value of copper to silver as 72·7 to 1, as calculated by Mr. Thomas, and accordingly divide 364 by 72·7, we obtain the result of almost exactly 5 grains silver to 1 Hāth.'
			),
			STEIN(
				317,
				'The former quantity is represented as equivalent to 40,000 Dīnnāras and the latter accordingly as equal to 8000 Dīnnāras.'
			),
			PHERU(111, [
				'Square copper coins: Visuvā, Savāya Visuvā, Adhavā and Païkā weigh from one māṣa gradually increasing up to five māṣas.',
				'They were visuva (one-twentieth of a gani)',
				'paika (five visuvas or one-fourth of a gani)'
			]),
			PHERU(57, '60 drammas = 48 jaithalas = 1 silver Ṭaṃka')
		]
	},
	{
		years: [1344, 1586],
		grams: DINNARA_RUPEE,
		low: DINNARA(83, COPPER_1318),
		high: DINNARA(91, COPPER_AKBAR),
		tier: 'E',
		source: 'stein-dinnara',
		how: 'One dinnāra under the sultans, at Abu’l-Fazl’s rate for Kashmir of about 1595: a lakh of them was 1,000 dams, or 25 rupees, so 4,000 a rupee: 0.0029 g of silver (derived). The rate is carried back. The sultans’ copper coin of 83 grains gives 0.0022 g at Delhi’s ratio of 1318, the low figure. The coin was made lighter between 1472 and 1484, and perhaps before; the high figure is for the earlier one of 91 grains, at Akbar’s ratio.',
		cites: [
			STEIN(310, [
				'100 sāsnūs = 1 lakh, which, according to the imperial estimate, is equal to one thousand dāms.',
				'Forty dāms were in Akbar’s time equivalent to one rupee'
			]),
			STEIN(315, [
				'the copper coins of the Muhammadan kings of Kaśmīr with an average weight of 83 grains',
				'owing to the exhausted state of the treasury the old copper Pañcaviṁśatika was somewhat reduced [in weight].'
			])
		]
	}
];
/** R-175 (2027-01-02): money that was used, with no rate to other money found, and Malacca's tin. */
const GLAHN_STATES = book('von-glahn-1996', 25, [
	'Each of the seven major contending states of the Warring States period, as well as the nominally sovereign Zhou monarch, issued their own spade-shaped or knife-shaped currencies, often stamped with the name of the state.',
	'These currencies attained wide circulation by 400 B.C.'
]);
/** The first mint of China with a firm date, in the state of Zheng. */
const GUANZHUANG = read(
	'Zhao, H. et al. (2021). Radiocarbon-dating an early minting site: the emergence of standardised coinage in China. Antiquity 95 (383), pp. 1161–1178, abstract',
	'https://doi.org/10.15184/aqy.2021.94',
	'Systematic AMS radiocarbon-dating indicates that well-organised minting developed c. 640–550 BC, making Guanzhuang the world’s oldest-known, securely dated minting site.'
);
const GROENEVELDT = (page: number, quote: string | string[]) =>
	read(
		`Groeneveldt, W. P. (1880). Notes on the Malay Archipelago and Malacca, p. ${page}`,
		'https://archive.org/details/notes-on-the-malay-archipelago',
		quote
	);
/** A block of 24 taels of 37.3 g is a catty and a half, and three catties were a mace of silver, 3.73 g. */
const TIN_BLOCK = 3.73 / 2;
const MYT_POINTS: Point[] = [
	{
		years: [1402, 1455],
		grams: TIN_BLOCK,
		low: 1,
		high: TIN_BLOCK,
		tier: 'E',
		source: 'groeneveldt-tin',
		how: 'One of the larger blocks, a catty and eight taels of tin. A Chinese account of about a century later puts three catties of tin at about a mace of silver, so half a mace: 1.87 g (derived). The smaller block, a catty and four taels, would be 1.55 g. A Portuguese price of about 1515 makes tin worth about half as much: a calain of barely 33 ounces at 11 réis and 4 ceitis, so about 1 g for the block (derived).',
		cites: [
			GROENEVELDT(124, [
				'it is cast into small blocks weighing one catti eight taels or one catti four taels official weight',
				'In all their trading transactions they use these pieces of tin instead of money.'
			]),
			GROENEVELDT(
				126,
				'in trading they use tin as their currency; three caties of this metal are about equal to one mace of silver'
			)
		]
	}
];
/** A shekel, a 60th of a mina of about 500 g. */
const SHEKEL = 500 / 60;
const XAS_POINTS: Point[] = [
	{
		years: [-802, -608],
		grams: SHEKEL,
		low: SHEKEL / 3,
		high: SHEKEL * 2,
		tier: 'E',
		source: 'radner-copper',
		how: 'One mina of copper, about 500 g: one shekel of silver, 8.33 g (derived), the rate Radner takes “very roughly”. She rests it on barley in 698 BCE: one contract gives 2 sū for a mina of copper, another 2 sū for a shekel of silver. Other loans of about that year give 4 sū for the mina and 6 for the shekel, so the range is a third of a shekel to two (derived). What people were sold for agrees with it: 28 minas of copper for a woman in 725 BCE and 36 for another in 769, and 30 shekels of silver for a man in 668. The rate changed from year to year.',
		cites: [
			RADNER_2015([
				'the exchange rate between copper and silver varied substantially, reflecting local market conditions',
				'But very roughly, we may assume a basic ratio of 1 mina = 60 shekels of copper to 1 shekel of silver.',
				'28 minas of copper, corresponding to about 14 kilos of copper'
			]),
			read(
				'J. N. Postgate, The Governor’s Palace Archive (1973), p. 32, no. 4',
				'https://www.bisi.ac.uk/wp-content/uploads/publications/CTN2_book.pdf',
				'Ahua-(e)rība, slave of the chief steward, has given his daughter to the slave of Bēl-issīya in exchange for 36 minas of copper.'
			),
			read(
				'E. Jiménez, S. F. Adalı and K. Radner, “Four 7th-Century BCE Neo-Assyrian Slave Sale Records from Marqasi”, Altorientalische Forschungen 42 (2015), p. 163',
				'https://epub.ub.uni-muenchen.de/30957/',
				['from these men for 30 shekels of silver', '11 September 668 BCE']
			),
			RADNER_1999(157, [
				'1 mn. copper : 2 sū barley',
				'1 sql. (silver) : 2 sū barley',
				'[1 mn. copper] : 4 sū barley',
				'[1 sql. silver] : 6 sū barley'
			])
		]
	}
];
const XBD_POINTS: Point[] = [
	{
		years: [1571, 1571],
		grams: 287,
		tier: 'D',
		source: 'ming-horse-fair',
		how: 'One horse, a bodo by itself, at the Tümed’s fair with the Ming: 10,545 taels for 1,370, 7.7 each, at 37.3 g to the tael: 287 g of silver (derived). A cow, or five sheep, made a bodo too. The price was partly paid in goods.',
		cites: [LISTED.XBD]
	}
];
const XKS_POINTS: Point[] = [
	{
		years: [1827, 1827],
		grams: 31,
		tier: 'E',
		source: 'levshin-1832',
		how: 'One sheep: 6.50 roubles, taken as paper ones, of 4.83 g of silver that year: 31 g (derived). Which rouble is meant isn’t said (inference).',
		cites: [LISTED.XKS]
	}
];
/**
 * R-180. The silver rouble held 18 g. The bounds are a sheep's prices at Kashgar, 5 to 10 tenga at 6 to the
 * rouble, where traders took the sheep to sell. D and not E: the traveller names the rouble and the year.
 */
const KGK_POINTS: Point[] = [
	{
		years: [1856, 1857],
		grams: 18,
		low: 15,
		high: 30,
		tier: 'D',
		source: 'valikhanov-1856',
		how: 'One sheep: traders among the Kyrgyz of Issyk-Kul took it at 1 silver rouble in 1856, 18 g of silver (derived). At Kashgar a sheep fetched 5 to 10 tenga, 15–30 g, and 8 on average, 24 g (derived). The rate of 1856 is used for 1857 too.',
		cites: [
			LISTED.KGK,
			doc(
				'ruwiki-rublevik',
				'с 1764 года и до реформ Советской власти содержание серебра всегда (кроме короткого периода денежной реформы Павла I) оставалось на уровне 18 граммов'
			)
		]
	}
];
const XYP_POINTS: Point[] = [
	{
		years: [1700, 1756],
		// 37.3 g / 105, the middle of 100 to 110.
		grams: 0.355,
		tier: 'D',
		source: 'millward-pul',
		how: 'One pul: in 1760 a tael of silver, 37.3 g, fetched 100 to 110 pul on the market: 0.34 to 0.37 g, so 0.355 g (derived). The Qing had set 50 to the tael in 1759, because fifty made a tenge; that was twice what the market gave. The rate is from just after the khanate’s end, carried back. The khans of Yarkand’s own coins, before 1700, have no value.',
		cites: [LISTED.XYPm, LISTED.XYP]
	}
];
const XSB_POINTS: Point[] = [
	{
		// "The end of the 16th century", to the end of the khanate.
		years: [1580, 1587],
		grams: 16.3,
		low: 16.3,
		high: 40.8,
		tier: 'E',
		source: 'kostomarov-sable',
		how: 'One sable skin at Perm, the way into Siberia, at the end of the 16th century: 10 roubles for forty, so a quarter of a rouble of 65.28 g of silver: 16.3 g (derived). At Kholmogory by the White Sea it was 25 roubles, 40.8 g each. Fine skins cost many times more. No price inside the khanate is known.',
		cites: [LISTED.XSB]
	}
];
const XZD_POINTS: Point[] = [
	{
		years: [1723, 1756],
		// 10 kopecks of the ruble of 1718–63: 409.51 g / 14.4 * 70/96 / 10.
		grams: 2.07,
		tier: 'D',
		source: 'muller-cloth',
		how: 'One mata, the small zenden: reckoned at 10 kopecks at the khan’s camp, at 20.74 g of silver to the ruble: 2.07 g (derived). Müller, who was in Siberia from 1733 to 1743, gives the figure, and Falk’s, published later, is the same. It is one round figure for the whole span. At the camp, other cottons about as long were worth up to five mata, or 10.4 g (derived). In 1762, just after the conquest, Qing officials put a Yarkand cloth of that length at 0.41 to 0.42 tael, 15.5 g (derived), without saying of which sort. At the Lake Yamysh fair in Siberia in 1674, “double” zenden sold at 25 kopecks. If that is Müller’s larger zenden, worth two, it is 12½ kopecks for one, though the ruble then held about twice the silver. The prices of 1723 don’t say whether they are in the small zenden or the large, which was worth two.',
		cites: [LISTED.XZDm, LISTED.XZD, LISTED.XZDu, LISTED.XZDb, LISTED.XZDq]
	}
];
const XDF_POINTS: Point[] = [
	{
		years: [1803, 1811],
		grams: 6.06,
		tier: 'D',
		source: 'tounsy-darfour',
		how: 'One toukkiyeh of the chykeh kind: a quarter of a Spanish dollar, of 24.25 g of silver: 6.1 g (derived).',
		cites: [LISTED.XDF]
	}
];
const XBR_POINTS: Point[] = [
	{
		years: [1, 269],
		grams: 5.5,
		tier: 'E',
		source: 'edict-brass',
		how: 'One Roman pound, 327.45 g, at Rome’s prices of 301: 100 denarii for brass and 6,000 for silver, so a sixtieth of its weight: 5.5 g of silver (derived). No price at Adulis, nor the pieces’ weight, is known.',
		cites: [LISTED.XBR]
	}
];
const XCO_POINTS: Point[] = [
	{
		years: [772, 787],
		grams: 2.67,
		tier: 'D',
		source: 'miles-cordoba',
		how: 'One dirham of ʿAbd al-Rahman I: about 2.7 g at 99% (derived).',
		cites: [LISTED.XCO]
	},
	{
		years: [788, 886],
		grams: 2.59,
		tier: 'D',
		source: 'miles-cordoba',
		how: 'One dirham of the emirs from Hisham I to Muhammad I: about 2.7 g at 95.8% (derived). Others have it nearer 90%.',
		cites: [LISTED.XCO]
	},
	{
		years: [961, 975],
		grams: 2.1,
		tier: 'D',
		source: 'miles-cordoba',
		how: 'One dirham of al-Hakam II: about 2.7 g at 77.8% (derived). Single coins weigh 1.5–3.9 g.',
		cites: [LISTED.XCO]
	},
	{
		years: [976, 1013],
		grams: 1.97,
		tier: 'D',
		source: 'miles-cordoba',
		how: 'One dirham of Hisham II: about 2.7 g at 72.8% (derived), and of Sulayman at 73%.',
		cites: [LISTED.XCO]
	}
];
const XNB_POINTS: Point[] = [
	{
		years: [-8, 39],
		grams: 2.5,
		low: 2,
		high: 3,
		tier: 'D',
		source: 'barkay-malichus',
		how: 'One drachm of Aretas IV: 4.01 g on average, of about 75% silver with one bust on its back and 50% with two: 3.0 and 2.0 g (derived). When the kind changed isn’t given.',
		cites: [LISTED.XNB, LISTED.XNBf]
	},
	{
		years: [40, 70],
		grams: 1.7,
		tier: 'D',
		source: 'barkay-malichus',
		how: 'One drachm of Malichus II: 3.58 g on average, of 47% silver at the least: 1.7 g or more (derived).',
		cites: [LISTED.XNB]
	}
];
const XMK_POINTS: Point[] = [
	{
		years: [-412, -398],
		grams: 7.9,
		low: 7.2,
		high: 8.6,
		tier: 'D',
		source: 'laslett-macedonia',
		how: 'One stater of Archelaus: 10.34 g on average, of 70–83% silver: 7.2–8.6 g (derived).',
		cites: [LISTED.XMKa]
	},
	{
		years: [-355, -335],
		grams: 14.2,
		tier: 'D',
		source: 'laslett-macedonia',
		how: 'One tetradrachm of Philip II, the stater of his time: 14.52 g by the standard, over 97.5% silver: at least 14.2 g (derived).',
		cites: [LISTED.XMKp, LISTED.XMKs]
	}
];

// ── The Novgorod denga ────────────────────────────────────────────────────────
export const NOVGOROD = (quote: string | string[]) =>
	read(
		'N. Khan, chapter of “Денежные системы Древней Руси и Золотой Орды в конце XIII – первой половине XV вв.” (2015)',
		'https://nkhan.ru/glava-iz-monografii-denezhnyie-sistemyi-drevney-rusi-i-zolotoy-ordyi-v-kontse-xiii-pervoy-polovine-xv-vv-vzaimovliyanie-i-protivostoyanie/',
		quote
	);
const DENGA: Point[] = [
	{
		years: [1420, 1478],
		grams: 0.73,
		low: 0.6,
		high: 0.78,
		tier: 'D',
		source: 'khan-novgorod',
		how: 'One denga of the republic: 0.76 g by the standard of the first ones, 96% silver, as almost all that Sotnikova examined were: 0.73 g (derived). The range is from a type that weighs 0.63 g to the 0.81 g given for those after 1446, at the same 96% (inference).',
		cites: [
			NOVGOROD([
				'эти малоформатные монеты имели вес стопы 0,76 г.',
				'Практически все монеты, исследованные Сотниковой, имеют высокую пробу 960°'
			]),
			read(
				'Numista, N# 353827: a denga of the Novgorod Republic, 1420–1447',
				'https://en.numista.com/353827',
				'Weight 0.63 g'
			)
		]
	}
];

// ── The ganza of Pegu ─────────────────────────────────────────────────────────
export const PEGU = (quote: string | string[]) =>
	read(
		'Cesare Federici on Pegu in 1569, “Duties and Currency in Pegu”, SOAS Bulletin of Burma Research 2 (2), p. 140, as quoted at Burmese History',
		'https://slipperybannanapeel.blogspot.com/2006/02/federicis-most-quoted-passage-is-on.html',
		quote
	);
/** Pires on the money of Pegu, read on the page image (R-175). */
export const PEGU_1512 = (quote: string | string[]) =>
	read(
		'Pires, T. (1512–1515). The Suma Oriental, tr. A. Cortesão (Hakluyt Society, 1944), I, p. 99',
		'https://archive.org/details/McGillLibrary-136385-182/page/n222',
		quote
	);
const GANZA: Point[] = [
	{
		// Three tenths of a cruzado of 71¼ grãos at 23¾ carats, 3.512 g of gold
		years: [1512, 1515],
		grams: 0.3 * 3.512,
		tier: 'D',
		source: 'pires-suma',
		how: 'One viss of ganza of the best kind, a cast alloy of copper and tin, and sometimes of lead: ten calains of tin, at a hundred calains to three Portuguese cruzados, so three tenths of a cruzado of 3.512 g of fine gold: 1.05 g (derived). It had no gold in it. Other ganza was worth less.',
		cites: [
			PEGU_1512([
				'This is current throughout the country at ten calains, three arrates and five ounces to the viça',
				'at the rate of a hundred calains to three cruzados'
			])
		]
	},
	{
		// Half of 3.55 g, a Venetian's own ducat
		years: [1569, 1569],
		grams: 1.77,
		tier: 'D',
		source: 'federici-ganza',
		how: 'One viss of ganza, an alloy of copper and lead: about half a Venetian ducat of 3.55 g of gold (derived). It was Federici’s own ducat, by inference: he was a Venetian merchant. It had no gold in it. Ralph Fitch put it at half an English crown or somewhat less in 1586.',
		cites: [PEGU('commonly a Byza of a Ganza is worth (after our account) halfe a Ducket')]
	}
];

// ── The Chagatai dinar ────────────────────────────────────────────────────────
export const KEBEK = (quote: string | string[]) =>
	read(
		'Noble Numismatics, sale 51, lot 4343: a sixth of a dinar of Kebek, Bukhara, AH 724',
		'https://www.noble.com.au/auctions/lot/?id=35595',
		quote
	);
const CHAGATAI: Point[] = [
	{
		years: [1318, 1326],
		grams: 8,
		tier: 'D',
		source: 'noble-kebek',
		how: 'Kebek’s silver dinar, of six dirhams: about 8 g, counted as pure silver, as its fineness is not given (inference). One of 1325 in the Khalili Collections weighs 7.73 g.',
		cites: [
			KEBEK('the dinar Kebeki of about eight grams'),
			read(
				'Khalili Collections, Islamic Coins: a silver dinar of Kebek, Samarqand, 725 AH',
				'https://www.khalilicollections.org/?p=26369',
				'7.73g'
			)
		]
	}
];

// ── The balish ────────────────────────────────────────────────────────────────
export const CATHAY = (quote: string | string[]) =>
	read(
		'Yule, H., ed. (1866). Cathay and the Way Thither, vol. I. London: Hakluyt Society, p. 116',
		'https://dsr.nii.ac.jp/toyobunko/III-2-F-b-2/V-1/page/0390.html.en',
		quote
	);
/** The weight of a gold dinar. */
const MITHQAL = 4.25;
const BALISH: Point[] = [
	{
		years: [1218, 1312],
		grams: 500 * MITHQAL,
		low: 1900,
		high: 500 * MITHQAL,
		tier: 'D',
		source: 'yule-balish',
		how: '500 mithqals of silver, by the Persian historian Juvayni (died 1283), at 4.25 g: 2,125 g (derived). Ingots of the Yuan of 50 liang, which it is taken to be, weigh a little less, about 1.9–2 kg.',
		cites: [CATHAY('was a weight of five hundred mithkals')]
	}
];

// ── The Hafsids' and Marinids' dinar ─────────────────────────────────────────
const MAGHREB: Point[] = [
	{
		years: [1229, 1249],
		grams: 4.78,
		tier: 'D',
		source: 'hafsid-dinar',
		how: 'One double dinar of the Almohads’ standard, of Abu Zakariyya’ Yahya I: 4.78 g, counted as pure gold (inference).',
		cites: [
			read(
				'Wikimedia Commons, “Abu Zakariyya’ Yahya I – Hafsids AV Double Dinar” (Classical Numismatic Group)',
				'https://commons.wikimedia.org/wiki/File:Abu_Zakariyya%27_Yahya_I_-_Hafsids_AV_Double_Dinar_10000506.jpg',
				'AV Double Dinar (28mm, 4.78 g, 12h)'
			)
		]
	},
	{
		years: [1435, 1488],
		grams: 4.75,
		tier: 'D',
		source: 'hafsid-dinar',
		how: 'One dinar of Abu ‘Amr ‘Uthman: 4.75 g, counted as pure gold (inference).',
		cites: [
			read(
				'Münzkabinett, Staatliche Museen zu Berlin, no. 18253089, Hafsiden: Abu ’Amr Uthman',
				'https://smb.museum-digital.de/object/256927',
				'Gewicht: 4.75 g'
			)
		]
	}
];

// ── The Norwegian penny ───────────────────────────────────────────────────────
export const UMK = (quote: string | string[]) =>
	read(
		'University Museum of Cultural Heritage, Oslo, “Year 1055: Harald Hardråde establishes a national monetary system”',
		'https://www.dokpro.uio.no/umk_eng/tidsreise/1055.html',
		quote
	);
/** Op den Velde and Metcalf on the early pennies of both shores of the North Sea. */
const SCEATTAS = (pdf: number, quote: string | string[]) =>
	read(
		`Op den Velde, W., & Metcalf, D. M. (2003). The Monetary Economy of the Netherlands, c. 690 – c. 715. Jaarboek voor Munt- en Penningkunde, 90, p. ${pdf} of the PDF`,
		'https://jaarboekvoormuntenpenningkunde.nl/jaarboek/2003/2003a.pdf',
		quote
	);
const THRYMSA: Point[] = [
	{
		years: [620, 655],
		grams: 1.3 * 0.55,
		low: 1.3 * 0.4,
		high: 1.3 * 0.74,
		tier: 'D',
		source: 'coinweek-thrymsas',
		how: 'One gold shilling: about 1.3 g, at 55% gold, the middle of 40–70%: 0.72 g (derived). Eadbald’s first ones had 64–74%.',
		cites: [
			read(
				'CoinWeek, “Thrymsas”',
				'https://coinweek.com/thrymsas-the-tiny-gold-coins-that-launched-anglo-saxon-englands-money/',
				[
					'Over time, the average weight settled closer to 1.3 grams.',
					'The gold fineness varies from about 74% to 64%.'
				]
			),
			wiki('Thrymsa', 'Thrymsas originally contained between 40% and 70% gold')
		]
	},
	{
		years: [656, 675],
		grams: 1.3 * 0.2,
		low: 1.3 * 0.1,
		high: 1.3 * 0.35,
		tier: 'E',
		source: 'hutcheson-2009',
		how: 'One of the last gold shillings: about 1.3 g, at 20% gold, the usual share in two late types, which range from 10 to 30%: 0.26 g (derived). Coins of these years had less than 35%. The rest, mostly silver, isn’t counted.',
		cites: [
			read(
				'Hutcheson, A. R. J. (2009). The Origins of East Anglian Towns (PhD thesis, University of East Anglia), p. 97',
				'https://ueaeprints.uea.ac.uk/19100/1/ARJ_Hutcheson_Thesis.pdf',
				'More commonly, the proportion of gold is closer to 20%'
			),
			wiki('Thrymsa', 'contained less than 35% gold')
		]
	}
];
const SCEAT: Point[] = [
	{
		years: [675, 710],
		grams: 1.2 * 0.93,
		low: 1.05 * 0.9,
		high: 1.3 * 0.95,
		tier: 'D',
		source: 'sceattas-jmp',
		how: 'One early penny: about 1.2 g, at 93% silver, the middle of the 91–95% of the first East Anglian ones: 1.12 g (derived).',
		cites: [
			SCEATTAS(9, [
				'Most sceattas of the primary phase are of very pure silver, with traces of gold.',
				'silver coins of one denomination, weighing around 1.2 g'
			]),
			SCEATTAS(16, 'weight 1.20-1.25 g, 91-95% silver')
		]
	},
	{
		years: [711, 760],
		grams: 0.85 * 0.675,
		low: 0.7 * 0.07,
		high: 1.15 * 0.9,
		tier: 'E',
		source: 'sceattas-jmp',
		how: 'One early penny of East Anglia: 0.80–0.90 g at 60–75% silver, the middle stage of its fall: 0.57 g (derived). The first of these years had up to 1.15 g at 90%, the last as little as 0.70 g at 7%; the year of each step isn’t known.',
		cites: [
			SCEATTAS(16, [
				'Series R was struck over a long period and shows progressive vari­ation and deterioration of the design, and a decline of the weight and fineness of the metal.',
				'weight 0.80-0.90 g, 60-75% silver'
			])
		]
	}
];

const NORWAY: Point[] = [
	{
		years: [1047, 1047],
		grams: 0.9 * 0.9,
		tier: 'D',
		source: 'umk-norway',
		how: '0.90 g at about 90% silver: 0.81 g (derived), as Harald Hardrada’s first pennies were.',
		cites: [UMK('This coin was based on a weight of 0.90 grams')]
	},
	{
		years: [1066, 1066],
		grams: 0.9 * 0.3,
		tier: 'D',
		source: 'umk-norway',
		how: '0.90 g at a little over 30% silver: 0.27 g (derived), as his last were, or a little more.',
		cites: [UMK('to an average of only just above 30%')]
	}
];

// ── The Hungarian denár ───────────────────────────────────────────────────────
export const COINWEEK = (quote: string | string[]) =>
	read(
		'Markowitz, M., “Coins of Medieval Hungary: Part I”, CoinWeek',
		'https://coinweek.com/world-coins/coins-of-medieval-hungary-part-i/',
		quote
	);
const HUNGARY: Point[] = [
	{
		years: [1095, 1116],
		grams: 0.35,
		tier: 'D',
		source: 'coinweek-hungary',
		how: 'Coloman’s small pennies: about 0.35 g, counted as pure silver, as the fineness is not given (inference).',
		cites: [COINWEEK('small flans (10-12 mm, about 0.35 gram)')]
	}
];

// ── The German pfennig ────────────────────────────────────────────────────────
const GERMANY: Point[] = [
	{
		years: [983, 1050],
		grams: 1.375,
		low: 1.25,
		high: 1.5,
		tier: 'D',
		source: 'otto-adelheid',
		how: 'The Otto-Adelheid pfennig of Saxony, one of the commonest: 1.25–1.5 g, counted as pure silver, as the fineness is not given (inference). Other mints had their own.',
		cites: [wiki('Otto Adelheid Pfennig', 'the silver coins weighed around 1.5 to 1.25 g')]
	}
];

// ── The Javanese massa ────────────────────────────────────────────────────────
export const NUMISTA_MASA = (quote: string | string[]) =>
	read('Numista, “1 Masa”, no. 337267, after Wicks (1986)', 'https://en.numista.com/337267', quote);
const JAVA: Point[] = [
	{
		years: [800, 899],
		grams: 2.4,
		tier: 'D',
		source: 'nusantara-massa',
		how: 'The unit of weight, 2.4 g, counted as pure silver (inference). The coins soon held less, so later years have no value.',
		cites: [
			wiki('Early Nusantara coins', 'masa 2.4 grams'),
			read(
				'Fishman, a silver massa with a sandalwood flower (MA-Shops)',
				'https://www.ma-shops.com/fishman/item.php?id=45217',
				'the quality of the silver quickly deteriorated'
			)
		]
	}
];

export const OLDER_SERIES: AncientSeries[] = [
	{ id: 'X-XAL', hub: 'XAG', reach: 0, anchors: points('X-XAL', XAL_POINTS) },
	{
		id: 'X-JPK',
		hub: 'XAG',
		reach: 0,
		anchors: [...points('X-JPK', JPK_POINTS), ...KOCHOSEN]
	},
	{ id: 'X-YER', hub: 'XAG', reach: 0, anchors: points('X-YER', YER_POINTS) },
	{ id: 'X-THC', hub: 'X-THS', reach: 0, anchors: BIA },
	{ id: 'X-MMA', hub: 'XAG', reach: 0, anchors: points('X-MMA', MMA_POINTS) },
	{ id: 'X-YES', hub: 'XAG', reach: 0, anchors: points('X-YES', YES_POINTS) },
	{ id: 'X-TDT', hub: 'X-ATT', reach: 0, anchors: TEKAKI },
	{ id: 'X-KRC', hub: 'XAG', reach: 0, anchors: points('X-KRC', KRC_POINTS) },
	{ id: 'X-MMP', hub: 'XAG', reach: 0, anchors: points('X-MMP', MMP_POINTS) },
	{ id: 'X-YEH', hub: 'XAG', reach: 0, anchors: points('X-YEH', YEH_POINTS) },
	{ id: 'X-NGK', hub: 'X-ATT', reach: 0, anchors: GABAGA },
	{ id: 'X-XIS', hub: 'XAG', reach: 0, anchors: points('X-XIS', AZES) },
	{ id: 'X-XWS', hub: 'XAG', reach: 0, anchors: points('X-XWS', SATRAPS) },
	{ id: 'X-XTT', hub: 'XAG', reach: 0, anchors: points('X-XTT', TANGA) },
	{ id: 'X-XSH', hub: 'XAG', reach: 0, anchors: points('X-XSH', BUKHARAN) },
	{ id: 'X-XKH', hub: 'XAU', reach: 0, anchors: points('X-XKH', XKH_POINTS) },
	{ id: 'X-CNO', hub: 'XAU', reach: 0, anchors: points('X-CNO', CNO_POINTS) },
	{ id: 'X-AFB', hub: 'XAG', reach: 0, anchors: points('X-AFB', AFB_POINTS) },
	{ id: 'X-PKJ', hub: 'XAG', reach: 0, anchors: points('X-PKJ', PKJ_POINTS) },
	{ id: 'X-INU', hub: 'XAU', reach: 0, anchors: points('X-INU', INU_POINTS) },
	{ id: 'X-XIG', hub: 'XAG', reach: 0, anchors: points('X-XIG', XIG_POINTS) },
	{ id: 'X-INZ', hub: 'XAG', reach: 0, anchors: points('X-INZ', INZ_POINTS) },
	{ id: 'X-XRN', hub: 'X-XRS', reach: 0, anchors: NUMMUS },
	{ id: 'X-UAC', hub: 'X-OTA', reach: 0, anchors: CRIMEA },
	{ id: 'X-XYU', hub: 'XAG', reach: 0, anchors: points('X-XYU', XYU_POINTS) },
	{ id: 'X-XMD', hub: 'XAG', reach: 0, anchors: points('X-XMD', XMD_POINTS) },
	{ id: 'X-XEK', hub: 'XAU', reach: 0, anchors: points('X-XEK', XEK_POINTS) },
	{ id: 'X-INR', hub: 'XAG', reach: 0, anchors: points('X-INR', INR_POINTS) },
	{ id: 'X-MYT', hub: 'XAG', reach: 0, anchors: points('X-MYT', MYT_POINTS) },
	{ id: 'X-XAS', hub: 'XAG', reach: 0, anchors: points('X-XAS', XAS_POINTS) },
	{ id: 'X-XBD', hub: 'XAG', reach: 0, anchors: points('X-XBD', XBD_POINTS) },
	{ id: 'X-XSB', hub: 'XAG', reach: 0, anchors: points('X-XSB', XSB_POINTS) },
	{ id: 'X-XKS', hub: 'XAG', reach: 0, anchors: points('X-XKS', XKS_POINTS) },
	{ id: 'X-KGK', hub: 'XAG', reach: 0, anchors: points('X-KGK', KGK_POINTS) },
	{ id: 'X-XYP', hub: 'XAG', reach: 0, anchors: points('X-XYP', XYP_POINTS) },
	{ id: 'X-XZD', hub: 'XAG', reach: 0, anchors: points('X-XZD', XZD_POINTS) },
	{ id: 'X-XDF', hub: 'XAG', reach: 0, anchors: points('X-XDF', XDF_POINTS) },
	{ id: 'X-XBR', hub: 'XAG', reach: 0, anchors: points('X-XBR', XBR_POINTS) },
	{ id: 'X-XCO', hub: 'XAG', reach: 0, anchors: points('X-XCO', XCO_POINTS) },
	{ id: 'X-XNB', hub: 'XAG', reach: 0, anchors: points('X-XNB', XNB_POINTS) },
	{ id: 'X-XMK', hub: 'XAG', reach: 0, anchors: points('X-XMK', XMK_POINTS) },
	{ id: 'X-NVD', hub: 'XAG', reach: 0, anchors: points('X-NVD', DENGA) },
	{ id: 'X-XGZ', hub: 'XAU', reach: 0, anchors: points('X-XGZ', GANZA) },
	{ id: 'X-XKB', hub: 'XAG', reach: 0, anchors: points('X-XKB', CHAGATAI) },
	{ id: 'X-XBA', hub: 'XAG', reach: 0, anchors: points('X-XBA', BALISH) },
	{ id: 'X-XHF', hub: 'XAU', reach: 0, anchors: points('X-XHF', MAGHREB) },
	{ id: 'X-XEE', hub: 'XAU', reach: 0, anchors: points('X-XEE', THRYMSA) },
	{ id: 'X-XSC', hub: 'XAG', reach: 0, anchors: points('X-XSC', SCEAT) },
	{ id: 'X-NOP', hub: 'XAG', reach: 0, anchors: points('X-NOP', NORWAY) },
	{ id: 'X-HUA', hub: 'XAG', reach: 0, anchors: points('X-HUA', HUNGARY) },
	{ id: 'X-DEO', hub: 'XAG', reach: 0, anchors: points('X-DEO', GERMANY) },
	{ id: 'X-XMA', hub: 'XAG', reach: 0, anchors: points('X-XMA', JAVA) }
];
export const OLDER_CITES = CITES;

/** What the sources say of each, for its details (histories.ts). */
/** Biran on the Chagatai khanate's money, read on the page image. */
const biran = (quote: string | string[]) =>
	read(
		'Biran, M. (2008). Culture and Cross-Cultural Contacts in the Chaghadaid Realm (1220–1370). Chronica (University of Szeged), 7–8, p. 35',
		'https://acta.bibl.u-szeged.hu/37430/1/chronica_007_008.pdf',
		quote
	);

/** Rapson's catalogue of the Western Satraps' coins, read on the page images. */
const RAPSON = (page: string, leaf: string, quote: string[]) =>
	read(
		`Rapson, E. J. (1908). Catalogue of the Coins of the Andhra Dynasty, the Western Kṣatrapas… London: British Museum, ${page}`,
		`https://archive.org/details/catalogueofcoins00brit/page/${leaf}`,
		quote
	);

export const OLDER_HISTORIES: [id: string, ...excerpts: Citation[]][] = [
	[
		'X-XAL',
		wiki('Tetradrachm', [
			'The conquests of Alexander the Great also marked a profound shift in ancient financial markets. The vast treasures captured from the Achaemenid Empire allowed the minting of enough tetradrachms to pay the massive Macedonian army.',
			'The obverse depicted the head of the young Heracles in a lion skin, from whom the Argead dynasty claimed descent'
		]),
		wiki(
			'Attic weight',
			"Alexander the Great also minted on the Attic standard during his reign. The Macedonian Empire's adoption of the Attic weight reinforced its status as the standard weight for trade throughout the eastern Mediterranean. In the Hellenistic period, most kingdoms minted on the standard and the majority of the local weight standards that had existed in earlier times went out of use."
		)
	],
	[
		'X-JPK',
		wiki('Kocho Junisen', [
			"It was first minted in 708 CE on order of Empress Genmei, Japan's 43rd Imperial ruler.",
			'The Kōchōsen Japanese system of coinage became strongly debased, with its metallic content and value decreasing.',
			'By the end of the 10th century, compounded with weaknesses in the political system, this led to the abandonment of the national currency, with the return to rice as a currency medium.'
		]),
		read(
			'Munro, N. G. (1904). Coins of Japan. Yokohama, pp. 36–38 and 46 (read in the scan’s text)',
			'https://archive.org/details/coinsofjapan00munr_1',
			[
				'In the 4th year of Wado, the price of rice, or its ratio to copper, was fixed by government edict. Six “sho” or sixty “go” of rice could then be had for one cash or sen',
				'an order appeared offering various grades of official rank to those who had amassed certain amounts of cash, the lowest being five thousand mon, a comfortable fortune in those days. Severe penalties were imposed upon those who borrowed money for this purpose.',
				'This latter object was also furthered by an edict in the 5th year, ordering travellers to use sen instead of commodities to defray the cost of travelling',
				'In the eighth month of the 3rd year of Hoki, A.D. 772, it was further decreed that the value of all old and new coins would henceforth be the same, as it was found that the people kept the old ones and used only those recently made.'
			]
		)
	],
	[
		'X-YER',
		read(
			'Album, S. (2011). Checklist of Islamic Coins, 3rd edition, p. 123',
			'https://www.stevealbum.com/pdfs/ChecklistOfIslamicCoins3rdEdition2011Free.pdf',
			[
				'The Rasulids normally operated 4 or 5 mints simultaneously.',
				'Silver coins are usually reasonably well struck, though because they were very thin, the designs are often mushy.',
				'All Rasulid dirhams can be classified into types based on the geometric frame surrounding the central fields on both obverse and reverse.'
			]
		),
		read(
			'Al-Khazraji (d. 1410), The Pearl-Strings; a History of the Resúliyy Dynasty of Yemen, trans. J. W. Redhouse (1907), vol. II, p. 52',
			'https://archive.org/details/pearlstringsahi01browgoog',
			[
				'in this year the new silver coin, the Riyáhiyy dirhem, was issued, the Sultan commanding that in all the revenue receipts no other than this new dirhem should be accepted from either the peasantry or the merchants. The peasantry suffered loss through this.',
				'A part of them took to flight, while a few had the fortitude to remain.'
			]
		),
		wiki(
			'Rasulid dynasty',
			"The Rasulid state nurtured Yemen's commercial links with India and the Far East. They profited greatly by the Red Sea transit trade via Aden and Zabid."
		)
	],
	[
		'X-CNS',
		read(
			'The Book of Poetry, minor odes, “Ts‘ing-ts‘ing chay ngo” (trans. J. Legge, The She King, 1876, London: Trübner, p. 209), an ode of the Zhou period; each “set” is a peng, a string of cowries',
			'https://archive.org/details/india.history.resource.78208',
			[
				'The aster on that lofty height In beauteous state luxuriant grows. An hundred sets of cowries bright Our noble lord on us bestows.'
			]
		),
		read(
			'Theobald, U., “Currencies” of the Zhou period, ChinaKnowledge (2019)',
			'https://web.archive.org/web/20240226014027/http://www.chinaknowledge.de/History/Zhou/zhou-econ-currency.html',
			'reports prices of "royal audience jades" (jinzhang 堇章) of 80 and of 20 peng'
		),
		read(
			'Li, Y. (2003). On the Function of Cowries in Shang and Western Zhou China. Journal of East Asian Archaeology 5, pp. 1–26, abstract (read through OpenAlex)',
			'https://doi.org/10.1163/156852303776172999',
			'The paper suggests that, on present evidence, cowries began to assume the role of a standard of value only during the Middle Western Zhou period. The main function of cowries in the Shang and Western Zhou periods is more likely to have been ornamental, funerary, or ritual.'
		)
	],
	[
		'X-THC',
		read(
			'Vickery, M. (1995). Piltdown 3: Further Discussion of the Ram Khamhaeng Inscription. Journal of the Siam Society 83, p. 117',
			'https://thesiamsociety.org/wp-content/uploads/1995/03/JSS_083_0j_Vickery_Piltdown3RamKhamhaengInscription.pdf',
			'contain many references to cowries, from which it is certain that cowries were not just ornamental, but were a currency used for purchase and sale, as well as serving as a store of wealth'
		),
		read(
			'La Loubère, S. de (1693). A New Historical Relation of the Kingdom of Siam. London, part II, p. 73',
			'https://archive.org/details/bub_gb_RvpBAQAAMAAJ',
			[
				'The base Coin at Siam is no other than those little Shells I have already mentioned',
				'The Europeans which are at Siam do call them Coris, and the Siameses Bia.',
				'It breaks much in the use; and as there is less of it, it is more worth in respect to the Silver Money; as likewise it lowers its price when there arrives any considerable cargo by any Ship: for it is a kind of Merchandise.'
			]
		),
		read(
			'History of Ayutthaya, “Ayutthayan Currency”',
			'https://www.ayutthaya-history.com/Misc_Currency1.html',
			[
				'Next to coins which were merely used by the traders, common people widely used cowry shells as currency to buy daily commodities.',
				'With 5 to 20 of these shells, or even with less, the people may buy on the market sufficient supplies for one day'
			]
		),
		read(
			'Le May, R. S. (1924). The Coinage of Siam: The Coins of the Bangkok Dynasty, 1782–1924. Journal of the Siam Society, p. 194',
			'https://thesiamsociety.org/knowledge-hub/uploads/research/457/665b3eb232e03.pdf',
			'After the fall of the Ayuthia Dynasty the value of ‘Bia’ rose to 200 to the Fuang on account of the troublous times, but later on it fell again and fluctuated between 800 and 1,300, according to the quantity available in the market.'
		)
	],
	[
		'X-MMA',
		read(
			'Robinson, M. (December 1982). The coinage of the Mrohaung Dynasty of Arakan: 1430–1635 AD, Part 1. Oriental Numismatic Society Newsletter 81',
			'https://esnible.github.io/jons/ONS_081.html',
			[
				'During troubled times around 1404, king Narameikla of Arakan was driven from his country and took refuge in Bengal. The Bengal Sultan helped Narameikla to get back the Arakanese throne in 1430 when he founded the new city of Mrohaung, sometimes known at Mrauk-U.',
				'Possibly out of deference to Bengal the Arakanese rulers gave themselves a Moslem title in addition to the Arakanese',
				'This may also have been continued for the benefit of the large Moslem population of Chittagong'
			]
		),
		read(
			'Robinson, M., “Four new coins of the Mrohaung Dynasty of Arakan”, Oriental Numismatic Society Newsletter 77 (1982)',
			'https://orientalnumismaticsociety.org/archive/ONS_077.pdf',
			'He reports that after the coronation Thirithudhamma returned to the state apartments and with his queen threw down specially minted coins for the people assembled'
		),
		wiki('Kingdom of Mrauk U', [
			'Inscribed on the coins are the title of the ruling king and his year of coronation; coins before 1638 had Rakhine inscriptions on one side and Persian and Nagari inscriptions on the other.',
			'The inclusion of the foreign inscriptions was meant for the easy acceptance by the neighbouring countries and the Arab traders.'
		])
	],
	[
		'X-YES',
		read(
			'CoinWeek, “Ancient Coinage of Yemen”',
			'https://coinweek.com/coinweek-ancient-coin-series-ancient-coinage-of-yemen/',
			[
				'THE ROMANS CALLED IT Arabia Felix (“Lucky Arabia”).',
				'in antiquity it thrived on the caravan trade in frankincense and myrrh, the aromatic resins of desert shrubs, prized across the ancient world for incense and perfumes.',
				'Arabia, like Egypt, had no silver mines, so silver was an exotic import. The earliest coins in the region were Athenian tetradrachms of the fifth century BCE.',
				'As generations of die engravers made copies of copies, the designs deteriorated, so that the obverse head of Athena and the reverse owl become increasingly scraggly and schematic.'
			]
		),
		read(
			'Hill, G. F. (1922). Catalogue of the Greek Coins of Arabia, Mesopotamia and Persia. London: British Museum, p. xlviii (read on the page image)',
			'https://archive.org/details/cataloguegreekco00brit',
			[
				'The coins of the class with which we are dealing bear nothing Sabaean or Himyarite about them save their style and the letter on the cheek of Athena',
				'These coins must cover a fairly long period of time; for in proportion to the number of specimens known (the collections in London and Vienna provide all or nearly all of them), the number of varieties is comparatively large, at least nineteen different letters or monograms being represented; while to strike the thirty-eight specimens of the unit in the British Museum alone about twenty-nine obverse and twenty-seven reverse dies were required.'
			]
		)
	],
	[
		'X-MMP',
		wiki('Pyu city-states', [
			'A notable feature of the Pyu states is the minting and use of silver coinage.',
			'these coins date from the 5th century and were the model for most first millennium coinage in mainland Southeast Asia. The earliest type of these coins is not inscribed and depicts a conch on one side and a Srivatsa on the other. Many of the coins had a small hole along the perimeter, and may have also been used as amulets.'
		]),
		read(
			'J. Guy (ed.), Lost Kingdoms (Metropolitan Museum of Art, 2014), pp. 88–89',
			'https://resources.metmuseum.org/resources/metpublications/pdf/Lost_Kingdoms_Hindu_Buddhist_Sculpture_of_Early_Southeast_Asia.pdf',
			[
				'Although they were highly standardized in both size and weight, it is unclear whether they functioned as currency in the modern sense or, given their relative scarcity, as royally sanctioned bullion.',
				'They typically display the rising sun (svastika) on the reverse and either the auspicious throne-stool (bhadrapītha) or the śrīvatsa (auspicious mark embodying good fortune) on the obverse.',
				'Variants of these coins have been recovered widely at early Pyu sites in Myanmar and at Mon sites in central Thailand, in trade contexts as well as in temple and stupa foundation deposits.'
			]
		)
	],
	[
		'X-YEH',
		read(
			'CoinWeek, “Ancient Coinage of Yemen”',
			'https://coinweek.com/coinweek-ancient-coin-series-ancient-coinage-of-yemen/',
			[
				'In 25 BCE, the Roman prefect of Egypt, Aelius Gallus, attempted to conquer South Arabia. He besieged Ma’rib, but was forced to withdraw when the desert climate decimated his army. Friendly trade relations with Rome followed, however, as shown by an extensive issue of coins bearing a crude image of Emperor Augustus'
			]
		),
		read(
			'The Periplus of the Erythraean Sea, 1st century CE, §§ 21 and 23, tr. W. H. Schoff (1912). New York: Longmans, Green, p. 30 (read on the page image)',
			'https://archive.org/details/periplusoferythr00schouoft',
			[
				'there is a place by the shore called Muza, a market-town established by law',
				'And the whole place is crowded with Arab shipowners and seafaring men, and is busy with the affairs of commerce; for they carry on a trade with the far-side coast and with Barygaza, sending their own ships there.',
				'And after nine days more there is Saphar, the metropolis, in which lives Charibael, lawful king of two tribes, the Homerites and those living next to them, called the Sabaites; through continual embassies and gifts, he is a friend of the Emperors.'
			]
		),
		read(
			'CoinWeek, “Ancient Coinage of Yemen”',
			'https://coinweek.com/coinweek-ancient-coin-series-ancient-coinage-of-yemen/',
			[
				'In the second century CE, most Himyarite coins bear a long-haired male head on each side, the obverse possibly a god, or dynastic ancestor; the reverse a ruler, with an inscription giving his name and the mint city (usually Raydan)'
			]
		)
	],
	[
		'X-XWS',
		// Checked on the page images. The inscriptions are of Ṛṣabhadatta, Nahapana's son-in-law.
		RAPSON('pp. clxxxiv–clxxxv', 'n187', [
			'these silver coins, though called ‘kārṣāpaṇas,’ only weigh from 34 to 36 grains, instead of about 58 grains as would be theoretically required',
			'One of the inscrr. contains the important information that the rate of exchange between the kārṣāpaṇa and the gold coin of the period, the suvarṇa, was as 1 to 35.'
		]),
		RAPSON('p. lviii, on an inscription in a cave at Nasik', 'n61', [
			'Records the gift of a cave and certain endowments to support the monks living in it during the rainy season.',
			'Among these endowments, one investment of 2000 kārṣāpaṇas with a guild of weavers at Govardhana bears interest at the rate of 1 per cent. per mensem',
			'and the amount thus forthcoming annually, viz. 240 kārṣāpaṇas, provides the 20 monks living in the cave during the rainy season with 12 kārṣāpaṇas each for clothing.'
		]),
		read(
			'Rapson, E. J. (1908). Catalogue of the Coins of the Andhra Dynasty, the Western Kṣatrapas… London: British Museum, pp. lxxxviii–lxxxix',
			'https://distantreader.org/stacks/trust/uc2/uc2_ark+=13960=t0wq0830r.txt',
			[
				'The immense hoard of some 13,250 silver coins, which was discovered in 1906 near the village of Jogalthembi in the Nasik Dist., the Northern Mahratta Country, consisted solely of coins of Nahapana and of coins of Nahapana restruck by his conqueror'
			]
		)
	],
	[
		'X-XTT',
		TIMURID(
			'In 1392–94, Timur introduced a silver denomination called the tanga across most of his growing realm.'
		),
		wiki('Timurid Empire', [
			'The special armorial bearing of Timur is the three circlets set thus to shape a triangle',
			'This device Timur has ordered to be set on the coins that he has stuck, and on all buildings that he has erected'
		]),
		read(
			'González de Clavijo, R., Narrative of the Embassy to the Court of Timour, 1403–6, tr. C. R. Markham (1859). London: Hakluyt Society, pp. 139 and 164–165',
			'https://archive.org/details/narrativeembass01markgoog',
			[
				'After they had eaten, one of the Meerzas of the lord came with a silver basin, full of their silver coins, called Tagaes ; and they scattered them over the ambassadors, and over the rest of the company',
				'They also put hats on their heads, and gave them a bag containing one thousand five hundred bits of silver, being money which they call tangaes, each piece worth two silver rials.'
			]
		),
		read(
			'Album, S. (2011). Checklist of Islamic Coins, 3rd edition, p. 217, on the tanka of Isan Buqa II, khan of the eastern Chaghatayids, 1429–1462',
			'https://www.stevealbum.com/pdfs/ChecklistOfIslamicCoins3rdEdition2011Free.pdf',
			'Type closely modeled after a post-reform tanka of the Timurid Shahrukh (#2405), normally without mint & date (specimens in the Beijing Museum) or Kashghar 854 (Zeno-30132).'
		)
	],
	[
		'X-XSH',
		DAVIDOVICH(
			'436',
			'Shaybānī Khān’s reforms, which were begun in 1507 and subsequently expanded, created stable conditions for monetary transactions. No subsequent ruler managed to repeat this achievement until 1785'
		),
		DAVIDOVICH(
			'434',
			'the standard post-reform tanga minted in various cities circulated at the same exchange rate throughout the territories controlled by Shaybānī Khān, regardless of the place of issue.'
		),
		DAVIDOVICH(
			'443',
			'The standard weight for the base denomination remained at 1 misqāl (4.8 g).'
		),
		wiki('Khanate of Bukhara', [
			'Baqi Muhammad Khan, despite his short reign, carried out administrative, tax and military reforms in the country',
			'He issued coins with the inscription Baqi Muhammad Bahadurkhan and the names of the first four caliphs.'
		]),
		DAVIDOVICH('445', [
			'During the third stage, tangas were minted with 35–22.5 per cent silver content.',
			'When the treasury had collected a large quantity of these ‘good’ tangas, they were secretly melted down, and from each were cast four. Thus, each of the new tangas had a silver content of around 9 per cent.',
			'First, artisans and traders closed their shops.'
		])
	],
	[
		'X-XKH',
		wiki('Kahavanu', [
			'Kahavanu is a medieval currency from Sri Lanka. The coinage appears to have been initiated shortly before Rajaraja Chola invaded Lanka in 990 AD, and struck through the period when the Cholas dominated the island (1017-1070), and continued by closely similar coins struck for Vijayabahu (1055-1110) after he re-established Sinhala independence in 1070.'
		]),
		read(LISTED.XKH.citation, LISTED.XKH.url, [
			'The Kahavanu has Gold purity between 18 Karat (75% Au) and 8 Karat (33% Au) with Type I higher in purity than Type II which is higher than Type III in general.',
			'All these ancient coins have been alloyed with lot more Silver than Copper.'
		]),
		wiki(
			'Kahavanu',
			'The obverse is a standing figure, head to the right, crowned in a dhoti (garment), indicated by the curved line on either side of, and sometimes by one or more between the legs, and standing on a lotus plant stalk with varying finials. The left arm is bent and holds a flower or other object before the face'
		)
	],
	[
		'X-CNO',
		read(
			'Sima Qian, Shiji, ch. 6, on King Huiwen of Qin',
			'https://zh.wikisource.org/wiki/史記/卷006',
			'立二年，初行錢。'
		),
		read(
			'Sima Qian, Shiji, ch. 30, the treatise on the balanced standard',
			'https://zh.wikisource.org/wiki/史記/卷030',
			[
				'及至秦，中一國之幣為二等，黃金以溢名，為上幣；銅錢識曰半兩，重如其文，為下幣。',
				'於是為秦錢重難用，更令民鑄錢',
				'米至石萬錢，馬一匹則百金。',
				'至孝文時，莢錢益多，輕，乃更鑄四銖錢，其文為「半兩」，令民縱得自鑄錢。',
				'鄧通，大夫也，以鑄錢財過王者。故吳、鄧氏錢布天下，而鑄錢之禁生焉。'
			]
		),
		wiki('Banliang', [
			'As the general populace found inconvenience in using the heavy Ban Liang coins the Han government allowed for the private production of smaller Ban Liang coins known as "elm seed" (榆莢) Ban Liang coins.'
		]),
		// 182 BCE and 175 BCE: the coin cut to a fifth of its weight, prices up, and the reply.
		book('von-glahn-1996', 35, [
			'In 182 B.C., the Han radically debased its coin (still known as Banliang), reducing its weight by 80 percent while retaining the nominal value of the Qin Banliang coin. The resulting depreciation of coin unleashed a spurt of inflation that forced the Han to raise the metallic content of coin soon afterward',
			'This policy of free coinage directly contradicted the principles enunciated in the Guanzi, and elicited a sharply worded rejoinder from the palace counselor Jia Yi',
			'He warned that free coinage created opportunities for making great profits and thus encouraged the people to abandon agriculture in favor of commerce and mining.'
		])
	],
	[
		'X-AFB',
		wiki('Diodotus I', [
			'As satrap, Diodotus continued to issue these coins, in the name of Antiochus II.',
			'He minted an extensive coinage and administered a powerful and prosperous new kingdom.'
		]),
		LISTED.AFB,
		wiki('Greco-Bactrian Kingdom', [
			'Some of the Greco-Bactrian coins, and those of their successors the Indo-Greeks, are considered the finest examples of Greek numismatic art',
			'the largest gold coin was minted by Eucratides (reigned 171–145 BC)'
		])
	],
	[
		'X-PKJ',
		read(LISTED.PKJ.citation, LISTED.PKJ.url, [
			'The Ghaznavids used a 69% silver dirham weighing 2.9 grams from 997-1030',
			'a 3.2 gram coin of about 18% silver, a very crude bull on one side, and the profession of faith on the other. As the dynasty collapsed, the silver content almost disappeared.'
		]),
		read(
			'Cunningham, A. (1894). Coins of Mediaeval India. London: Quaritch, pp. 65–66 (read on the page images)',
			'https://archive.org/details/india.history.resource.110895',
			[
				'the Bull and Horseman types were continued by the Ghaznivide conquerors, of whom a specimen may be seen in Sir Clive Bayley’s Plate, fig. 22, with the name of Masaud above the horseman, and the name of Sri Sâmanta Deva above the Bull on the other side.',
				'But the most interesting coins of the transition period are the dirhems of Mahmûd himself, which were struck at Lahor, with a translation of the Muhammadan Kalimeh in Sanskrit.'
			]
		),
		wiki('Jital', [
			'During the 11th and 12th centuries, bull and horseman coins were simultaneously issued by Ghaznavids, Tomaras and Chauhans from different mints.',
			"As a symbol of Hinduism most associated with Shiva, the trishula establishes the bull as Nandi, Shiva's mount and devotee."
		])
	],
	[
		'X-INU',
		read(
			'Hultzsch, E. (1913–14). Motupalli Pillar-Inscription of Ganapatideva, A.D. 1244–45. Epigraphia Indica XII, p. 197',
			'https://jainqq.org/pagetext/Epigraphia_Indica_Vol_12/032566/238',
			[
				'The rate of this duty (is) one in thirty on (all) exports and imports.',
				'On every lakh of areca-nuts, 1 pagoda'
			]
		),
		read(
			'Epigraphia Telanganica III (Dr. MCR HRD Institute of Telangana), nos. 58 and 163, and the commentary on p. 214',
			'https://www.mcrhrdi.gov.in/images/epigraphia/Vol-III.pdf',
			[
				'States that Bachchu Narepasetti gave to god Alladanatha of Ipuru a gadyana per month for the merit of Rudradeva-Maharaja.',
				'The inscription records the gift of remission of tax [viz.,] addavatta sumka, amounting to 80 madas per annum',
				'It is a silver coin and ten rukas make one gadyana or mada which is a coin in base gold.'
			]
		),
		LISTED.INUh,
		wiki('Western Chalukya Empire', [
			"The Western Chalukyas minted punch-marked gold pagodas with Kannada and Nagari legends which were large, thin gold coins with several varying punch marks on the obverse side. They usually carried multiple punches of symbols such as a stylised lion, Sri in Kannada, a spearhead, the king's title, a lotus and others.",
			'Their heaviest gold coin was the Gadyanaka, weighing 96 grains.'
		]),
		read(
			LISTED.INU.citation,
			LISTED.INU.url,
			'The term Gadyana has been referred first in AD 733 and was continued to be referred in inscriptions of Rashtrakutas, Gangas and Eastern Chalukya dynasties of south India.'
		)
	],
	[
		'X-XIG',
		read(
			'CoinIndia, “Bactria: Apollodotus I”',
			'https://coinindia.com/galleries-apollodotus1.html',
			"Apollodotus's initial issue south of the Hindu Kush was this round Attic weight hemidrachm, with a nominal weight of 2.12 gm. It must not have found acceptance with the local population, as he abandoned it soon after (judging by the scarcity of this type) and switched to a square format coin reflecting the shape of the Mauryan karshapanas and a new weight standard of about 2.45 gm."
		),
		wiki('Indo-Greek Kingdom', [
			'all Indo-Greek kings after Apollodotus I mainly issued bilingual (Greek and Kharoshti) coins for circulation in their own territories, several of them also struck rare Greek coins which have been found in Bactria. The later kings probably struck these coins as some kind of payment to the Scythian or Yuezhi tribes who now ruled there, though if as tribute or payment for mercenaries remains unknown.'
		]),
		wiki('Strato II', [
			'The coins deteriorated continuously, the Strato coins being the most debased and crude in style, a striking contrast to earlier kings who struck some of the most beautiful coins of antiquity.'
		]),
		wiki('Indo-Greek Kingdom', [
			'To the present day ancient drachmae are current in Barygaza, coming from this country, bearing inscriptions in Greek letters, and the devices of those who reigned after Alexander, Apollodorus [sic] and Menander.'
		])
	],
	[
		'X-INZ',
		wiki('Kalachuris of Mahishmati', [
			"Krishnaraja's coins have been found at several places from Rajasthan in north to Satara district in the south, and from Mumbai (Salsette) in the west to Amaravati district in the east.",
			'These coins seem to have remained in circulation for nearly 150 years after his death, as evident from the 710-711 CE (Kalachuri year 461) Anjaneri copper plate inscription of Bhogashakti, which calls them "Krishnaraja-rupaka".'
		]),
		read(
			'V. V. Mirashi, Corpus Inscriptionum Indicarum IV (1955), no. 31: the Anjaneri plates of 710–711',
			'https://whatisindia.com/inscriptions/kalachuri-chedi/kalachuri-chedi-part1/incriptionsofthedynastyoftheharischandra3.html',
			[
				'certain endowments of Tejavarmaraja',
				'He also deposited a hundred rupakas with the guild of merchants in the town of Jayapura, the interest of which was to be spent in providing guggula (bdellium) for (the worship of) the god Bhogesvara every year.',
				'these coins of the Kalachuri king remained in circulation for more than a hundred and fifty years after Kŗishņarāja'
			]
		)
	],
	[
		'X-XRN',
		wiki('Anastasius I Dicorus', [
			'The complex monetary system of the early Byzantine Empire, which suffered a partial collapse in the mid-5th century, was revived by Anastasius in 498.',
			'The new system involved three denominations of gold, the solidus and its half (semissis) and third (tremissis); and five denominations of copper, the follis (worth 40 nummi) and its fractions down to a nummus.',
			'A follis coin has been found in the Charjou desert, north of the River Oxus.'
		]),
		LISTED.XRN,
		read(
			'D. P. M. Weerakkody, “Roman Coins of Sri Lanka: Some Observations”, p. 21',
			'https://ir.lib.pdn.ac.lk/server/api/core/bitstreams/79c055b5-edfd-4ed5-b4a7-a8ae4a1af9ae/content',
			[
				'Apart from the genuine Roman coins, a large number of imitations have also turned up in Sri Lanka as well as in South India.',
				'The first class consists of those coins which adhere closely to the original, with the exception of the lettering “which baffled native minters”.',
				'Codrington has suggested that the latest limit for their use was probably the first half of the 7th century.'
			]
		)
	],
	[
		'X-UAC',
		PAMUK(
			105,
			'The Crimean khans minted their own silver coins bearing the seal of the Giray dynasty without the name of the Ottoman sultans.'
		),
		PAMUK(106, [
			'The first known silver coin minted by the Crimean khans goes back to 1441–42.',
			'Court documents from Bursa in the 1480s, for example, cite commercial transactions and debt in Kefevi akçes two of which equaled one Ottoman akçe.',
			'Its official exchange rate against the akçe varied considerably, from two to five and as low as eleven for one Ottoman akçe, indicating increasing alloy and declining silver content. However, the Crimean silver coinage fared better than the Ottoman akçe and its exchange rate against the osmani rose during the seventeenth century.'
		]),
		PAMUK(185, 'system until 1774, issuing coins with the names of the Crimean khans.')
	],
	[
		'X-XYU',
		wiki('Yuezhi', [
			'As they had done in Bactria with their copying of Greco-Bactrian coinage, the Yuezhi copied the coinage of Hermeaus on a vast scale, up to around 40 AD, when the design blends into the coinage of the Kushan king Kujula Kadphises. Such coins may provide the earliest known names of Yuezhi yabgu (a minor royal title, similar to prince), namely Sapadbizes and/or Agesiles, who both lived in or about 20 BC.'
		]),
		wiki('Heraios', [
			'The coins bearing the name Heraios were silver and made in the Hellenistic style, using the Greek script.',
			'Several scholars question his existence as a separate historical figure and suggest that "Heraios" may have been another name for his nominal successor Kujula Kadphises.'
		]),
		LISTED.XYU
	],
	[
		'X-XMD',
		biran(
			'In 1271, simultaneously with Qaidu’s enthronement, Mas‘ūd Beg (Yalawach’s son and the administrator of Central Asia) led a currency reform in Central Asia, minting coins with a high percentage of silver. The coins appeared first in Utrār, Talas and Khujand, but with the stabilization of Qaidu’s rule in 1281–82 they proliferated in various mints in Transoxania and Farghāna as well as in Almaliq and Kashgar. Although these coins were anonymous and were not uniform in iconography, their identical weight, purity and basic design suggest a central supervision of minting.'
		)
	],
	[
		'X-XEK',
		read(
			'Land sale at Yarkand, September 1135 (Yarkand Collection, SOAS, Arabic No. 1; Gronke V), translated in the Invisible East Digital Corpus',
			'https://www.invisible-east.org/corpus/139/',
			'for 27,000 excellent, valid dirhams of the currency of the cities of Kāšġar and Yārkanda, whose half is 13,500; in form of a valid, licit, effective, absolutely definitive purchase, without conditions to vitiate and annul it.'
		),
		read(
			'Inheritance settled by a court at Yarkand, March 1110 (Yarkand Collection, SOAS, Arabic No. 6; Gronke II), translated in the Invisible East Digital Corpus',
			'https://www.invisible-east.org/corpus/134/',
			'The value of this vineyard thus delimited amounts to two thousand dirhams. The share of Yūsuf Otaghbashı in the value of the vineyard is one thousand and eight hundred dirhams.'
		),
		FEDOROV(5, [
			'The farther east one went, the more acute was the form of the silver crisis. In the middle of the 11th century AD the first fiduciary dirhams appeared in the Eastern Qarākhānid khaqanate.'
		]),
		FEDOROV_KASHGAR([
			'The massive influx of fiduciary coins in amounts greatly surpassing the needs of the Chu valley money circulation, triggered inflation and a monetary crisis',
			'Eventually the Eastern Qarākhānid rulers of the Chu valley were forced to carry out a monetary reform and started to mint there billon (silverplated) dirhems of Mu’ayīdī type.'
		])
	],
	[
		'X-INR',
		STEIN(323, [
			'the only denomination of coins which can be traced throughout, is the copper coin representing 25 Dinnāras.',
			'the old currency of Kaśmīr must be described as one in copper.',
			'in case the suggestion should prove correct that the Toramāṇa coins of circ. 110 grs. represent the Pūntshu of the earlier coinage.'
		]),
		STEIN(325, [
			'Previously the price of a Khāri amounted to 200 Dinnāras on the average in good years, and at a time of famine rose as high as 1050 Dinnāras.',
			'500 Dinnāras for the Khāri are referred to as the price at famine rates in the time of Harṣa. As late as the reign of Zainu-l-‘ābidīn (A.D. 1420-70) 300 Dinnāras were the price in ordinary years'
		]),
		STEIN(314, [
			'It must be assumed that the work had remained for centuries in uninterrupted use as a practical manual.',
			'it does not show a trace of any other system of reckoning',
			'the identical system of account continued from the time of Hindu rule well into the seventeenth century.'
		]),
		STEIN(310, [
			'100 sāsnūs = 1 lakh, which, according to the imperial estimate, is equal to one thousand dāms.',
			'Forty dāms were in Akbar’s time equivalent to one rupee'
		])
	],
	[
		'X-CNV',
		GUANZHUANG,
		book('peng-1994-early', 23, [
			'They probably circulated during Spring-Autumn times in the middle Yellow River valley',
			'Most people deem them to have been of Zhou manufacture.',
			'A mint for making this type of coin has been found at Houma, Shanxi, the former capital of Jin.'
		]),
		GLAHN_STATES,
		book('peng-1994-early', 85, [
			'Not only was money employed by merchants, it was also used for such everyday life activities as selling alcoholic beverages',
			'If I were for no reason to obtain a hundred bundles of spades.'
		]),
		book('peng-1994-early', 86, [
			'Knives and spades were merely the instruments circulated among the common people, and their use would not easily find reflection in the written sources.',
			'At a price of 30 cash per picul, this could be sold for 1,350 cash.'
		])
	],
	[
		'X-CND',
		GLAHN_STATES,
		book('peng-1994-early', 33, ['both Yan and Qi circulated knife coins']),
		book('peng-1994-early', 37, [
			'house in 386 B.C., he minted these coins.',
			'Of these three possibilities, the last has the greatest explanatory power.'
		]),
		book('peng-1994-early', 87, [
			'coins mainly served as tokens in the domain of the circulation of commodities',
			'something called the knife and spade collection'
		]),
		book(
			'peng-1994-early',
			86,
			'Knives and spades were merely the instruments circulated among the common people, and their use would not easily find reflection in the written sources.'
		)
	],
	[
		'X-CNI',
		read(
			'Mahmud al-Kashghari, Compendium of the Turkic Dialects (1070s), trans. Dankoff and Kelly, vol. I, p. 317',
			'https://archive.org/details/CompendiumOfTheTurkicDialectsPart1-MahmudAl-Kashghari/page/n331',
			[
				'A piece of cloth, four cubits long and a span in breadth, sealed with the seal of the Uighur Khan, and used in commercial transactions',
				'When it becomes worn it is patched, then washed and re-sealed; this occurs once every seven years.'
			]
		)
	],
	[
		'X-XAN',
		read(
			'Rosa, D. F. (2011). Silver, annaku, and the question of currency and money in the Middle Assyrian period (XIV–XI century BC). Rivista di storia economica 1/2011, abstract',
			'https://www.rivisteweb.it/doi/10.1410/34283',
			[
				'In the sources, either official or not, silver is seldom attested.',
				'Its place as medium of exchange and value indicator is usually taken by another metal, called AN.NA/annaku in the cuneiform texts and to be probably identified with lead.'
			]
		),
		read(
			'The Code of the Assura, c. 1075 BCE, excerpts, §§ 7 and 50, Internet Ancient History Sourcebook, Fordham University',
			'https://sourcebooks.fordham.edu/ancient/1075assyriancode.asp',
			[
				'If a woman bring her hand against a man, they shall prosecute her; 30 manas of lead shall she pay, 20 blows shall they inflict on her.',
				'two talents of lead he shall pay.'
			]
		)
	],
	[
		'X-XAB',
		RADNER_1999(128, [
			'Bronze is attested as currency over a period of 48 years (835-788 BC)',
			'in texts from all sites where tablets dating from that period have been unearthed'
		]),
		RADNER_1999(
			129,
			'bronze is widely used as currency before and during the reign of Adad-nērārī III'
		)
	],
	[
		'X-GBY',
		read(
			'Moore, L. (2025). PhD thesis on the pennies of Northumbria, University of York, abstract and pp. 374–375',
			'https://etheses.whiterose.ac.uk/id/eprint/38329/',
			[
				'There are no documents from the period that state what the value of a Northumbrian penny was, so there is no way of reliably knowing what their purchasing power might have been.',
				'information from excavated and metal detected sites can show what kinds of places purchasing was potentially occurring.',
				'production and circulation of Northumbrian pennies continued into the late 870s, a decade at least after it was assumed to have ceased.'
			]
		)
	],
	[
		'X-YED',
		read(
			'Munro-Hay, S. G. H. (1991). The Coinage of Shabwa (Hadhramawt), and Other Ancient South Arabian Coinage in the National Museum, Aden. Syria 68, pp. 393–418, opening paragraph',
			'https://www.persee.fr/doc/syria_0039-7946_1991_num_68_1_7224',
			'The discovery of numerous bronze coins marked with the name of the Hadhrami royal palace at Shabwa, Shaqîr, permits us, for the first time, to outline the main types of coinage in use within the kingdom.'
		),
		read(
			'Chiarantini, L. and Benvenuti, M. (2014). The Evolution of Pre-Islamic South Arabian Coinage: A Metallurgical Analysis of Coins Excavated in Sumhuram. Archaeometry, abstract (read through Crossref)',
			'https://doi.org/10.1111/arcm.12036',
			'Most of the investigated coins come from Sumhuram (Khor Rori, southern Oman), and were minted by the Hadramawt kingdom (fourth century BC to third century AD); only a few of them belong to the Himyarite kingdom’s coinage (first to fourth centuries AD).'
		),
		read(
			'CoinWeek, Ancient Coinage of Yemen',
			'https://coinweek.com/coinweek-ancient-coin-series-ancient-coinage-of-yemen/',
			'The remote kingdom of Hadhramawt (or Hadramaut) in Yemen’s eastern desert had rich deposits of copper and issued crude bronze “owls” as early as the third century BCE'
		)
	],
	[
		'X-MYT',
		GROENEVELDT(124, [
			'after it has been melted, it is cast into small blocks weighing one catti eight taels or one catti four taels official weight',
			'In all their trading transactions they use these pieces of tin instead of money.'
		])
	],
	[
		'X-XAS',
		RADNER_1999(129, [
			'copper is the metal most often used during the eighth century whereas silver is almost exclusively the metal used in the seventh century.',
			'bronze is widely used as currency before and during the reign of Adad-nērārī III',
			'it is during Sargon’s reign that silver replaces copper as the most frequently used metal.',
			'copper falls more and more out of use but is still attested occasionally until the end of the Assyrian empire.'
		]),
		read(
			'J. N. Postgate, The Governor’s Palace Archive (1973), p. 25',
			'https://www.bisi.ac.uk/wp-content/uploads/publications/CTN2_book.pdf',
			[
				'in the texts of the early eighth century copper is very much more common than silver.',
				'we have thirty-four instances of copper or bronze',
				'to three instances of silver',
				'Consequently we are justified in stating that in most of the eighth century copper was the standard medium of currency'
			]
		),
		RADNER_2015([
			'Urdî, servant of Issār-dūrī, has contracted and [bought] her [f]or 28 minas of copper. The slave woman is purchased [and acquir]ed.',
			'The purchase price is 28 minas of copper, corresponding to about 14 kilos of copper.'
		])
	],
	[
		'X-XBD',
		read(
			'S. P. Tyukhteneva, “One Hyphen – One Hundred: Revisiting the Issue of Livestock Count among the Turko-Mongolian Peoples”, Bulletin of the Kalmyk Institute for Humanities (2017), p. 130',
			'https://kigiran.elpub.ru/jour/article/download/533/1748',
			[
				'Since earliest times to the present days Central Asian livestock breeders have been using the term bodo – denoting one big animal – for livestock count. Bodo is both an economic and financial term acting as universal equivalent.',
				'Throughout centuries the size of bodo varied'
			]
		),
		read(
			'S. P. Tyukhteneva, “One Hyphen – One Hundred: Revisiting the Issue of Livestock Count among the Turko-Mongolian Peoples”, Bulletin of the Kalmyk Institute for Humanities (2017), p. 132',
			'https://kigiran.elpub.ru/jour/article/download/533/1748',
			[
				'По более поздним сведениям, содержащимся в своде законов 1640 г.',
				'один бодо равен одной лошади или одной корове, или пяти овцам, а один верблюд был равен двум бодо',
				'при наделении девушки по выходу замуж приданым в виде скота родители могли озвучить его размер числом голов скота в десять бодо. Это не означает, что обязательно будут даны десять лошадей или десять коров.'
			]
		),
		LISTED.XBD
	],
	[
		'X-XKS',
		{
			...read(
				'P. S. Pallas, Reise durch verschiedene Provinzen des Rußischen Reichs, vol. 1 (St Petersburg, 1771), p. 390, August 1769',
				'https://archive.org/details/11450093bsb/page/390',
				'Alle solche feine Kleinigkeiten und viele andre Waaren erhandeln sie in Orenburg und andern Gränzplätzen. Weil sie keine Münzen unter sich haben, so schätzen sie alles nach Pferden oder Schaafen; ihre Scheidemünzen aber sind Wölfe, Korsaken und endlich Lämmerfelle.'
			),
			lang: 'de',
			context:
				'Pallas is writing of the Kazakhs of the Junior (Little) Zhuz, near Orenburg, whom he calls “Kirgisen”.'
		},
		{
			...read(LISTED.XKS.citation, LISTED.XKS.url, [
				'Стада овец изумляют здесь многочисленностию своею.',
				'Богатейшие из киргизов имеют оных тысяч по двадцати.',
				'он питается мясом ее, он укрывается от холода шубою, выделанною из ее кожи, покрывает жилище свое войлоками из ее шерсти, получает от нее молоко и любимый свой курт. Овца служит ему для определения цены вещам вместо денег, и наконец, она же составляет главнейший предмет торговли его со всеми соседними народами',
				'променивают и продают в течение всего года товары,большею частию российских фабрик, и хлеб, а от киргизов выменивают и покупают до 100 000 баранов',
				'по средней цене минувшего 1827 года, именно по 6 руб. 50 коп.'
			]),
			context:
				'“Киргизы” here are the Kazakhs, whom Russian writers of the time called by that name.'
		},
		{
			...read(
				'Levchine, A. de (1840). Description des hordes et des steppes des Kirghiz-Kazaks, pp. 399 and 401, on the laws kept under Tauke Khan',
				'https://archive.org/details/b33488174',
				[
					'L’assassin conservait la vie en payant le koun, c’est-à-dire mille moutons pour un homme, et cinq cents pour une femme.',
					'le pouce vaut cent moutons, le petit doigt, vingt, etc.',
					'Tout homme en état de porter les armes doit payer chaque année au khan et aux chefs de la nation un tribut de un vingtième de ses biens.'
				]
			),
			lang: 'fr',
			context:
				'Tauke was khan from about 1680. Kazakhs of two of the three hordes told the author that their laws were much older.'
		}
	],
	[
		'X-KGK',
		read(LISTED.KGK.citation, LISTED.KGK.url, [
			'Торговые караваны из России, Кашгара и Средней Азии приезжают в Орду на лето или зиму.',
			'Все эти товары с большою выгодою вымениваются на баранов. Лучший халат из яркенского тимпа, из бумажного армяка продается здесь па 4 барана.',
			'Сукно, стоящее в Ирбитской ярмарке 1 р. аршин, они выменивают на 2 барана; на барана, … который принимается за единицу, дают 4 аршина верверету, 10 аршин нанки, 10 аршин саржи, 8 аршин ситцу и миткаля',
			'За большие котлы платится баранами по числу четвертей окружности без трех; так, за котел, в окружности имеющий 11 четвертей, платят 8 баранов. Топор стоит молодого барана',
			'12 бараньих кож считают за одного барана. Лисий мех берут за барана, куницу - за два барана; два козленка (серкечь) равняются одному барану, а 6 баранов вымениваются на быка.',
			'В торговле баран принимается за 1 р. сер., барашек за 50 коп. сер.'
		]),
		{
			...LISTED.KGKs,
			context:
				'Under Kyrgyz customary law, two tribes ending a feud were to count each side’s losses, people among them, in sheep: this was compensation owed, not a sale price.'
		}
	],
	[
		'X-XYP',
		wiki(
			'Xinjiang coins',
			'In the Tarim Basin, (in present-day Xinjiang), Islamic, Arabic-language coins were struck under the Kara-Khanid Khanate, Chagatai Khanate, Sayyidiya (Yarkand or Moghul Khanate), and even by the Buddhist Dzungar Khanate. The Dzungars minted pūl (a red copper coin).'
		),
		LISTED.XYP,
		LISTED.XYPm,
		{
			...read(
				'O. Klimeš, on the Xinjiang cast cash in the Náprstek Museum, Annals of the Náprstek Museum (2004), pp. 111, 112 and 121',
				'https://publikace.nm.cz/file/a89f5fe0b6dd468a93e70057760f0c04/29696/ANpM_2004_7_Klimes_ocred.pdf',
				[
					'Junggar pul circulated chiefly in southern Xinjiang since the initiation of their manufacture, ie. 1700 roughly, till 1768, when the Qing authorities completed their reclamation and started recasting them into the new red cash.',
					'General Zhao Hui in his petition to Qianlong Emperor in July 1759 proposed reclaiming the pul from local population, melting it and using the scrap pul copper for casting new Qing cash.',
					'Besides recasting pul the mint also used a lesser amount of Qing military equipment, such as cannons.',
					'In 1760-1762, the reclamation rate of pul for red cash was set at 2:1. In this period, the Qing government managed to reclaim 6 300 000 pul'
				]
			),
			context:
				'The Qing were replacing the money of the Dzungar (Junggar) Khanate, which they had just conquered; in that conquest most of the Dzungars were killed by the Qing army or died of smallpox.'
		},
		wiki('Red cash', [
			'Because pūl coins were usually around 98% copper, they tended to be very red in colour',
			'As the official mint of the Dzungar Khanate was in the city of Yarkent, the Qing used this mint to cast the new "red cash coins"'
		])
	],
	[
		'X-XZD',
		{
			...LISTED.XZDm,
			lang: 'de',
			context:
				'The “Urga” is the Dzungar khan’s camp on the Ili, not the city in Mongolia that Europeans also called Urga, now Ulaanbaatar. Müller describes the trade as he learned of it in Siberia between 1733 and 1743, while the khanate stood. “Senden” is the zenden, a dyed cotton cloth; a mata was one piece of the smaller kind.'
		},
		{
			...read(LISTED.XZD.citation, LISTED.XZD.url, [
				...[LISTED.XZD.quote ?? []].flat(),
				'In der Soongorischen Urga und nachher in den Chinesischen Tributkassen wurde ein Stück Kitschik Basma wie 3 Stück Kitschik Bojak oder 30 Kop. gerechnet.'
			]),
			lang: 'de',
			context:
				'Falk travelled after the Qing had conquered the Dzungar Khanate; in that conquest most of the Dzungars were killed by the Qing army or died of smallpox. Among those he asked was a Kalmyk who had grown up at the khan’s camp. The “Chinesische Tributkassen” are the treasuries of Qing rule.'
		},
		{
			...LISTED.XZDu,
			context:
				'A zenden was a piece of cotton cloth from the towns of the Tarim, of a small or a large kind, and a vyboika a printed one; these are prices, and a hire, in the Russian embassy’s dealings with the Dzungars and the Tarim’s merchants.'
		},
		{
			...read(
				'Major L. Ugrimov’s report on the Dzungar Khanate, 1732–33, in the same volume, pp. 234–235',
				// Its own page, so that it isn't put under the journal's citation.
				`${LISTED.XZDu.url}/page/n287/mode/1up`,
				[
					'Оную платитъ зюнгорамъ самородною мѣдью, которую его жители находятъ въ землѣ близъ ихъ сего городка, такожде и нѣсколько зенденми',
					'Сіи три города Еркень, Гашгаръ и Хотони-Хотонъ собственную платятъ зюнгорскому владѣльцу сверхъ золота дань хамами, басмами … и зенденми нѣкую сумму.'
				]
			),
			context:
				'Aksu, in the first passage, and Yarkand, Kashgar and Khotan, in the second, were towns of the Tarim under Dzungar rule: this copper and cloth was tribute to the Dzungar ruler, not trade.'
		}
	],
	[
		'X-XDF',
		read(LISTED.XDF.citation, LISTED.XDF.url, [
			'Le toukkiyéh est une pièce d’étoffe de coton, longue de dix pyks',
			'et large d’un pyk. Cette étoffe est de deux sortes : le chykéh, qui est un tissu léger et lâche ; le katkât, qui est un tissu fort et serré. Quatre toukkiyéh de chykéh valent un talari d’Espagne ; quatre toukkiyéh et demi de katkât valent également un talari.',
			'On ne connaît au Dârfour ni le mahboub, pièce de vingt piastres de Constantinople, ni la piastre, ni le franc',
			'A Noumleh et dans ses environs, les oignons sont la monnaie usitée pour se procurer les choses de médiocre valeur.',
			'Les autres objets s’achètent avec les toukkiyéh',
			'Au marché de Râs-el-Fyl, on a pour monnaie le hachâchah ou sarcloir.',
			'les prix se font de un à vingt sarcloirs ; au delà, on achète avec le toukkiyéh',
			'Il est digne de remarque que presque chaque contrée du Dârfour a des monnaies particulières et diffère des autres dans l’appréciation des matières d’échange'
		])
	],
	[
		'X-XCO',
		wiki(
			'Umayyad state of Córdoba',
			'The economy of al-Andalus had been monetized by the end of the 8th century, but it was not until the 10th century that both gold and silver coins were minted, thanks in large part to the flow of gold from trans-Saharan trade. A new mint was established at Madinat al-Zahra circa 947 CE (336 AH), though it was moved back to Córdoba circa 975–976 CE (365 AH).'
		),
		read(
			'Al-Maqqari, The History of the Mohammedan Dynasties in Spain, tr. P. de Gayangos, vol. 2 (1843). London: Oriental Translation Fund, p. 179 (read on the page image; of the later ruler al-Mansur, who ran the mint under al-Hakam II)',
			'https://archive.org/details/bub_gb_Ie7TAAAAMAAJ',
			[
				'“I had spent at my daughter’s wedding,” said the page to the author who preserved the anecdote, “more money than I could well afford, so that I was actually reduced to poverty, and had nothing left save a bit and bridle ornamented [with silver], which I took to the mint, in order to obtain its value in money. Being introduced to Mohammed Ibn Abí ’A’mir, who was at that time master of the mint, and whom I found sitting behind piles of coined dirhems, I made known to him my errand',
				'having weighed bridle, iron, leather, and all, he gave me the weight in dirhems, with which he filled my cap. I could hardly believe my senses'
			]
		),
		read(LISTED.XCO.citation, LISTED.XCO.url, [
			'Los valores de plata en dirhemes son para al-Ḥakam II, 0,778; Hišām II, 0,728, y Sulaymān, 0,730. Esto contrasta con la liga dada por el mismo autor para los dirhemes del emirato, que son para ‘Abd al-Raḥman I, 0,990; Hišām I, 0,958; al-Ḥakam I, 0,958; ‘Abd al-Raḥman II, 0,958, y Muḥammad I, 0,958.'
		])
	],
	[
		'X-XNB',
		wiki('Nabataean coinage', [
			'The coinage of Nabataea began under the reign of Aretas II, c. 110 – 96 BC but it was his heir Aretas III, who at the time was in control of land extending to Damascus.',
			'With a weight of roughly 4.5 grams the coins were issued by most of the kings, with the king and his wife on the obverse'
		]),
		read(
			'Strabo, Geography 16.4.26, tr. H. L. Jones (1930), vol. 7. London: Heinemann, p. 367 (read on the page image)',
			'https://archive.org/details/geographyofstrab07strauoft',
			[
				'The Nabataeans are a sensible people, and are so much inclined to acquire possessions that they publicly fine anyone who has diminished his possessions and also confer honours on anyone who has increased them.'
			]
		),
		read(
			'Tomb of Kamkâm at El-Ḥejra, 1 BCE or 1 CE, in Cooke, G. A. (1903). A Text-Book of North-Semitic Inscriptions. Oxford: Clarendon Press, no. 80, pp. 220–221 (read on the page images; line numbers left out)',
			'https://archive.org/details/textbookofnorths00cookuoft',
			[
				'This is the tomb which Kamkâm, daughter of Wâilat, daughter of Ḥaramu, and Kulaibat her daughter made for themselves and their posterity',
				'And may Dûshara and his throne (?), and Allât of ‘Amnad, and Manûthu, and Qaishah curse him who shall sell this tomb, or who shall buy it, or mortgage it, or give it away',
				'and any one who shall not do according to what is written above, he shall be charged from Dûshara and Hubalu and from Manûthu with 5 curses, and to the magician (?) with a fine of a thousand sela‘s Ḥarethite'
			]
		),
		LISTED.XNB
	],
	[
		'X-XMK',
		read(
			'Diodorus of Sicily, Library of History, book 16, chapter 8, on 358 BCE, trans. G. Booth (London, 1814), vol. 2, p. 85 (read on the page image)',
			'https://archive.org/details/historicallibra00diodgoog',
			[
				'he so improved the gold mines that were in those parts, (which before were but inconsiderable and obscure), that by building of work-houses he advanced them to bring in a yearly revenue of above a thousand talents.',
				'for he coined pieces of gold, (called from him Philippics), and by the help thereof, raised a great army of mercenaries, and bribed many of the Grecians to betray their country.'
			]
		),
		book('hill-1899', 9, [
			'The exploitation by Philip II of Macedon of the mines of Crenides gave him a gold coinage',
			'it was eagerly imitated by the barbarians who hovered above Greece.'
		]),
		wiki('Stater', [
			'The use of gold staters in coinage seems mostly of Macedonian origin.',
			'Gold staters were minted in Gaul by Gallic chiefs modeled after the philippeioi of Philip II of Macedonia'
		]),
		read(
			LISTED.XMKa.citation,
			LISTED.XMKa.url,
			'Tests conducted on a small sample of extant specimens indicate that the staters of both series were deliberately debased, containing, on average, 70-83% silver'
		),
		LISTED.XMKp
	],
	[
		'X-XBR',
		read(
			'The Periplus of the Erythraean Sea, ch. 6, translated by W. H. Schoff (1912)',
			'https://sourcebooks.fordham.edu/ancient/periplus.asp',
			[
				'brass, which is used for ornament and in cut pieces instead of coin; sheets of soft copper, used for cooking-utensils and cut up for bracelets and anklets for the women; iron, which is made into spears used against the elephants and other wild beasts, and in their wars.',
				'a little coin for those coming to the market'
			]
		)
	],
	[
		'X-NVD',
		wiki(
			'Denga',
			'The early dengi were made in the Russian principalities; the city-states of Novgorod and Pskov also began to mint their own denga coins in the 15th century. In the Pskov Judicial Charter, the general court fee (podsudnichye) is set to 10 dengi. 220 dengi were equivalent to one ruble and 30 grivny in Pskov.'
		),
		read(
			'Encyclopedia.com (Encyclopedia of Russian History), “Denga”',
			'https://encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/denga',
			[
				'the denga was a small silver coin, usually irregular in shape, with a fluctuating silver content',
				'Novgorod also struck local dengi from the 1420s until the last decades of the fifteenth century, but their weight and value were twice the amount of the dengi minted in Moscow.'
			]
		),
		wiki(
			'Russian ruble',
			'by 1535, following the monetary reform of Elena Glinskaya, one Novgorod denga weighed 0.68 g (0.022 ozt), the Moscow denga being a half that of the Novgorod denga. Thus, one accounting ruble consisted of 100 Novgorod or 200 Moscow dengi (68 g (2.2 ozt) of silver). As the Novgorod denga bore the image of a rider with a spear (Russian: копьё, kop’yo), it later has become known as the kopeck.'
		)
	],
	[
		'X-XGZ',
		PEGU([
			'The currant money that is in this Citle, and throughout all this Kingdome is called Gansa or Ganza, which is made of Copper and Lead: It is not the money of the King, but everie man may stampe it that will, because it hath his just partition or value: but they make many of them false, by putting overmuch lead into them, and those will not passe, neither will any take them. With this money Ganza, you may buy Gold or Silver, Rubies and Muske, and other things.',
			'commonly a Byza of a Ganza is worth (after our account) halfe a Ducket, litle more or lesse'
		]),
		read(
			'R. C. Temple in The Indian Antiquary 60, quoting La Loubère (1688), Valentijn and Alexander Hamilton',
			'https://jainqq.org/pagetext/Indian_Antiquary_Vol_60/032552/90',
			[
				"they make statues and a small money which is not stampt with the king's coin, but which everyone has a right to make",
				'In 1726 Valentijn called it “Peguan gans, a brass mixed with lead,” and in 1727 Alexander Hamilton talks of “plenty of ganse lead, which passeth all over the Pegu Dominions for Money.”'
			]
		)
	],
	[
		'X-XKB',
		biran(
			'A further reform was introduced by Kebek, the first Chaghadaid khan to mint coins in his own name. Following the reform of Ghazan in early fourteenth-century Iran, Kebek minted a silver coin (dīnār) equivalent to six smaller silver coins (dirhams) with a new weight.'
		),
		KEBEK([
			'Until 722 all Chaghatayid (Jagatai) coins are anonymous, with only the mint and sometimes the date stated. Kibak Khan became first Chaghatayid to place his name on the coinage. He introduced a new denomination, the dinar Kebeki of about eight grams and a sixth (about 1.3 grams) the coin above, which was also known as a dirhem.'
		]),
		{
			...read(
				'Voyages d’Ibn Batoutah, trans. C. Defrémery and B. R. Sanguinetti, vol. 3 (Paris: Imprimerie nationale), pp. 38–39, on his stay with the khan Tarmashirin (read on the page image)',
				'https://archive.org/details/ldpd_5998008_002',
				[
					'Lorsque j’eus résolu de partir, après avoir séjourné près de ce sultan durant cinquante-quatre jours, il me donna sept cents dînârs d’argent et une pelisse de zibeline qui valait cent dînârs, et que je lui demandai, à cause du froid. Lorsque je la lui eus demandée, il prit mes manches et se mit à me la passer de sa propre main, marquant ainsi son humilité, sa vertu et la bonté de son caractère. Il me donna deux chevaux et deux chameaux.'
				]
			),
			lang: 'fr'
		}
	],
	[
		'X-XBA',
		book('von-glahn-1996', 56, [
			'In 1229, the grand khan Ogodei',
			'reorganized the fiscal structure of the far-flung Mongol empire by requiring the subject peoples to submit tribute in silver. The silver ingot (known in Chinese as ding, in Uighur as yastuq, and in Persian as balish) became the monetary standard of the Mongol fiscal system, though each client state continued to use its own indigenous currency.'
		]),
		read(
			'William of Rubruck, journal of 1253–55, trans. W. W. Rockhill (1900). The Journey of William of Rubruck. London: Hakluyt Society, p. 156 (on the Chinese craftsmen at Karakorum; “iascot” is probably yastuq, the balish’s Uighur name, and “Moal” the Mongols; read on the page image)',
			'https://archive.org/details/journeyofwilliam00ruys/page/156',
			"it is their custom for all sons to follow the same trade as their fathers. 'Tis for this reason that they pay such a great tribute; for they give the Moal daily a thousand five hundred iascots or cosmos; an iascot is a piece of silver weighing ten marks; so this is XV thousand marks, exclusive of the silk tissues and the provisions which they receive from them"
		),
		CATHAY([
			'the balish, whether of gold or silver, was a weight of five hundred mithkals. Wassaf, in the beginning of the fourteenth century, says the balish of gold was equal to two thousand dínárs; the balish of silver, two hundred dínárs; and the balish cháo, or of paper money, was but ten dínárs.'
		])
	],
	[
		'X-XHF',
		read(
			'Qantara, “Hafsid dinar”',
			'https://www.qantara-med.org/public/show_document.php?do_id=632&lang=en',
			'Although generally round, Hafsid dinars feature an inscription divided between the interior and exterior of a central square. The dimensions and weights of Hafsid dinars exceeded those set by Islamic legislation and those of the coins of their predecessors. This reflects the fact that the gold-producing centres of sub-Saharan Africa steadily supplied the Maghreb'
		),
		read(
			'Bank Al-Maghrib Museum, “The great gold empires”',
			'https://www.bkam.ma/museum/The-history-of-currency/The-great-gold-empires',
			'The Merinids did not strike money until the rule of Abu Bakr Ben Abd Al-Haqq in the 13th Century. In 1275, his successor, Sultan Abu Yusuf Yaqoub, revived the workshop of Fez where, like Almohad Dobla, full-fledged dinars (that is to say 4.70 g) and silver qirats were stricken.'
		),
		read(
			'Leo Africanus (finished 1526), The History and Description of Africa, tr. J. Pory (1600), ed. R. Brown (1896), vol. 3. London: Hakluyt Society, p. 725 (read on the page image)',
			'https://archive.org/details/india.history.resource.88580',
			'The golden coine of Tunis containeth fower and twenty charats apeece, that is to say, a duckat and one third part of the coine of Europe: there is a kind of siluer-money coined also, being fower square in forme, which waieth sixe charats apeece: and thirtie or two and thirtie of these peeces are equall in value to one peece of their gold coine, and they are called Nasari: the Italians call the gold-coine of Tunis Doble.'
		)
	],
	[
		'X-XEE',
		wiki('Thrymsa', [
			'was a gold coin minted in seventh-century Anglo-Saxon England',
			'Gold coins ceased to be minted completely by about 675, after which the silver sceat was minted instead.'
		]),
		read(
			'Scull, C., Minter, F., & Plouviez, J. (2016). Social and economic complexity in early medieval England. Antiquity, 90(354), 1594–1612',
			'https://www.cambridge.org/core/product/FE9E1DB3180F1390E97D97BF28B637D5/core-reader',
			'Both gold coins and sceattas are found across the settlement area with no significant clustering and very similar distributions; they cannot be explained as hoards and must therefore represent loss through transactions. Rendlesham was a place to which coin flowed disproportionately from the later sixth to the earlier eighth centuries, and it would appear that the gold coinage was circulating as currency and not just as bullion or raw material for the jeweller.'
		),
		read(
			'The Laws of Æthelberht, about 600, in Medieval Sourcebook: The Anglo-Saxon Dooms',
			'https://sourcebooks.web.fordham.edu/source/560-975dooms.asp',
			[
				"If a man slay another in the king's tun, let him make bot with fifty shillings. 6. If any one slay a freeman, fifty shillings to the king, as drihtinbeah.",
				'If there be an exposure of the bone, let bot be made with three shillings. 35. If there be an injury of the bone, let bot be made with four shillings.'
			]
		)
	],
	[
		'X-XSC',
		wiki('Sceat', [
			'was a small, thick silver coin minted in England, Frisia, and Jutland during the Anglo-Saxon period',
			'It is likely, however, that the coins were more often known to contemporaries as "pennies" (Old English: peningas), much like their successor silver coins.',
			'Minting may not have been a strictly urban or secular prerogative, and coins were used for many payments and purposes beyond pure commercial buying and selling.'
		]),
		read(
			'Richards, J. D., Naylor, J., & Holas-Clark, C. (2009). The distribution of coin finds. Internet Archaeology, 25, 3.4.1',
			'https://intarch.ac.uk/journal/issue25/2/3.4.1.html',
			[
				'The late 7th and early 8th centuries saw large-scale circulation of sceattas in numbers not equalled again until the 11th century.',
				'Most issues of sceattas ceased by around 750, although Northumbrian issues continued until'
			]
		),
		SCEATTAS(9, [
			'In the secondary phase an early attempt to maintain a similarly high standard of fineness was quickly abandoned, and in the course of time there was a gradual or stepwise decrease of the silver content.'
		])
	],
	[
		'X-NOP',
		wiki('Harald Hardrada', [
			"Under Harald's rule, Norway introduced a royal monopoly on the minting of coins. The coins minted under Harald's rule appear to have been accepted as a commonly used currency (as opposed to continued use of primarily foreign-minted coins). Minting of coins likely provided a substantial part of Harald's annual revenues."
		]),
		UMK([
			'Throughout his reign he issued pennies of one main type',
			"The silver content fell steadily and systematically from the international standard of approximately 90% to an average of only just above 30%. This debasement met with resistance. Old Norse sagas tell of men in the king's service who would not accept King Harald's coins. However, coin finds testify to these coins having been used and hoarded throughout the country."
		])
	],
	[
		'X-HUA',
		COINWEEK([
			'Stephen was crowned as the first Hungarian king in 1000 (or 1001). As a symbol of sovereignty, he received from the German emperor a replica of the Holy Lance',
			'This relic appears on a rare silver denar, probably issued at the royal capital, Esztergom, for Stephen’s coronation. The type was unknown until the discovery of about 40 pieces in a mixed hoard in 1968',
			'a hand grasps the spear, adorned with a fringed pennant. The Latin inscription is LANCEA REGIS (“Spear of the King”).',
			'Stephen’s common regular coinage began around 1020, crude denars modeled on contemporary German coins, both sides bearing a short cross with wedges in the angles',
			'“The letters are straggly and badly formed, as if made by workmen to whom writing was unfamiliar',
			'Coloman “the Learned”',
			'became king in 1096.',
			'About a dozen different denar types are known from this reign, mostly common, neatly struck on small flans (10-12 mm, about 0.35 gram)',
			'In 1217, Andrew went on Crusade to the Holy Land',
			'The cost of this adventure was so great he was forced to debase the coinage, which fell to about 75% silver.'
		])
	],
	[
		'X-XMA',
		wiki('Early Nusantara coins', [
			'The currency in Indonesia is based on weight; the most common units were the kati of 750 grams (26 oz), tahil of 38 grams (1.3 oz), masa 2.4 grams (0.085 oz) and kupang 0.6 grams (0.021 oz). These units were legal tender for tax payments.',
			'Most silver coins are round and known as "sandalwood flower" coins referring to the four-petaled flower (quatrefoil) found on the reverse. The silver coins lasted from the early 9th until the 14th century.',
			'The obverse of the sandalwood flower coins are stamped with the nagari character ma (abbreviation of masa).',
			'in the early 10th-century, the shape of one masa changed from a thick and flat coin to a thin and cup-shaped coin.',
			'The silver coins were presumably served as small change.'
		])
	]
];

/** The languages of the passages above that aren't English, Wikipedia's aside. */
export const OLDER_LANGUAGES: Record<string, string> = {
	'X-CNO': 'zh',
	'X-XKS': 'ru',
	'X-KGK': 'ru',
	'X-XYP': 'zh',
	'X-XDF': 'fr',
	'X-XCO': 'es'
};
