/**
 * Goods that were money in the Americas, and day wages of Spanish America (R-136, 2026-12-29): Aztec
 * cotton cloaks, Oaxaca's copper axe-money, Potosí's coca, Paraguay's peso hueco, Chiloé's boards, the
 * Muisca's cotton cloths, sugar in the English West Indies and California's clam-shell beads; and, added
 * 2026-12-31, the Quijos' strings of bone beads and the Pastos' (R-136's axe-money.md). Each point
 * is a rate that its source states, or simple arithmetic on one (derived). Years without one have no
 * value. The evidence, with what was left out, is in docs/research/investigations/R-136-silver-pesos/
 * REPORT.md, section 35.
 */
import type { Currency, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, read, type Citation } from '../cite.js';
import type { AncientAnchor } from './ancient.js';
import { TROY_OUNCE } from './bullion.js';
import type { Point } from './trade-units.js';

export const good = (
	id: string,
	name: string,
	aliases: string[],
	from: Year,
	to: Year,
	more: Partial<Currency> = {}
): Currency => ({
	id,
	name,
	aliases,
	minorUnits: 2,
	issuers: [],
	region: 'americas',
	validFrom: from,
	validTo: to,
	kind: 'national',
	...more
});

export const AMERICAN_GOODS: Currency[] = [
	// From the reign of Ahuitzotl (1486–1502), who gave the merchants 1,600 to trade with, to the last rate.
	good(
		'X-MXQ',
		'Aztec cotton cloak (quachtli)',
		['quachtli', 'cuachtli', 'manta', 'cotton cloak', 'cloth money', 'Aztec', 'Mexica', 'Mexico'],
		1486,
		1554
	),
	// Made in Guerrero and Oaxaca from about 1200–1300 (Hosler 2003); valued only in 1548.
	good(
		'X-MXH',
		'Mesoamerican copper axe-money',
		['axe-money', 'axe money', 'hachuela', 'tajadera', 'copper axe', 'Oaxaca', 'Mixtec', 'Zapotec'],
		1200,
		1548,
		{ wiki: 'Axe-monies' }
	),
	good(
		'X-BOC',
		'Potosí coca (basket)',
		['coca', 'cesto', 'coca leaf', 'Potosí', 'Upper Peru', 'Bolivia', 'Peru'],
		1587,
		1649
	),
	good(
		'X-PYH',
		'Paraguayan peso hueco',
		['peso hueco', 'moneda de la tierra', 'yerba mate', 'Paraguay', 'Corrientes', 'Asunción'],
		1618,
		1799
	),
	good(
		'X-CLT',
		'Chiloé alerce board',
		['tabla de alerce', 'alerce', 'real de alerce', 'board', 'Chiloé', 'Calbuco', 'Chile'],
		1740,
		1849
	),
	good(
		'X-COT',
		'Muisca cotton cloth (manta)',
		['manta', 'Muisca', 'Chibcha', 'cloth money', 'Tunja', 'Santafé', 'New Granada', 'Colombia'],
		1555,
		1603
	),
	// The chief medium of exchange from about 1640 to about 1715 (Chalmers 1893, pp. 46–47).
	good(
		'X-BBS',
		'Barbados sugar (100 lb)',
		['muscovado', 'sugar', 'sugar money', 'Barbados'],
		1640,
		1715
	),
	good(
		'X-AGS',
		'Leeward Islands sugar (100 lb)',
		['muscovado', 'sugar', 'sugar money', 'Antigua', 'Nevis', 'St Kitts', 'Montserrat'],
		1670,
		1746
	),
	// Valued in dollars from 1871; older as money.
	good(
		'X-USB',
		'California clam-shell bead',
		['shell money', 'hawok', 'clam disk', 'Pomo', 'Nisenan', 'Nishinam', 'Patwin', 'California'],
		1871,
		1897,
		{ wiki: 'Shell money' }
	),
	// From Ortegón's report of 1577 to the tribute paid in strings in 1604. Lobato de Sosa's report of about
	// 1595 has its worth in coin.
	good(
		'X-ECQ',
		'Quijos bone-bead string (carato)',
		[
			'carato',
			'chaquira',
			'bone beads',
			'bead money',
			'Quijos',
			'Baeza',
			'Napo',
			'Quito',
			'Ecuador'
		],
		1577,
		1604
	),
	// Owed as tribute from the lists of 1558 to 1616, when an inspector ended it; priced in 1570.
	good(
		'X-COQ',
		'Pasto bone-bead fathom (chaquira)',
		[
			'chaquira',
			'braza de chaquira',
			'bone beads',
			'bead money',
			'Pasto',
			'Pastos',
			'Nariño',
			'Colombia'
		],
		1558,
		1616
	)
];

// ── Aztec cloaks ──────────────────────────────────────────────────────────────
export const ROJAS = (page: number | string, quote: string | string[]) =>
	read(
		`Rojas, J. L. de (1987). La moneda indígena en México. Revista Española de Antropología Americana XVII, p. ${page}`,
		'https://revistas.ucm.es/index.php/REAA/article/download/REAA8787110075A/24801/0',
		quote
	);
const FLORENTINE = read(
	'Florentine Codex, book IX, fol. 38r, in the Online Nahuatl Dictionary, “cuachtli” (S. Wood, ed.)',
	'https://nahuatl.wired-humanities.org/content/cuachtli',
	[
		'The value of one small cape was one hundred cacao beans',
		'And the value of the following small cape was eighty cacao beans. And finally the value of the last small cape was sixty-five cacao beans.'
	]
);
const INFORMACION = read(
	'Berdan, F. (2009). Beanz meanz money! Mexicolore',
	'https://www.mexicolore.co.uk/maya/chocolate/beanz-meanz-money',
	'the Información de 1554 indicates 240 unspecified cacao beans for one quachtli or 300 Cihuatlan cacao beans'
);
export const CLOAK_MONEY = [ROJAS(79, '1.600 quachtli o mantas de algodón'), FLORENTINE];
export const CLOAKS: Point[] = [
	{
		years: [1486, 1529],
		value: 1 / 100,
		low: 1 / 100,
		high: 1 / 65,
		tier: 'D',
		source: 'rojas-1987',
		how: '100 cacao beans for the best of the three small cloaks that passed as money; the others were 80 and 65. The book was written down from Aztec elders in the 16th century and gives no year: the years here run from Ahuitzotl’s reign to the first Spanish prices.',
		cites: [FLORENTINE, ROJAS(79, '1.600 quachtli o mantas de algodón')]
	},
	{
		years: [1554, 1554],
		value: 1 / 240,
		low: 1 / 300,
		high: 1 / 100,
		tier: 'E',
		source: 'rojas-1987',
		how: '240 beans to a cloak in the inquiry of 1554 into the tribute once paid to Moctezuma, or 300 of the beans of Cihuatlán. The inquiry may be giving values from before the conquest, or larger cloaks than those of the Florentine Codex.',
		cites: [INFORMACION, FLORENTINE]
	}
];

// ── Copper axe-money ──────────────────────────────────────────────────────────
export const AXES: Point[] = [
	{
		years: [1548, 1548],
		value: 8 / 1.25,
		low: 8 / 1.25,
		high: 80,
		tier: 'D',
		source: 'hosler-2003',
		how: 'Four new axes for 5 reales, so 6.4 to the Spanish dollar (derived), by a letter from a town councillor of Oaxaca. He says that people there still dealt in such money, though a caption calls it money that “used to” pass. Medina dates the letter to 31 October 1548, Hosler to 1547. Worn ones were refused, and went ten to the real as scrap: 80 to the dollar.',
		cites: [
			read(
				'Hosler, D. (2003). Metal Production. In M. E. Smith and F. F. Berdan (eds), The Postclassic Mesoamerican World. Salt Lake City: University of Utah Press, pp. 167–169',
				'https://bhroberts.org/records/dMTmWh-0Lgse7/dorothy_hosler_discusses_metal_production_in_postclassic_mesoamerica',
				['4 of these were worth 5 reales', 'Sometime around A.D. 1200-1300']
			),
			read(
				'Medina, J. T. (1912). Las monedas usadas por los indios de América al tiempo del descubrimiento. Buenos Aires: Coni, pp. 9–10',
				'https://archive.org/details/monedasusadaspor00medi',
				[
					'31 de octubre de 1548',
					'se usan y tratan entre los naturales en moneda de metal en muy gran cantidad'
				]
			)
		]
	}
];

/** Dated witnesses to the axes as money, in order of time, for their page (R-136, axe-money.md). */
export const AXES_1528 = read(
	'Inventory of the arsenal of Mexico City, 1528, in Cobb, K. C. and others (2022). The Craft, Use, and Distribution of Axe-Monies in Mesoamerica. In Waves of Influence. Washington: Dumbarton Oaks, pp. 349 and 373',
	'https://www.researchgate.net/publication/360932120_Cobb_et_al_2020_The_Craft_Use_and_Distribution_of_Axe-Monies_in_Mesoamerica',
	'Hachuelas de cobre ques moneda de Guaxaca'
);
export const AXES_MOTOLINIA = read(
	'Motolinía, T. de (about 1541). Memoriales. Mexico City, 1903, p. 330',
	'https://archive.org/details/memorialesdefra00sngoog/page/n347',
	'En otras partes usan mucho de unas monedas de cobre cuasi de hechura de tau, de anchor de tres ó cuatro dedos, delgadas, unas más y otras menos.'
);
export const AXES_TETIQUIPA = read(
	'Relación de Tetiquipa (about 1580), in Márquez Lorenzo, E. (2021). La moneda de cobre en las sociedades mesoamericanas. Desacatos 66, p. 98',
	'https://desacatos.ciesas.edu.mx/index.php/Desacatos/article/download/2084/1582/4769',
	'las hachas de cobre que solían tributar, era moneda que corría y se vendía en los tianguis y mercados que se hacían en todos los dichos pueblos'
);
export const AXES_IXTLILXOCHITL = read(
	'Alva Ixtlilxochitl, F. de (early 17th century). Obras históricas, vol. I. Mexico City, 1891, p. 56',
	'https://archive.org/details/obras-historicas-i-fernando-de-alva-ixtlilxochitl/page/n44',
	'Esta moneda no ha mucho tiempo que la han dejado los de Tultepec del mar del Sur'
);

// ── The Quijos' bone beads ────────────────────────────────────────────────────
// Diego de Ortegón's report of 1577 is in print whole (Oberem 1958), read on the page image. Diego Lobato
// de Sosa's memorial of about 1595 (f. 1v) wasn't seen: Oberem, Hartmann and Salomon report it, the last
// two after Oberem at least in part. Oberem's book (1980) gives it most fully.
/** The same page has a claim about payment for sex, which isn't used or quoted (docs/sensitivities.md). */
const ORTEGON = (quote: string) =>
	read(
		'Ortegón, D. de (1577), report on the province of Quijos, ff. 2–3, in Oberem, U. (1958). Diego de Ortegóns Beschreibung der «Gobernación de los Quijos, Zumaco y la Canela». Zeitschrift für Ethnologie 83, p. 235',
		'https://digi.evifa.de/viewer/image/1552306660907/245/',
		quote
	);
const SALOMON = (page: number | string, quote: string | string[]) =>
	read(
		`Salomon, F. (2011). Los señores étnicos de Quito en la época de los incas, 2nd ed. Quito: Instituto Metropolitano de Patrimonio and Universidad Andina Simón Bolívar, ${typeof page === 'number' ? 'p.' : 'pp.'} ${page}`,
		'https://openlibrary.org/books/OL31294730M',
		quote
	);
const OBEREM = (page: number, quote: string | string[]) =>
	read(
		`Oberem, U. (1974). Trade and Trade Goods in the Ecuadorian Montaña. In P. J. Lyon (ed.), Native South Americans, p. ${page}`,
		`https://books.google.com/books?id=KTr7DwAAQBAJ&pg=PA${page}`,
		quote
	);
/** Page 203 repeats Ortegón's claim about payment for sex, which isn't used or quoted. */
const LOS_QUIJOS = (page: number, quote: string | string[]) =>
	read(
		`Oberem, U. (1980). Los Quijos: Historia de la transculturación de un grupo indígena en el Oriente Ecuatoriano. Otavalo: Instituto Otavaleño de Antropología, p. ${page}`,
		'https://www.ioaotavalo.com.ec/download/pendoneros_n16/',
		quote
	);
const HARTMANN = (quote: string | string[]) =>
	read(
		`Hartmann, R. (1971), in Archiv für Völkerkunde 25, p. 44`,
		'https://books.google.com/books?id=DncLAAAAIAAJ&q=mitayos',
		quote
	);
export const CARATO_MARKET = ORTEGON(
	'de ocho a ocho dias en ciertas partes tienen señaladas donde se juntan a un mercado que llaman ellos gato y alli venden lo que tienen asi rropa como joyas de oro comyda e otras cosas de la tierra trocando uno por otro'
);
const TOMIN = 'una de estas chaquiras correspondía al valor de un tomín (= un real)';
const MITAYOS = 'Servían para pagar a los mitayos';
const CARATO_TOMIN = HARTMANN(TOMIN);
export const CARATO_MITAYOS = HARTMANN(MITAYOS);
export const CARATO_WORTH = HARTMANN([TOMIN, MITAYOS]);
export const CARATO_UNIT = ORTEGON(
	'tienen una manera de rresgate que llaman carato que son unos hilillos de quentas pequeñas de huesso como abalorio que tienen veynte y cuatro quentezuelas e se alquylan entre ellos por un dia para trabajar e dan sus comydas e rresgates por ello'
);
const CARATO_VALUED = SALOMON(
	174,
	'Hacia 1595, Diego Lobato de Sosa informó sobre su equivalencia en moneda, avaluando la sarta en un tomín'
);
/**
 * The strings given in 1604, in the words nearest the record. Officials called it a loan to the king; Salomon and
 * Gutiérrez Marín call it tribute, and Oberem a special tax.
 */
export const CARATO_1604 = read(
	'Gutiérrez Marín, W. (2002). Baeza, la ciudad de los Quijos: su historia desde el siglo XVI al siglo XIX. Quito: Abya-Yala, p. 92, the first two quotes from Rumazo González, La Región Amazónica del Ecuador en el Siglo XVI, p. 240',
	'https://digitalrepository.unm.edu/abya_yala/535/',
	[
		'En 1604 la Audiencia hacía una recolección de fondos para un préstamo a su majestad',
		'que dieron parte de esto en chaquira, que es moneda de la tierra',
		'Estamos seguros que este tributo realizado por los naturales al Rey fue bajo presión'
	]
);
export const CARATO_TAX = LOS_QUIJOS(
	203,
	'en parte los Quijos pagaban un impuesto especial con estos collares'
);
export const CARATO_TRIBUTE = SALOMON(174, 'en 1604 algunos quijos pagaron su tributo en carato');
/** From the same memorial. */
export const CARATO_CARRIERS = LOS_QUIJOS(
	95,
	'les exigen servicios de cargadores mal pagados o sin pago'
);
/** Oberem's account of the memorial: a string was worth a tomín, and was a week's pay. */
export const CARATO_WEEK = LOS_QUIJOS(203, [
	'Un collar por valor de un tomin',
	'era la remuneración semanal —desde luego muy baja—',
	'de un indio que tenía que acarrear leña y comida para los caballos'
]);
export const CARATO_END = OBEREM(
	356,
	'The old forms of trade reported to us, especially from Hatunquijos, are not found after the 17th century.'
);
/** Where the Quijos lived, and their rising. */
export const QUIJOS_LAND = read(
	'Ospina, P. (1992). La región de los Quijos: una tierra despojada de poderes (1578–1608). Procesos 3, pp. 4–5',
	'https://dialnet.unirioja.es/descarga/articulo/8825557.pdf',
	[
		'El territorio propiamente Quijo estaba ubicado entre los ríos Coca y Napo',
		'La rebelión de 1578 fue el inicio de un nuevo período para la región.'
	]
);
const QUITO_REPORTS = 'Relaciones geográficas de Indias: Perú, vol. III. Madrid, 1897';
/** The low gold of Quito's markets: what it was worth, and its fineness. */
const MARKET_GOLD = read(
	`Report of the treasury officers of Quito, 1576, in ${QUITO_REPORTS}, p. 2`,
	'https://archive.org/details/b24871771_0003/page/n49',
	'vale un peso de plata marcada un peso y dos tomines deste oro, y sale despues de fundido á once y á doce y á trece y á catorce quilates'
);
const OFFICES = `Report on the offices of the Audiencia of Quito, 1582 or soon after, in ${QUITO_REPORTS}`;
/** The gold of the tribute assessments that the Audiencia made to the end of 1582. */
const TRIBUTE_GOLD = read(
	`${OFFICES}, p. 24`,
	'https://archive.org/details/b24871771_0003/page/n71',
	'Está tasado cada indio de los encomendados de esta cibdad á peso y medio de oro de diez y nueve quilates y tres granos'
);
const QUITO_TOMIN = [
	MARKET_GOLD,
	read(`${OFFICES}, p. 25`, 'https://archive.org/details/b24871771_0003/page/n72', [
		'por cédula nueva y general se los mandan pagar en el dicho oro á razon de á 556 maravedis cada un peso de los dichos quilates',
		'un peso de la dicha plata, que vale nueve reales'
	])
];
/**
 * What a tomín could be in the Audiencia of Quito then, in reales (derived). Low gold of the markets:
 * 10 tomines to a silver peso of 9 reales. Good gold, 22½ carats: an eighth of a peso of 556 maravedís, at 34
 * to the real. The older rate, 450, would make it 1.65.
 */
const LOW_GOLD_TOMIN = 9 / 10;
const GOOD_GOLD_TOMIN = 556 / 8 / 34;
const TOMIN_RANGE =
	'By reports of 1576 and about 1582, a tomín at Quito could be worth from nine tenths of a real, in the low gold of its markets, to about two, in good gold: 8.9 to 3.9 strings to the dollar (derived).';
const CARATO_RATE = [
	CARATO_WEEK,
	OBEREM(348, 'one of these strings was worth one tomín'),
	OBEREM(357, 'The tomín is an old silver coin (= 1 real = 1/8 peso)'),
	CARATO_TOMIN,
	CARATO_VALUED,
	...QUITO_TOMIN
];
export const CARATOS: Point[] = [
	{
		years: [1577, 1594],
		value: 8,
		low: 8 / GOOD_GOLD_TOMIN,
		high: 8 / LOW_GOLD_TOMIN,
		tier: 'E',
		source: 'oberem-1980',
		how: `An estimate: the rate reported about 1595, one silver real a string, carried back to 1577, across the Quijos’ rising of 1578. ${TOMIN_RANGE}`,
		cites: CARATO_RATE
	},
	{
		years: [1595, 1595],
		value: 8,
		low: 8 / GOOD_GOLD_TOMIN,
		high: 8 / LOW_GOLD_TOMIN,
		tier: 'D',
		source: 'oberem-1980',
		how: `One tomín a string between Spaniards and Indigenous people, by Diego Lobato de Sosa’s report of about 1595, as historians give it, the later ones after the first at least in part. They take the tomín as a silver real, an eighth of the Spanish dollar. ${TOMIN_RANGE}`,
		cites: CARATO_RATE
	},
	{
		years: [1596, 1604],
		value: 8,
		low: 8 / GOOD_GOLD_TOMIN,
		high: 8 / LOW_GOLD_TOMIN,
		tier: 'E',
		source: 'oberem-1980',
		how: `An estimate: the rate reported about 1595, one silver real a string, carried on to 1604, when Indigenous people at Baeza gave strings towards what officials called a loan to the king, under pressure by one historian’s account. ${TOMIN_RANGE}`,
		cites: [...CARATO_RATE, CARATO_1604]
	}
];

// ── Coca at Potosí ────────────────────────────────────────────────────────────
const BAKEWELL = read(
	'Bakewell, P. (1989). Mineros de la Montaña Roja. Madrid: Alianza, p. 199, in Compendio de historia económica del Perú II (Lima: BCRP), appendix, table VI.1.3',
	'https://estadisticas.bcrp.gob.pe/estadisticas/series/documentos/Anexo-CHE-Tomo-II-630.pdf',
	['Coca (cesto)', '272 maravedís']
);
export const ACOSTA = read(
	'Acosta, J. de (1590), quoted in Medina, J. T. (1912). Las monedas usadas por los indios de América. Buenos Aires: Coni, p. 11',
	'https://archive.org/details/monedasusadaspor00medi',
	'En el Perú sirve de lo mismo la coca'
);
const coca = (years: [Year, Year], pesos: number, sales: number): Point => ({
	years,
	value: 1 / pesos,
	tier: sales >= 5 ? 'C' : 'D',
	source: 'bakewell-1989',
	how: `A basket of coca at Potosí was ${pesos.toFixed(2)} pesos of 8 reales, the average of ${sales} sale${sales === 1 ? '' : 's'} before notaries. It is the price of coca as goods, at a town where it also served as money.`,
	cites: [BAKEWELL, ACOSTA]
});
export const COCA: Point[] = [
	coca([1587, 1587], 11.43, 4),
	coca([1589, 1589], 10.86, 32),
	coca([1604, 1604], 9.64, 5),
	coca([1609, 1609], 7, 1),
	coca([1614, 1614], 8.12, 4),
	coca([1620, 1621], 6.84, 3),
	coca([1625, 1625], 7.16, 9),
	coca([1630, 1630], 6.21, 18),
	coca([1635, 1636], 4.77, 7),
	coca([1649, 1649], 5.51, 4)
];

// ── Paraguay's peso hueco ─────────────────────────────────────────────────────
export const SAGUIER = (page: number | string, quote: string | string[]) =>
	read(
		`Saguier, E. R. Un debate inconcluso en América Latina, vol. XIII, ch. 4, ${/–/.test(String(page)) ? 'pp.' : 'p.'} ${page}`,
		'https://www.er-saguier.org/obras/udhielal/pdfs/Tomo_13/0-AG-04.pdf',
		quote
	);
/** Montoya's spelling, with the long s written as s; read on the page images of the first edition. */
export const MONTOYA = (folio: string, quote: string | string[]) =>
	read(
		`Ruiz de Montoya, A. (1639). Conquista espiritual hecha por los religiosos de la Compañía de Jesús en las provincias del Paraguay, Paraná, Uruguay y Tape. Madrid: Imprenta del Reyno, ${folio}`,
		'https://archive.org/details/A1100623',
		quote
	);
export const PESO_HUECO: Point[] = [
	{
		years: [1618, 1620],
		value: 8 / 6,
		tier: 'C',
		source: 'saguier-peso-hueco',
		how: 'Six silver reales by the royal order of October 1618, paid as 6¼ lb of cotton or tobacco, or 12½ lb of yerba mate. It is the legal rate; the goods were soon worth less.',
		cites: [SAGUIER(3, 'equivalentes a seis reales de plata')]
	},
	{
		years: [1621, 1621],
		value: 3,
		tier: 'D',
		source: 'saguier-peso-hueco',
		how: 'Three to the silver peso in 1621, by Garavaglia (1983) as Saguier cites him.',
		cites: [SAGUIER(3, 'alcanzando una paridad de uno a tres')]
	},
	{
		years: [1639, 1639],
		value: 3,
		tier: 'C',
		source: 'ruiz-de-montoya-1639',
		how: 'Three in goods for a silver peso of eight reales, by the Jesuit Antonio Ruiz de Montoya, who had worked in the province; his book came out in 1639. It is the rate of 1621, so the years between are joined.',
		cites: [
			MONTOYA(
				'f. 2',
				'por vn patacon de ocho reales de plata dan tres pesos huecos, en frutos de la tierra'
			)
		]
	},
	{
		years: [1789, 1799],
		value: 4,
		tier: 'D',
		source: 'saguier-peso-hueco',
		how: 'Two silver reales at the end of the eighteenth century, in trade, at the treasury and in the provincial courts. In a lawsuit of 1789, 12 reales in goods were reckoned as 3 in silver, the same rate. The law still said six reales to the peso.',
		cites: [
			SAGUIER(
				6,
				'valiendo cada una de ellas 12 reales huecos, que se reputan por 3 reales de plata'
			),
			SAGUIER(4, 'comunmente no se aprecia en más que en dos reales')
		]
	}
];

// ── Chiloé's boards ───────────────────────────────────────────────────────────
export const URBINA = (page: number | string, quote: string | string[]) =>
	read(
		`Urbina, M. X. (2011). Análisis histórico-cultural del alerce en la Patagonia septentrional occidental, Chiloé, siglos XVI al XIX. Magallania 39 (2), p. ${page}`,
		'https://www.redalyc.org/pdf/506/50621641005.pdf',
		quote
	);
export const BOARD_MONEY = URBINA(65, 'sirven de moneda');
const board = (
	years: [Year, Year],
	reales: number,
	tier: Tier,
	how: string,
	quote: string
): Point => ({
	years,
	value: 8 / reales,
	tier,
	source: 'urbina-2011',
	how,
	cites: [URBINA(63, quote), BOARD_MONEY]
});
export const BOARDS: Point[] = [
	board(
		[1740, 1760],
		2.5,
		'D',
		'2½ silver reales a board in the middle of the eighteenth century, when its size was fixed at 2½ varas by 12 inches.',
		'avaluadas cada una en 2 ½ reales de plata'
	),
	board(
		[1780, 1782],
		1,
		'C',
		'One real a board in payment of the yearly tribute set for Indigenous men in 1780, when their forced service was abolished: 40 boards for 5 pesos.',
		'en 40 tablas de alerce, recibiéndose a un real cada una'
	),
	board(
		[1783, 1783],
		1.25,
		'C',
		'1¼ reales a board in Chiloé in 1783, and 4 reales at Lima.',
		'una tabla de alerce valía en Chiloé 1¼ real'
	),
	board(
		[1788, 1788],
		1.375,
		'D',
		'1⅜ reales a board “a couple of years” after 1786, for one of 3 varas. In 1786 another writer had it under 3 reales.',
		'1 y 3/8 real de plata'
	),
	board(
		[1790, 1790],
		(809 * 8 + 4.5) / 8365,
		'C',
		'8,365 boards sold to a ship of Lima for 809 pesos 4½ reales in 1790, about ¾ real each (derived).',
		'8.365 tablas de alerce se vendieron a un barco de Lima en 809 pesos y 4 ½ reales'
	),
	{
		years: [1842, 1842],
		value: 32,
		tier: 'C',
		source: 'urbina-2011',
		hub: 'X-CLS',
		how: 'Four boards to the real at Calbuco in 1842, so 32 to the peso (derived), though “a board” was still the local word for a real.',
		cites: [URBINA(65, '4 tablas equivalían a un real en 1842'), BOARD_MONEY]
	}
];

// ── Muisca cloths ─────────────────────────────────────────────────────────────
const VANEGAS = (page: number, quote: string | string[]) =>
	read(
		`Vanegas Durán, C. M. (2018). Los textiles indígenas en la época colonial. Historia y Sociedad 35, p. ${page}`,
		'https://www.redalyc.org/pdf/3803/380370401002.pdf',
		quote
	);
export const VANEGAS_THESIS = (page: number, quote: string | string[]) =>
	read(
		`Vanegas Durán, C. M. (2016). Doctoral thesis, UNAM, p. ${page}`,
		'https://ru.dgb.unam.mx/bitstream/20.500.14330/TES01000745627/3/0745627.pdf',
		quote
	);
const GOLD_PESO = VANEGAS_THESIS(
	83,
	'cuyo peso aproximado era de 4.6 gramos de oro de 22.5 quilates (450 maravedís)'
);
export const CLOTH_MONEY = VANEGAS_THESIS(
	130,
	'fue un medio de cambio, modo de pago y medida de valor'
);
const PESO_WEIGHT = 4.6;
/** Cloths to the troy ounce of fine gold, from gold pesos of so many carats for one. */
const cloth = (
	years: [Year, Year],
	pesos: number,
	carats: number,
	tier: Tier,
	how: string,
	cite: Citation,
	range?: [number, number]
): Point => {
	const each = (p: number) => TROY_OUNCE / ((p * PESO_WEIGHT * carats) / 24);
	return {
		years,
		value: each(pesos),
		...(range ? { low: each(range[1]), high: each(range[0]) } : {}),
		tier,
		source: 'vanegas-2018',
		how: `${how} At 4.6 g to the gold peso, that is ${((pesos * PESO_WEIGHT * carats) / 24).toFixed(1)} g of fine gold (derived).`,
		cites: [cite, GOLD_PESO, CLOTH_MONEY]
	};
};
const TABLE_2 = VANEGAS(
	41,
	'El valor de la docena está dado en pesos de oro de a veinte y dos quilates'
);
const auction = (years: [Year, Year], dozen: number, least: number, most: number): Point =>
	cloth(
		years,
		dozen / 12,
		22,
		'C',
		`Cotton cloths that Muisca towns had to pay as tribute, auctioned by the Crown: ${dozen.toFixed(2)} gold pesos of 22 carats a dozen on average (derived), from ${least} to ${most}.`,
		TABLE_2,
		[least / 12, most / 12]
	);
export const CLOTHS: Point[] = [
	{
		...cloth(
			[1555, 1555],
			5.5 / 8,
			22.5,
			'E',
			'Five or six tomines, eighths of a gold peso, in 1555. The gold’s fineness isn’t given: the standard 22½ carats is assumed, and the range goes down to the 7½ carats of the poorest gold paid as tribute.',
			VANEGAS(55, 'En 1555 una manta costaba cinco o seis tomines'),
			[5 / 8, 6 / 8]
		),
		high: TROY_OUNCE / (((5 / 8) * PESO_WEIGHT * 7.5) / 24)
	},
	cloth(
		[1558, 1559],
		1,
		20,
		'D',
		'One gold peso of 20 carats at the end of the 1550s.',
		VANEGAS(55, 'a finales de esa década era ya de un peso de veinte quilates')
	),
	cloth(
		[1580, 1584],
		(10 + 9.125 + 8.75 + 12 + 9) / 5 / 12,
		22,
		'D',
		'Tribute cloths of one town, Fusagasugá: 8¾ to 12 gold pesos a dozen in 1580–84, averaged. In 1583 and 1584 the town paid in gold instead.',
		VANEGAS(42, 'Remate de mantas de Fusagasugá, 1580-1584'),
		[8.75 / 12, 1]
	),
	auction([1587, 1587], 11.828, 9, 13),
	auction([1588, 1588], 13.066, 9, 14),
	auction([1589, 1589], 12.135, 12, 12.5),
	auction([1590, 1590], 11.771, 9.125, 12.625),
	auction([1591, 1591], 11.951, 11, 14.25),
	auction([1592, 1592], 10.746, 9.5, 12.125),
	auction([1593, 1593], 11.506, 10, 12),
	auction([1594, 1595], 12.939, 11, 15),
	cloth(
		[1597, 1597],
		13 / 12,
		20,
		'D',
		'13 gold pesos of 20 carats a dozen at Chocontá and Ubaté in 1597, the dearest of the district by the account of another town.',
		VANEGAS(55, 'a razón de trece pesos de veinte quilates docena')
	),
	cloth(
		[1599, 1603],
		2,
		13,
		'D',
		'Two gold pesos of 13 carats, the value set for tribute in 1599–1603.',
		VANEGAS_THESIS(108, ['Valor en pesos 13 quilates', '33,783 2 ps 67,566'])
	)
];

// ── The Pastos' bone beads ────────────────────────────────────────────────────
// Salomon reports the book of the tribute assessment of San Juan de Pasto and Almaguer, 1570–71 (AGI, Quito
// 60:2), which wasn't seen. He gives its price for a fathom, and the uses of the beads. Calero, who read the
// same book, gives the tribute of one town, the pay of forced workers and the end of payment in beads.
const CALERO = (page: number | string, quote: string | string[]) =>
	read(
		`Calero, L. F. (1997). Chiefdoms under Siege: Spain’s Rule and Native Adaptation in the Southern Colombian Andes, 1535–1700. Albuquerque: University of New Mexico Press, ${/–/.test(String(page)) ? 'pp.' : 'p.'} ${page}`,
		'https://openlibrary.org/books/OL987283M',
		quote
	);
export const CHAQUIRA_SEEDS = CALERO(
	74,
	'Chaquira consisted of seeds and seashells used for beads, an article that the Indians seemingly had long used for exchange and commerce.'
);
export const CHAQUIRA_QUASI = CALERO(
	33,
	'The conspicuous use of ropes of beads (cháquira) as an item of tribute to the Spaniards and as a item of wealth in burial places suggests that these beads had a quasi-monetary value.'
);
/** The beads of the tribute lists and those found in graves, as one thing. */
export const CHAQUIRA_GRAVES = CALERO(
	39,
	'The persistence of the latter item in all tribute lists and its wide association with burial places may suggest its use as currency'
);
export const CHAQUIRA_ENDED = CALERO(140, [
	'In 1616, Oidor Luis de Quiñones paid the first comprehensive seventeenth-century visit to the district of Pasto.',
	'He abolished payment in cháquira, a change that suggests that cash had taken over as the means of exchange.'
]);
/** The evidence that the price list seems to come from: its leaf, 217v, is within these. */
const CHAQUIRA_INFORMANTS = CALERO(
	'199, n. 17',
	'local senior encomenderos and clery members regarding the economic conditions of the Indians and their resource base. This informants’ report is found in AGI Quito 60, ff. 206–218.'
);
/**
 * Gualmatán's tribute, 21 tomines a head. At Salomon's prices: the peso 8, the cloth 12 (six fathoms) and the
 * half fathom 1, which leaves nothing for the chicken (derived).
 */
const GUALMATAN = CALERO('74–76', [
	'one gold peso, one cotton cloth, one chicken, and half a braza of cháquira',
	'Tribute per tributary amounted to a total of 2 pesos 5 reales.'
]);
export const CHAQUIRA_PRICE = SALOMON(
	362,
	'De acuerdo con una lista de precios de 1570 (AGI/S Aud. Quito 60: 2:f.217v), cada braza valía dos tomines de oro o, en otras palabras, la sexta parte del valor de una manta de algodón, dos tercios del de una libra de algodón hilado o un cuarto del de una carga de ají.'
);
export const CHAQUIRA_TRIBUTE = SALOMON(
	362,
	'desde los 1550 se volvió un tributo igualmente ubicuo exigido por los encomenderos para su propio uso. La cuota usual era de “media braza” o “una braza” por tributario por año al señor étnico y un monto igual al encomendero.'
);
const RED_OR_WHITE = [
	'Las “cuentas coloradillas o de hueso blanco” aparecen por una larga faja de la Sierra norte',
	'En Colombia, eran producidos en enormes cantidades para el tributo de todas clases incluso el tributo a los españoles',
	'Igual que el oro, eran intercambiables por bienes de todas clases. Las fuentes son unánimes al decir que eran de hueso, y de color rojo o blanco.'
];
export const CHAQUIRA_MONEY = SALOMON(174, RED_OR_WHITE);
export const CHAQUIRA_NOT_SHELL = SALOMON(
	175,
	'Difícilmente uno puede suponer que cualquier observador, mucho menos todos ellos, confundiera concha con hueso'
);
/** Bone, in a report on a district that took in the Pasto towns of Carchi (Huaca, Tuza, Puntal and Tulcán). */
export const CHAQUIRA_BONE = read(
	`Paz Ponce de León, S. de (1582). Relación y descripción de los pueblos del partido de Otavalo, in ${QUITO_REPORTS}, p. 111`,
	'https://archive.org/details/b24871771_0003/page/n158',
	[
		'Los pueblos de todo este corregimiento tenían antiguamente en cada pueblo ó parcialidad su cacique',
		'eceto de los indios mercaderes, que estos no servian á sus caciques como los demas, sólo pagaban tributo de oro y mantas y chaquira de hueso blanco ó colorado.'
	]
);
export const CHAQUIRA_BONE_TOWNS = read(
	`Paz Ponce de León, S. de (1582). Relación y descripción de los pueblos del partido de Otavalo, in ${QUITO_REPORTS}, p. 107`,
	'https://archive.org/details/b24871771_0003/page/n154',
	'Hay en el distrito de mi corregimiento otros dos pueblos llamados Los Tulcanes'
);
/** A doubt that the beads were money before Spanish rule. */
export const CHAQUIRA_DOUBT = read(
	'Bernal Vélez, A. (1998). Circulación de productos entre los Pastos. Siglo XVI. Thesis, Universidad de los Andes, Bogotá, pp. 89–90',
	'https://www.academia.edu/34052996/Circulaci%C3%B3n_de_productos_entre_los_Pastos_en_el_siglo_XVI.pdf',
	[
		'Si las chaquiras y otros tipos de cuentas sirvieron como monedas o patrones de cambio está aún por comprobarse.',
		'Es probable que su circulación generalizada y su función como moneda sea una imposición española.'
	]
);
/** Salomon quotes Cieza for the Pastos' beads; Cieza wrote it of Petecuy's people, in the chapter on Cali's towns. */
export const CHAQUIRA_CIEZA = SALOMON(
	362,
	'descrita localmente por Cieza como “grandes ramales de pequeñas cuentas de hueso menudas, blancas y coloradas, que llaman chaquira”'
);
export const CHAQUIRA_CALI = read(
	'Cieza de León, P. de (1553). La crónica del Perú, chapter 28, on the towns subject to Cali. Madrid: Calpe, 1922, p. 93',
	'https://archive.org/details/lacrnicadelper00ciez/page/n132',
	'Traen atados grandes ramales de cuentas de hueso menudas, blancas y coloradas, que llaman chaquira.'
);
/** The first of his passages on their page, which cites them all together. */
export const CHAQUIRA_FIRST = SALOMON('174 and 361–62', RED_OR_WHITE);
/** A settler's evidence of 1570, on the Pastos' markets. */
export const CHAQUIRA_MARKET = SALOMON(361, [
	'lo mesmo petates que los hazen en cantidad y los venden por oro y chaquira',
	'corrobora que el oro y la chakira eran objetos de riqueza cuasi-monetarios'
]);
export const CHAQUIRA_1558 = read(
	'Tribute list of Chapal, 30 November 1558, by Bishop García Díez Arias and Tomás López, from Ares Queija, B. (1989), Libro de tributos 1558–1559 (Madrid), in Cortés Moreno, J. V., El tributo de los indios (Puerres, Nariño)',
	'https://puerres.com.co/cultura/historia-cultura/el-tributo-de-los-indios/',
	'ziento y quarenta y quatro bracas de chaquira'
);
export const PASTO_LAND = SALOMON(
	386,
	'habitaba la parte sur de la actual provincia de Nariño, Colombia, y las partes vecinas a ella del Carchi'
);
/** Fathoms to the troy ounce of fine gold, at two tomines, eighths of a peso, of so many carats. */
const fathoms = (carats: number) => TROY_OUNCE / (((2 / 8) * PESO_WEIGHT * carats) / 24);
const TRIBUTE_CARATS = 19.75;
const FATHOM_HOW = `The gold’s fineness isn’t given: the 19¾ carats of the Audiencia of Quito’s tribute assessments is assumed, ${(TROY_OUNCE / fathoms(TRIBUTE_CARATS)).toFixed(2)} g of fine gold a fathom (derived). The range is from the 22½ carats of good gold to the 11 of the poorest in Quito’s markets.`;
const fathom = (years: [Year, Year], tier: Tier, how: string, more: Citation[] = []): Point => ({
	years,
	value: fathoms(TRIBUTE_CARATS),
	low: fathoms(22.5),
	high: fathoms(11),
	tier,
	source: 'salomon-2011',
	how: `${how} ${FATHOM_HOW}`,
	cites: [CHAQUIRA_PRICE, ...more, TRIBUTE_GOLD, MARKET_GOLD, GOLD_PESO]
});
export const FATHOMS: Point[] = [
	fathom(
		[1558, 1569],
		'E',
		'An estimate: the price of 1570, two gold tomines a fathom of beads, carried back to 1558, when Pasto towns already had to pay beads by the fathom as tribute.',
		[CHAQUIRA_1558]
	),
	fathom(
		[1570, 1570],
		'D',
		'Two tomines, eighths of a gold peso, for a fathom of beads, by a price list of 1570 in the book of a Spanish tribute assessment, as a historian gives it. The list seems to come from the evidence of senior settlers and clergy. Its prices for a cloth and for beads, with a gold peso, make up the whole tribute of a man at Gualmatán as another historian gives it, though he also owed a chicken (derived).',
		[CHAQUIRA_INFORMANTS, GUALMATAN]
	),
	fathom(
		[1571, 1616],
		'E',
		'An estimate: the price of 1570, two gold tomines a fathom of beads, carried on to 1616, when an inspector of the Pasto towns ended the payment of tribute in beads. No later price was found, so the later years are the least sure.',
		[CHAQUIRA_ENDED]
	)
];

// ── Sugar in the English West Indies ──────────────────────────────────────────
const CHALMERS = (page: number, quote: string | string[]) => book('chalmers-1893', page, quote);
const SUGAR_MONEY = CHALMERS(46, 'became the principal medium of exchange');
export const AFRICAN_COMPANY = read(
	'Pitman, F. W. (1917). The Development of the British West Indies, 1700–1763. New Haven: Yale University Press, p. 129',
	'https://archive.org/details/developmentofbri00pitmuoft',
	[
		'In wch Islands their Sale hath been always for Pounds of Sugar',
		'was Estimated at 12s 6d Sterling mony',
		'but 6s & 5d'
	]
);
const HARLOW = (page: number, quote: string) =>
	read(
		`Harlow, V. T. (1926). A History of Barbados, 1625–1685. Oxford: Clarendon Press, p. ${page}`,
		'https://archive.org/details/historyofbarbado0000unse',
		quote
	);
export const BARBADOS_SUGAR: Point[] = [
	{
		years: [1652, 1652],
		value: 1,
		tier: 'D',
		source: 'harlow-1926',
		how: '20 shillings a hundred pounds, which Harlow calls the current price of 1652.',
		cites: [HARLOW(313, 'the then current price of 20s. per 100 lb.'), SUGAR_MONEY]
	},
	{
		years: [1663, 1664],
		value: 20 / 15,
		tier: 'D',
		source: 'harlow-1926',
		how: '15 shillings a hundred pounds, about the current price in 1663–64.',
		cites: [HARLOW(312, 'at that time the approximate current price in Barbados'), SUGAR_MONEY]
	},
	{
		years: [1667, 1667],
		value: 20 / 16,
		low: 20 / 16,
		high: 2,
		tier: 'C',
		source: 'chalmers-1893',
		how: 'Raised by the Assembly from 10 to 16 shillings a hundred pounds, as the governor wrote on 16 September 1667.',
		cites: [
			CHALMERS(
				47,
				'raised their coin, that is Muscovado, from 10 s. per 100 lbs., to pass in pay for 16 s.'
			)
		]
	},
	{
		years: [1668, 1668],
		value: 240 / 200,
		tier: 'C',
		source: 'chalmers-1893',
		how: 'Twopence a pound, 16s. 8d. a hundred, by the act of 29 April 1668. It was repealed in February 1669 for harming the island’s credit.',
		cites: [CHALMERS(47, 'this price was repealed by Act of 19th February')]
	},
	{
		years: [1670, 1700],
		value: 20 / 12.5,
		low: 20 / 12.5,
		high: 20 / 10,
		tier: 'C',
		source: 'chalmers-1893',
		how: '12s. 6d. a hundred pounds, the rating of the acts from 1670 to 1692. Acts of 1681 and 1685 took arrears of tax at 10 shillings, the end of the range. It is a legal rating, not a market price; in the early 1680s a planter got about 10 shillings.',
		cites: [
			CHALMERS(47, 'was the standard rating of sugar in the West Indies'),
			HARLOW(260, 'the planter actually received about ten shillings'),
			SUGAR_MONEY
		]
	}
];
export const LEEWARD_SUGAR: Point[] = [
	{
		years: [1670, 1700],
		// Shillings: 12s. 6d. a hundred pounds, and 6s. a piece of eight; 4s. 6d. sterling to it in 1687.
		value: 6 / 12.5,
		low: 6 / 15,
		high: 4.5 / (6 + 5 / 12),
		tier: 'D',
		source: 'chalmers-1893',
		how: '12s. 6d. a hundred pounds in the four islands’ acts, with the piece of eight at 6 shillings, so a little over two of them (derived). It was 15 shillings in Nevis in 1672–80. The Royal African Company, which sold enslaved Africans in these islands for sugar, wrote in 1687 that sugar taken at 12s. 6d. had long cleared nearly that in England, but only 6s. 5d. sterling in the last year, the top of the range. By 1700 sugar was worth more than the rating.',
		cites: [
			CHALMERS(61, [
				'the regular rating enacted in the four Islands was',
				'in the Leeward Islands, passed for only'
			]),
			AFRICAN_COMPANY,
			CHALMERS(62, 'are advanced in their vallew much more than formerly')
		]
	},
	{
		years: [1717, 1717],
		value: 1,
		tier: 'D',
		source: 'chalmers-1893',
		hub: 'X-KNC',
		how: '20 shillings a hundred pounds, the fixed rate in St Kitts in 1717. Sugar more often passed at its price of the day.',
		cites: [
			CHALMERS(
				62,
				'The fixed rate per 100 lbs. was 20s. in St. Kitts in 1717, and in Nevis in 1746.'
			)
		]
	},
	{
		years: [1746, 1746],
		value: 1,
		tier: 'D',
		source: 'chalmers-1893',
		hub: 'X-KNN',
		how: '20 shillings a hundred pounds, the fixed rate in Nevis in 1746. Sugar more often passed at its price of the day.',
		cites: [
			CHALMERS(
				62,
				'The fixed rate per 100 lbs. was 20s. in St. Kitts in 1717, and in Nevis in 1746.'
			)
		]
	}
];

// ── California's clam-shell beads ─────────────────────────────────────────────
const KROEBER = read(
	'Kroeber, A. L. (1925). Handbook of the Indians of California. Washington: Bureau of American Ethnology, Bulletin 78, p. 359',
	'https://archive.org/details/handbookofindian00kroe_0',
	'The thinnest disks were rated 80 to an American dollar, good beads 80 to 4 dollars, exceptionally thick ones 5 to a dollar.'
);
const KROEBER_POMO = read(
	'Kroeber, A. L. (1925). Handbook of the Indians of California. Washington: Bureau of American Ethnology, Bulletin 78, p. 256',
	'https://archive.org/details/handbookofindian00kroe_0',
	'the unit of exchange was 400 clam-shell beads for $2.50'
);
export const BEAD_MONEY = read(
	'Kroeber, A. L. (1925). Handbook of the Indians of California. Washington: Bureau of American Ethnology, Bulletin 78, p. 248',
	'https://archive.org/details/handbookofindian00kroe_0',
	'The Pomo were the principal purveyors of money to central California.'
);
export const BEAD_MAKING = read(
	'Kroeber, A. L. (1925). Handbook of the Indians of California. Washington: Bureau of American Ethnology, Bulletin 78, pp. 248–249',
	'https://archive.org/details/handbookofindian00kroe_0',
	[
		'The Pomo were the principal purveyors of money to central California. The chief source of supply was Bodega Bay, in Coast Miwok territory, where a large clam abounded',
		'The shells were broken up, ground approximately round on sandstone, bored, strung, and then finished by being rolled on a slab.',
		'Old strings were prized highly. The handling of a lifetime imparted a gloss unattainable in any other way, and was appreciated as fully by the natives as by any ethnographic collector.',
		'There was, however, another form of money that was prized highly by the Pomo and the stocks as far away as the Sierra Nevada. These are cylindrical beads, from 1 to 3 inches in length, of a variety of magnesite',
		'These cylinders, which the Indians often call their “gold,” as compared to the more numerous “silver” disks of clamshell, were too valuable to be sold by the string'
	]
);
export const CLAM_BEADS: Point[] = [
	{
		years: [1871, 1872],
		value: 177 / 7,
		low: 4,
		high: 80,
		tier: 'E',
		source: 'powers-1877',
		how: 'A string of 177 of the smallest beads was sold for $7 among the Nisenan about 1871–72: 25 to the dollar (derived). Half-inch ones were 12½ cents and the largest 25 cents. These may not be gold dollars: Powers saw a pony bought for $15 in gold sell for $40 in shell money.',
		cites: [
			read(
				'Powers, S. (1877). Tribes of California. Washington: Government Printing Office, p. 336',
				'https://archive.org/details/tribescaliforni00powegoog',
				'A string of 177 of the smallest pieces was valued by its owner at $7, and sold for that.'
			),
			KROEBER
		]
	},
	{
		years: [1877, 1877],
		value: 80,
		low: 5,
		high: 400,
		tier: 'E',
		source: 'powers-1877',
		how: '80 to the dollar in Lake County, by an account printed in 1877. The Patwin rated only their thinnest beads so low; good ones were 20 to the dollar. For the Pomo, Kroeber has 400 for $2.50 at first, and 400 for $1 once the pump drill came in, without years: the end of the range.',
		cites: [
			read(
				'Yates, L. G. (1877). Notes on the Aboriginal Money of California. American Naturalist 11 (1), p. 30',
				'https://www.jstor.org/stable/2448260',
				'eighty of these disks are valued at one dollar'
			),
			KROEBER,
			KROEBER_POMO
		]
	},
	{
		years: [1897, 1897],
		value: 120,
		low: 80,
		high: 400,
		tier: 'D',
		source: 'hudson-1897',
		how: '120 to the silver dollar among the Pomo, by an article of August 1897. It is what someone short of cash got from a neighbour, who made a profit on it. Beads had no standard size, and were worth more farther away. The range runs from the 80 of 1877 to Kroeber’s undated 400.',
		cites: [
			read(
				'Hudson, J. W. (1897). Pomo Wampum Makers. Overland Monthly 30 (176), p. 107',
				'https://archive.org/details/sim_overland-monthly-and-out-west-magazine_1897-08_30_176/page/n14',
				'exchanges one hundred and twenty pieces for a silver dollar'
			),
			KROEBER_POMO
		]
	}
];

// ── Day wages ─────────────────────────────────────────────────────────────────
const SPANOGHE = (page: number, quote: string | string[]) =>
	read(
		`Spanoghe, S. (1997). Los salarios dentro del sistema del repartimiento forzoso en el Valle de México, 1549–1632. Anuario de Estudios Americanos LIV (1), p. ${page}`,
		'https://estudiosamericanos.revistas.csic.es/index.php/estudiosamericanos/article/download/398/404/404',
		quote
	);
const WAGE_TABLE = SPANOGHE(47, 'SALARIOS NOMINALES Y SUS ALZAS RELATIVAS');
const ARROYO = (page: string, quote: string | string[]) =>
	read(
		`Arroyo Abad, L., Davies, E. and van Zanden, J. L. (2012). Between conquest and independence: Real wages and demographic change in Spanish America, 1530–1820. Explorations in Economic History 49, ${page}`,
		'https://gpih.ucdavis.edu/files/ArroyoAbad_et_al.pdf',
		quote
	);
const ARROYO_DATA = read(
	'Arroyo Abad, L., Davies, E. and van Zanden, J. L. (2012). Prices and wages in Spanish America, data file, Mexico',
	'https://gpih.ucdavis.edu/files/prices-wages-argentina-bolivia_20-05-2012.xls',
	'Mexico'
);
const BORAH = (page: number, quote: string | string[]) =>
	read(
		`Borah, W. and Cook, S. F. (1958). Price Trends of Some Basic Commodities in Central Mexico, 1531–1570. Berkeley: University of California Press, p. ${page}`,
		'https://archive.org/details/pricetrendsofsom0000bora',
		quote
	);
const WAGE_CITES: Citation[] = [];
const wage = (
	hub: string,
	[from, to]: [Year, Year],
	/** Units of the hub's money for a day. */
	pay: number,
	tier: Tier,
	source: string,
	how: string,
	cites: Citation[],
	range?: [number, number],
	ownFor?: string[]
): AncientAnchor => {
	WAGE_CITES.push(...cites);
	return {
		year: (from + to) / 2,
		span: (to - from) / 2,
		value: 1 / pay,
		...(range ? { low: 1 / range[1], high: 1 / range[0] } : {}),
		tier,
		source,
		note: `${how} ${cites.map(citeText).join(' ')}`,
		hub,
		ownHub: true,
		...(ownFor ? { ownFor } : {})
	};
};
/** Spanish dollars, and the goods priced in them where no wage of the place is known. */
const IN_DOLLARS = ['X-XSD', 'X-MXH', 'X-PYH', 'X-CLT', 'X-CRM', 'X-VER'];
const ELSEWHERE =
	'It stands for Spanish dollars everywhere, though pay differed: about 4 reales for miners drafted at Potosí, where free ones got 11 or 12 in 1615–37, about 3¼ for porters at Lima, 1 to 2 at Bogotá, and more at Buenos Aires in the 1770s. Spain’s pay isn’t covered.';
const FORCED =
	'The government set this pay for labour that Indigenous towns were forced to supply (the repartimiento), so it probably understates what the work was worth.';
const forced = (from: Year, to: Year, maravedis: number, also?: number): AncientAnchor => {
	const pay = maravedis / 34 / 8;
	return wage(
		'X-XSD',
		[from, to],
		pay,
		'D',
		'spanoghe-1997',
		`An unskilled labourer’s day in the Valley of Mexico: ${maravedis} maravedís, ${+(maravedis / 34).toFixed(2)} of a real of 34${also ? `, or ${also} in some places` : ''}. ${FORCED} ${ELSEWHERE}`,
		[WAGE_TABLE],
		also ? [also / 34 / 8, pay] : undefined,
		IN_DOLLARS
	);
};
const free = (from: Year, to: Year, reales: number, range?: [number, number]): AncientAnchor =>
	wage(
		'X-XSD',
		[from, to],
		reales / 8,
		'D',
		'arroyo-abad-2012',
		`An unskilled building worker’s day in Mexico City: about ${reales} reales.${range ? ' Builders in Zacatecas got 2.4 to 4.8, and the authors think 1½ to 2 a likelier daily income, as work was not steady.' : ''} ${ELSEWHERE}`,
		[ARROYO_DATA, ARROYO('p. 154', 'pointing to a wage level of 3 reales per day')],
		range && [range[0] / 8, range[1] / 8],
		IN_DOLLARS
	);
/** The pay of miners drafted at Potosí, for its coca alone. */
const potosi = (from: Year, to: Year, reales: number): AncientAnchor =>
	wage(
		'X-XSD',
		[from, to],
		reales / 8,
		'D',
		'arroyo-abad-2012',
		`An unskilled miner’s day at Potosí: ${reales} reales, set by the government for men whom Indigenous towns were forced to send (the mita). Free miners got 11 or 12 in 1615–37, for dangerous work.`,
		[
			ARROYO_DATA,
			ARROYO(
				'p. 155',
				'we use the daily wages paid to mita workers in Potosi as set by the government'
			)
		],
		[reales / 8, 12 / 8],
		['X-BOC']
	);
const TWENTY = [
	BORAH(
		45,
		'the traditional rate of 20 cacao beans a day prevailing in the first years of Spanish domination'
	),
	ROJAS(84, 'El más bajo que conocemos para todo el siglo xvi es de 12,5 cacaos diarios')
];
export const AMERICAN_WAGES: AncientAnchor[] = [
	wage(
		'X-MXC',
		[1486, 1529],
		20,
		'E',
		'borah-cook-1958',
		'A day’s work in central Mexico: 20 cacao beans, called the traditional rate and recorded in the first years of Spanish rule. It is carried back to the late Aztec period as an estimate. The lowest pay known in that century was 12½ beans.',
		TWENTY,
		[12.5, 40],
		['X-MXC', 'X-MXQ']
	),
	wage(
		'X-MXC',
		[1530, 1574],
		40,
		'E',
		'borah-cook-1958',
		'A day’s work in central Mexico: 40 cacao beans, paid in the maguey fields in 1543. Drafted porters and builders got as little as 12½ in 1530. One record stands for all these years.',
		[
			read(
				'Berdan, F. (2014). When did the Aztecs stop using cacao beans for money? Mexicolore',
				'https://www.mexicolore.co.uk/aztecs/ask-experts/when-did-the-aztecs-stop-using-cacao-beans-for-money',
				'In 1543, 40 cacao beans were paid daily to workers in maguey fields'
			),
			TWENTY[1]!
		],
		[12.5, 40],
		['X-MXC', 'X-MXQ']
	),
	wage(
		'X-MXC',
		[1575, 1581],
		25,
		'D',
		'spanoghe-1997',
		'A day’s work for an Indigenous governor or noble near Mexico City, 1575–81: 25 cacao beans and the day’s food. The viceroy’s ordinance of 1575 set 30 at Acatlán. Spanish employers had to pay in coin, and paid more.',
		[
			SPANOGHE(47, 'generalmente de 20 a 25 cacaos, más su alimento diario'),
			BORAH(36, '30 cacao beans')
		],
		[20, 30]
	),
	wage(
		'X-MXC',
		[1582, 1600],
		25,
		'E',
		'spanoghe-1997',
		'A day’s work near Mexico City: the 25 cacao beans and food recorded in 1575–81, carried on as an estimate.',
		[SPANOGHE(47, 'generalmente de 20 a 25 cacaos, más su alimento diario')],
		[20, 30]
	),
	wage(
		'X-XSD',
		[1530, 1549],
		8.5 / 34 / 8,
		'E',
		'spanoghe-1997',
		`An unskilled labourer’s hire in the Valley of Mexico: 8½ maravedís a day, a quarter of a real, which the government later refused as too low. Other readings of these years run from 4¼ to 32. Much Indigenous labour was owed to Spaniards without pay until the law of 1549. ${ELSEWHERE}`,
		[WAGE_TABLE, SPANOGHE(46, 'rechazado por ser una remuneración inadecuada')],
		[4.25 / 34 / 8, 32 / 34 / 8],
		IN_DOLLARS
	),
	forced(1550, 1552, 12),
	forced(1553, 1559, 17, 13.5),
	forced(1560, 1569, 22.5),
	forced(1570, 1589, 25.5, 22.5),
	forced(1590, 1602, 34),
	forced(1603, 1628, 51, 34),
	forced(1629, 1633, 68),
	free(1634, 1692, 2.5),
	free(1693, 1703, 3),
	free(1704, 1731, 2.75),
	free(1732, 1815, 3, [1.5, 4.8]),
	potosi(1574, 1594, 3.5),
	potosi(1595, 1649, 4),
	wage(
		'X-ECQ',
		[1577, 1577],
		1,
		'D',
		'oberem-1958',
		'A day’s work among the Quijos, east of Quito: they hired one another for a day for a string of 24 bone beads, by Diego de Ortegón’s report of 1577. He doesn’t say how many strings, and historians read it as one.',
		[CARATO_UNIT, OBEREM(348, 'worth a day’s work')]
	),
	wage(
		'X-ECQ',
		[1578, 1594],
		1,
		'E',
		'oberem-1958',
		'A day’s work among the Quijos: the string of beads reported in 1577, carried on as an estimate.',
		[CARATO_UNIT, OBEREM(348, 'worth a day’s work')]
	),
	wage(
		'X-ECQ',
		[1595, 1604],
		1,
		'E',
		'oberem-1958',
		'A day’s work among the Quijos: the string of beads reported in 1577, carried on as an estimate. Work that Indigenous people were made to do paid far less. By a report of about 1595, a string was a week’s pay, very low in one historian’s view, for an Indigenous worker who had to carry firewood and fodder for horses. So the range goes down to a sixth of a string a day, for a week of six days (derived).',
		[CARATO_UNIT, OBEREM(348, 'worth a day’s work'), CARATO_WEEK],
		[1 / 6, 1]
	),
	// Six to eight gold pesos a year, at two tomines a fathom, over 250 to 360 days: the middle of the range.
	wage(
		'X-COQ',
		[1558, 1616],
		Math.sqrt(((6 * 4) / 360) * ((8 * 4) / 250)),
		'E',
		'calero-1997',
		'A day’s work in the towns about Pasto, by the pay set in 1570 for mitayos, Indigenous people forced to work for Spaniards: six to eight gold pesos a year, for farm work and herding. At two tomines a fathom that is 24 to 32 fathoms of beads a year, a fathom for 8 to 15 days’ work, if a year had 250 to 360 working days (derived). It is an estimate for the other years. It isn’t said that they were paid in beads.',
		[
			CALERO(
				70,
				'they earned a very modest salary that ranged anywhere from six to eight gold pesos per year. Valverde also extended mita labor to nonencomenderos'
			),
			CALERO(75, 'to whom he was to pay a salary of eight gold pesos per year'),
			CHAQUIRA_PRICE
		],
		[(6 * 4) / 360, (8 * 4) / 250]
	)
];
export const AMERICAN_WAGE_CITES = WAGE_CITES;
/** Cacao by the load of 24,000 beans, for ancient.ts. */
export const BORAH_CACAO = BORAH;
