/**
 * Currencies of the 18th to mid-20th centuries that the ISO codes and CLDR leave out: what each
 * was, when it was used, how it was divided and what replaced it. Everything about one currency is in
 * one entry; `PRE_ISO` and `LINEAGE` (lineage.ts), `ARTICLES` and `PRE_DECIMAL` (overrides.ts) and
 * `CITED_SUBUNITS` (subunits.ts) are built from these. Their exchange rates are in curation.ts
 * (Clio Infra's units, fixed rates) and sources/lon-fx.ts (the League of Nations).
 *
 * Every quote is checked against the article (`pnpm data:citations`). Where a later currency has the
 * same name but no stated rate joins the two (Estonia's, Latvia's and Lithuania's, Poland's złoty,
 * China's yuan), there is no link.
 */
import { bechhofer, NORTH_FORTY } from './sources/civil-war-roubles.js';
import { CHITA_LAW, FER_EXCHANGE } from './sources/far-east-roubles.js';
import type { Currency, CurrencySubunit, Tier } from '../../src/lib/domain/types.js';
import {
	armas2001,
	dargent2021,
	commercialRelations1856,
	garciaModerna,
	book,
	daiIchi1909,
	doc,
	gouge1852,
	butlin1953,
	flatt1988,
	simons1868,
	mccullough1983,
	novaScotia1864,
	read,
	schroeder1905,
	wiki,
	wolbers1861,
	type Citation
} from './cite.js';

interface Successor {
	to: string;
	/** The changeover day, or just the year. */
	date: string;
	/** Units of this currency per unit of the successor. */
	ratio: number;
	article: string;
	tier?: Tier;
	/**
	 * Laws and official accounts that stand in the article's place (R-006). `dayOnly`: they give the
	 * day and not the ratio (or, as Samoa's act, the ratio and not the day), so the article stays the source. `ratioPartly`: the note also rests on
	 * the article, which is listed beside them.
	 */
	official?: { cites: [Citation, ...Citation[]]; dayOnly?: true; ratioPartly?: true };
	note?: string;
	/** The main line, where the currency has several successors. */
	primarySuccessor?: true;
	/** The successor's main predecessor, where it has several. */
	primary?: true;
	/** This currency stayed in use elsewhere (LineageLink.leftEarly). */
	leftEarly?: true;
}

interface OlderCurrency {
	id: string;
	name: string;
	aliases: string[];
	issuers: string[];
	region: Currency['region'];
	years: [from: number, to: number];
	/** Null where its issuer's prices are in another currency, against which it floated. */
	economy: string | null;
	/** Currency.inflationOf. */
	inflationOf?: string;
	symbol?: string;
	/** `emoji` for a pictograph this app chose (Currency.symbolSource). */
	symbolSource?: 'emoji';
	minorUnits?: number;
	kind?: Currency['kind'];
	/** The economy's prices stand in for a territory that isn't it. */
	economyProxy?: true;
	cite: Citation;
	/**
	 * Its Wikipedia article, where `cite` is another source (a book) and an article covers it
	 * only in a section (SECTION_FOR in build-details.ts names which).
	 */
	article?: Citation;
	/**
	 * Its sub-units, and the passage that gives them: in its article, or in `cite` where it has none
	 * (a book or document, checked in the same way).
	 */
	units?: {
		units: CurrencySubunit[];
		quote: string | string[];
		/** The passage's own citation, where it is elsewhere in the source (another page). */
		cite?: Citation;
	};
	/** Divided into 20 shillings of 12 pence throughout: the passage that says so (as for `units`). */
	lsd?: string;
	successors?: Successor[];
}

const u = (per: number, name: string, plural?: string, use?: string): CurrencySubunit => ({
	name,
	per,
	...(plural ? { plural } : {}),
	...(use ? { years: use } : {})
});

/** Portugal's decrees that put its African colonies on the escudo, at 1$000 réis, from 1914 (R-113). */
const PT_COLONIES_1914: [Citation, ...Citation[]] = [
	book('pt-dg-219-1913', 3540, [
		'portuguesas de África seria o escudo de ouro',
		'A partir de 1 de Janeiro de 1914',
		'nas colónias portuguesas de Cabo Verde',
		'Tomé e Príncipe, Angola',
		'Moçambique, será'
	]),
	book('pt-dg-122-1911', 2185, 'de 1$000 réis, ouro, por um escudo')
];

export const OLDER: OlderCurrency[] = [
	// ── Latin America ─────────────────────────────────────────────────────────
	{
		id: 'X-BRS',
		name: 'Brazilian real (to 1942)',
		aliases: ['réis', 'reis', 'milréis', 'mil-réis', 'conto', 'Empire of Brazil', 'Brazil'],
		issuers: ['BR'],
		region: 'americas',
		// From 1747, when the peça was raised in Brazil alone (ancient.ts BRAZIL_PEÇA_STANDARDS).
		years: [1747, 1942],
		economy: 'BR',
		minorUnits: 0,
		cite: wiki(
			'Brazilian real (old)',
			'remained in use until 1942, when it was replaced by the cruzeiro'
		),
		successors: [
			{
				to: 'BRZ',
				date: '1942-11-01',
				ratio: 1000,
				article: 'Brazilian real (old)',
				tier: 'A',
				official: {
					cites: [
						doc('bcb-reforms', [
							'= Cr$1 (with "centavos") - 11.01.1942',
							'with equivalence to one thousand'
						])
					]
				}
			}
		]
	},
	{
		id: 'X-CLS',
		name: 'Chilean peso (1817–1960)',
		aliases: ['Chile'],
		issuers: ['CL'],
		region: 'americas',
		years: [1817, 1960],
		economy: 'CL',
		cite: wiki(
			'Chilean peso (1817–1960)',
			'was the legal tender of Chile from 1817 until 1960, when it was replaced by the escudo'
		),
		units: {
			units: [u(8, 'real', 'reales', 'to 1851'), u(100, 'centavo', undefined, 'from 1851')],
			quote:
				'in 1851 the decimal system was established in the peso, which was made up of 100 centavos'
		},
		successors: [
			{
				to: 'CLE',
				date: '1960-01-01',
				ratio: 1000,
				article: 'Chilean escudo',
				tier: 'A',
				official: {
					cites: [
						book(
							'imf-ar-1960',
							127,
							'In Chile the escudo, equivalent to 1,000 pesos, was established on January 1, 1960.'
						)
					]
				}
			}
		]
	},
	{
		id: 'X-UYN',
		name: 'Uruguayan peso (to 1975)',
		aliases: ['peso moneda nacional', 'peso fuerte', 'old peso', 'Uruguay'],
		issuers: ['UY'],
		region: 'americas',
		years: [1862, 1975],
		economy: 'UY',
		cite: wiki(
			'Uruguayan peso',
			'The peso moneda nacional was replaced on 1 July 1975 by the nuevo peso'
		),
		units: {
			units: [u(100, 'centésimo')],
			quote: 'The nuevo peso was also subdivided into 100 centésimos.'
		},
		successors: [
			{
				to: 'UYP',
				date: '1975-07-01',
				ratio: 1000,
				article: 'Uruguayan peso',
				tier: 'A',
				official: {
					cites: [
						doc(
							'uy-14316-1974',
							'A partir del 1° de julio de 1975 el Banco Central del Uruguay emitirá billetes y monedas sobre la base del "nuevo peso", equivalente a $ 1.000 (mil pesos).'
						),
						doc(
							'uy-530-1975',
							'que establece que a partir del 1º de julio de 1975 el Banco Central del Uruguay emitirá billetes y monedas sobre la base del "Nuevo peso" (N$).'
						)
					]
				}
			}
		]
	},
	{
		id: 'X-PYP',
		name: 'Paraguayan peso',
		aliases: ['Paraguay'],
		issuers: ['PY'],
		region: 'americas',
		years: [1856, 1943],
		economy: 'PY',
		cite: wiki('Paraguayan peso', 'The peso was the currency of Paraguay between 1856 and 1944.'),
		units: {
			units: [u(8, 'real', 'reales', 'to 1870'), u(100, 'centavo', undefined, 'from 1870')],
			quote: 'Until 1870, the peso was subdivided into 8 reales.'
		},
		successors: [
			{
				to: 'PYG',
				date: '1943-11-07',
				ratio: 100,
				tier: 'A',
				article: 'Paraguayan peso',
				official: {
					cites: [
						book(
							'py-regimen-1943',
							24,
							'El reemplazo se efectuará a razón de un guaraní por cada cien pesos fuertes'
						),
						book(
							'py-regimen-1943',
							40,
							'Cuando entre en vigencia la ley monetaria, esto es, el 7 de noviembre'
						)
					]
				},
				note: 'Decree-Law 655 was signed on 5 October 1943 and took effect 30 days after its promulgation (art. 19): on 7 November, as the president of the Banco de la República said that October. Prices were converted at the same ratio (art. 18). Peso notes could be exchanged until the end of 1945.'
			}
		]
	},
	{
		id: 'X-GTP',
		name: 'Guatemalan peso',
		aliases: ['Guatemala'],
		issuers: ['GT'],
		region: 'americas',
		years: [1859, 1925],
		economy: 'GT',
		cite: wiki('Guatemalan peso', 'The peso was the currency of Guatemala between 1859 and 1925.'),
		units: {
			units: [u(8, 'real', 'reales'), u(100, 'centavo', undefined, 'from 1869')],
			quote: 'In 1869, the centavo was introduced, worth one hundredth of a peso'
		},
		successors: [{ to: 'GTQ', date: '1925', ratio: 60, article: 'Guatemalan peso' }]
	},
	{
		id: 'X-ESE',
		name: 'Spanish escudo (1864–1868)',
		aliases: ['escudo', 'Spain', 'silver escudo'],
		issuers: ['ES'],
		region: 'europe',
		years: [1864, 1868],
		economy: 'ES',
		cite: wiki(
			'Spanish escudo',
			'The second escudo was the currency of Spain between 1864 and 1869.'
		),
		successors: [
			{
				to: 'ESP',
				date: '1868-10-19',
				ratio: 0.4,
				article: 'Spanish escudo',
				official: {
					cites: [
						book('es-leyes-monetarias-1868', 146, 'En todos los dominios españoles la unidad'),
						book('es-funcas-peseta', 66, 'el escudo eran diez reales, 2,50 pesetas o medio duro')
					]
				},
				note: 'The day is that of the decree that made the peseta the unit. Its use was compulsory from 31 December 1870.'
			}
		]
	},
	{
		id: 'X-NIP',
		name: 'Nicaraguan peso',
		aliases: ['Nicaragua', 'peso', 'peso moneda corriente'],
		issuers: ['NI'],
		region: 'americas',
		years: [1878, 1911],
		economy: 'NI',
		// Its years: “the Nicaraguan currency between 1878 and 1912” (“Nicaraguan córdoba”, in ANCIENT_LINK_QUOTES).
		cite: wiki('Nicaraguan peso', [
			"It was Nicaragua's first national currency",
			'In 1878, cupro-nickel 1 centavo coins were introduced'
		]),
		units: {
			units: [u(100, 'centavo')],
			quote: 'It was subdivided into 100 centavos and when it was introduced, it was worth 8 reales'
		},
		successors: [
			{
				to: 'X-NIR',
				date: '1912-03-20',
				ratio: 12.5,
				article: 'Nicaraguan peso',
				tier: 'A',
				official: {
					cites: [
						book('ni-conversion-1912', 1, [
							'aprobado el 20 de marzo de 1912',
							'La Unidad Monetaria de la República se denominará “Córdova'
						]),
						book('ni-tipo-cambio-1913', 1, [
							'contados del 23 de marzo hasta el 23 de setiembre del corriente año',
							'doce cincuenta billetes nacionales por un Córdoba'
						])
					]
				},
				note: 'The law of 20 March 1912 made the córdoba the unit. Peso notes were exchanged for it from 23 March to 23 September 1913.'
			}
		]
	},
	{
		id: 'X-GRP',
		name: 'Greek phoenix',
		aliases: ['phoenix', 'foinikas', 'Greece'],
		issuers: ['GR'],
		region: 'europe',
		years: [1828, 1831],
		economy: 'GR',
		cite: wiki(
			'Phoenix (currency)',
			'It was introduced in 1828 by Governor Count Ioannis Kapodistrias and was subdivided into 100 lepta'
		),
		units: {
			units: [u(100, 'lepton', 'lepta')],
			quote:
				'It was introduced in 1828 by Governor Count Ioannis Kapodistrias and was subdivided into 100 lepta'
		},
		successors: [{ to: 'X-GRR', date: '1832', ratio: 1, article: 'Phoenix (currency)' }]
	},
	// R-024 (2026-12-16): the livre of Saint-Domingue, from McCusker (the user's borrowed copy).
	{
		id: 'X-HTL',
		name: 'Saint-Domingue livre',
		aliases: [
			'livre',
			'livre coloniale',
			'livre des îles',
			'monnaie du pays',
			'livre St. Domingue currency',
			'Saint-Domingue',
			'St. Domingue',
			'Haiti',
			'French West Indies'
		],
		issuers: ['HT'],
		region: 'americas',
		years: [1672, 1813],
		economy: 'HT',
		cite: read(
			'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 282',
			'https://archive.org/details/moneyexchangeine0000mccu',
			'This was the origin of the one-quarter discount or one-third advance, which was made law for all the French colonies by the arrêt of 18 November 1672'
		)
	},
	{
		id: 'X-HTA',
		name: 'Haitian gourde (1813–1870)',
		aliases: ['gourde', 'Haiti', 'first gourde'],
		issuers: ['HT'],
		region: 'americas',
		years: [1813, 1869],
		economy: 'HT',
		cite: wiki(
			'Haitian gourde',
			'The first gourde was introduced in 1813 and replaced the livre at a rate of G 1 = 8 livres and 5 sous.'
		),
		successors: [{ to: 'X-HTB', date: '1870', ratio: 10, article: 'Haitian gourde' }]
	},
	{
		id: 'X-HTB',
		name: 'Haitian gourde (1870–1872)',
		aliases: ['gourde', 'Haiti', 'second gourde'],
		issuers: ['HT'],
		region: 'americas',
		years: [1870, 1871],
		economy: 'HT',
		cite: wiki('Haitian gourde', 'In 1870 the gourde was revalued at a rate of ten to one.'),
		successors: [{ to: 'HTG', date: '1872', ratio: 300, article: 'Haitian gourde' }]
	},
	{
		id: 'X-CRP',
		name: 'Costa Rican peso',
		aliases: ['Costa Rica', 'peso'],
		issuers: ['CR'],
		region: 'americas',
		years: [1850, 1895],
		economy: 'CR',
		cite: wiki(
			'Costa Rican peso',
			'The peso was the currency of Costa Rica between 1850 and 1896.'
		),
		units: {
			units: [u(8, 'real', 'reales', 'to 1864'), u(100, 'centavo', undefined, 'from 1864')],
			quote:
				'It was initially subdivided into 8 reales and circulated alongside the earlier currency, the real, until 1864, when Costa Rica decimalized and the peso was subdivided into 100 centavos.'
		},
		successors: [{ to: 'CRC', date: '1896', ratio: 1, article: 'Costa Rican peso' }]
	},
	{
		id: 'X-SVO',
		name: 'Salvadoran peso',
		aliases: ['El Salvador', 'peso'],
		issuers: ['SV'],
		region: 'americas',
		years: [1877, 1918],
		economy: 'SV',
		cite: wiki(
			'Salvadoran peso',
			'The peso was the currency of El Salvador between 1877 and 1919.'
		),
		units: {
			units: [u(8, 'real', 'reales', 'to 1889'), u(100, 'centavo', undefined, 'from 1889')],
			quote: [
				'The peso replaced the Salvadoran and Central American Republic reales, at a rate of 8 reales = 1 peso.',
				'In 1889, El Salvador decimalized, with the peso subdivided into 100 centavos'
			]
		},
		successors: [{ to: 'SVC', date: '1919', ratio: 1, article: 'Salvadoran peso' }]
	},
	{
		id: 'X-HNP',
		name: 'Honduran peso',
		aliases: ['Honduras', 'peso'],
		issuers: ['HN'],
		region: 'americas',
		years: [1862, 1930],
		economy: 'HN',
		cite: wiki('Honduran peso', 'The peso was the currency of Honduras between 1862 and 1931.'),
		units: {
			units: [u(8, 'real', 'reales', 'to 1871'), u(100, 'centavo', undefined, 'from 1871')],
			quote: 'In 1871, the currency was decimalized, with the peso subdivided into 100 centavos.'
		},
		successors: [{ to: 'HNL', date: '1931', ratio: 1, article: 'Honduran peso' }]
	},
	{
		id: 'X-ECP',
		name: 'Ecuadorian peso',
		aliases: ['Ecuador', 'peso'],
		issuers: ['EC'],
		region: 'americas',
		// Pegged to the franc from 1856; adopted formally in 1871; the sucre from 1884.
		years: [1856, 1883],
		economy: 'EC',
		cite: wiki('Ecuadorian peso', "The peso served as Ecuador's currency until 1884."),
		units: {
			units: [u(8, 'real', 'reales', 'to 1871'), u(100, 'centavo', undefined, 'from 1871')],
			quote:
				'The peso was formally adopted as the currency of Ecuador in 1871, replacing the real at a rate of 1 peso = 8 reales. It was subdivided into 100 centavos.'
		},
		successors: [{ to: 'ECS', date: '1884', ratio: 1, article: 'Ecuadorian peso' }]
	},
	{
		id: 'X-NIR',
		name: 'Nicaraguan córdoba (1912–1988)',
		aliases: ['Nicaragua'],
		issuers: ['NI'],
		region: 'americas',
		years: [1912, 1988],
		economy: 'NI',
		cite: wiki('Nicaraguan córdoba', [
			'This law created the monetary unit "córdoba"',
			'the córdoba, under the Sandinista regime\'s "Operation Berta" (Operación Berta), was replaced by the "new córdoba" (córdoba nuevo) at an exchange rate of 1,000 to 1'
		]),
		units: { units: [u(100, 'centavo')], quote: 'It is subdivided into 100 centavos.' },
		successors: [
			{
				to: 'NIC',
				date: '1988-02-15',
				ratio: 1000,
				tier: 'A',
				article: 'Nicaraguan córdoba',
				official: {
					cites: [
						book('imf-areaer-1989', 346, [
							'February 15. A new monetary unit called the new',
							'equal to 1,000 old',
							'was introduced'
						])
					]
				}
			}
		]
	},

	// ── Northern and western Europe ───────────────────────────────────────────
	{
		// The Prussian thaler, and from 1857 the Vereinsthaler, which weighed 0.2% less.
		id: 'X-DET',
		name: 'Prussian thaler and Vereinsthaler',
		aliases: ['Thaler', 'Taler', 'Reichsthaler', 'Prussia', 'German Confederation', 'Germany'],
		issuers: ['DE'],
		region: 'europe',
		years: [1750, 1873],
		economy: 'DE',
		cite: wiki('Vereinsthaler', [
			'The Vereinsthaler was introduced in 1857 to replace the various versions of the North German thaler, many of which were already set at par with the Prussian thaler.',
			'the Goldmark was introduced in 1873 at a rate of 3 marks = 1 Vereinsthaler'
		]),
		units: {
			units: [
				u(30, 'Silbergroschen', 'Silbergroschen', 'from 1821'),
				u(360, 'Pfennig', 'Pfennig', 'from 1821')
			],
			quote:
				'the Vereinsthaler was the standard unit of account, divided into 30 Silbergroschen, each of 12 Pfennig'
		},
		successors: [
			// The gold mark's main predecessor; Hamburg's mark banco joined it in 1875.
			{
				to: 'X-DEG',
				date: '1873-07-09',
				ratio: 1 / 3,
				article: 'Vereinsthaler',
				official: {
					cites: [
						doc('de-muenzgesetz-1873', 'der Thaler zum Werthe von 3 Mark'),
						doc(
							'de-reichswaehrung-1875',
							'Die Reichswährung tritt im gesammten Reichsgebiete am 1. Januar 1876 in Kraft'
						)
					]
				},
				primary: true,
				note: 'The day is that of the coinage act, which counts the thaler at 3 marks. States could change over earlier; the mark was in force everywhere from 1 January 1876.'
			}
		]
	},
	{
		// The unit is older; the catalog starts it with the first notes in rigsdaler, 1713. Its rates
		// to sterling are Clio Infra's, as anchors (sources/ancient.ts, R-024).
		id: 'X-DKC',
		name: 'Danish rigsdaler courant (to 1813)',
		aliases: ['rigsdaler courant', 'rixdollar', 'Denmark'],
		issuers: ['DK'],
		region: 'europe',
		years: [1713, 1812],
		economy: 'DK',
		cite: wiki('Danish rigsdaler', [
			'In 1713, the government introduced notes for 1, 2 and 3 mark, 1, 5, 10, 25, 50 and 100 rigsdaler.',
			'The more generally used currency system until 1813, however, was the Danish rigsdaler worth 11⁄2 krone (or schlecht daler), 6 marks, or 96 skilling.',
			'The new rigsbankdaler was exchanged for 6 rigsdaler courant in banknotes which were severely devalued during the Napoleonic Wars.'
		]),
		units: {
			units: [u(96, 'skilling', 'skilling')],
			quote: 'the lower-valued Rigsdaler courant worth 4⁄5th of specie or 96 skillings'
		},
		successors: [
			{
				to: 'X-DKR',
				date: '1813',
				ratio: 6,
				article: 'Danish rigsdaler',
				note: 'In banknotes, which had lost much of their value'
			}
		]
	},
	{
		id: 'X-DKR',
		name: 'Danish rigsdaler (1813–1874)',
		aliases: ['Greenlandic rigsdaler', 'Greenland', 'rigsbankdaler', 'rixdollar', 'Denmark'],
		issuers: ['DK'],
		region: 'europe',
		years: [1813, 1874],
		economy: 'DK',
		cite: wiki('Danish rigsdaler', [
			'in favor of a new rigsbankdaler reduced to 1⁄2 a Rigsdaler specie',
			'the rigsdaler was replaced by the Danish krone on 1 January 1875'
		]),
		units: { units: [u(96, 'skilling', 'skilling')], quote: '96 skilling made one rigsbankdaler' },
		successors: [{ to: 'DKK', date: '1875-01-01', ratio: 0.5, article: 'Danish krone' }]
	},
	{
		// The unit prices were in: riksdaler riksgälds from 1789 (renamed riksmynt), which the krona
		// replaced at par. The riksdaler banco was worth 1½ of it.
		id: 'X-SER',
		name: 'Swedish riksdaler (1777–1873)',
		aliases: ['riksdaler riksgälds', 'riksdaler riksmynt', 'rixdollar', 'Sweden'],
		issuers: ['SE'],
		region: 'europe',
		years: [1777, 1873],
		economy: 'SE',
		cite: wiki('Swedish riksdaler', [
			'Between 1777 and 1873, it was the currency of Sweden.',
			'The Scandinavian Monetary Union replaced the riksdaler riksmynt in 1873 with a new currency, the krona.'
		]),
		units: {
			units: [u(48, 'skilling', 'skilling', 'to 1855'), u(100, 'öre', 'öre', 'from 1855')],
			quote:
				'One riksdaler specie was equal to 4 riksdaler riksmynt, each of which was divided into 100 öre.'
		},
		successors: [
			{
				to: 'SEK',
				date: '1873',
				ratio: 1,
				article: 'Swedish krona',
				official: {
					cites: [book('se-rskr-1873-97', 40, 'en Krona räknas lika med En Riksdaler Riksmynt')]
				},
				note: 'The riksdaler riksmynt, once called riksgälds, which prices were in. Public accounts had to be in kronor from 1 January 1875.'
			}
		]
	},
	{
		id: 'X-NOR',
		name: 'Norwegian speciedaler',
		aliases: ['spesidaler', 'rigsdaler', 'Norway'],
		issuers: ['NO'],
		region: 'europe',
		years: [1816, 1874],
		economy: 'NO',
		cite: wiki(
			'Norwegian rigsdaler',
			'The rigsdaler specie was a unit of silver currency used in Norway from 1544, renamed as the speciedaler in 1816 and used until 1873.'
		),
		units: {
			units: [u(120, 'skilling', 'skilling')],
			quote: 'renaming the specie coin as the Speciedaler but still divided into 120 skillings'
		},
		successors: [
			{
				to: 'NOK',
				date: '1875-04-17',
				ratio: 0.25,
				article: 'Norwegian rigsdaler',
				tier: 'A',
				official: {
					cites: [
						doc('no-nb-smu', [
							'til speciedaler ble brutt 17. april 1875 da en ny lov om pengevesenet ble vedtatt',
							'Ved omveksling fikk man 4 kroner for en speciedaler'
						])
					]
				},
				note: 'The krone was also a unit beside the speciedaler from 1 January 1874.'
			}
		]
	},
	{
		id: 'X-LUR',
		name: 'Luxembourg franc (1854–1941)',
		aliases: ['Luxembourg'],
		issuers: ['LU'],
		region: 'europe',
		years: [1854, 1941],
		economy: 'LU',
		cite: wiki(
			'Luxembourg franc',
			'was the currency of Luxembourg between 1854 and 2002, except from 1941 to 1944'
		),
		units: { units: [u(100, 'centime')], quote: 'subdivided into 100 centimes' }
	},

	// ── Central and eastern Europe ────────────────────────────────────────────
	{
		id: 'X-GRR',
		name: 'Greek drachma (1832–1944)',
		aliases: ['Greece'],
		issuers: ['GR'],
		region: 'europe',
		years: [1832, 1944],
		economy: 'GR',
		cite: wiki('Modern drachma', 'The modern drachma was introduced in May 1832'),
		units: {
			units: [u(100, 'lepton', 'lepta')],
			quote: 'The drachma was subdivided into 100 lepta.'
		},
		successors: [{ to: 'X-GRC', date: '1944-11-11', ratio: 5e10, article: 'Modern drachma' }]
	},
	{
		id: 'X-ROE',
		name: 'Romanian leu (1867–1947)',
		aliases: ['lei', 'Romania'],
		issuers: ['RO'],
		region: 'europe',
		years: [1867, 1947],
		economy: 'RO',
		cite: wiki(
			'Romanian leu',
			'On 22 April 1867, a bimetallic currency was adopted, with the leu equal to 5 grams of 83.5% silver or 0.29032 grams of gold.'
		),
		units: { units: [u(100, 'ban', 'bani')], quote: 'It is subdivided into 100 bani' },
		successors: [
			{
				to: 'X-ROU',
				date: '1947-08-16',
				ratio: 20_000,
				article: 'Romanian leu',
				tier: 'A',
				official: {
					cites: [
						book('seemhn-romania-2014', 248, [
							'a new monetary system reform on 16 August 1947',
							'The official exchange rate was of 20,000 old lei for 1 new leu'
						])
					]
				}
			}
		]
	},
	{
		id: 'X-ROU',
		name: 'Romanian leu (1947–1952)',
		aliases: ['lei', 'stabilized leu', 'Romania'],
		issuers: ['RO'],
		region: 'europe',
		years: [1947, 1952],
		economy: 'RO',
		cite: wiki(
			'Romanian leu',
			'took place on 15 August 1947, replacing the old leu at a rate of 20,000 old lei = 1 stabilized leu'
		),
		units: { units: [u(100, 'ban', 'bani')], quote: 'It is subdivided into 100 bani' }
	},
	{
		id: 'X-RSN',
		name: 'Serbian dinar (1868–1920)',
		aliases: ['Serbia', 'Kingdom of Serbia'],
		issuers: ['RS'],
		region: 'europe',
		years: [1868, 1920],
		economy: 'YU',
		cite: wiki(
			'Serbian dinar',
			'In 1920, the Serbian dinar was replaced at par by the Yugoslav dinar'
		),
		units: {
			units: [u(100, 'para', 'para')],
			quote: 'One dinar was formerly subdivided into 100 para'
		},
		// The main line into the Yugoslav dinar, beside the krone's (R-024).
		successors: [{ to: 'X-YUA', date: '1920', ratio: 1, article: 'Serbian dinar', primary: true }]
	},
	{
		// R-141. Its link to the forint is in lineage.ts, and no yearly rate is given: it was reset daily.
		id: 'X-HUT',
		name: 'Hungarian tax pengő',
		aliases: ['adópengő', 'adopengo', 'tax pengo', 'indexed pengő', 'Hungary'],
		issuers: ['HU'],
		region: 'europe',
		years: [1946, 1946],
		// Hungary's index is in ordinary pengő, against which it was reset every day.
		economy: null,
		inflationOf: 'HU',
		cite: wiki('Hungarian pengő', 'The Hungarian government introduced the adópengő')
	},
	{
		// R-122. Rates: curation.ts (1906–14 and 1916–17); none found for 1915 or 1918.
		id: 'X-MEP',
		name: 'Montenegrin perper',
		aliases: ['перпер', 'перпера', 'perpera', 'perpers', 'Montenegro', 'Crna Gora'],
		issuers: ['ME'],
		region: 'europe',
		years: [1906, 1918],
		// No index of Montenegro's prices is known for these years.
		economy: null,
		cite: wiki('Montenegrin perper', 'was the currency of Montenegro between 1906 and 1918'),
		units: { units: [u(100, 'para', 'para')], quote: 'it was divided into 100 para' }
	},
	{
		id: 'X-ALF',
		name: 'Albanian gold franc',
		aliases: ['Albania', 'franga ari', 'lek'],
		issuers: ['AL'],
		region: 'europe',
		years: [1926, 1939],
		economy: 'AL',
		cite: wiki(
			'Albanian lek',
			'Between 1926 and 1939, the main unit of Albanian currency was the franga ari'
		),
		units: {
			units: [u(5, 'lek', 'lekë'), u(100, 'qindar ar', 'qindar ar')],
			quote: 'worth 5 Lek and divided into 100 qindar ar'
		}
	},
	{
		id: 'X-YUA',
		name: 'Yugoslav dinar (1920–1941)',
		aliases: ['Kingdom of Yugoslavia', 'Serbs, Croats and Slovenes', 'Serbia', 'Croatia'],
		issuers: ['YU'],
		region: 'europe',
		years: [1920, 1941],
		economy: 'YU',
		cite: wiki(
			'Yugoslav dinar',
			'It was introduced in 1920 in the Kingdom of Serbs, Croats and Slovenes'
		),
		units: { units: [u(100, 'para')], quote: 'The dinar was subdivided into 100 para' },
		successors: [
			{
				to: 'X-YUF',
				date: '1945',
				ratio: 20,
				article: 'Serbian dinar',
				tier: 'C',
				note: 'By way of the Serbian dinar of the occupation, which replaced it at par. The Croatian kuna, also at par, was exchanged at 40'
			}
		]
	},
	{
		id: 'X-CSO',
		name: 'Czechoslovak koruna (1919–1939)',
		aliases: ['crown', 'Kč', 'Czechoslovakia', 'Bohemia', 'Slovakia'],
		issuers: ['CZ', 'SK'],
		region: 'europe',
		years: [1919, 1939],
		economy: 'CZ',
		cite: wiki(
			'Czechoslovak koruna',
			'was the currency of Czechoslovakia from 10 April 1919 to 14 March 1939'
		),
		units: {
			units: [u(100, 'haléř', 'haléře')],
			quote: 'One koruna equalled 100 haléřů'
		},
		successors: [
			{
				to: 'X-CSR',
				date: '1945-11-01',
				ratio: 1,
				article: 'Czechoslovak koruna',
				tier: 'A',
				official: {
					cites: [
						doc('cs-91-1945', [
							'Měnovou jednotkou na celém území Československé republiky je počínajíc dnem 1. listopadu 1945 československá koruna',
							'Československá koruna nahrazuje v poměru 1 : 1 dosavadní korunové měnové jednotky (Kč, K, Ks) ve všech právních poměrech'
						])
					]
				},
				note: 'By way of the korunas of Bohemia and Moravia and of Slovakia, both at par; the decree names the pre-war koruna (Kč) with them'
			}
		]
	},
	{
		id: 'X-CSR',
		name: 'Czechoslovak koruna (1945–1953)',
		aliases: ['crown', 'Kčs', 'Czechoslovakia', 'Bohemia', 'Slovakia'],
		issuers: ['CZ', 'SK'],
		region: 'europe',
		years: [1945, 1953],
		economy: 'CZ',
		cite: wiki(
			'Czechoslovak koruna',
			'The Czechoslovak koruna was re-established in 1945, replacing the two previous currencies at par.'
		),
		units: {
			units: [u(100, 'haléř', 'haléře')],
			quote: 'One koruna equalled 100 haléřů'
		},
		successors: [
			{
				to: 'CSK',
				date: '1953-06-01',
				ratio: 5,
				article: 'Czechoslovak koruna',
				note: '5 to 1 for the first 1,500 korunas; the rest was exchanged at 50 to 1',
				tier: 'C',
				official: {
					cites: [
						doc(
							'cs-41-1953',
							'se přepočítají ke dni 1. června 1953 v poměru 5 Kčs starých peněz za 1 Kčs nových peněz.'
						)
					],
					ratioPartly: true
				}
			}
		]
	},
	{
		id: 'X-PLM',
		name: 'Polish marka',
		aliases: ['Polish mark', 'marka polska', 'Poland'],
		issuers: ['PL'],
		region: 'europe',
		years: [1917, 1924],
		economy: 'PL',
		cite: wiki(
			'Polish marka',
			'was the temporary currency of the Kingdom of Poland and of the Republic of Poland between 1917 and 1924'
		),
		units: { units: [u(100, 'fenig', 'fenigi')], quote: 'It was subdivided into 100 Fenigów' },
		successors: [
			{
				to: 'X-PLL',
				date: '1924-04-29',
				ratio: 1_800_000,
				article: 'Polish marka',
				tier: 'A',
				official: {
					cites: [
						book('pl-du-1924-351', 510, 'wysokości 1,800,000 mk. pol.'),
						book(
							'pl-mp-2024-347',
							1,
							'29 kwietnia weszło w życie rozporządzenie Prezydenta Rzeczypospolitej z dnia 14 kwietnia 1924 roku o zmianie ustroju pieniężnego.'
						)
					]
				}
			}
		]
	},
	{
		id: 'X-PLL',
		name: 'Polish złoty (1924–1939)',
		aliases: ['zloty', 'Poland'],
		issuers: ['PL'],
		region: 'europe',
		years: [1924, 1939],
		economy: 'PL',
		cite: wiki('Polish złoty', [
			'It replaced the marka at a rate of 1 złoty to 1,800,000 marks and was subdivided into 100 grosz rather than the traditional 30 grosz.'
		]),
		units: {
			units: [u(100, 'grosz', 'groszy')],
			quote: 'was subdivided into 100 grosz rather than the traditional 30 grosz'
		}
	},
	{
		id: 'X-EEM',
		name: 'Estonian mark',
		aliases: ['Eesti mark', 'marka', 'Estonia'],
		issuers: ['EE'],
		region: 'europe',
		years: [1918, 1927],
		economy: 'EE',
		cite: wiki('Estonian mark', 'was the currency of Estonia between 1918 and 1928'),
		units: { units: [u(100, 'penn', 'penni')], quote: 'It was divided into 100 penns' },
		successors: [
			{
				to: 'X-EER',
				date: '1928-01-01',
				ratio: 100,
				article: 'Estonian mark',
				// The law gives the ratio, and takes force when Eesti Pank receives £1,000,000 of the League's loan (Statutes, art. 83).
				official: {
					cites: [
						book(
							'ee-currency-laws-1927',
							31,
							'The mark circulating at present shall be equivalent to one cent'
						)
					],
					dayOnly: true
				}
			}
		]
	},
	{
		id: 'X-EER',
		// Abolished in April 1941 (BIS, 11th annual report, p. 36; cited in lineage.ts).
		name: 'Estonian kroon (1928–1941)',
		aliases: ['crown', 'Estonia'],
		issuers: ['EE'],
		region: 'europe',
		years: [1928, 1941],
		economy: 'EE',
		cite: wiki(
			'Estonian kroon',
			'was the official currency of Estonia for two periods in history: 1928–1940 and 1992–2011'
		),
		units: {
			units: [u(100, 'sent', 'senti')],
			quote: 'The kroon was subdivided into 100 cents (senti; singular sent).'
		}
	},
	{
		id: 'X-NPM',
		name: 'Nepalese mohar',
		aliases: ['mohur', 'mohru', 'Nepal', 'dam'],
		issuers: ['NP'],
		region: 'asia',
		// From the reform of about 1640 (Rhodes 1989, p. 64), not "the second half of the 17th century", as
		// Wikipedia has it, nor Mahendra Malla's heavier coins of the 1560s (R-207); until 1932.
		years: [1640, 1931],
		economy: 'NP',
		cite: read(
			'Rhodes, N. G., Gabrisch, K., & Valdettaro, C. (1989). The Coinage of Nepal from the Earliest Times until 1911. London: Royal Numismatic Society, p. 64',
			'https://archive.org/details/coinageofnepalfr0000ngrh',
			'the weight standard adopted for the mohars after AD 1640 never changed from about 5.4 g.'
		),
		article: wiki(
			'Nepalese mohar',
			'The mohur was the currency of the Kingdom of Nepal from the second half of the 17th century until 1932.'
		),
		units: {
			units: [u(128, 'dam', 'dams', 'to 1902'), u(50, 'paisa', 'paisa', 'from 1903')],
			quote: [
				'Silver and gold mohurs were issued, each subdivided into 128 dams.',
				'In that year, the silver mohur became the standard currency, divided into 50 paisa.'
			]
		},
		successors: [{ to: 'NPR', date: '1932', ratio: 2, article: 'Nepalese mohar' }]
	},
	{
		id: 'X-MMR',
		name: 'Burmese rupee',
		aliases: ['Burma', 'Myanmar', 'Rangoon', 'pe', 'pya'],
		issuers: ['MM'],
		region: 'asia',
		// The Indian rupee in Burma from 1852, separate notes from 1937; not 1943–1945 (Japanese issue).
		years: [1852, 1951],
		economy: 'MM',
		cite: wiki(
			'Burmese rupee',
			'The rupee was the currency of Burma (now Myanmar) between 1852 and 1952, except for the years 1943–1945.'
		),
		units: {
			units: [u(16, 'pe', 'pe'), u(64, 'pya', 'pyas')],
			quote:
				'One rupee was divided into 16 pe (equal to the Indian anna), each of 4 pyas (equal to the Indian pice).'
		},
		successors: [{ to: 'BUK', date: '1952', ratio: 1, article: 'Burmese rupee' }]
	},
	{
		id: 'X-MGC',
		name: 'Madagascar–Comores CFA franc',
		aliases: ['CFA franc', 'franc CFA', 'Madagascar', 'Comoros', 'Comores', 'Mayotte', 'XMCF'],
		issuers: ['KM', 'MG', 'YT'],
		region: 'africa',
		// From 26 December 1945; the Comorian franc took over in 1976 (R-113). Madagascar left on 1 July 1973.
		years: [1945, 1975],
		economy: 'KM',
		cite: wiki(
			'Comorian franc',
			'On 26 December 1945, the Madagascar-Comores CFA franc was established and its value was fixed at 1.7 French francs.'
		),
		successors: [
			{ to: 'MGF', date: '1963-07-01', ratio: 1, article: 'Malagasy franc' },
			{
				to: 'KMF',
				date: '1976',
				ratio: 1,
				article: 'Comorian franc',
				primarySuccessor: true,
				official: {
					cites: [
						book('bdf-franc-comorien', 1, [
							'A partir de 1976 1 KMF = 0,02 FRF',
							'Indépendance des Comores (6 juillet 1975)'
						])
					],
					dayOnly: true
				},
				note: 'The Banque de France’s table starts the Comorian franc in 1976, at the CFA franc’s own 0.02 of the French franc; independence was on 6 July 1975.'
			}
		]
	},
	{
		id: 'X-LTA',
		name: 'Lithuanian auksinas (ostmark)',
		aliases: ['auksinas', 'auksinai', 'ostmark', 'skatikas', 'Lithuania', 'Ober Ost'],
		issuers: ['LT'],
		region: 'europe',
		years: [1919, 1922],
		economy: 'LT',
		cite: wiki(
			'Lithuanian auksinas',
			'On February 26, 1919, Lithuania officially renamed ostmark as auksinas and pfennig as skatikas'
		),
		units: {
			units: [u(100, 'skatikas', 'skatikai')],
			quote: 'Lithuania officially renamed ostmark as auksinas and pfennig as skatikas'
		}
	},
	{
		id: 'X-MUD',
		name: 'Mauritian dollar',
		aliases: ['anchor dollar', 'piastre', 'Mauritius', 'Île de France'],
		issuers: ['MU'],
		region: 'africa',
		// Spanish dollars at first; the colony's own coins and notes from the 1820s.
		years: [1820, 1876],
		economy: 'MU',
		cite: wiki('Mauritian dollar', [
			'The dollar was the currency of Mauritius until 1877.',
			'Initially, it was made up of Spanish dollars, with paper money and new coins being issued in the 1820s'
		]),
		successors: [{ to: 'MUR', date: '1877', ratio: 1 / 2, article: 'Mauritian dollar' }]
	},
	{
		id: 'X-AFR',
		name: 'Afghan rupee',
		aliases: ['Kabuli rupee', 'paisa', 'Afghanistan', 'Kabul'],
		issuers: ['AF'],
		region: 'asia',
		// Ahmad Shah's rupees from 1747. The article dates the currency from the Kabul rupee's unification in 1891.
		years: [1747, 1922],
		economy: 'AF',
		cite: wiki(
			'Afghan rupee',
			'The Afghan rupee was the currency of Afghanistan between 1891 and 1923.'
		),
		units: {
			units: [u(60, 'paisa', 'paisas')],
			quote: 'The rupee was subdivided into 60 paisas, each of 10 dinar.'
		},
		successors: [
			{
				to: 'AFA',
				date: '1923',
				ratio: 66 / 60,
				tier: 'C',
				article: 'Afghan afghani',
				note: 'Sometimes quoted as 1 afghani = 1 rupee 6 paisas, from the coins’ silver: 1.1 rupees (derived, 60 paisas to the rupee).'
			}
		]
	},
	{
		id: 'X-PEP',
		name: 'Peruvian peso',
		aliases: [
			'peso',
			'peso feble',
			'peso fuerte',
			'moneda feble',
			'Peruvian real',
			'reales',
			'Peru',
			'Lima',
			'Cuzco'
		],
		issuers: ['PE'],
		region: 'americas',
		years: [1822, 1863],
		economy: 'PE',
		cite: wiki('Peruvian real', 'The silver coin of 8 reales was also known as the peso.'),
		units: {
			units: [u(8, 'real', 'reales')],
			quote: 'The silver coin of 8 reales was also known as the peso.'
		},
		successors: [
			{
				to: 'PES',
				date: '1863-02-14',
				ratio: 1.25,
				article: 'Peruvian real',
				tier: 'B',
				official: {
					cites: [
						flatt1988([
							'the debased peso’s value was established as 80 centavos worth of the new coins',
							'The signing of this law on February 14'
						])
					]
				},
				note: 'The law put the peso then in use at 80 centavos, so 1.25 pesos, or 10 reales, to the sol. That peso was counted in debased coin of two-thirds silver; an old peso of full silver was worth about a sol.'
			}
		]
	},
	{
		// The federation broke up in 1838–40, but its coins went on being struck to about 1849, and used until
		// each state had its own peso. Guatemala's, the last mint's, is of 1859.
		id: 'X-XCA',
		name: 'Central American peso',
		aliases: [
			'peso',
			'Central American Republic real',
			'reales',
			'Federal Republic of Central America',
			'Centro de América',
			'Guatemala',
			'Costa Rica',
			'Honduras',
			'El Salvador',
			'Nicaragua'
		],
		issuers: ['GT', 'SV', 'HN', 'NI', 'CR'],
		region: 'americas',
		years: [1824, 1858],
		economy: 'GT',
		economyProxy: true,
		cite: wiki(
			'Central American Republic real',
			'Sixteen silver reales equaled one gold escudo, and a coin of eight reales was called a peso.'
		),
		units: {
			units: [u(8, 'real', 'reales')],
			quote: 'a coin of eight reales was called a peso'
		},
		successors: [
			{
				to: 'X-GTP',
				date: '1859',
				ratio: 1,
				article: 'Guatemalan peso',
				tier: 'C',
				primarySuccessor: true,
				note: '“The peso replaced the real, with 1 peso = 8 reales.” The federation’s coins, struck at Guatemala, were used there until then.'
			}
		]
	},
	{
		// The first year of the first rating; the books were kept in pesos long before.
		id: 'X-CWP',
		name: 'Curaçao peso',
		aliases: [
			'peso',
			'piece of eight',
			'reaal',
			'stuiver',
			'driekantje',
			'Curaçao',
			'Curaçou',
			'Bonaire',
			'Aruba'
		],
		issuers: ['CW', 'AW', 'BQ'],
		region: 'americas',
		years: [1799, 1826],
		economy: 'CW',
		economyProxy: true,
		cite: simons1868(124, 'De boeken werden gehouden in peso’s, realen en stuivers.'),
		article: wiki('Curaçao reaal', 'The reaal was the currency of Curaçao until 1828.'),
		units: {
			units: [u(8, 'reaal', 'realen'), u(48, 'stuiver', 'stuivers')],
			quote: 'De peso op acht realen en de reaal op zes stuivers gerekend.',
			cite: simons1868(124, 'De peso op acht realen en de reaal op zes stuivers gerekend.')
		}
	},
	{
		// Ends with Spain's annexation in 1861. The republic restored in 1865 issued new paper.
		id: 'X-DOR',
		name: 'Dominican peso (1844–1861)',
		aliases: [
			'peso',
			'peso nacional',
			'pesos nacionales',
			'papeletas',
			'papel moneda',
			'Dominican Republic',
			'República Dominicana',
			'Santo Domingo'
		],
		issuers: ['DO'],
		region: 'americas',
		years: [1844, 1861],
		economy: 'DO',
		cite: wiki(
			'Dominican peso',
			'The first Dominican peso was introduced with the country’s independence from Haiti in 1844.'
		),
		units: {
			units: [u(8, 'real', 'reales')],
			quote: 'It replaced the Haitian gourde at par and was divided into 8 reales.'
		}
	},
	{
		// One paper money: the decree of 11 February 1870 names its issues and retires them all at one rate.
		id: 'X-DOT',
		name: 'Dominican paper peso (1865–1870)',
		aliases: [
			'peso',
			'papel moneda',
			'billetes del tesoro',
			'junta de crédito',
			'Dominican Republic',
			'República Dominicana',
			'Santo Domingo'
		],
		issuers: ['DO'],
		region: 'americas',
		years: [1865, 1870],
		economy: 'DO',
		cite: garciaModerna(
			34,
			'disponiendo el 23 la emisión por el tesoro de la República, bajo la garantía de la junta de crédito nacional, de un valor de cien mil pesos fuertes en billetes'
		),
		units: {
			units: [u(100, 'centavo', 'centavos')],
			quote: 'billetes de los tipos de cinco, diez, veinte y cuarenta centavos'
		}
	},
	{
		id: 'X-DOS',
		name: 'Dominican silver peso (1877–1905)',
		aliases: [
			'peso',
			'peso plata',
			'clavao',
			'papeletas de Lilís',
			'Dominican Republic',
			'República Dominicana',
			'Santo Domingo'
		],
		issuers: ['DO'],
		region: 'americas',
		years: [1877, 1905],
		economy: 'DO',
		cite: wiki(
			'Dominican peso',
			'The Dominican Republic decimalized in 1877, subdividing the peso into 100 centavos.'
		),
		units: {
			units: [u(100, 'centavo', 'centavos')],
			quote: 'The Dominican Republic decimalized in 1877, subdividing the peso into 100 centavos.'
		}
	},
	{
		id: 'X-NFP',
		name: 'Newfoundland pound',
		aliases: ['Newfoundland', 'Newfoundland currency', 'Canada'],
		issuers: ['CA'],
		region: 'americas',
		years: [1825, 1864],
		economy: 'CA',
		economyProxy: true,
		cite: wiki('Newfoundland pound', 'The pound was the currency of Newfoundland until 1865.'),
		units: {
			units: [u(20, 'shilling', 'shillings'), u(240, 'penny', 'pence')],
			quote: 'It was subdivided into 20 shillings, each of 12 pence.'
		},
		successors: [
			{
				to: 'X-NFD',
				date: '1865',
				ratio: 0.25,
				article: 'Newfoundland pound',
				tier: 'B',
				official: {
					cites: [
						book(
							'chalmers-1893',
							172,
							'The old 5 s. rating of the dollar was retained as the basis of the main Colonial Act'
						)
					]
				},
				note: 'Derived: the act of 1863 kept “the old 5 s. rating of the dollar”, so a quarter of a pound to the dollar.'
			}
		]
	},
	{
		// The peso of account, in worn silver (macuquina). The peso fuerte, the full silver dollar, was 1.25 to 1.34 of it.
		id: 'X-VEP',
		name: 'Venezuelan peso',
		aliases: ['peso sencillo', 'peso macuquino', 'macuquina', 'Venezuela'],
		issuers: ['VE'],
		region: 'americas',
		years: [1830, 1871],
		economy: 'VE',
		article: wiki('Venezuelan peso', 'was a currency of Venezuela until 1874'),
		cite: wiki(
			'Currency of Venezuela',
			'After this, peso or peso sencillo (current peso) indicated payment in macuquina; peso fuerte indicated payment in standard silver pesos.'
		),
		units: {
			units: [u(8, 'real', 'reales'), u(100, 'centavo', 'centavos')],
			quote: 'Peso (Peso sencillo) = 8 Reales = 100 Centavos',
			cite: wiki('Currency of Venezuela', 'Peso (Peso sencillo) = 8 Reales = 100 Centavos')
		},
		successors: [
			{
				to: 'X-VEV',
				date: '1872-01-01',
				ratio: 1.25,
				article: 'Venezuelan venezolano',
				tier: 'C',
				official: {
					cites: [commercialRelations1856(3, 441, 'the French 5 franc piece is worth $1 25')]
				},
				note: 'Derived: the law of 1848 put the French 5-franc piece at 1.25 pesos, and the venezolano was worth 5 francs. Wikipedia’s “at par” is for the peso fuerte, the full silver coin.'
			}
		]
	},
	{
		// The Banco Nacional's notes, from their forced circulation to the gold peso. COP is the coin throughout.
		id: 'X-COB',
		name: 'Colombian paper peso (1886–1905)',
		aliases: ['billete', 'peso papel', 'papel moneda', 'Banco Nacional', 'peso', 'Colombia'],
		issuers: ['CO'],
		region: 'americas',
		years: [1886, 1905],
		// Prices in paper, not the coin's (R-007).
		economy: 'CO-PAP',
		article: wiki('Colombian peso', 'when convertibility was suspended.'),
		cite: book('mejia-parra-2022', 137, 'bills the official currency'),
		units: {
			units: [u(100, 'centavo', 'centavos')],
			quote: 'In 1871, Colombia adopted the gold standard',
			cite: wiki('Colombian peso', 'In 1871, Colombia adopted the gold standard')
		}
	},
	{
		// The notes, once they could not be changed for silver. The silver sol is PES throughout.
		id: 'X-PEB',
		name: 'Peruvian paper sol (1875–1887)',
		aliases: ['sol billete', 'billete fiscal', 'sol', 'Peru'],
		issuers: ['PE'],
		region: 'americas',
		years: [1875, 1887],
		economy: 'PE',
		article: wiki('Peruvian sol (1863–1985)', 'was the currency of Peru between 1863 and 1985'),
		cite: dargent2021(
			180,
			'El curso del billete fiscal no es forzoso; luego su recepción es facultativa'
		),
		units: {
			units: [u(100, 'centavo', 'centavos')],
			quote: 'It was subdivided into 10 dineros or 100 centavos.',
			cite: wiki('Peruvian sol (1863–1985)', 'It was subdivided into 10 dineros or 100 centavos.')
		}
	},
	{
		// Piérola's unit of 1880, in notes only: the gold incas were never struck.
		id: 'X-PEI',
		name: 'Peruvian inca',
		aliases: ['inca', 'inca billete', 'Peru'],
		issuers: ['PE'],
		region: 'americas',
		years: [1880, 1882],
		economy: 'PE',
		article: wiki(
			'Peruvian inca',
			'The inca was a unit of currency in Peru between 1881 and 1882.'
		),
		cite: armas2001(75, 'establecer el Inca como moneda'),
		units: {
			units: [u(10, 'real', 'reales'), u(100, 'centavo', 'centavos')],
			quote:
				'The inca was issued in banknote form only and was subdivided into 10 reales de inca or 100 centavos de inca.',
			cite: wiki('Peruvian inca', 'subdivided into 10 reales de inca or 100 centavos de inca')
		}
	},
	{
		// Beside the sol, at 10 soles. The sol is PES.
		id: 'X-PEL',
		name: 'Peruvian libra',
		aliases: ['libra peruana de oro', 'Peruvian gold pound', 'Lp', 'Peru'],
		issuers: ['PE'],
		region: 'americas',
		years: [1898, 1931],
		economy: 'PE',
		cite: wiki('Peruvian libra', 'was a unit of currency issued in Peru between 1898 and 1931'),
		units: {
			units: [u(10, 'sol', 'soles')],
			quote: 'It was fixed in value to 10 soles de plata'
		}
	},
	// R-136: the last of the Americas and Oceania, at fixed rates.
	{
		id: 'X-BMP',
		name: 'Bermudian pound (1842–1970)',
		aliases: ['Bermuda pound', 'pound', 'Bermuda'],
		issuers: ['BM'],
		region: 'americas',
		years: [1842, 1970],
		economy: 'GB',
		economyProxy: true,
		cite: wiki('Bermudian pound', 'The pound was the currency of Bermuda until 1970.'),
		units: {
			units: [u(20, 'shilling', 'shillings'), u(240, 'penny', 'pence')],
			quote: 'was similarly divided into 20 shillings each of 12 pence'
		},
		successors: [
			{
				to: 'BMD',
				date: '1970-02-06',
				ratio: 100 / 240,
				article: 'Bermudian pound',
				primary: true,
				tier: 'A',
				official: {
					cites: [
						book(
							'imf-ar-1970',
							135,
							'for the Bermuda dollar, which replaced the Bermuda pound, at BER$1 = US$1, effective February 6, 1970; neither change involved any appreciation or depreciation of the respective currencies'
						),
						doc('bm-bma-50', [
							'launched on 6 February 1970',
							'dollar at that time was equivalent to one United States dollar, or eight shillings four pence in the British pound sterling'
						])
					]
				},
				note: '8s 4d is 100 pence of the pound’s 240 (derived)'
			}
		]
	},
	{
		id: 'X-CWG',
		name: 'Curaçao guilder (1827–1940)',
		aliases: [
			'gulden',
			'Curaçaose gulden',
			'Curaçao',
			'Aruba',
			'Bonaire',
			'Sint Maarten',
			'Sint Eustatius',
			'Saba'
		],
		issuers: ['CW', 'AW', 'BQ', 'SX'],
		region: 'americas',
		years: [1827, 1940],
		economy: 'NL',
		economyProxy: true,
		cite: wiki(
			'Netherlands Antillean guilder',
			'The Dutch guilder was reintroduced in 1828, subdivided into 100 cents.'
		),
		units: {
			units: [u(100, 'cent', 'cents')],
			quote: 'The Dutch guilder was reintroduced in 1828, subdivided into 100 cents.'
		},
		successors: [{ to: 'ANG', date: '1940', ratio: 1, article: 'Netherlands Antillean guilder' }]
	},
	{
		id: 'X-BCD',
		name: 'British Columbia dollar',
		aliases: ['Vancouver Island', 'British Columbia', 'Canada'],
		issuers: ['CA'],
		region: 'americas',
		years: [1865, 1871],
		economy: 'CA',
		economyProxy: true,
		cite: wiki(
			'British Columbia dollar',
			'The dollar was the currency of the Colony of British Columbia between 1865 and 1871.'
		),
		units: { units: [u(100, 'cent', 'cents')], quote: 'The dollar was subdivided into 100 cents.' },
		successors: [{ to: 'CAD', date: '1871-07-20', ratio: 1, article: 'British Columbia dollar' }]
	},
	{
		id: 'X-PGP',
		name: 'New Guinean pound',
		aliases: ['Territory of New Guinea', 'Papua New Guinea', 'New Guinea'],
		issuers: ['PG'],
		region: 'oceania',
		years: [1915, 1966],
		economy: 'AU',
		economyProxy: true,
		cite: wiki(
			'New Guinean pound',
			'The pound was the currency of the Australian Territory of New Guinea between 1915 and 1966'
		),
		units: {
			units: [u(20, 'shilling', 'shillings'), u(240, 'penny', 'pence')],
			quote: 'The New Guinean pound was subdivided into 20 shillings, each of 12 pence'
		},
		successors: [{ to: 'AUD', date: '1966-02-14', ratio: 0.5, article: 'Australian dollar' }]
	},
	{
		id: 'X-SBP',
		name: 'Solomon Islands pound',
		aliases: ['British Solomon Islands', 'Solomon Islands'],
		issuers: ['SB'],
		region: 'oceania',
		years: [1899, 1966],
		economy: 'AU',
		economyProxy: true,
		cite: wiki(
			'Solomon Islands pound',
			'The pound was the currency of the British Solomon Islands Protectorate between 1899 and 1966.'
		),
		units: {
			units: [u(20, 'shilling', 'shillings'), u(240, 'penny', 'pence')],
			quote: 'It was divided into 20 shillings, each of 12 pence.'
		},
		successors: [{ to: 'AUD', date: '1966-02-14', ratio: 0.5, article: 'Australian dollar' }]
	},
	{
		// Chalmers (1893), pp. 139–146: rials and dollars at 4s from 1855, then whatever silver dollar the merchants took.
		id: 'X-BZH',
		name: 'British Honduras dollar (1855–1894)',
		aliases: ['British Honduras', 'Belize', 'dollar', 'Guatemalan dollar'],
		issuers: ['BZ'],
		region: 'americas',
		years: [1855, 1894],
		economy: 'GT',
		economyProxy: true,
		cite: book('chalmers-1893', 142, 'to alter and define the currency of this Settlement'),
		units: {
			units: [u(8, 'rial', 'rials', 'to 1864'), u(100, 'cent', 'cents', 'from 1864')],
			quote: 'should be reckoned in',
			cite: book('chalmers-1893', 143, 'should be reckoned in')
		}
	},
	{
		// The dollar the merchants of Barbados, Trinidad and Grenada kept their books in, while sterling was the legal money.
		id: 'X-XWA',
		name: 'West Indian dollar of account (1838–1951)',
		aliases: [
			'dollar of account',
			'dollars and cents',
			'Barbados',
			'Trinidad',
			'Grenada',
			'British West Indies'
		],
		issuers: ['BB', 'TT', 'GD'],
		region: 'americas',
		years: [1838, 1951],
		// Books were kept in it, and Barbados's banks had notes in it.
		kind: 'account',
		economy: 'GB',
		economyProxy: true,
		cite: book('chalmers-1893', 59, 'mercantile accounts are kept in'),
		units: {
			units: [u(100, 'cent', 'cents')],
			quote: 'mercantile accounts are kept in',
			cite: book('chalmers-1893', 59, 'mercantile accounts are kept in')
		}
	},
	{
		// R-136: Saint Pierre and Miquelon's franc: local notes from 1890, the CFA franc's value from 1945.
		id: 'X-PMF',
		name: 'Saint Pierre and Miquelon franc',
		aliases: ['franc', 'Saint-Pierre-et-Miquelon', 'Saint Pierre and Miquelon'],
		issuers: ['PM'],
		region: 'americas',
		// To the end of 1972: French notes replaced it from 1 January 1973 (R-113).
		years: [1890, 1972],
		economy: 'FR',
		economyProxy: true,
		cite: wiki(
			'Saint Pierre and Miquelon franc',
			'These were supplemented with local banknotes of the Banque des Îles Saint-Pierre-et-Miquelon from 1890.'
		),
		units: {
			units: [u(100, 'centime', 'centimes')],
			quote: 'aluminium 1 and 2 francs coins',
			cite: wiki('Saint Pierre and Miquelon franc', 'aluminium 1 and 2 francs coins struck in 1948')
		}
	},
	{
		// R-136: British Honduras kept Jamaica currency, £sd with the dollar at 6s 8d, from 1784 to 1855 (Chalmers 1893, pp. 140–143).
		id: 'X-BZC',
		name: 'British Honduras currency (1784–1855)',
		aliases: ['Jamaica currency', 'Bay currency', 'British Honduras', 'Belize', 'pound'],
		issuers: ['BZ'],
		region: 'americas',
		years: [1784, 1854],
		economy: 'GB',
		economyProxy: true,
		cite: book(
			'chalmers-1893',
			140,
			'Jamaica currency, and all former debts contracted in Bay currency'
		),
		units: {
			units: [u(20, 'shilling', 'shillings'), u(240, 'penny', 'pence')],
			quote: 'the basis of',
			cite: book('chalmers-1893', 140, 'the basis of')
		}
	},
	{
		// R-136: the Japanese government's pound for occupied Oceania, put in place of the Australian
		// pound at par (FX_PEGS, curation.ts).
		id: 'X-XOP',
		name: 'Japanese government-issued Oceanian pound',
		aliases: [
			'Japanese invasion money',
			'Oceania',
			'Gilbert Islands',
			'Ocean Island',
			'Banaba',
			'Solomon Islands',
			'New Guinea',
			'Nauru'
		],
		// Not Guam, Palau, Micronesia or the Northern Marianas, which Wikipedia names: they used the yen
		// (Schuler 2005; the US National Park Service for Guam).
		issuers: ['PG', 'SB', 'KI', 'NR'],
		region: 'oceania',
		years: [1942, 1945],
		economy: 'AU',
		economyProxy: true,
		cite: wiki(
			'Japanese government–issued Oceanian pound',
			'The pound was one of several issues of'
		),
		units: {
			units: [u(20, 'shilling', 'shillings')],
			quote: 'One pound was subdivided into 20 shillings.'
		}
	},
	{
		id: 'X-BOS',
		name: 'Bolivian sol',
		aliases: ['sol', 'soles', 'escudo', 'Bolivia', 'Potosí'],
		issuers: ['BO'],
		region: 'americas',
		years: [1827, 1863],
		economy: 'BO',
		cite: wiki('Bolivian sol', 'The sol was the currency of Bolivia between 1827 and 1864.'),
		successors: [
			{
				to: 'BOL',
				date: '1864',
				ratio: 10,
				article: 'Bolivian sol',
				official: {
					cites: [
						doc(
							'bo-ley-1863',
							'La relacion entre el valor de la moneda de este decreto y la circulante de 400 granos, es de cinco á cuatro ó de 100 á 80'
						)
					]
				},
				note: 'Derived: the peso of 400 grains struck from 1859 was the piece of 8 soles, and the law puts the boliviano at 5/4 of it, so 10 soles. The article gives 8.'
			}
		]
	},
	{
		id: 'X-TNR',
		name: 'Tunisian rial',
		aliases: ['rial sebili', 'piastre', 'kharub', 'caroub', 'Tunisia', 'Tunis'],
		issuers: ['TN'],
		region: 'africa',
		// From the coinage of 1847 to the franc of 1891.
		years: [1847, 1890],
		economy: 'TN',
		cite: wiki(
			'Tunisian rial',
			'The rial (French: rial sebili) or piastre was the currency of Tunisia until 1891.'
		),
		units: {
			units: [u(16, 'kharub', 'kharub'), u(208, 'fals', 'fals')],
			quote: 'It was subdivided into 16 kharub (caroub), each of 13 fals (burbe).'
		},
		successors: [{ to: 'X-TNF', date: '1891', ratio: 1 / 0.6, article: 'Tunisian rial' }]
	},
	{
		id: 'X-MAR',
		name: 'Moroccan rial',
		aliases: ['rial', 'dirham', 'mazuna', 'Morocco', 'hassani'],
		issuers: ['MA'],
		region: 'africa',
		years: [1882, 1920],
		economy: 'MA',
		cite: wiki('Moroccan rial', 'The rial was the currency of Morocco between 1880 and 1921.'),
		units: {
			units: [u(10, 'dirham', 'dirham'), u(500, 'mazuna', 'mazunas')],
			quote: 'It was subdivided into 10 dirham, each of 50 mazunas.'
		},
		successors: [{ to: 'MAF', date: '1921', ratio: 0.1, article: 'Moroccan rial' }]
	},
	{
		id: 'X-KPA',
		name: 'North Korean won (1947–1959)',
		aliases: ['won', 'chon', 'North Korea', 'DPRK'],
		issuers: ['KP'],
		region: 'asia',
		years: [1947, 1958],
		economy: 'KP',
		cite: wiki(
			'North Korean won',
			"the Central Bank of the Democratic People's Republic of Korea was established on 6 December 1947 and the first North Korean won was issued."
		),
		successors: [{ to: 'X-KPL', date: '1959-02', ratio: 100, article: 'North Korean won' }]
	},
	{
		id: 'X-LVU',
		name: 'Latvian ruble (1919–1922)',
		aliases: ['rublis', 'rubļi', 'kapeika', 'Latvia'],
		issuers: ['LV'],
		region: 'europe',
		years: [1919, 1922],
		economy: 'LV',
		cite: wiki('Latvian ruble', 'the Latvian ruble, in use from 1919 to 1922'),
		units: {
			units: [u(100, 'kapeika', 'kapeikas')],
			quote: 'They were denominated in rubles (Latvian: rublis, plural: rubļi or rubłı) and kopecks'
		},
		successors: [
			{
				to: 'X-LVT',
				date: '1922-08-03',
				ratio: 50,
				article: 'Latvian ruble',
				note: 'The ruble remained in circulation alongside the lats for a time.'
			}
		]
	},
	{
		id: 'X-EAF',
		name: 'East African florin',
		aliases: ['florin', 'Kenya', 'Uganda', 'Tanganyika', 'East Africa'],
		issuers: ['KE', 'UG', 'TZ'],
		region: 'africa',
		years: [1920, 1920],
		economy: 'KE',
		economyProxy: true,
		cite: wiki(
			'East African florin',
			'The Florin was the currency of the British colonies and protectorates of East Africa between 1920 and 1921.'
		),
		units: { units: [u(100, 'cent', 'cents')], quote: 'It was divided into 100 cents.' },
		successors: [{ to: 'X-EAS', date: '1921', ratio: 0.5, article: 'East African florin' }]
	},
	{
		id: 'X-LVT',
		name: 'Latvian lats (1922–1941)',
		aliases: ['lati', 'Latvia'],
		issuers: ['LV'],
		region: 'europe',
		years: [1922, 1941],
		economy: 'LV',
		cite: wiki('Latvian lats', [
			'first introduced on 3 August 1922',
			'it was taken out of circulation without prior warning at 13:05 on 25 March 1941'
		]),
		units: {
			units: [u(100, 'santīms', 'santīmi')],
			quote: 'was subdivided into 100 santīmi (singular: santīms'
		}
	},
	{
		id: 'X-LTS',
		name: 'Lithuanian litas (1922–1941)',
		aliases: ['litai', 'Lithuania'],
		issuers: ['LT'],
		region: 'europe',
		years: [1922, 1941],
		economy: 'LT',
		cite: wiki('Lithuanian litas', [
			'The litas was first introduced on 2 October 1922',
			'The litas was replaced by the Soviet ruble in April 1941'
		]),
		units: {
			units: [u(100, 'centas', 'centai')],
			quote:
				'The litas was established at a value of 10 litas = 1 US dollar and was subdivided into 100 centai.'
		}
	},
	{
		// R-096: the sovznak of the 1922 pattern, 10,000 roubles of earlier issues (Yurovsky); valid
		// until the reform of March 1924, like the old notes (lineage.ts).
		id: 'X-SUA',
		name: 'Soviet rouble (1922)',
		aliases: ['rouble', 'ruble', 'sovznak', '1922 pattern', 'RSFSR', 'Soviet Russia', 'Russia'],
		issuers: ['SU'],
		region: 'europe',
		years: [1922, 1924],
		economy: 'RU',
		cite: doc('yurovsky-1925', [
			'of new notes of the so-called 1922 pattern',
			'which was made equal to 10,000 roubles of all previous issues'
		])
	},
	{
		// R-096: the rouble of 1923, 100 of 1922 and 1,000,000 of earlier issues (Yurovsky).
		id: 'X-SUC',
		name: 'Soviet rouble (1923)',
		aliases: ['rouble', 'ruble', 'sovznak', 'USSR', 'Soviet Union', 'Russia'],
		issuers: ['SU'],
		region: 'europe',
		years: [1923, 1924],
		economy: 'RU',
		cite: doc(
			'yurovsky-1925',
			'to a hundred roubles of the 1922 pattern, or to one million roubles of all previous issues'
		)
	},
	{
		// R-096: the State Bank's banknote of 10 gold roubles, from November 1922; from March 1924 it
		// was 10 of the Soviet roubles (lineage.ts).
		id: 'X-SUD',
		name: 'Chervonets (1922–1924)',
		aliases: ['chervonets', 'chervontsy', 'chervonetz', 'State Bank', 'Gosbank', 'USSR', 'Russia'],
		issuers: ['SU'],
		region: 'europe',
		years: [1922, 1924],
		economy: 'RU',
		cite: book(
			'lon-memorandum-1926',
			142,
			'(the name of the pre-war 10-rouble piece), equalling 10 gold roubles'
		)
	},
	{
		id: 'X-SUB',
		name: 'Soviet rouble (1924–1947)',
		aliases: ['ruble', 'chervonets', 'USSR', 'Soviet Union', 'Russia'],
		issuers: ['SU'], // and the republics (USED_IN)
		region: 'europe',
		years: [1924, 1947],
		economy: 'RU',
		cite: wiki('Soviet ruble', '=== Fourth Soviet ruble, 7 March 1924 – 1947 ==='),
		units: {
			units: [u(100, 'kopeck')],
			quote: '10, 15, 20 and 50 kopecks and 1 ruble in cupro-nickel-zinc'
		},
		successors: [
			{
				to: 'X-SUL',
				date: '1947-12-16',
				ratio: 10,
				article: 'Monetary reform in the Soviet Union, 1947',
				note: 'For cash. The first 3,000 roubles in a savings account were exchanged at par',
				tier: 'C',
				official: {
					cites: [
						doc(
							'su-decree-1947',
							'Exchange of cash money now in circulation for the new currency is to be effected at the rate of 10 rubles in old currency for one ruble in the currency of 1947 issue.'
						)
					],
					ratioPartly: true
				}
			}
		]
	},
	{
		id: 'X-SUL',
		name: 'Soviet rouble (1947–1961)',
		aliases: ['ruble', 'USSR', 'Soviet Union', 'Russia'],
		issuers: ['SU'], // and the republics (USED_IN)
		region: 'europe',
		years: [1947, 1960],
		economy: 'RU',
		cite: wiki(
			'Soviet ruble',
			'On 1 January 1961, the currency was revalued again at a rate of 10:1'
		),
		units: {
			units: [u(100, 'kopeck')],
			quote: '10, 15, 20 and 50 kopecks and 1 ruble in cupro-nickel-zinc'
		},
		successors: [
			{
				to: 'SUR',
				date: '1961-01-01',
				ratio: 10,
				article: 'Soviet ruble',
				tier: 'A',
				official: {
					cites: [
						book('cbr-cash-1922-1990', 48, [
							'в 1961 г. был проведен обмен денег с деноминацией нарицательной стоимости рубля в 10 раз',
							'рубль образца 1961 г. — с 1.01.1961'
						]),
						doc(
							'ru-prlib-1961',
							'1 января 1961 г. в СССР была проведена денежная реформа, в результате которой в стране было произведено изменение масштаба цен, укрупнение денежной единицы в десять раз'
						)
					]
				}
			}
		]
	},

	// ── The Middle East and North Africa ──────────────────────────────────────
	{
		id: 'X-OTK',
		name: 'Ottoman kuruş (1688–1844)',
		aliases: ['piastre', 'kurush', 'Ottoman Empire', 'Turkey'],
		issuers: ['TR'],
		region: 'asia',
		years: [1688, 1843],
		economy: 'TR',
		cite: wiki(
			'Kuruş',
			'Until the 1844 subdivision of the former Ottoman gold lira, the kuruş was the standard unit of currency within the Ottoman Empire, and was subdivided into 40 para or 120 akçe.'
		),
		units: {
			units: [u(40, 'para'), u(120, 'akçe')],
			quote: 'was subdivided into 40 para or 120 akçe'
		},
		successors: [
			{ to: 'X-OTL', date: '1844', ratio: 100, article: 'Ottoman lira', primarySuccessor: true }
		]
	},
	{
		id: 'X-OTL',
		name: 'Ottoman lira',
		aliases: ['Turkish pound', 'livre turque', 'Ottoman Empire', 'Turkey'],
		issuers: ['TR'],
		region: 'asia',
		years: [1844, 1922],
		economy: 'TR',
		cite: wiki('Ottoman lira', [
			'was the currency of the Ottoman Empire from 1844 until 1927, when it was replaced by the Turkish lira',
			'with the piastre continuing to circulate as a subdivision of the lira, with 100 piastres = 1 lira'
		]),
		units: {
			units: [u(100, 'kuruş', 'kuruş'), u(4000, 'para')],
			quote: 'with 40 para = 1 piastre'
		},
		successors: [
			{
				to: 'TRL',
				date: '1923',
				ratio: 1,
				article: 'Turkish lira',
				note: 'The same paper notes, which stayed in use until 1927'
			}
		]
	},
	{
		id: 'X-IRQ',
		name: 'Iranian qiran',
		aliases: ['kran', 'qeran', 'toman', 'Persia', 'Iran'],
		issuers: ['IR'],
		region: 'asia',
		years: [1825, 1932],
		economy: 'IR',
		cite: wiki('Iranian qiran', 'was a currency of Iran between 1825 and 1932'),
		units: {
			units: [u(20, 'shahi'), u(1000, 'dinar')],
			quote: 'It was subdivided into 20 shahi or 1000 dinar and was worth one tenth of a toman.'
		},
		successors: [{ to: 'IRR', date: '1932', ratio: 1, article: 'Iranian qiran' }]
	},
	{
		id: 'X-LSP',
		name: 'Lebanese–Syrian pound',
		aliases: [
			'lira',
			'livre',
			'Syrian pound',
			'Lebanese pound',
			'French Mandate',
			'Syria',
			'Lebanon'
		],
		issuers: ['SY', 'LB'],
		region: 'asia',
		years: [1919, 1948],
		economy: 'SY',
		cite: wiki('Syrian pound', [
			'The pound (or livre in French) was introduced in 1919 and was set at a value of 20 francs.',
			'The Lebanese and Syrian currencies split in 1948.'
		]),
		units: {
			units: [u(100, 'piastre')],
			quote: 'The pound is nominally divided into 100 piastres'
		},
		successors: [
			{ to: 'X-SYL', date: '1948', ratio: 1, article: 'Syrian pound', primarySuccessor: true },
			{ to: 'LBP', date: '1948', ratio: 1, article: 'Lebanese pound' }
		]
	},
	{
		id: 'X-PAP',
		name: 'Palestine pound',
		aliases: [
			'Palestine lira',
			'lira eretz israelit',
			'Mandatory Palestine',
			'Transjordan',
			'Israel',
			'Jordan'
		],
		issuers: ['PS', 'IL', 'JO'],
		region: 'asia',
		years: [1927, 1949],
		economy: 'IL',
		minorUnits: 3,
		cite: wiki('Palestine pound', [
			'was the currency of the British Mandate of Palestine from 1 November 1927 to 14 May 1948',
			'was also the currency of Transjordan until 1949 when it was replaced by the Jordanian dinar'
		]),
		units: { units: [u(1000, 'mil')], quote: '1:1 with sterling and divided into 1,000 mils' },
		successors: [
			{
				to: 'ILP',
				date: '1948-08-17',
				ratio: 1,
				article: 'Israeli pound',
				official: {
					cites: [
						doc('il-boi-currency-system', 'From August 17, 1948: One Israeli Pound = 1000 mils')
					],
					dayOnly: true
				},
				primarySuccessor: true,
				note: 'Both were at par with sterling'
			},
			{
				to: 'JOD',
				date: '1950-07-01',
				official: {
					cites: [
						book(
							'imf-ar-1954',
							81,
							'The Jordan dinar, which replaced the Palestinian pound, was first put into circulation on July 1, 1950'
						)
					],
					dayOnly: true
				},
				ratio: 1,
				article: 'Palestine pound',
				note: 'Both were at par with sterling'
			}
		]
	},
	{
		// The piastre was Egypt's unit from 1834; the pound of 100 piastres became the official unit
		// in 1885 (R-024).
		id: 'X-EGQ',
		name: 'Egyptian piastre (1834–1885)',
		aliases: ['qirsh', 'girsh', 'piastre', 'Egypt'],
		issuers: ['EG'],
		region: 'africa',
		years: [1834, 1884],
		economy: 'EG',
		cite: wiki('Egyptian pound', [
			'a decree was issued, adopting an exclusively Egyptian monetary system',
			'While 100 Egyptian piastres and the bedidlik coin were referred to as a pound in the English-speaking world, this was not the principal unit in the new Egyptian monetary system of 1834.',
			"but it wasn't until the next year in 1885 that this unit of account would become the official unit",
			'In 1839, a piastre contained 1.146 grams of silver, and meanwhile the British gold sovereign was rated at 97.5 piastres.'
		]),
		successors: [{ to: 'EGP', date: '1885', ratio: 100, article: 'Egyptian pound' }]
	},
	{
		id: 'X-TNF',
		name: 'Tunisian franc',
		aliases: ['Tunisia'],
		issuers: ['TN'],
		region: 'africa',
		years: [1891, 1958],
		economy: 'TN',
		cite: wiki('Tunisian franc', 'was the currency of Tunisia between 1891 and 1958'),
		units: { units: [u(100, 'centime')], quote: 'It was divided into 100 centimes' },
		successors: [
			{
				to: 'TND',
				date: '1958-11-01',
				ratio: 1000,
				article: 'Tunisian franc',
				tier: 'A',
				official: {
					cites: [
						book('bct-reglementation', 25, [
							'Les obligations de toute nature devront être stipulées en dinars à partir du 1er novembre 1958',
							'au taux de un dinar pour mille francs tunisiens'
						])
					]
				},
				note: 'Law no. 58-109 of 18 October 1958, art. 4'
			}
		]
	},
	{
		id: 'X-LYP',
		name: 'Libyan pound',
		aliases: ['Libya'],
		issuers: ['LY'],
		region: 'africa',
		years: [1951, 1971],
		economy: 'LY',
		minorUnits: 3,
		cite: wiki('Libyan pound', 'was the currency of Libya between 1951 and 1971'),
		units: {
			units: [u(100, 'piastre'), u(1000, 'millieme')],
			quote: 'It was divided into 100 piastres (قرش, qirsh) and 1000 milliemes (مليم).'
		},
		successors: [
			{
				to: 'LYD',
				date: '1971-09-01',
				ratio: 1,
				article: 'Libyan pound',
				tier: 'A',
				official: {
					cites: [
						doc('ly-law-63-1971', [
							'وحدة النقد القياسية في الجمهورية العربية الليبية هي الدينار، وينقسم الدينار إلى ألف درهم',
							'ويعتبر “الجنيه” و”المليم” مساويين في القيمة من جميع الوجوه “للدينار” و”الدرهم” وتكون المبادلة بين وحدتي النقد على هذا الأساس',
							'ويعمل به اعتبارا من تاريخ 11 رجب 1391هـ الموافق أول سبتمبر 1971م'
						]),
						book(
							'imf-ar-1972',
							57,
							'On September 1 the Libyan dinar replaced the Libyan pound. None of the changes involved appreciation or depreciation of the currencies affected.'
						)
					]
				}
			}
		]
	},
	// R-097 (2026-12-16): colonial currencies with a stated peg.
	{
		id: 'X-PRP',
		name: 'Puerto Rican peso',
		aliases: ['peso puertorriqueño', 'Puerto Rico', 'provincial peso'],
		issuers: ['PR'],
		region: 'americas',
		years: [1812, 1900],
		economy: 'PR',
		cite: doc(
			'eswiki-peso-pr',
			'El peso o peso puertorriqueño fue una moneda usada en Puerto Rico entre los años 1812 y 1917.'
		)
	},
	{
		id: 'X-GYB',
		name: 'British Guiana dollar',
		aliases: ['British Guiana', 'Guyana', 'Demerara'],
		issuers: ['GY'],
		region: 'americas',
		years: [1839, 1951],
		economy: 'GY',
		cite: wiki(
			'Guyanese dollar',
			'has been the unit of account in Guyana (formerly British Guiana) since 29 January 1839'
		),
		successors: [
			{
				to: 'X-XWD',
				date: '1951-08-01',
				ratio: 1,
				article: 'British West Indies dollar',
				official: {
					cites: [
						book('bccb-1961', 6, [
							'The value of the Government currency notes in circulation taken over by the Board on 1st August, 1951',
							'British Guiana Government currency notes'
						])
					],
					ratioPartly: true
				},
				note: 'The Board took over the colony’s notes on 1 August 1951; both dollars were 4s 2d, so one for one (derived)'
			}
		]
	},
	{
		id: 'X-GHA',
		name: 'Gold Coast ackie (gold dust)',
		// No sign of its own: the old sign for gold, as gold's own (XAU) has.
		symbol: '☉',
		symbolSource: 'emoji',
		aliases: ['ackie', 'akey', 'taku', 'benda', 'periquin', 'gold dust', 'Gold Coast', 'Ashanti'],
		issuers: ['GH'],
		region: 'africa',
		years: [1817, 1889],
		economy: 'GH',
		cite: book('chalmers-1893', 212, [
			'its customary use as money by weight',
			'The general rate at which rock gold and gold dust passed current was 3 /. 12 s. per ounce'
		]),
		units: {
			units: [u(6, 'taku')],
			quote: 'each ackie into six " takus " (9 d. each)',
			cite: book('chalmers-1893', 212, 'each ackie into six " takus " (9 d. each)')
		}
	},
	{
		id: 'X-PHF',
		name: 'Spanish-Filipino peso',
		aliases: ['peso fuerte', 'peso', 'céntimo', 'cuarto', 'Philippines', 'Manila'],
		issuers: ['PH'],
		region: 'asia',
		years: [1857, 1903],
		economy: 'PH',
		cite: wiki('Philippine peso', [
			'An 1857 decree requiring the keeping of accounts in pesos and céntimos',
			'The first paper money circulated in the Philippines was the Philippine peso fuerte issued in 1851'
		]),
		units: {
			units: [u(100, 'céntimo'), u(160, 'cuarto')],
			quote: [
				'An 1857 decree requiring the keeping of accounts in pesos and céntimos (worth 1⁄100of a peso)',
				'copper cuartos worth 1⁄160 of a peso'
			]
		}
	},
	{
		id: 'X-INF',
		name: 'French Indian rupee',
		aliases: ['roupie', 'fanon', 'doudou', 'Pondichéry', 'Pondicherry', 'French India'],
		issuers: ['IN'],
		region: 'asia',
		years: [1815, 1954],
		economy: 'IN',
		cite: doc('frwiki-roupie-inde-francaise', [
			'La monnaie de l’Inde française est réformée à partir de 1815',
			'Cette monnaie disparaît en novembre 1954'
		]),
		article: wiki(
			'French Indian rupee',
			'It was equal to the Indian rupee issued by the Indian government.'
		),
		units: {
			units: [u(8, 'fanon'), u(24, 'doudou'), u(160, 'cash')],
			quote: 'the roupie divided into 8 fanons, each of 3 doudous or 20 cash'
		},
		successors: [
			{
				to: 'INR',
				date: '1954-11',
				ratio: 1,
				article: 'French Indian rupee',
				tier: 'B',
				note: 'The French Indian rupee was equal to the Indian rupee. It ended in November 1954; its notes were withdrawn in May 1956 and could be exchanged for Indian rupees until July 1962 (French Wikipedia, “Roupie de l’Inde française”).'
			}
		]
	},
	{
		id: 'X-TTD',
		name: 'Trinidad and Tobago dollar (1935–1951)',
		aliases: ['Trinidad dollar', 'Trinidad', 'Tobago'],
		issuers: ['TT'],
		region: 'americas',
		years: [1935, 1951],
		economy: 'TT',
		cite: wiki(
			'Trinidad and Tobago dollar',
			'The Currency Interpretation Ordinance of 1934 replaced the system of pounds, shillings and pence with the dollar, retaining the fixed exchange rate of 1 dollar for every 4 shillings 2 pence.'
		),
		successors: [
			{
				to: 'X-XWD',
				date: '1951-08-01',
				ratio: 1,
				article: 'Trinidad and Tobago dollar',
				tier: 'B',
				primary: true,
				official: {
					cites: [
						book('bccb-1961', 6, [
							'The value of the Government currency notes in circulation taken over by the Board on 1st August, 1951',
							'Trinidad and Tobago Government currency notes'
						])
					],
					ratioPartly: true
				},
				note: 'The Board took over the colony’s notes on 1 August 1951. Both dollars were rated at 4s 2d, so the change was one for one (derived). Wikipedia dates the tie earlier: “From 1949, with the introduction of the British West Indies dollar, the currency of Trinidad and Tobago became officially tied up with that of the British Eastern Caribbean territories in general.”'
			}
		]
	},
	{
		id: 'X-GYG',
		name: 'Demerara and Berbice guilder',
		aliases: ['guilder', 'gulden', 'Demerara', 'Essequibo', 'Berbice', 'British Guiana', 'joe'],
		issuers: ['GY'],
		region: 'americas',
		years: [1796, 1839],
		economy: 'GY',
		cite: book('chalmers-1893', 126, [
			'At the date of the surrender (1796)',
			'as was the case in all Dutch Colonies, accounts were kept in guilders and stivers'
		]),
		units: {
			units: [u(4, 'bit'), u(20, 'stiver')],
			quote: 'of 5 stivers each, 4 to a guilder',
			cite: book('chalmers-1893', 133, 'of 5 stivers each, 4 to a guilder')
		},
		successors: [
			{
				to: 'X-GYB',
				date: '1839',
				ratio: 3,
				article: 'British Guiana dollar',
				tier: 'B',
				note: 'Ordinance No. 3 of 1839 changed the money of account to dollars and cents, “the currency dollar being equal to 3 guilders of the old reckoning” (Chalmers 1893, p. 133).'
			}
		]
	},
	{
		id: 'X-INH',
		name: 'Madras pagoda',
		aliases: ['star pagoda', 'pagoda', 'varaha', 'hun', 'Madras', 'Fort St George'],
		issuers: ['IN'],
		region: 'asia',
		years: [1643, 1818],
		economy: 'IN',
		// The "new" pagoda is in the Company's accounts for 1640–1643, the first sign of it (R-104).
		cite: book('love-1913-early', 193, [
			'was coined at Madras almost from',
			'The earliest reference to the latter occurs in the'
		]),
		article: wiki(
			'Pagoda (coin)',
			'The most valuable was the star pagoda, 100 of them were worth 350 rupees, issued by the English East India Company at Chennai.'
		),
		units: { units: [u(42, 'fanam')], quote: 'It was subdivided into 42 fanams.' },
		successors: [
			{
				to: 'X-INM',
				date: '1818-01-07',
				ratio: 100 / 350,
				article: 'Pagoda (coin)',
				tier: 'B',
				note: 'The Proclamation of 7 January 1818 made the silver rupee Madras’s standard coin “in lieu of the gold pagoda, at the rate of 350 rupees to 100 pagodas” (Chalmers 1893, p. 338).'
			}
		]
	},
	{
		id: 'X-ZAR',
		name: 'Cape rix-dollar',
		aliases: ['rix-dollar', 'rixdollar', 'rijksdaalder', 'Cape of Good Hope', 'Cape Colony'],
		issuers: ['ZA'],
		region: 'africa',
		years: [1782, 1841],
		economy: 'ZA',
		cite: book('chalmers-1893', 230, [
			'It was in 1782, during the war, that Governor Joachim Van Plettenberg issued the first',
			'a money of account, equal to 8 skillings or 48 stivers'
		]),
		units: {
			units: [u(8, 'skilling'), u(48, 'stiver')],
			quote: 'a money of account, equal to 8 skillings or 48 stivers'
		},
		successors: [
			{
				to: 'X-GBP-ZA',
				date: '1825',
				ratio: 40 / 3,
				article: 'South African pound',
				tier: 'B',
				note: 'Rated at 1s 6d sterling by the Order in Council of 1825; sterling accounts from 1 January 1826; the paper called in on 31 March 1841 (Chalmers 1893, pp. 234–235).'
			}
		]
	},
	{
		id: 'X-LKR',
		name: 'Ceylon rix-dollar',
		aliases: ['rixdollar', 'rix-dollar', 'rijksdaalder', 'Ceylon'],
		issuers: ['LK'],
		region: 'asia',
		years: [1785, 1828],
		economy: 'LK',
		cite: wiki(
			'Ceylonese rixdollar',
			'The rixdollar was the currency of British Ceylon until 1828.'
		),
		units: {
			units: [u(12, 'fanam'), u(48, 'stiver')],
			quote: [
				'It was subdivided into 48 stivers, each of 4 duit.',
				'Units called the fanam and larin were also used, worth 4 and 9½ stiver, respectively.'
			]
		},
		successors: [
			{ to: 'GBP', date: '1825', ratio: 40 / 3, article: 'Ceylonese rixdollar', tier: 'B' }
		]
	},
	{
		id: 'X-VIR',
		name: 'Danish West Indian rigsdaler',
		aliases: ['rigsdaler', 'West Indian rigsdaler', 'Danish West Indies'],
		issuers: ['VI'],
		region: 'americas',
		years: [1766, 1849],
		economy: 'VI',
		cite: doc(
			'dawiki-vestindisk-rigsdaler',
			'Dansk vestindisk rigsdaler og dansk vestindisk daler var møntenheder brugt i Danske Vestindien fra 1766 til 1849 (rigsdaler) og fra 1849 til 1934 (daler).'
		),
		article: wiki(
			'Danish West Indian rigsdaler',
			'The rigsdaler was the currency of the Danish West Indies (now the U.S. Virgin Islands) until 1849.'
		),
		units: { units: [u(96, 'skilling')], quote: 'It was subdivided into 96 skilling.' }
	},
	{
		id: 'X-VID',
		name: 'Danish West Indian daler',
		aliases: ['daler', 'Danish West Indies', 'US Virgin Islands'],
		issuers: ['VI'],
		region: 'americas',
		years: [1849, 1934],
		economy: 'VI',
		cite: wiki(
			'Danish West Indian daler',
			'The daler (Danish, plural the same or dalere, English: dollar) was the currency of the Danish West Indies between 1849 and 1917, and of the United States Virgin Islands between 1917 and 1934.'
		),
		successors: [
			{
				to: 'USD',
				date: '1934-07-01',
				ratio: 1.0363,
				article: 'Danish West Indian daler',
				official: {
					cites: [
						book(
							'vi-national-banks',
							298,
							'at the fixed rate of 96.5 cents United States for 5 francs Danish'
						)
					],
					dayOnly: true
				}
			}
		]
	},
	{
		id: 'X-HIP',
		name: 'Hawaiian dollar',
		aliases: ['dala', 'Hawaii', 'Kingdom of Hawaii'],
		issuers: ['US'],
		region: 'oceania',
		years: [1847, 1898],
		economy: 'US',
		economyProxy: true,
		cite: wiki(
			'Hawaiian dollar',
			'The dollar or dala was the currency of Hawaii between 1847 and 1898.'
		),
		successors: [{ to: 'USD', date: '1898', ratio: 1, article: 'Hawaiian dollar' }]
	},
	{
		id: 'X-TZR',
		name: 'German East African rupie',
		aliases: ['Rupie', 'German East Africa', 'Tanganyika', 'Ostafrikanische Bank'],
		issuers: ['TZ', 'RW', 'BI'],
		region: 'africa',
		years: [1890, 1920],
		economy: 'TZ',
		cite: wiki(
			'German East African rupie',
			'The Rupie was the currency of German East Africa between 1890 and 1916, continuing to circulate in the Tanganyika Territory until 1920.'
		),
		successors: [{ to: 'X-EAF', date: '1920', ratio: 1, article: 'German East African rupie' }]
	},
	{
		id: 'X-PGM',
		name: 'German New Guinean mark',
		aliases: ['Mark', 'German New Guinea', 'Neu-Guinea Compagnie'],
		issuers: ['PG'],
		region: 'oceania',
		years: [1884, 1915],
		economy: 'PG',
		cite: wiki(
			'New Guinean mark',
			'The Mark (German plural: Mark, English plural: marks) was the currency of the colony of German New Guinea between 1884 and 1911.'
		),
		units: {
			units: [u(100, 'Pfennig', 'Pfennig')],
			quote:
				'In 1894, the Neu-Guinea Companie issued bronze 1, 2 and 10 Pfennig and silver ½, 1, 2 and 5 Mark coins'
		}
	},
	{
		id: 'X-SKD',
		name: 'Sarawak dollar',
		aliases: ['Raj of Sarawak', 'Sarawak'],
		issuers: ['MY'],
		region: 'asia',
		years: [1858, 1953],
		economy: 'MY',
		cite: wiki(
			'Sarawak dollar',
			'The dollar was the currency of the Raj of Sarawak from 1858 to 1953.'
		),
		successors: [{ to: 'X-XMB', date: '1953', ratio: 1, article: 'Sarawak dollar' }]
	},
	{
		id: 'X-ERT',
		name: 'Eritrean tallero',
		aliases: ['tallero', 'Eritrea', 'Italian Eritrea'],
		issuers: ['ER'],
		region: 'africa',
		years: [1890, 1921],
		economy: 'ER',
		cite: wiki(
			'Eritrean tallero',
			'The tallero was the currency of Eritrea between 1890 and 1921.'
		),
		successors: [{ to: 'ITL', date: '1921', ratio: 0.2, article: 'Eritrean tallero', tier: 'C' }]
	},
	{
		id: 'X-SOR',
		name: 'Italian Somaliland rupia',
		aliases: ['rupia', 'Somali rupia', 'Italian Somaliland'],
		issuers: ['SO'],
		region: 'africa',
		years: [1909, 1925],
		economy: 'SO',
		cite: wiki(
			'Italian Somaliland rupia',
			'The Somali rupia (plural: rupie) was the currency in Italian Somaliland from 1909 to 1925.'
		),
		successors: [
			{
				to: 'X-SOL',
				date: '1925-07-01',
				ratio: 0.125,
				article: 'Italian Somaliland lira',
				note: 'The Italian Somaliland lira, “a special version of the Italian lira”, replaced the rupia “at a rate of 8 lire = 1 rupia”, exchanged from 1 July 1925.'
			}
		]
	},
	{
		id: 'X-SOM',
		name: 'Somalo',
		aliases: ['Somali', 'Trust Territory of Somaliland', 'Italian Somaliland'],
		issuers: ['SO'],
		region: 'africa',
		years: [1950, 1962],
		economy: 'SO',
		cite: wiki(
			'Somali somalo',
			'The "Somalo" remained officially in use in the newly created Somali Republic until 1962.'
		),
		successors: [{ to: 'SOS', date: '1962', ratio: 1, article: 'Somali shilling' }]
	},
	{
		id: 'X-VEV',
		name: 'Venezolano',
		aliases: ['venezolano', 'Venezuela'],
		issuers: ['VE'],
		region: 'americas',
		years: [1872, 1879],
		economy: 'VE',
		cite: wiki(
			'Venezuelan venezolano',
			'The venezolano was the currency of Venezuela between 1872 and 1879.'
		),
		successors: [{ to: 'VEB', date: '1879-03-31', ratio: 0.2, article: 'Venezuelan venezolano' }]
	},
	{
		id: 'X-OMS',
		name: 'Saidi rial',
		aliases: ['rial saidi', 'Muscat and Oman', 'Oman'],
		issuers: ['OM'],
		region: 'asia',
		years: [1970, 1972],
		economy: 'OM',
		cite: wiki(
			'Omani rial',
			'On 7 May 1970 the Saidi rial (named after the House of Al Said, not to be confused with Saudi riyal) was introduced as the currency of Oman to replace the Gulf rupee.'
		),
		successors: [{ to: 'OMR', date: '1972-11-11', ratio: 1, article: 'Omani rial' }]
	},
	{
		id: 'X-GUR',
		name: 'Gulf rupee',
		aliases: [
			'Persian Gulf rupee',
			'external rupee',
			'Trucial States',
			'Bahrain',
			'Qatar',
			'Oman',
			'Kuwait'
		],
		issuers: ['BH', 'QA', 'AE', 'OM', 'KW'],
		region: 'asia',
		years: [1959, 1970],
		economy: 'BH',
		kind: 'union',
		cite: wiki(
			'Gulf rupee',
			'was the official currency used in the British protectorates of the Arabian Peninsula that are around the Persian Gulf between 1959 and 1966 (1970 Oman)'
		),
		successors: [
			{
				to: 'BHD',
				date: '1965-10-16',
				ratio: 10,
				article: 'Gulf rupee',
				primarySuccessor: true,
				leftEarly: true,
				official: {
					cites: [
						book(
							'imf-ar-1966',
							123,
							'the Bahrain dinar, introduced on October 16, 1965 by the Government of Bahrain to replace Indian rupee notes and coin'
						)
					],
					dayOnly: true
				}
			},
			{
				to: 'X-QDR',
				date: '1966',
				ratio: 1,
				article: 'Gulf rupee',
				leftEarly: true,
				official: {
					cites: [
						book('imf-ar-1969', 141, [
							'a new currency known as the Qatar/Dubai riyal to replace the Indian rupee',
							'the same exchange value as the Indian rupee prior to June 6, 1966'
						])
					]
				}
			},
			{
				to: 'X-OMS',
				date: '1970-05-07',
				ratio: 40 / 3,
				article: 'Omani rial',
				tier: 'A',
				official: {
					cites: [
						book('om-currency-decree-1970', 20, [
							'7th May 1970, shall be the appointed day for the issue of the new currency',
							'exchange the existing currency at the rate of Seventy-Five New Baiza for each Indian External Rupee',
							'shall be divided into one thousand equal parts each to be called One Baiza'
						]),
						book(
							'bundesbank-metadata',
							184,
							'conversion rate: 100 Gulf rupees (External Indian rupees) = 7.5 rial Saidi'
						),
						doc(
							'schuler-asia-2005',
							'Gulf rupees still in Oman were exchanged at 13-1/3 Gulf rupees = 1 rial Saidi.'
						)
					]
				},
				note: '75 new baiza to the rupee and 1,000 to the rial: 13⅓ rupees (derived), 1s 6d to the rupee as before 1966. Wikipedia’s 21 is India’s devalued rupee to the pound.'
			}
		]
	},
	{
		id: 'X-QDR',
		name: 'Qatar and Dubai riyal',
		aliases: ['Trucial States', 'Qatar', 'Dubai', 'United Arab Emirates'],
		issuers: ['QA', 'AE'],
		region: 'asia',
		years: [1966, 1973],
		economy: 'QA',
		cite: wiki(
			'Qatari riyal',
			'introduced the Qatar and Dubai riyal following the signing of the Qatar-Dubai Currency Agreement on 21 March 1966'
		),
		units: {
			units: [u(100, 'dirham')],
			quote:
				'In 1966, coins were introduced in the name of Qatar and Dubai for 1, 5, 10, 25, and 50 dirhams.'
		},
		successors: [
			{ to: 'QAR', date: '1973-05-19', ratio: 1, article: 'Qatari riyal', primarySuccessor: true },
			{ to: 'AED', date: '1973-05-19', ratio: 1, article: 'United Arab Emirates dirham' }
		]
	},

	// ── Africa ────────────────────────────────────────────────────────────────
	{
		id: 'X-GNR',
		name: 'Guinean franc (1960–1972)',
		aliases: ['Guinea'],
		issuers: ['GN'],
		region: 'africa',
		years: [1960, 1972],
		economy: 'GN',
		minorUnits: 0,
		cite: wiki('Guinean franc', 'was introduced on 1 March 1960 to replace the CFA franc'),
		successors: [
			{
				to: 'GNS',
				date: '1972-10-02',
				ratio: 10,
				article: 'Guinean franc',
				tier: 'A',
				official: {
					// The same review says “1 Syli = 1 GNF” in passing (PDF p. 11); its account of the notes, the
					// rate per dollar and the other histories give ten francs.
					cites: [
						book('gn-bcrg-revue-2022', 14, [
							'3ème réforme monétaire du 02 octobre 1972',
							'L’échange se fait dans la parité 1 syli contre 10 FG'
						])
					]
				}
			}
		]
	},
	{
		id: 'X-AOG',
		name: 'Angolan angolar',
		aliases: ['angolares', 'Portuguese Angola', 'Angola'],
		issuers: ['AO'],
		region: 'africa',
		years: [1928, 1958],
		economy: 'AO',
		cite: wiki('Angolan angolar', 'was the currency of Portuguese Angola between 1928 and 1958'),
		units: {
			units: [u(20, 'macuta'), u(100, 'centavo')],
			quote: 'It was subdivided into 100 centavos or 20 macutas.'
		},
		successors: [
			{
				to: 'X-AOE',
				date: '1958',
				ratio: 1,
				article: 'Angolan escudo',
				note: 'Both were at par with the Portuguese escudo'
			}
		]
	},
	// R-082: the escudos of Portugal's colonies missing from the catalog, all at par with the
	// Portuguese escudo (curation.ts) and written with the cifrão (NOTATIONS).
	{
		// Angola's réis, equal to Portugal's, to 1914. The article dates its first coins only to the
		// mid-eighteenth century, approximated here as 1750 (R-082).
		id: 'X-AOM',
		name: 'Angolan real',
		aliases: ['réis', 'Portuguese Angola', 'Angola', 'macuta'],
		issuers: ['AO'],
		region: 'africa',
		years: [1750, 1914],
		economy: 'AO',
		cite: wiki('Angolan real', [
			'The real (plural réis) was the currency of Portuguese Angola until 1914.',
			'It was equal to the Portuguese real.',
			'In the mid-eighteenth century, copper coins were issued'
		]),
		minorUnits: 0,
		successors: [
			{
				to: 'X-AOP',
				date: '1914-01-01',
				ratio: 1000,
				tier: 'A',
				official: { cites: PT_COLONIES_1914 },
				article: 'Angolan escudo',
				note: 'The escudo was made the unit of the African colonies in October 1911; their public accounts moved to it on 1 January 1914.'
			}
		]
	},
	{
		id: 'X-AOP',
		name: 'Angolan escudo (1914–1928)',
		aliases: ['Portuguese Angola', 'Angola'],
		issuers: ['AO'],
		region: 'africa',
		symbol: '$',
		years: [1914, 1928],
		economy: 'AO',
		cite: wiki(
			'Angolan escudo',
			'The escudo was the currency of Angola between 1914 and 1928 and again between 1958 and 1977.'
		),
		units: {
			units: [u(100, 'centavo')],
			quote: 'It was subdivided into 100 centavos with the macuta worth 5 centavos'
		},
		successors: [
			{
				to: 'X-AOG',
				date: '1928-08-01',
				ratio: 1.25,
				article: 'Angolan escudo',
				tier: 'A',
				official: {
					cites: [
						book('pt-dg-165-1928', 1529, [
							'porção de 80 unidades da nova moeda (angolares) por',
							'100 unidades da moeda antiga (escudos de Angola)',
							'A partir de 1 de Agosto de 1928 cessará o',
							'curso forçado das notas do Banco de Angola'
						])
					]
				},
				note: 'Decree no. 15:756, arts. 2 and 3: 80 angolares for 100 escudos, so 1.25 (derived).'
			}
		]
	},
	// R-082: Cape Verde's and Portuguese Guinea's réis, equal to Portugal's, to 1914. Their articles give
	// no start, so the app starts them with the Portuguese real's rates, in 1801.
	{
		id: 'X-CVR',
		name: 'Cape Verdean real',
		aliases: ['réis', 'Cape Verde', 'Portuguese Cape Verde'],
		issuers: ['CV'],
		region: 'africa',
		years: [1801, 1914],
		economy: 'CV',
		cite: wiki('Cape Verdean real', [
			'The real (plural réis) was the currency of Portuguese Cape Verde until 1914.',
			'It was equal to the Portuguese real.'
		]),
		minorUnits: 0,
		successors: [
			{
				to: 'CVE',
				date: '1914-01-01',
				ratio: 1000,
				tier: 'A',
				official: { cites: PT_COLONIES_1914 },
				article: 'Cape Verdean real',
				note: 'The escudo was made the unit of the African colonies in October 1911; their public accounts moved to it on 1 January 1914.'
			}
		]
	},
	{
		id: 'X-GWR',
		name: 'Portuguese Guinean real',
		aliases: ['réis', 'Portuguese Guinea', 'Guinea-Bissau'],
		issuers: ['GW'],
		region: 'africa',
		years: [1801, 1914],
		economy: 'GW',
		cite: wiki('Portuguese Guinean real', [
			'The real (plural réis) was the currency of Portuguese Guinea until 1914.',
			'It was equal to the Portuguese real.'
		]),
		minorUnits: 0,
		successors: [
			{
				to: 'GWE',
				date: '1914-01-01',
				ratio: 1000,
				tier: 'A',
				official: { cites: PT_COLONIES_1914 },
				article: 'Portuguese Guinean real',
				note: 'The escudo was made the unit of the African colonies in October 1911; their public accounts moved to it on 1 January 1914.'
			}
		]
	},
	{
		// R-104: the island's own franc, to 1 July 1944, when a state bank took over its notes.
		id: 'X-GPF',
		name: 'Guadeloupe franc',
		aliases: ['franc guadeloupéen', 'Guadeloupe', 'French Antilles', 'French West Indies'],
		issuers: ['GP'],
		region: 'americas',
		years: [1826, 1944],
		economy: 'FR',
		economyProxy: true,
		cite: doc(
			'liganda-gp',
			'Royal ordinance (for Guadeloupe and Martinique) on the adoption of the French Franc as unit of account'
		)
	},
	{
		// R-104: the island's own franc, to 1 July 1944, when a state bank took over its notes.
		id: 'X-MQF',
		name: 'Martinique franc',
		aliases: [
			'franc martiniquais',
			'franc créole',
			'Martinique',
			'French Antilles',
			'French West Indies'
		],
		issuers: ['MQ'],
		region: 'americas',
		years: [1826, 1944],
		economy: 'FR',
		economyProxy: true,
		cite: doc(
			'liganda-mq',
			'Royal ordinance (for Guadeloupe and Martinique) on the adoption of the French Franc as unit of account'
		)
	},
	{
		// R-104: one money throughout: the CFA franc's rates from 26 December 1945 changed its value, not its notes.
		id: 'X-REF',
		name: 'Réunion franc',
		aliases: ['franc réunionnais', 'Réunion', 'Reunion', 'franc CFA', 'Bourbon', 'REF', 'REE'],
		issuers: ['RE'],
		region: 'africa',
		years: [1839, 1974],
		economy: 'FR',
		economyProxy: true,
		cite: doc('liganda-re', [
			'Local ordinance on the introduction of the Franc accounting',
			'End of exchange period and demonetization of the former currency.'
		])
	},
	{
		// R-104: the Azores' (and, to 1879, Madeira's) weaker real.
		id: 'X-PTI',
		name: 'Azorean real',
		aliases: ['réis', 'réis insulanos', 'moeda insulana', 'moeda fraca', 'Azores', 'Madeira'],
		issuers: ['PT'],
		region: 'europe',
		// To 30 June 1932 (Decree 21189, art. 4).
		years: [1750, 1932],
		economy: 'PT',
		cite: doc(
			'acoriano-oriental-2023',
			'Entre 1750 e 1932, a moeda insulana vigorou como forma de transação, diferente do Real que circulava no continente.'
		),
		minorUnits: 0
	},
	{
		// Mozambique's réis likewise, from an unsourced article (R-082); the escudo from the decrees (R-113).
		id: 'X-MZR',
		name: 'Mozambican real',
		aliases: ['réis', 'Mozambique', 'Portuguese Mozambique'],
		issuers: ['MZ'],
		region: 'africa',
		years: [1801, 1914],
		economy: 'MZ',
		cite: doc('enwiki-mz-real', [
			'was the currency of Portuguese Mozambique until 1914.',
			'It was equivalent to and circulated alongside the Portuguese real'
		]),
		minorUnits: 0,
		successors: [
			{
				to: 'MZE',
				date: '1914-01-01',
				ratio: 1000,
				tier: 'A',
				official: { cites: PT_COLONIES_1914 },
				article: 'Mozambican escudo',
				note: 'The escudo was made the unit of the African colonies in October 1911; their public accounts moved to it on 1 January 1914.'
			}
		]
	},
	{
		// São Tomé's réis, equal to Portugal's, to 1914. The article gives no start (its coins run
		// "until 1825"), so the app starts it with the Portuguese real's rates, in 1801 (R-082).
		id: 'X-STR',
		name: 'São Tomé and Príncipe real',
		aliases: ['réis', 'São Tomé', 'Sao Tome', 'Príncipe'],
		issuers: ['ST'],
		region: 'africa',
		years: [1801, 1914],
		economy: 'ST',
		cite: doc('enwiki-st-real', [
			'The real was the currency of Portuguese São Tomé and Príncipe until 1914.',
			'It was equivalent to the Portuguese real',
			'Coins were issued specifically for São Tomé and Príncipe until 1825'
		]),
		minorUnits: 0,
		successors: [
			{
				to: 'X-STE',
				date: '1914-01-01',
				ratio: 1000,
				tier: 'A',
				official: { cites: PT_COLONIES_1914 },
				article: 'São Tomé and Príncipe escudo',
				note: 'The escudo was made the unit of the African colonies in October 1911; their public accounts moved to it on 1 January 1914.'
			}
		]
	},
	{
		id: 'X-STE',
		name: 'São Tomé and Príncipe escudo',
		aliases: ['São Tomé', 'Sao Tome', 'Príncipe'],
		issuers: ['ST'],
		region: 'africa',
		symbol: '$',
		years: [1914, 1977],
		economy: 'ST',
		cite: wiki(
			'São Tomé and Príncipe escudo',
			'The escudo was the currency of São Tomé and Príncipe between 1914 and 1977.'
		),
		units: {
			units: [u(100, 'centavo')],
			quote: 'It was equivalent to the Portuguese escudo and subdivided into 100 centavos.'
		},
		successors: [{ to: 'STD', date: '1977', ratio: 1, article: 'São Tomé and Príncipe escudo' }]
	},
	{
		id: 'X-AOE',
		name: 'Angolan escudo (1958–1977)',
		aliases: ['Portuguese Angola', 'Angola'],
		// Written with the cifrão as the other escudos (NOTATIONS).
		symbol: '$',
		issuers: ['AO'],
		region: 'africa',
		years: [1958, 1977],
		economy: 'AO',
		cite: wiki(
			'Angolan escudo',
			'The escudo was the currency of Angola between 1914 and 1928 and again between 1958 and 1977.'
		),
		units: {
			units: [u(100, 'centavo')],
			quote: 'It was subdivided into 100 centavos with the macuta worth 5 centavos'
		},
		successors: [
			{
				to: 'AOK',
				date: '1977-01-08',
				ratio: 1,
				article: 'Angolan escudo',
				tier: 'A',
				official: {
					cites: [
						book('ao-lei-71a-1976', 17, [
							'a partir do dia 8 de Janeiro de 1977',
							'ao par, por notas nacionais'
						])
					]
				}
			}
		]
	},

	// ── Asia ──────────────────────────────────────────────────────────────────
	{
		// Portuguese India's rupia, the double xerafin of 1666, at par with the rupee; from 1835 at
		// par with the Indian rupee (curation.ts). Before that it has no rate (R-082).
		id: 'X-INP',
		name: 'Portuguese Indian rupia',
		aliases: ['Rupia', 'Portuguese India', 'Goa', 'Daman', 'Diu', 'xerafim', 'xerafin'],
		issuers: ['IN'],
		region: 'asia',
		years: [1668, 1959],
		economy: 'IN',
		cite: wiki('Portuguese Indian rupia', [
			'The rupia was the currency of Portuguese India sometime after 1668 until 1958.',
			'The rupia was equal in value to the Indian rupee.'
		]),
		units: {
			units: [
				u(10, 'tanga', 'tangas', 'to 1871'),
				u(600, 'real', 'réis', 'to 1871'),
				u(16, 'tanga', 'tangas', 'from 1871'),
				u(960, 'real', 'réis', 'from 1871')
			],
			quote: [
				'Before 1871, the rupia was subdivided into 750 bazarucos, 600 réis (singular: real), 20 pardaus or 10 tangas.',
				'After 1871, 960 réis or 16 tangas (worth 60 réis) equalled 1 rupia.'
			]
		},
		successors: [
			{
				to: 'X-INE',
				date: '1959-01-01',
				ratio: 1 / 6,
				article: 'Portuguese Indian rupia',
				tier: 'A',
				official: {
					cites: [
						book(
							'pt-dg-127-1958',
							493,
							'liquidados na relação de 6$ por rupia fixada pelo artigo 5.°'
						),
						book('pt-dg-127-1958', 492, 'entrará em vigor no dia 1 de Janeiro de 1959')
					]
				},
				note: 'Decree no. 41 680 of 16 June 1958, arts. 5 and 8: 6 escudos to the rupia.'
			}
		]
	},
	{
		// R-082. Six escudos to the rupia, which was at par with the Indian rupee; so six to the
		// rupee that replaced it in 1962. Goa's gazette of February 1962 converts sums at that rate (R-081).
		id: 'X-INE',
		name: 'Portuguese Indian escudo',
		aliases: ['Escudo da Índia Portuguesa', 'Portuguese India', 'Goa', 'Daman', 'Diu'],
		issuers: ['IN'],
		region: 'asia',
		symbol: '$',
		// Legal tender to 15 May 1962 (R-113); the years stop at 1961, or India's own rates for 1962 would be read as the escudo's.
		years: [1959, 1961],
		economy: 'IN',
		cite: wiki('Portuguese Indian escudo', [
			'The escudo was the currency of Portuguese India between 1959 and 1961.',
			'The escudo was introduced for accounting purposes on 1 January 1959.'
		]),
		units: {
			units: [u(100, 'centavo')],
			quote: 'It was subdivided into 100 centavos and was equal in value to the Portuguese escudo.'
		},
		successors: [
			{
				to: 'INR',
				date: '1962-05-15',
				ratio: 6,
				article: 'Portuguese Indian escudo',
				official: {
					cites: [
						doc('goa-gazette-1962', 'calculated at 45.000 $ 00 (Rs. 7.500 / - )'),
						book('in-goa-currency-reg-1962', 113, ['means the 15th day of May, 1962']),
						book('in-goa-currency-reg-1962', 114, [
							'cease to be legal tender in Goa, Daman and Diu or any other part of India'
						])
					],
					ratioPartly: true
				},
				note: 'Six escudos to the rupee: Goa’s gazette of 8 February 1962 gives “45.000$00 (Rs. 7.500/-)” and “60$00 (Rs. 10-00-00)”. It agrees with the escudo’s replacing the rupia at 6 to 1, the rupia being at par with the Indian rupee. The escudo stopped being legal tender on 15 May 1962 (Regulation no. 6 of 1962, ss. 2 and 4), which names no rate; the rule that fixed it has not been read.'
			}
		]
	},
	{
		// The Qing's tael of silver (Kuping, the treasury standard), in which taxes and large sums were
		// reckoned, valued by its silver (ancient.ts); to 1856, the year before Shanghai's tael of
		// account took over foreign trade (R-024).
		id: 'X-CNL',
		name: 'Chinese silver tael (Qing)',
		aliases: [
			'tael',
			'liang',
			'兩',
			'两',
			'sycee',
			'Kuping tael',
			'庫平兩',
			'silver tael',
			'Qing dynasty',
			'China'
		],
		issuers: ['CN'],
		region: 'asia',
		years: [1644, 1856],
		economy: 'CN',
		cite: wiki('History of Chinese currency', [
			'The liang was often referred to by Europeans by the Malay term tael.',
			'The silver system had several units which by the Qing dynasty were: 1 tael = 10 mace = 100 candareens = 1000 lí (silver cash).'
		]),
		units: {
			units: [u(10, 'mace', 'mace'), u(100, 'candareen'), u(1000, 'li', 'li')],
			quote: '1 tael = 10 mace = 100 candareens = 1000 lí (silver cash)'
		}
	},
	{
		// The tael of Shanghai, the one foreign exchange was quoted in. From 1856 (R-024, 2026-12-17,
		// by the user's decision): “In about 1856 the insufficiency of the supply of Carolus and all
		// other foreign dollars led to the adoption of the Shanghai tael as the money of account”
		// (Wagel, Chinese Currency and Banking, 1915, p. 53). Before it, the Qing tael (X-CNL).
		id: 'X-CNT',
		name: 'Chinese tael (Shanghai)',
		aliases: ['Shanghai tael', 'liang', 'sycee', 'Qing dynasty', 'China'],
		issuers: ['CN'],
		region: 'asia',
		years: [1856, 1933],
		economy: 'CN',
		cite: wiki('History of Chinese currency', [
			'The liang was often referred to by Europeans by the Malay term tael.',
			'1 tael = 10 mace = 100 candareens'
		]),
		units: {
			units: [u(10, 'mace', 'mace'), u(100, 'candareen')],
			quote: '1 tael = 10 mace = 100 candareens'
		}
	},
	{
		id: 'X-CNU',
		name: 'Chinese yuan (1914–1948)',
		aliases: ['Chinese dollar', 'Mexican dollar', 'fabi', 'Republic of China', 'China'],
		issuers: ['CN'],
		region: 'asia',
		years: [1914, 1948],
		economy: 'CN',
		cite: wiki('Yuan (currency)', [
			'The yuan was valued at 0.72 tael',
			'Banknotes of the yuan suffered from hyperinflation following the Second World War and were replaced in August 1948 by notes denominated in gold yuan'
		])
	},
	{
		id: 'X-SSD',
		name: 'Straits dollar',
		aliases: ['Straits Settlements', 'Malaya', 'Singapore', 'Malaysia', 'Brunei'],
		issuers: ['SG', 'MY', 'BN'],
		region: 'asia',
		years: [1898, 1938],
		economy: 'MY',
		cite: wiki(
			'Straits dollar',
			'The Straits dollar was the currency of the Straits Settlements from 1898 until 1939.'
		),
		units: { units: [u(100, 'cent')], quote: 'using a system of 100 cents = 1 dollar' },
		successors: [{ to: 'X-MYD', date: '1939', ratio: 1, article: 'Straits dollar' }]
	},
	{
		id: 'X-MYD',
		name: 'Malayan dollar',
		aliases: ['ringgit', 'Malaya', 'Singapore', 'Malaysia', 'Brunei'],
		issuers: ['MY', 'SG', 'BN'],
		region: 'asia',
		years: [1939, 1952],
		economy: 'MY',
		cite: wiki(
			'Malayan dollar',
			'was the currency of the British colonies and protectorates in Malaya and Brunei until 1953'
		),
		successors: [
			{ to: 'X-XMB', date: '1953', ratio: 1, article: 'Malaya and British Borneo dollar' }
		]
	},
	{
		id: 'X-TWY',
		name: 'Taiwanese yen',
		aliases: ['Japanese Taiwan', 'Formosa', 'Taiwan'],
		issuers: ['TW'],
		region: 'asia',
		years: [1895, 1946],
		economy: 'TW',
		cite: wiki('Taiwanese yen', 'was the currency of Japanese Taiwan from 1895 to 1946'),
		units: {
			units: [u(100, 'sen', 'sen')],
			quote: 'The yen was subdivided into 100 sen'
		},
		successors: [{ to: 'X-TWL', date: '1946', ratio: 1, article: 'Taiwanese yen' }]
	},
	{
		id: 'X-KRY',
		name: 'Korean yen',
		aliases: ['Chōsen', 'Japanese Korea', 'Korea'],
		issuers: ['KR', 'KP'],
		region: 'asia',
		years: [1910, 1945],
		economy: 'KR',
		cite: wiki('Korean yen', 'The yen was the currency of Japanese Korea from 1910 to 1945.'),
		units: { units: [u(100, 'sen', 'sen')], quote: 'The yen was subdivided into 100 sen.' },
		successors: [{ to: 'KRO', date: '1945', ratio: 1, article: 'Korean yen' }]
	},
	{
		id: 'X-ICP',
		name: 'French Indochinese piastre',
		aliases: ['piastre de commerce', 'Indochina', 'Vietnam', 'Cambodia', 'Laos'],
		issuers: ['VN', 'KH', 'LA'],
		region: 'asia',
		// To 1954: the currency union of Cambodia, Laos and Vietnam ended on 31 December 1954
		// (Bundesbank); the UN still gives one piastre for the three in 1954. The kip, riel and đồng
		// named on the common notes from 1953 were this currency (R-080).
		years: [1885, 1954],
		economy: 'VN',
		cite: wiki('French Indochinese piastre', [
			'was the currency of French Indochina between 1887 and 1954',
			'It was first used in 1885.'
		]),
		units: { units: [u(100, 'cent')], quote: 'It was subdivided into 100 cents' }
	},
	// R-024: South Vietnam's and the royal government of Laos's own money, which replaced the
	// Indochinese piastre at par. Linked to it and to their successors in lineage.ts.
	{
		id: 'X-SVP',
		name: 'South Vietnamese piastre',
		aliases: ['South Vietnamese dong', 'Republic of Vietnam', 'South Vietnam', 'Vietnam'],
		issuers: ['VN'],
		region: 'asia',
		years: [1955, 1975],
		economy: 'VN',
		cite: book(
			'bundesbank-metadata',
			264,
			'30 September 1955: Own banknotes denominated in piastre / dong are issued for the first time; conversion rate: 1 Indochinese piastre = 1 Vietnamese piastre'
		),
		article: wiki(
			'South Vietnamese đồng',
			'In 1955, an independent issue of đồng banknotes was produced by the National Bank of Vietnam.'
		)
	},
	{
		// The occupation's złoty in the General Government, from the Emissary Bank in Kraków: the
		// 1924–39 notes overstamped, then its own; withdrawn on 10 January 1945 (R-024).
		id: 'X-PLG',
		name: 'Polish złoty (1940–1945)',
		aliases: [
			'occupation złoty',
			'złoty krakowski',
			'młynarki',
			'Bank Emisyjny',
			'General Government',
			'Generalgouvernement',
			'Poland'
		],
		issuers: ['PL'],
		region: 'europe',
		years: [1940, 1945],
		economy: 'PL',
		cite: wiki('Polish złoty', [
			'It started operating on 8 April 1940, and in May, old banknotes from 1924 to 1939 were overstamped by the new entity.',
			'Money exchange was limited per individual; the limits varied according to the status of the person.'
		])
	},
	{
		// R-095: the Independent State of Croatia's kuna, pegged to the Reichsmark; at par with the
		// Yugoslav dinar it replaced (lineage.ts).
		id: 'X-HRN',
		name: 'Croatian kuna (1941–1945)',
		aliases: [
			'Independent State of Croatia kuna',
			'NDH kuna',
			'Kuna NDH',
			'Independent State of Croatia',
			'NDH',
			'Croatia'
		],
		issuers: ['HR'],
		region: 'europe',
		years: [1941, 1945],
		economy: 'HR',
		cite: wiki('Independent State of Croatia kuna', [
			'was the currency of the Independent State of Croatia from 1941 until 1945.',
			'The Croatian kuna was introduced in the Independent State of Croatia on 26 July 1941.'
		]),
		units: {
			units: [u(100, 'banica', 'banica')],
			quote: 'This kuna was subdivided into 100 banica.'
		}
	},
	{
		// R-095: Manchukuo's yuan, tied to the yen at par from September 1935 (curation.ts); an
		// economy of its own, with Hsinking's prices from 1937 (sources/china-occupation.ts).
		id: 'X-CNM',
		name: 'Manchukuo yuan',
		aliases: ['Central Bank of Manchou', 'Manchuria', 'Manchukuo'],
		issuers: ['CN'],
		region: 'asia',
		years: [1932, 1945],
		economy: 'CN-MC',
		cite: wiki(
			'Manchukuo yuan',
			'The Manchukuo yuan was the official unit of currency of Manchukuo, from June 1932 to August 1945.'
		),
		units: {
			units: [u(10, 'jiao', 'jiao'), u(100, 'fen', 'fen')],
			quote: 'The Yuan was subdivided into 10 jiao (角), 100 fen (分) or 1000 li (釐).'
		}
	},
	{
		// R-095: the yuan of the Federal (United) Reserve Bank of China in Peking, at par with the yen
		// from March 1938 (curation.ts).
		id: 'X-CNF',
		name: 'Federal Reserve Bank of China yuan',
		aliases: [
			'United Reserve Bank',
			'Federated Reserve Bank',
			'lianyin-quan',
			'Tientsin yuan',
			'North China'
		],
		issuers: ['CN'],
		region: 'asia',
		years: [1938, 1945],
		// R-095: an economy of its own, with Beijing's prices from 1939 (sources/china-occupation.ts).
		economy: 'CN-NC',
		cite: wiki(
			'United Reserve Bank',
			'Based in Peiping, it operated between March 1938 and August 1945.'
		)
	},
	{
		// R-095: the Central Reserve Bank's yuan in Nanking, at par with the Chinese yuan (fabi) in
		// 1941 (curation.ts, lineage.ts).
		id: 'X-CNN',
		name: 'Central Reserve Bank of China yuan',
		aliases: ['Central Reserve Bank', 'Nanking yuan', 'Wang Jingwei regime'],
		issuers: ['CN'],
		region: 'asia',
		years: [1941, 1945],
		// R-095: with Shanghai's prices (sources/china-occupation.ts).
		economy: 'CN-CC',
		cite: wiki(
			'Central Reserve Bank of China',
			'Based in Nanjing and Shanghai, it operated between January 1941 and August 1945.'
		)
	},
	{
		// R-095: the Mengjiang Bank's yuan in Japanese-occupied Inner Mongolia, at par with the yen from
		// October 1938 (curation.ts).
		id: 'X-CNJ',
		name: 'Mengjiang yuan',
		aliases: ['Mengjiang Bank', 'Meng Chiang', 'Mengkiang', 'Kalgan', 'Inner Mongolia'],
		issuers: ['CN'],
		region: 'asia',
		years: [1937, 1945],
		economy: 'CN',
		cite: wiki('Mengjiang Bank', 'opened on 1 December 1937, on Gulou West Street in Kalgan')
	},
	{
		// R-124. A unit of account counted in zinc cash: copper coins passed for a set number of them, 6 or 10
		// in the end. The zinc coin starts with Gia Long's of 1812. Values in curation.ts (FX_PEGS).
		id: 'X-VNQ',
		name: 'Vietnamese quan',
		aliases: [
			'string of cash',
			'ligature',
			'sapèque',
			'sapeque',
			'zinc cash',
			'Vietnamese cash',
			'văn',
			'tiền',
			'Nguyễn dynasty',
			'Đại Nam',
			'Annam',
			'Tonkin',
			'Cochinchina',
			'Vietnam'
		],
		issuers: ['VN'],
		region: 'asia',
		years: [1812, 1945],
		// Vietnam's index is in piastres, and the string's price in piastres moved: convert first, then follow prices.
		economy: null,
		cite: schroeder1905(279, [
			'Ces pièces furent émises en 1812 seulement.',
			'Cent ligatures de cuivre de six phân valaient cent vingt ligatures de zinc.'
		]),
		article: wiki('Vietnamese cash', 'the basic units of Vietnamese currency were quan'),
		units: {
			units: [u(10, 'tiền', 'tiền'), u(600, 'zinc cash', 'zinc cash')],
			quote: 'Composée de 600 sapèques en zinc',
			cite: read(
				'Note sur la circulation monétaire et les moyens d’échange dans les colonies françaises et pays de protectorat (Melun, 1894), pp. 34–35',
				'https://gallica.bnf.fr/ark:/12148/bpt6k1473560/f35.item',
				['Composée de 600 sapèques en zinc', 'Elle se divise en dix tiens de 60 sapèques.']
			)
		}
	},
	// R-119: Asia and Africa. Values in curation.ts (FX_PEGS); the Ethiopian birr and Tibet's tangka are in
	// sources/ancient.ts.
	{
		// The Hali sicca of 1854 and the Osmania sicca of 1918 were one unit.
		id: 'X-INO',
		name: 'Hyderabad rupee',
		aliases: [
			'Hyderabadi rupee',
			'Hali sicca',
			'Hali sikka',
			'Osmania sicca',
			'Mahbubia rupee',
			'Nizam',
			'Hyderabad State'
		],
		issuers: ['IN'],
		region: 'asia',
		years: [1854, 1959],
		economy: 'IN',
		economyProxy: true,
		cite: doc('igi-hyderabad-1909', ['sikka began in 1854', 'known as the Mahbubia rupee']),
		article: wiki('Hyderabadi rupee', 'was the currency of the Hyderabad State from 1918 to 1959'),
		units: {
			units: [u(16, 'anna', 'annas'), u(192, 'pai', 'pai')],
			quote: 'it was divided into 16 annas, each of 12 pai',
			cite: wiki('Hyderabadi rupee', 'it was divided into 16 annas, each of 12 pai')
		}
	},
	{
		// 100 mun (cash) to the yang, before and after the coins of 1892–94. Wikipedia's article on the yang covers
		// only those coins' years.
		id: 'X-KRJ',
		name: 'Korean yang',
		aliases: [
			'nyang',
			'mun',
			'fun',
			'yeopjeon',
			'yopchon',
			'sangpyeong tongbo',
			'cash',
			'Joseon',
			'Korea'
		],
		issuers: ['KR', 'KP'],
		region: 'asia',
		years: [1633, 1905],
		economy: 'KR',
		cite: daiIchi1909(3, 'In the 11th year of King In-cho (1633 A.D.) an order was given'),
		article: wiki(
			'Korean yang',
			'was the currency of the Korean states Joseon and the Korean Empire'
		),
		units: {
			units: [u(100, 'mun', 'mun')],
			quote: '1 yang, silver, equal in value to 100 old coins.',
			cite: daiIchi1909(6, '1 yang, silver, equal in value to 100 old coins.')
		},
		successors: [
			{
				to: 'X-KRW',
				date: '1905',
				ratio: 10,
				article: 'Korean Empire won',
				note: 'Wikipedia dates the won to 1902, at the same 10 yang. The law of 1901 was put in force in January 1905, and the exchange began on 1 July 1905 (Dai-Ichi Ginko, 1909, p. 107): “ten yang of silver or two won were made equivalent to one whan of the new coin” (p. 40). The “won” in the old nickel coin was 5 yang, half the new won.'
			}
		]
	},
	{
		id: 'X-KRW',
		name: 'Korean won (1905–1910)',
		aliases: ['Korean Empire won', 'whan', 'hwan', 'Korean Empire', 'Daehan Empire', 'Korea'],
		issuers: ['KR', 'KP'],
		region: 'asia',
		years: [1905, 1910],
		economy: 'KR',
		cite: wiki('Korean Empire won', 'The won was equivalent to the Japanese yen'),
		units: { units: [u(100, 'jeon', 'jeon')], quote: 'It was subdivided into 100 jeon' },
		successors: [
			{ to: 'X-KRY', date: '1910', ratio: 1, article: 'Korean Empire won', primary: true }
		]
	},
	{
		id: 'X-TZS',
		name: 'Zanzibar ryal',
		aliases: ['Zanzibari ryal', 'riyal', 'Zanzibar dollar', 'Sultanate of Zanzibar'],
		issuers: ['TZ'],
		region: 'africa',
		years: [1882, 1908],
		economy: 'TZ',
		economyProxy: true,
		cite: wiki('Zanzibari ryal', 'was the currency of Zanzibar between 1882 and 1908'),
		units: { units: [u(136, 'pysa', 'pysa')], quote: 'It was subdivided into 136 pysa' },
		successors: [
			{
				to: 'X-TZZ',
				date: '1908',
				ratio: 1 / 2.125,
				article: 'Zanzibari rupee',
				note: 'The rupee replaced the ryal at 2⅛ rupees, the “2 rupees 2 annas” the Statesman’s Year-Book gives in 1896.'
			}
		]
	},
	{
		id: 'X-TZZ',
		name: 'Zanzibar rupee',
		aliases: ['Zanzibari rupee', 'Sultanate of Zanzibar'],
		issuers: ['TZ'],
		region: 'africa',
		years: [1908, 1935],
		economy: 'TZ',
		economyProxy: true,
		cite: wiki('Zanzibari rupee', 'was the currency of Zanzibar from 1908 to 31 December 1935'),
		units: { units: [u(100, 'cent', 'cents')], quote: 'It was subdivided into 100 cents' },
		successors: [
			{
				to: 'X-EAS',
				date: '1936-01-01',
				ratio: 1 / 1.5,
				article: 'Zanzibari rupee',
				// The decree has the ratio, and leaves its first day to a notice.
				official: {
					cites: [
						book('zanzibar-currency-1935', 103, [
							'rupees there were substituted references to one and',
							'a half times that number of shillings'
						])
					],
					dayOnly: true
				}
			}
		]
	},
	{
		id: 'X-KER',
		name: 'East African rupee',
		aliases: ['rupee', 'British East Africa', 'East Africa Protectorate', 'Kenya', 'Uganda'],
		issuers: ['KE', 'UG'],
		region: 'africa',
		years: [1906, 1920],
		economy: 'KE',
		economyProxy: true,
		cite: wiki(
			'East African rupee',
			"was the currency of Britain's East African colonies and protectorates between 1906 and 1920"
		),
		units: { units: [u(100, 'cent', 'cents')], quote: 'It was divided into 100 cents.' },
		successors: [
			{ to: 'X-EAF', date: '1920', ratio: 1, article: 'East African rupee', primary: true }
		]
	},
	{
		// R-120: the Free City of Danzig's gulden. Rates: sources/danzig.ts, curation.ts (1925–27) and
		// lon-fx.ts (1928–39); its own prices, 1925–38.
		id: 'X-PLD',
		name: 'Danzig gulden',
		aliases: [
			'Danziger Gulden',
			'gulden gdański',
			'Danzig guilder',
			'Free City of Danzig',
			'Gdańsk'
		],
		issuers: [],
		region: 'europe',
		years: [1923, 1939],
		economy: 'PL-DZ',
		cite: wiki('Danzig gulden', 'was the currency of the Free City of Danzig from 1923 to 1939'),
		units: {
			units: [u(100, 'pfennig')],
			quote: 'The gulden, divided into 100 Pfennig'
		}
	},
	{
		// R-096: Kolchak's Siberian notes, valued through the yen (sources/siberia.ts). Put out from late
		// 1918; from 1919 here, the first year with a rate, so that 1918 doesn't take another rouble's.
		id: 'X-RUS',
		name: 'Siberian rouble',
		aliases: ['sibznaki', 'sibirki', 'Omsk rouble', 'Kolchak', 'Siberia', 'White movement'],
		issuers: ['RU'],
		region: 'asia',
		years: [1919, 1920],
		economy: 'RU-SIB',
		cite: doc('pogrebetsky-1924', [
			'Средний курс иены на сибзнаки был',
			'на сибирские денежные знаки'
		])
	},
	// R-096: the money of Ukraine and of the other anti-Bolshevik governments (sources/civil-war-roubles.ts).
	// Each starts and ends with what its sources show; none has prices.
	{
		id: 'X-UAN',
		name: 'Ukrainian karbovanets (1918–1920)',
		aliases: [
			'Ukrainian People’s Republic',
			'Hetmanate',
			'Ukrainian State',
			'hryvnia (1918–1920)',
			'карбованець'
		],
		issuers: ['UA'],
		region: 'europe',
		years: [1918, 1920],
		economy: 'UA-UNR',
		cite: wiki(
			'Karbovanets',
			'On 5 January 1918, the first Ukrainian banknote with a value of 100 karbovantsiv was issued.'
		),
		units: {
			units: [u(2, 'hryvnia', 'hryvnias'), u(200, 'shah', 'shahs')],
			quote: 'was divided into two hryvnias'
		}
	},
	{
		id: 'X-RUN',
		name: 'North Russian rouble',
		aliases: ['Archangel rouble', 'Arkhangelsk', 'Northern Region', 'Murmansk', 'White movement'],
		issuers: ['RU'],
		region: 'europe',
		years: [1918, 1919],
		economy: 'RU-NO',
		cite: NORTH_FORTY
	},
	{
		id: 'X-RUV',
		name: 'South Russian rouble',
		aliases: [
			'Don rouble',
			'Denikin',
			'Wrangel',
			'Armed Forces of South Russia',
			'Crimea',
			'White movement'
		],
		issuers: ['RU', 'UA'],
		region: 'europe',
		years: [1919, 1920],
		economy: 'RU-SO',
		cite: bechhofer('23', '‘Don roubles’ issued in General Denikin’s territory in South Russia'),
		units: {
			units: [u(100, 'kopek')],
			quote: 'The kopeck, the 1/100th part of a rouble',
			cite: bechhofer('24', 'The kopeck, the 1/100th part of a rouble')
		}
	},
	{
		id: 'X-RUP',
		name: 'Primorye rouble',
		aliases: ['buferka', 'буферка', 'Vladivostok', 'Maritime Province', 'Russian Far East'],
		issuers: ['RU'],
		region: 'asia',
		years: [1920, 1920],
		economy: 'RU-PR',
		cite: doc('pogrebetsky-1924', [
			'5-го июня 1920 года Временным Правительством Дальнего Востока был принят закон',
			'менивались за 200 рублей—1 рубль новыми знаками'
		])
	},
	{
		id: 'X-NGB',
		name: 'Biafran pound',
		aliases: ['Biafra', 'Bank of Biafra', 'Eastern Nigeria', 'Enugu', 'Umuahia', 'Nigeria'],
		issuers: ['NG'],
		region: 'africa',
		years: [1968, 1970],
		economy: 'NG-BIA',
		symbol: '£',
		cite: wiki(
			'Biafran pound',
			'was the currency of the breakaway Republic of Biafra between 1968 and 1970.'
		),
		lsd: 'A series of coins was issued in 1969; 3d, 6d, 1/–, and 2s 6d coins were minted'
	},
	{
		id: 'X-RUC',
		name: 'Chita rouble',
		aliases: [
			'golubki',
			'голубки',
			'воробьи',
			'Semenov',
			'Semyonov',
			'Transbaikalia',
			'Забайкалье',
			'Чита'
		],
		issuers: ['RU'],
		region: 'asia',
		years: [1920, 1920],
		economy: 'RU-ZB',
		cite: CHITA_LAW
	},
	{
		id: 'X-RUF',
		name: 'Far Eastern Republic rouble',
		aliases: [
			'buferka',
			'буферка',
			'буферки',
			'Verkhneudinsk',
			'Chita',
			'Blagoveshchensk',
			'Дальневосточная республика',
			'ДВР'
		],
		issuers: ['RU'],
		region: 'asia',
		years: [1920, 1921],
		economy: 'RU-DV',
		cite: FER_EXCHANGE
	},
	{
		id: 'X-GEA',
		name: 'Georgian rouble (1919–1923)',
		aliases: ['maneti', 'მანეთი', 'Georgian bony', 'Democratic Republic of Georgia', 'Tiflis'],
		issuers: ['GE'],
		region: 'asia',
		years: [1919, 1923],
		economy: 'GE-DR',
		cite: wiki(
			'Georgian maneti',
			'was the currency of the Democratic Republic of Georgia and the Georgian Soviet Socialist Republic between 1919 and 1923.'
		),
		units: {
			units: [u(100, 'kopek')],
			quote: 'was subdivided into 100 kopecks'
		}
	},
	{
		// R-095: the Japanese military yen, Hong Kong's only legal tender in the occupation; valued by
		// Hong Kong's law of 1948 for settling debts (sources/hongkong-occupation.ts). No prices. From
		// 1942: introduced on 26 December 1941, and a 1941 here takes the Hong Kong dollar's yearly rate.
		id: 'X-HKJ',
		name: 'Japanese military yen',
		aliases: ['military yen', 'gunpyo', 'gunpyō', 'Hong Kong', 'occupied Hong Kong'],
		issuers: ['HK'],
		region: 'asia',
		years: [1942, 1945],
		economy: 'HK',
		cite: wiki(
			'Japanese military currency (1937–1945)',
			'After the Hong Kong Government surrendered to the Japanese Imperial Army on 25 December 1941, the Japanese authorities decreed the military yen to be the legal tender of Hong Kong the following day.'
		)
	},
	{
		// R-095: the occupation rupee of Burma, issued from 1942, at par with the Burmese rupee at first;
		// an economy of its own (sources/burma-occupation.ts). Its notes were in rupees, then from 1944
		// in kyats.
		id: 'X-MMJ',
		name: 'Japanese occupation rupee',
		aliases: ['Japanese invasion money', 'occupied Burma', 'Burma', 'Myanmar', 'kyat (1943–1945)'],
		issuers: ['MM'],
		region: 'asia',
		years: [1942, 1945],
		economy: 'MM-OCC',
		cite: wiki(
			'Burmese rupee',
			'When the Japanese invaded Burma in 1942, they introduced a new currency: the rupee, divided into 100 cents.'
		),
		units: {
			units: [u(100, 'cent')],
			quote: 'the rupee, divided into 100 cents'
		}
	},
	{
		// R-095: the occupation dollar of Malaya, Singapore and British Borneo, legal tender from 23
		// February 1942 at par with the Straits dollar; an economy of its own
		// (sources/malaya-occupation.ts).
		id: 'X-MYJ',
		name: 'Japanese government-issued dollar',
		aliases: [
			'banana money',
			'duit pisang',
			'Japanese invasion money',
			'occupied Malaya',
			'Malaya',
			'Singapore',
			'Syonan'
		],
		issuers: ['MY', 'SG', 'BN'],
		region: 'asia',
		years: [1942, 1945],
		economy: 'MY-OCC',
		cite: wiki(
			'Japanese government–issued dollar in Malaya and Borneo',
			'The new currency in Malaya and Singapore were issued with the same value as the Malayan dollar, and first entered circulation in 1942.'
		),
		units: {
			units: [u(100, 'cent')],
			quote: 'The currency were referred to as "dollars" and "cents" like its predecessors'
		}
	},
	{
		// R-095: the Japanese military peso, issued from January 1942 at par with the Philippine peso,
		// worthless by February 1945; an economy of its own (sources/philippines-occupation.ts).
		id: 'X-PHJ',
		name: 'Japanese military peso',
		aliases: [
			'Japanese government-issued Philippine peso',
			'Japanese invasion money',
			'Mickey Mouse money',
			'military notes',
			'occupied Philippines',
			'Philippines'
		],
		issuers: ['PH'],
		region: 'asia',
		years: [1942, 1945],
		economy: 'PH-OCC',
		cite: wiki(
			'Japanese government–issued Philippine peso',
			'the occupying Japanese government issued a fiat currency in several denominations'
		)
	},
	{
		// R-095: the Serbian dinar of German-occupied Serbia, issued by the Serbian National Bank from
		// May 1941 and pegged to the Reichsmark; at par with the Yugoslav dinar it replaced (lineage.ts).
		id: 'X-RSO',
		name: 'Serbian dinar (1941–1944)',
		aliases: ['Serbian National Bank', 'occupied Serbia', 'Serbia'],
		issuers: ['RS'],
		region: 'europe',
		years: [1941, 1944],
		economy: 'RS',
		cite: wiki(
			'Serbian dinar',
			'In 1941, the Yugoslav dinar was replaced, at par, by a second Serbian dinar for use in the German occupied Serbia.'
		),
		units: {
			units: [u(100, 'para', 'para')],
			quote: 'One dinar was formerly subdivided into 100 para'
		}
	},
	{
		// R-095: the karbovanets of the Reichskommissariat Ukraine, issued by the Central Bank of
		// Ukraine at Rivne from July 1942 and pegged to the Reichsmark; at par with the Soviet rouble it
		// replaced there (lineage.ts).
		id: 'X-UAO',
		name: 'Ukrainian karbovanets (1942–1944)',
		aliases: [
			'Karbowanez',
			'Reichskommissariat Ukraine',
			'Zentralnotenbank Ukraine',
			'occupied Ukraine'
		],
		issuers: ['UA'],
		region: 'europe',
		years: [1942, 1944],
		economy: 'UA',
		cite: wiki(
			'Karbovanets',
			'The karbovanets replaced the Soviet ruble at par and was in circulation between 1942 and 1945.'
		)
	},
	{
		// R-095: the Protectorate's koruna, pegged to the Reichsmark; at par with the Czechoslovak
		// koruna at both ends (lineage.ts).
		id: 'X-CZB',
		name: 'Bohemian and Moravian koruna',
		aliases: [
			'Protectorate crown',
			'Protektorátní koruna',
			'Krone des Protektorats',
			'Protectorate of Bohemia and Moravia',
			'Bohemia',
			'Moravia',
			'Czech'
		],
		issuers: ['CZ'],
		region: 'europe',
		years: [1939, 1945],
		economy: 'CZ',
		cite: wiki('Bohemian and Moravian koruna', [
			'was the currency of the Protectorate of Bohemia and Moravia between 1939 and 1945.',
			'The Bohemian and Moravian koruna replaced the Czechoslovak koruna at par and was replaced by the reconstituted Czechoslovak koruna, again at par.'
		]),
		units: {
			units: [u(100, 'haléř', 'haléře')],
			quote: 'It was subdivided into 100 haléřů.'
		}
	},
	{
		// R-095: the Slovak Republic's koruna, pegged to the Reichsmark at 11.62; at par
		// with the Czechoslovak koruna at both ends (lineage.ts).
		id: 'X-SKS',
		name: 'Slovak koruna (1939–1945)',
		aliases: ['Slovak crown', 'koruna slovenská', 'Ks', 'Slovak Republic', 'Slovakia'],
		issuers: ['SK'],
		region: 'europe',
		years: [1939, 1945],
		economy: 'SK',
		cite: wiki('Slovak koruna (1939–1945)', [
			'was the currency of the Nazi-era Slovak Republic between 1939 and 1945.',
			'The Slovak koruna replaced the Czechoslovak koruna at par and was replaced by the reconstituted Czechoslovak koruna, again at par.'
		])
	},
	{
		// R-024: issued from 1944 (Lublin), replaced on 30 October 1950 (lineage.ts).
		id: 'X-PLB',
		name: 'Polish złoty (1944–1950)',
		aliases: ['Poland', 'zloty', 'Polish People’s Republic'],
		issuers: ['PL'],
		region: 'europe',
		years: [1944, 1950],
		economy: 'PL',
		cite: wiki(
			'Polish złoty',
			'In 1950, the third złoty (PLZ) was introduced, replacing all notes issued up to 1948 at a rate of one hundred to one, while all bank assets were re-denominated in the ratio 100:3'
		)
	},
	{
		id: 'X-LRK',
		name: 'Royal Lao kip',
		aliases: ['Kingdom of Laos', 'Laos', 'Vientiane kip'],
		issuers: ['LA'],
		region: 'asia',
		years: [1955, 1976],
		economy: 'LA',
		cite: book(
			'bundesbank-metadata',
			140,
			'5 May 1955: Introduction of the kip; conversion rate: 1 Indochinese piastre = 1 kip'
		),
		article: wiki(
			'Lao kip',
			'The kip was reintroduced in 1953, replacing the French Indochinese piastre at par.'
		)
	},
	{
		// Short-lived successors that join older currencies to today's (R-024, lineage.ts). They
		// have no rates of their own.
		id: 'X-LAL',
		name: 'Lao kip (1976–1979)',
		aliases: ['liberation kip', 'kip de libération', 'Pathet Lao kip', 'Laos'],
		issuers: ['LA'],
		region: 'asia',
		years: [1976, 1979],
		economy: 'LA',
		cite: book(
			'bundesbank-metadata',
			140,
			'15 June 1976: Introduction of the kip de libération (LAK); conversion rate: 20 kip = 1 kip de libération'
		),
		article: wiki(
			'Lao kip',
			'In 1976, the new communist Laotian government replaced the royal kip with the liberation kip.'
		)
	},
	{
		// North Vietnam's two đồng (R-024). Not on Vietnam's prices, which are the South's before 1976.
		id: 'X-VNO',
		name: 'North Vietnamese đồng (1951–1959)',
		aliases: ['North Vietnam', 'Democratic Republic of Vietnam', 'Vietnam', 'Hanoi'],
		issuers: ['VN'],
		region: 'asia',
		years: [1951, 1959],
		economy: null,
		cite: book(
			'bundesbank-metadata',
			264,
			'1 March 1959: Introduction of the new dong; conversion rate: 1,000 dong (old) = 1 dong (new)'
		),
		article: wiki(
			'North Vietnamese đồng',
			// Not its “100 1946 đồng”: decree 20/SL of 12 May 1951 says ten (R-171, the link from X-VNT).
			'was the currency of North Vietnam from 3 November 1946 to 2 May 1978'
		)
	},
	{
		id: 'X-VNH',
		name: 'North Vietnamese đồng (1959–1978)',
		aliases: ['North Vietnam', 'Democratic Republic of Vietnam', 'Vietnam', 'Hanoi', 'hào', 'xu'],
		issuers: ['VN'],
		region: 'asia',
		years: [1959, 1978],
		economy: null,
		cite: book(
			'bundesbank-metadata',
			264,
			'1 March 1959: Introduction of the new dong; conversion rate: 1,000 dong (old) = 1 dong (new)'
		),
		article: wiki(
			'North Vietnamese đồng',
			'On 28 February 1959, another đồng replaced the second at a rate of 1 1959 đồng = 1000 1951 đồng.'
		)
	},
	{
		id: 'X-VNL',
		name: 'Vietnamese đồng (1975–1978)',
		aliases: [
			'liberation đồng',
			'liberation dong',
			'South Vietnamese dong',
			'South Vietnam',
			'Vietnam'
		],
		issuers: ['VN'],
		region: 'asia',
		years: [1975, 1978],
		economy: 'VN',
		cite: book(
			'bundesbank-metadata',
			264,
			'22 September 1975: Introduction of the South Vietnamese dong; conversion rate: 500 Vietnamese piastre = 1 South Vietnamese dong'
		),
		article: wiki(
			'South Vietnamese đồng',
			'the first đồng was replaced by a new currency, known as the "liberation đồng", at a rate of 1 liberation đồng = 500 first đồng on September 22, 1975.'
		)
	},
	{
		id: 'X-CNG',
		name: 'Chinese gold yuan (1948–1949)',
		aliases: ['gold yuan', 'jinyuan', 'Republic of China', 'China'],
		issuers: ['CN'],
		region: 'asia',
		years: [1948, 1949],
		economy: 'CN',
		cite: book(
			'bundesbank-metadata',
			53,
			'19 August 1948: Introduction of the gold yuan; conversion rate: 3 million Chinese dollar / yuan = 1 gold yuan'
		),
		article: wiki(
			'History of Chinese currency',
			'In response to hyperinflation, the Nationalist government issued the gold yuan in August 1948.'
		)
	},
	{
		id: 'X-KHL',
		name: 'Cambodian riel (1953–1975)',
		aliases: ['Kingdom of Cambodia', 'Khmer Republic', 'Cambodia'],
		issuers: ['KH'],
		region: 'asia',
		// From 1955, when it replaced the Indochinese piastre (Bundesbank); Wikipedia's 1953 is the
		// common notes that named it beside the piastre (R-080).
		years: [1955, 1975],
		economy: 'KH',
		cite: book(
			'bundesbank-metadata',
			44,
			'1 January 1955: Introduction of the riel (KHR); conversion rate: 1 Indochinese piastre = 1 riel'
		),
		article: wiki(
			'Cambodian riel',
			'There have been two distinct riels, the first issued between 1953 and May 1975.'
		),
		units: {
			units: [u(100, 'centime', undefined, 'to 1959'), u(100, 'sen', 'sen', 'from 1959')],
			quote: 'The riel was at first subdivided into 100 centimes'
		}
	},
	{
		id: 'X-NIG',
		name: 'Netherlands Indies guilder',
		aliases: ['gulden', 'Dutch East Indies', 'Indonesia'],
		issuers: ['ID'],
		region: 'asia',
		years: [1817, 1949],
		economy: 'ID',
		cite: wiki(
			'Netherlands Indies gulden',
			"which issued silver 'Netherlands Indies' guilder and fractional silver and copper coins until Indonesian independence in 1945"
		)
	},

	// ── Currencies named in other currencies' articles (2026-12-20) ────────────
	{
		id: 'X-SAH',
		name: 'Hejaz riyal',
		aliases: ['riyal', 'qirsh', 'Kingdom of Hejaz', 'Hejaz', 'Mecca'],
		issuers: ['SA'],
		region: 'asia',
		years: [1916, 1925],
		economy: 'SA',
		cite: wiki('Hejaz riyal', 'was the currency of the Kingdom of Hejaz between 1916 and 1925'),
		units: { units: [u(20, 'qirsh')], quote: 'It was subdivided into 20 qirsh' },
		successors: [
			{
				to: 'X-SAN',
				date: '1925',
				ratio: 1,
				article: 'Hejaz riyal',
				tier: 'B',
				note: '“The Hejaz riyal was replaced by the Hejaz and Nejd riyal in 1925 at par.”'
			}
		]
	},
	{
		// Ibn Saud's riyal, of the Hejaz riyal's silver, until the riyal of 1928 (SAR).
		id: 'X-SAN',
		name: 'Hejaz and Nejd riyal',
		aliases: ['riyal', 'qirsh', 'ghirsh', 'Kingdom of Hejaz and Nejd', 'Hejaz', 'Nejd'],
		issuers: ['SA'],
		region: 'asia',
		years: [1925, 1927],
		economy: 'SA',
		cite: wiki(
			'Saudi riyal',
			'Thus, because the first Saudi riyal had the same specifications as the Hejaz riyal and circulated alongside Ottoman coins, it came to be worth 22 Ottoman kuruş and was consequently subdivided into 22 ghirsh when coins denominated in qirsh were issued from 1925.'
		),
		units: {
			units: [u(22, 'ghirsh')],
			quote: 'it came to be worth 22 Ottoman kuruş and was consequently subdivided into 22 ghirsh'
		}
	},
	{
		id: 'X-XTR',
		name: 'Transcaucasian ruble',
		aliases: ['manat', 'maneti', 'Transcaucasia', 'Transcaucasian Federation', 'Tiflis'],
		issuers: ['AM', 'AZ', 'GE'],
		region: 'asia',
		years: [1918, 1924],
		economy: 'RU',
		economyProxy: true,
		cite: wiki(
			'Transcaucasian ruble',
			'was the currency of both Transcaucasian states, the Transcaucasian Democratic Federative Republic and the Transcaucasian Soviet Federal Socialist Republic'
		)
	},
	{
		id: 'X-COR',
		name: 'Colombian real',
		aliases: ['real', 'reales', 'Gran Colombia', 'New Granada', 'Colombia'],
		issuers: ['CO'],
		region: 'americas',
		years: [1820, 1837],
		economy: 'CO',
		cite: wiki('Colombian real', 'The real was the currency of Colombia until 1837.'),
		successors: [
			{
				to: 'COP',
				date: '1837',
				ratio: 8,
				article: 'Colombian real',
				tier: 'B',
				note: '“In 1837, the peso, worth 8 reales, became the primary unit of currency.” The real went on as an eighth of a peso until 1847.'
			}
		]
	},
	{
		id: 'X-PLF',
		name: 'Danzig mark',
		aliases: ['Danzig Papiermark', 'Danziger Mark', 'Free City of Danzig', 'Danzig', 'Gdańsk'],
		issuers: [],
		region: 'europe',
		years: [1914, 1923],
		economy: 'PL-DZ',
		cite: wiki('Papiermark', 'The Papiermark was issued by Danzig from 1914 to 1923.'),
		successors: [
			{
				to: 'X-PLD',
				date: '1923-12-30',
				ratio: 750e9,
				article: 'Danzig gulden',
				tier: 'B',
				official: {
					cites: [
						doc(
							'liganda-pldz',
							"Transition of deposits and debt at the (ultimate) rate of 1 Danzig Guilder = 750'000'000'000 German Reichsmark (1873)"
						)
					]
				},
				note: 'The last rate, for deposits and debts: 750 milliard marks to the gulden. The mark was still falling when the gulden came in: postage went over on 1 November 1923 at one milliard.'
			}
		]
	},
	{
		id: 'X-ITB',
		name: 'Lira of the Republic of Lucca',
		aliases: ['lira', 'lire', 'Luccan lira', 'bolognini', 'soldi', 'Republic of Lucca', 'Lucca'],
		issuers: ['IT'],
		region: 'europe',
		// Far older; from 1781 for the rate Kelly gives, whose own date isn't stated.
		years: [1781, 1800],
		economy: 'IT',
		cite: wiki(
			'Luccan lira',
			'The lira circulated until 1800, when the French franc was introduced, accompanied by the Luccan franc from 1805.'
		),
		units: {
			units: [u(20, 'soldo', 'soldi'), u(240, 'denaro', 'denari')],
			quote: 'Accounts are kept in Lire of 20 Soldi or 240 Denari',
			cite: book('kelly-cambist-1821', 243, 'Accounts are kept in Lire of 20 Soldi or 240 Denari')
		}
	},
	{
		id: 'X-ITF',
		name: 'Luccan franc',
		aliases: [
			'franc',
			'franco',
			'centesimi',
			'Principality of Lucca and Piombino',
			'Lucca',
			'Elisa Bonaparte'
		],
		issuers: ['IT'],
		region: 'europe',
		years: [1805, 1808],
		economy: 'IT',
		cite: doc(
			'itwiki-franco-lucca',
			'Il franco fu la valuta usata nel Principato di Lucca e Piombino, sotto Elisa Bonaparte ed il marito Felice Baciocchi emessa tra il 1805 ed il 1808.'
		),
		units: {
			units: [u(100, 'centesimo', 'centesimi')],
			quote: 'ed era diviso in 100 centesimi'
		},
		successors: [
			{
				to: 'X-ITK',
				date: '1808',
				ratio: 1,
				article: 'Luccan lira',
				tier: 'B',
				official: {
					cites: [
						doc(
							'itwiki-franco-lucca',
							"Nel 1808 la lira italiana del Regno d'Italia di Napoleone sostituì il franco alla pari."
						)
					]
				},
				note: 'Napoleon’s Italian lira replaced it at par.'
			}
		]
	},
	{
		id: 'X-ARE',
		name: 'Argentine real',
		aliases: ['real', 'reales', 'sol', 'soles', 'escudo', 'Río de la Plata', 'Argentina'],
		issuers: ['AR'],
		region: 'americas',
		// From Argentina's first coins; Spain's colonial reales before.
		years: [1813, 1881],
		economy: 'AR',
		cite: wiki('Argentine real', [
			'The real was the currency of Argentina until 1881.',
			'Spanish colonial reales circulated alone until 1813, when Argentina began issuing its own coins.'
		]),
		successors: [
			{
				to: 'ARM',
				date: '1881',
				ratio: 8,
				article: 'Argentine real',
				tier: 'B',
				note: '“in 1881, when the real was replaced by the peso moneda nacional at a rate of 8 reales to 1 peso”'
			}
		]
	},
	{
		id: 'X-SVR',
		name: 'Salvadoran real',
		aliases: ['real', 'reales', 'Moneda Provisional', 'El Salvador'],
		issuers: ['SV'],
		region: 'americas',
		// Until the peso's notes; used beside the peso until 1889.
		years: [1828, 1877],
		economy: 'SV',
		cite: wiki(
			'Salvadoran real',
			'The real was the currency of El Salvador, issued from 1828 until 1877 and used until 1889.'
		),
		successors: [
			{
				to: 'X-SVO',
				date: '1877',
				ratio: 8,
				article: 'Salvadoran real',
				tier: 'B',
				note: '“In 1877, banknotes denominated in pesos were introduced, with 8 reales = 1 peso.” The real stayed in use until 1889.'
			}
		]
	},
	{
		id: 'X-MYN',
		name: 'British North Borneo dollar',
		aliases: ['North Borneo dollar', 'British North Borneo Company', 'North Borneo', 'Sabah'],
		issuers: ['MY'],
		region: 'asia',
		years: [1882, 1953],
		economy: 'MY',
		cite: wiki(
			'British North Borneo dollar',
			'The British North Borneo dollar was the currency of British North Borneo from 1882 to 1953.'
		),
		successors: [
			{ to: 'X-XMB', date: '1953', ratio: 1, article: 'British North Borneo dollar', tier: 'B' }
		]
	},
	{
		id: 'X-MNZ',
		name: 'Mongolian dollar',
		aliases: ['dollar', 'Baron’s money', 'baga bolzoot', 'Bogd Khanate', 'Mongolia'],
		issuers: ['MN'],
		region: 'asia',
		years: [1921, 1925],
		economy: 'MN',
		cite: wiki('Mongolian dollar', 'was the currency of Mongolia between 1921 and 1925'),
		successors: [
			{
				to: 'MNT',
				date: '1925-12-09',
				ratio: 1,
				article: 'Mongolian dollar',
				tier: 'B',
				official: {
					cites: [
						doc(
							'liganda-mn',
							'31.12.1926: Demonetization of the circulating currencies at a rate of 1 "Mongolian Dollar" = 1 Mongolian Tögrög'
						)
					]
				},
				note: 'The tögrög was issued from 9 December 1925; the old moneys could be changed until the end of 1926, the Mongolian dollar one for one.'
			}
		]
	},
	{
		id: 'X-DEN',
		name: 'North German thaler',
		aliases: [
			'thaler',
			'taler',
			'Reichsthaler courant',
			'gutegroschen',
			'Holy Roman Empire',
			'Germany'
		],
		issuers: ['DE'],
		region: 'europe',
		// Set by treaty from 1667; the Vereinsthaler (X-DET) from 1857.
		years: [1667, 1857],
		economy: 'DE',
		cite: wiki(
			'North German thaler',
			'The North German thaler was a currency used by several states of Northern Germany from 1690 to 1873'
		),
		units: {
			units: [u(24, 'gutegroschen', 'gutegroschen'), u(288, 'pfennig')],
			quote:
				'Most of the North German thalers were divided into 24 gutegroschen, with each gutegroschen equal to 12 pfennig.'
		},
		successors: [
			{
				to: 'X-DET',
				date: '1857',
				ratio: 1,
				article: 'North German thaler',
				tier: 'B',
				note: '“these thalers were then put on par with the Vereinsthaler in 1857”'
			}
		]
	},
	{
		id: 'X-ITQ',
		name: 'Neapolitan lira',
		aliases: ['lira', 'lire', 'centesimi', 'Joachim Murat', 'Kingdom of Naples', 'Naples'],
		issuers: ['IT'],
		region: 'europe',
		years: [1812, 1813],
		economy: 'IT',
		cite: wiki(
			'Neapolitan lira',
			'The lira was the currency of the mainland part of the Kingdom of the Two Sicilies, known as the Kingdom of Naples, between 1812 and 1813.'
		),
		units: {
			units: [u(100, 'centesimo', 'centesimi')],
			quote: 'It was subdivided into 100 centesimi'
		}
	},
	{
		id: 'X-ITU',
		name: 'Luccan lira',
		aliases: ['lira', 'lire', 'Duchy of Lucca', 'Lucca'],
		issuers: ['IT'],
		region: 'europe',
		// Its second life; until 1800 the Republic of Lucca's lira, which no source here values.
		years: [1826, 1847],
		economy: 'IT',
		cite: wiki(
			'Luccan lira',
			'The Luccan lira reappeared in 1826 by order of Duke Charles Louis, replacing all circulating currencies.'
		),
		units: {
			units: [u(20, 'soldo', 'soldi'), u(60, 'quattrino', 'quattrini'), u(240, 'denaro', 'denari')],
			quote: 'It was subdivided into 20 soldi, each of 3 quattrini or 12 denari.'
		},
		successors: [
			{
				to: 'X-XTF',
				date: '1847',
				ratio: 2,
				article: 'Luccan lira',
				tier: 'B',
				note: '“Lucca was absorbed by Tuscany in 1847 and the Luccan lira was replaced by the Tuscan fiorino at a rate of 1 fiorino = 1+2⁄3 Tuscan lire = 2 Luccan lire.”'
			}
		]
	},
	{
		id: 'X-SOL',
		name: 'Italian Somaliland lira',
		aliases: ['Somali lira', 'lira somala', 'Italian Somaliland', 'Mogadishu'],
		issuers: ['SO'],
		region: 'africa',
		// Italy's lira, legal tender there until 1941. The colony's own 5 and 10 lire were struck but not issued (R-167).
		years: [1925, 1941],
		economy: 'SO',
		cite: wiki(
			'Italian Somaliland lira',
			'was a special version of the Italian lira minted in Italian Somaliland between 1925 and 1926'
		)
	},
	{
		id: 'X-CRR',
		name: 'Costa Rican real',
		aliases: ['real', 'reales', 'escudo', 'Costa Rica'],
		issuers: ['CR'],
		region: 'americas',
		// From Costa Rica's first coins of 1842; before them the Central American Republic's real.
		years: [1842, 1850],
		economy: 'CR',
		cite: wiki(
			'Costa Rican real',
			'The real was the currency of Costa Rica until 1850 and continued to circulate until 1864.'
		),
		successors: [
			{
				to: 'X-CRP',
				date: '1850',
				ratio: 8,
				article: 'Costa Rican real',
				tier: 'B',
				note: '“The real was replaced by the peso at a rate of 1 peso = 8 reales.”'
			}
		]
	},
	{
		id: 'X-HNR',
		name: 'Honduran real',
		aliases: ['real', 'reales', 'Honduras'],
		issuers: ['HN'],
		region: 'americas',
		// Its own coins from 1832, debased to copper by the 1850s; values in sources/ancient.ts (HONDURAS_REAL).
		years: [1832, 1862],
		economy: 'HN',
		cite: wiki('Honduran real', "Honduras's own real was introduced in 1832."),
		successors: [
			{
				to: 'X-HNP',
				date: '1862',
				ratio: 8,
				article: 'Honduran real',
				tier: 'B',
				note: '“The real was replaced by the peso at a rate of 8 reales = 1 peso.” The real continued as the peso’s eighth until 1871.'
			}
		]
	},
	{
		id: 'X-IDJ',
		name: 'Japanese occupation guilder (Netherlands Indies)',
		aliases: [
			'Japanese guilder',
			'Japanese gulden',
			'roepiah',
			'oeang Djepang',
			'banana money',
			'Japanese invasion money',
			'Dutch East Indies',
			'Indonesia'
		],
		issuers: ['ID', 'TL'],
		region: 'asia',
		years: [1942, 1946],
		economy: 'ID-OCC',
		cite: wiki(
			'Japanese government–issued currency in the Dutch East Indies',
			'was the currency issued by the Japanese occupiers in the Dutch East Indies between 1942 and 1945'
		),
		units: { units: [u(100, 'cent')], quote: 'It was subdivided into 100 cents' },
		successors: [
			{
				to: 'X-NIG',
				date: '1946-03-06',
				ratio: 100 / 3,
				article: 'Japanese government–issued currency in the Dutch East Indies',
				tier: 'B',
				note: '“On 6 March 1946, Dutch-controlled areas replaced the Japanese-issue roepiah with the NICA-issued guilder, giving an official exchange rate of 3 NICA guilder to 100 Japanese roepiah.” The Republic replaced it on 30 October 1946 with its own money, 50 roepiah to 1 ORI.'
			}
		]
	},
	{
		id: 'X-TTS',
		name: 'Trinidadian dollar',
		aliases: ['dollar', 'Spanish dollar', 'holey dollar', 'Trinidad'],
		issuers: ['TT'],
		region: 'americas',
		// From its first coins, cut from pieces of eight between 1798 and 1801.
		years: [1798, 1814],
		economy: 'TT',
		cite: wiki('Trinidadian dollar', 'The dollar was the currency of Trinidad until 1814.')
	},
	{
		id: 'X-TTB',
		name: 'Tobagonian dollar',
		aliases: ['dollar', 'Spanish dollar', 'bit', 'Tobago'],
		issuers: ['TT'],
		region: 'americas',
		// From its first countermarked coins of 1798.
		years: [1798, 1814],
		economy: 'TT',
		cite: wiki('Tobagonian dollar', 'The dollar was the currency of Tobago until 1814.'),
		units: {
			units: [u(11, 'bit')],
			quote: 'The dollar was subdivided into 11 bits, each of nine pence.'
		}
	},
	{
		id: 'X-INQ',
		name: 'Arcot rupee',
		aliases: ['rupee', 'Madras rupee', 'Madras', 'Fort St George', 'Arcot', 'Carnatic'],
		issuers: ['IN'],
		region: 'asia',
		// From 1806, the first year a source gives its silver, to the Madras rupee of 1818.
		years: [1806, 1818],
		economy: 'IN',
		cite: book('chalmers-1893', 337, 'and  the  Arcot  rupee  in  Madras.'),
		units: {
			units: [u(12, 'fanam')],
			quote: 'The Company reckon twelre fimams to the Arcot rupee',
			cite: doc('prinsep-1858-2', 'The Company reckon twelre fimams to the Arcot rupee')
		}
	},
	{
		id: 'X-CNK',
		name: 'Haikwan tael',
		aliases: [
			'customs tael',
			'Haikwan liang',
			'Haiguan liang',
			'海關兩',
			'Imperial Maritime Customs',
			'China'
		],
		issuers: ['CN'],
		region: 'asia',
		// The Maritime Customs' unit of account, from the service's founding in 1854 until the
		// Republic abolished the liang in 1933.
		years: [1854, 1933],
		// “A purely fictitious and non-existent currency”: duties were set in it and paid in local money (Morse 1908, p. 151).
		kind: 'account',
		economy: 'CN',
		cite: wiki(
			'Liang (currency)',
			'The Imperial Maritime Customs Service developed the Haikwan liang (海關兩), this new form of measurement was an abstract unit of silver liang that would become the nationwide standard unit of account in silver for any form of Customs tax.'
		)
	},

	// ── Sterling in the colonies ──────────────────────────────────────────────
	// The same pound as Britain's, with each country's own prices (as for US dollars in Zimbabwe).
	{
		// King's table of coins, 1800, is the first; notes passed below sterling before it. The reckoning
		// "declined rapidly" from the end of 1829, when the government stopped taking foreign coins.
		id: 'X-AUC',
		name: 'New South Wales currency',
		aliases: [
			'currency pound',
			'colonial currency',
			'pound currency',
			'holey dollar',
			'dump',
			'New South Wales',
			'Sydney',
			'Australia'
		],
		symbol: '£',
		issuers: ['AU'],
		region: 'oceania',
		years: [1800, 1829],
		economy: 'AU',
		economyProxy: true,
		cite: butlin1953(100, 'The pound “currency” was the pound Australian'),
		article: wiki(
			'Holey dollar',
			'creating the first official currency produced specifically for circulation in NSW'
		),
		units: {
			units: [u(20, 'shilling'), u(240, 'penny', 'pence')],
			quote: 'two systems of reckoning, both in pounds, shillings and pence',
			cite: butlin1953(99, 'two systems of reckoning, both in pounds, shillings and pence')
		},
		successors: [
			{
				to: 'X-GBP-AU',
				date: '1829-08-15',
				ratio: 60 / 52,
				article: 'Holey dollar',
				tier: 'C',
				official: {
					cites: [
						butlin1953('164, 179', [
							'from 15 August 1829 no foreign coins should be received in official payments',
							'At 4s. 4d. sterling per dollar the local valuation of 5s. “currency” represented a premium of 15.38 per cent.'
						])
					]
				},
				note: 'No law changed currency into sterling. On 15 August 1829 the government stopped taking the dollars that were five shillings of currency and 4s 4d sterling, and reckoning in currency soon declined. The rate is the last one at which the government took them.'
			}
		]
	},
	{
		id: 'X-GBP-AU',
		name: 'British pound in Australia (to 1910)',
		aliases: ['pound sterling', 'New South Wales', 'Victoria', 'Australian colonies', 'Australia'],
		symbol: '£',
		issuers: ['AU'],
		region: 'oceania',
		years: [1825, 1909],
		economy: 'AU',
		cite: wiki(
			'Australian pound',
			'was the currency of Australia from 1910 until 14 February 1966'
		),
		lsd: 'Like other £sd currencies, it was subdivided into 20 shillings (denoted by s), each of which was subdivided into 12 pence (denoted by d).',
		successors: [{ to: 'X-AUP', date: '1910', ratio: 1, article: 'Australian pound' }]
	},
	{
		id: 'X-GBP-NZ',
		name: 'British pound in New Zealand (1840–1933)',
		aliases: ['pound sterling', 'New Zealand'],
		symbol: '£',
		issuers: ['NZ'],
		region: 'oceania',
		years: [1840, 1932],
		economy: 'NZ',
		cite: wiki(
			'New Zealand pound',
			'Prior to this, New Zealand used the pound sterling since the Treaty of Waitangi in 1840.'
		),
		lsd: 'Like the pound sterling, it was subdivided into 20 shillings (abbreviation s or /) each of 12 pence (symbol d).',
		successors: [{ to: 'X-NZP', date: '1933', ratio: 1, article: 'New Zealand pound' }]
	},
	{
		id: 'X-GBP-ZA',
		name: 'British pound in South Africa (1825–1910)',
		aliases: ['pound sterling', 'Cape Colony', 'Natal', 'Transvaal', 'South Africa'],
		symbol: '£',
		issuers: ['ZA'],
		region: 'africa',
		years: [1825, 1909],
		economy: 'ZA',
		cite: wiki('South African pound', [
			'In 1825, an imperial order-in-council made sterling coinage legal tender in all the British colonies.',
			'sterling and its associated coinage became the currency of every British territory in Southern Africa'
		]),
		lsd: 'At that time sterling followed the Carolingian monetary system of a pound divided into 20 shillings, each of 12 pence.',
		successors: [{ to: 'X-ZAP', date: '1910', ratio: 1, article: 'South African pound' }]
	},

	// ── The Pacific and Newfoundland ──────────────────────────────────────────
	{
		id: 'X-FJP',
		name: 'Fijian pound',
		aliases: ['Fiji'],
		symbol: '£',
		issuers: ['FJ'],
		region: 'oceania',
		years: [1873, 1968],
		economy: 'FJ',
		cite: wiki('Fijian pound', 'was the currency of Fiji between 1873 and 1969'),
		lsd: 'It was subdivided into 20 shillings, each of 12 pence.',
		successors: [
			{
				to: 'FJD',
				date: '1969-01-13',
				ratio: 0.5,
				article: 'Fijian pound',
				tier: 'A',
				official: {
					cites: [
						doc(
							'fj-rbf-50-years',
							'13 January 1969 officially marked the day the Government proclaimed that the unit of currency in Fiji was the dollar'
						),
						book('imf-ar-1970', 134, [
							'0.435417',
							'0.870836',
							'Par value of the Fiji pound, former currency unit. The par value of the new currency did not involve any appreciation or depreciation of the currency'
						])
					]
				},
				note: 'The ratio is derived from the two par values, 0.435417 pounds and 0.870836 dollars to the US dollar'
			}
		]
	},
	{
		id: 'X-TON',
		name: 'Tongan pound',
		aliases: ['Tonga'],
		symbol: '£',
		issuers: ['TO'],
		region: 'oceania',
		years: [1921, 1966],
		economy: 'TO',
		cite: wiki('Tongan pound', 'The pound was the currency of Tonga between 1921 until 1967.'),
		lsd: 'it was subdivided into 20 shillings, each of 12 pence',
		successors: [{ to: 'TOP', date: '1967', ratio: 0.5, article: 'Tongan pound' }]
	},
	{
		id: 'X-WSP',
		name: 'Western Samoan pound',
		aliases: ['Samoa'],
		symbol: '£',
		issuers: ['WS'],
		region: 'oceania',
		years: [1914, 1966],
		economy: 'WS',
		cite: wiki(
			'Western Samoan pound',
			'The pound was the currency of Western Samoa between 1914 and 1967.'
		),
		lsd: 'It was subdivided into 20 shillings, each of 12 pence.',
		successors: [
			{
				to: 'WST',
				date: '1967',
				ratio: 0.5,
				article: 'Western Samoan pound',
				official: {
					cites: [book('ws-decimal-currency-1966', 4, '1 pound in the existing currency is $2')],
					dayOnly: true
				}
			}
		]
	},
	{
		id: 'X-NHF',
		name: 'New Hebrides franc',
		aliases: ['New Hebrides', 'Vanuatu'],
		issuers: ['VU'],
		region: 'oceania',
		years: [1941, 1980],
		economy: 'VU',
		minorUnits: 0,
		cite: wiki(
			'New Hebrides franc',
			'The franc was the currency of the Anglo-French Condominium of the Pacific island group of the New Hebrides'
		),
		successors: [
			{
				to: 'VUV',
				date: '1981-01-01',
				ratio: 1,
				article: 'New Hebrides franc',
				tier: 'A',
				official: {
					cites: [doc('rbv-history', 'on January 1, 1981 the New Hebrides Franc was renamed Vatu')]
				},
				note: 'A change of name, so one for one'
			}
		]
	},
	{
		// Halifax currency, a unit of account for foreign coins at fixed ratings; its rates to sterling
		// are Clio Infra's, as anchors (sources/ancient.ts, R-024).
		id: 'X-CAP',
		name: 'Canadian pound',
		aliases: [
			'New Brunswick',
			'New Brunswick pound',
			'Halifax currency',
			'pound currency',
			'Lower Canada',
			'Upper Canada',
			'Quebec',
			'Canada'
		],
		symbol: '£',
		issuers: ['CA'],
		region: 'americas',
		years: [1760, 1857],
		economy: 'CA',
		cite: wiki(
			'Canadian pound',
			'from the British conquest of New France until its replacement by the Canadian dollar in 1858'
		),
		lsd: 'It was subdivided into 20 shillings (s), each of 12 pence (d).',
		successors: [
			{
				to: 'CAD',
				date: '1858',
				ratio: 0.25,
				article: 'Canadian pound',
				note: 'At five shillings Halifax currency to the dollar, as the act of 1851 set it'
			}
		]
	},
	{
		id: 'X-NFD',
		name: 'Newfoundland dollar',
		aliases: ['Newfoundland', 'Canada'],
		symbol: '$',
		issuers: ['CA'],
		region: 'americas',
		years: [1865, 1949],
		economy: 'CA',
		economyProxy: true,
		cite: wiki(
			'Newfoundland dollar',
			'The dollar was the currency of the colony of Newfoundland and, later, the Dominion of Newfoundland, from 1865 until 1949'
		),
		units: { units: [u(100, 'cent')], quote: 'It was subdivided into 100 cents.' },
		successors: [{ to: 'CAD', date: '1949-04-01', ratio: 1, article: 'Newfoundland dollar' }]
	},
	// R-129: the Americas. Values in curation.ts (FX_PEGS); New France's livre and Suriname's first years also in
	// sources/ancient.ts.
	{
		// The unit is older (about 1750); its legal ratings begin in 1787.
		id: 'X-NSC',
		name: 'Nova Scotian pound',
		aliases: ['Halifax currency', 'pound currency', 'Nova Scotia', 'Canada'],
		symbol: '£',
		issuers: ['CA'],
		region: 'americas',
		years: [1750, 1860],
		economy: 'CA',
		economyProxy: true,
		cite: wiki(
			'Nova Scotian pound',
			'was the currency of the British province of Nova Scotia from the 1750s until 1860'
		),
		lsd: 'It was subdivided into 20 shillings (sign: s or /–), each of 12 pence (sign: d).',
		successors: [
			{
				to: 'X-NSD',
				date: '1860',
				ratio: 0.25,
				tier: 'A',
				article: 'Nova Scotian dollar',
				official: {
					cites: [
						novaScotia1864(
							320,
							'The treasury notes for twenty shillings each shall hereafter be computed at the public departments at four dollars each.'
						)
					]
				}
			}
		]
	},
	{
		id: 'X-NSD',
		name: 'Nova Scotian dollar',
		aliases: ['Nova Scotia', 'Canada'],
		symbol: '$',
		issuers: ['CA'],
		region: 'americas',
		years: [1860, 1871],
		economy: 'CA',
		economyProxy: true,
		cite: wiki(
			'Nova Scotian dollar',
			'The dollar was the currency of Nova Scotia between 1860 and 1871.'
		),
		units: {
			units: [u(100, 'cent')],
			quote: 'at a rate of 73 Canadian cents = 75 Nova Scotian cents'
		},
		successors: [
			{
				to: 'CAD',
				date: '1871-07-01',
				ratio: 75 / 73,
				article: 'Nova Scotian dollar',
				official: {
					cites: [
						book('chalmers-1893', 191, 'old debts were to be paid at the rate of 73'),
						mccullough1983(
							91,
							'The difference was not eliminated until 1 July 1871 when the Nova Scotia dollar was abolished and the Canadian system was extended to Nova Scotia.'
						)
					]
				}
			}
		]
	},
	{
		// 1785 is the first rating; the island's treasury notes date from 1790.
		id: 'X-PEC',
		name: 'Prince Edward Island pound',
		aliases: ['island currency', 'Prince Edward Island', 'Island of St. John', 'Canada'],
		symbol: '£',
		issuers: ['CA'],
		region: 'americas',
		years: [1785, 1871],
		economy: 'CA',
		economyProxy: true,
		cite: wiki(
			'Prince Edward Island pound',
			'The pound was the currency of Prince Edward Island until 1871.'
		),
		lsd: 'It was divided into 20 shillings, each of 12 pence.',
		successors: [
			{
				to: 'CAD',
				date: '1871',
				ratio: 1 / 3.24,
				article: 'Prince Edward Island pound',
				official: { cites: [book('chalmers-1893', 197, 'Pound currency')] },
				note: 'The act of 1871 rated the island’s pound at 3 dollars 24 cents. The island’s dollar was equal to Canada’s, which it joined in 1873.'
			}
		]
	},
	{
		// Money of the country, dearer than France's until 1717, at par to 1759, then a money of account
		// at six livres to the Spanish dollar, "into the 1840s" (McCullough): 1840 is the last year given.
		id: 'X-CAL',
		name: 'New France livre',
		aliases: [
			'livre',
			'monnaie du pays',
			'money of the country',
			'monnaie de carte',
			'card money',
			'livre ancien cours',
			'New France',
			'Nouvelle-France',
			'Lower Canada',
			'Quebec',
			'Canada'
		],
		issuers: ['CA'],
		region: 'americas',
		years: [1662, 1840],
		economy: 'CA',
		economyProxy: true,
		cite: mccullough1983(
			86,
			'Dollars and cents and livres and sols also continued to be used in some accounts into the 1840s'
		),
		article: wiki(
			'New France livre',
			'The livre was the currency of New France, the French colony in modern-day Canada.'
		),
		units: {
			units: [u(20, 'sol'), u(240, 'denier')],
			quote: 'It was subdivided into 20 sols, each of 12 deniers.',
			cite: wiki('New France livre', 'It was subdivided into 20 sols, each of 12 deniers.')
		}
	},
	{
		id: 'X-ARC',
		name: 'Buenos Aires paper peso',
		aliases: [
			'peso moneda corriente',
			'peso papel',
			'peso corriente',
			'Buenos Aires',
			'Buenos Ayres',
			'Argentina'
		],
		issuers: ['AR'],
		region: 'americas',
		years: [1826, 1881],
		economy: 'AR',
		economyProxy: true,
		cite: wiki(
			'Argentine peso moneda corriente',
			'which circulated between 9 January 1826, and 4 November 1881'
		),
		units: { units: [u(8, 'real', 'reales')], quote: 'It was worth eight reales.' },
		successors: [
			{
				to: 'ARM',
				date: '1881-11-04',
				ratio: 25,
				tier: 'C',
				article: 'Argentine peso moneda corriente'
			}
		]
	},
	// Two more that sources here named (2026-12-25), and the VOC's guilder of account.
	{
		id: 'X-IDG',
		name: 'Netherlands Indies guilder (VOC)',
		aliases: [
			'VOC guilder',
			'Indies guilder',
			'gulden',
			'Batavia',
			'Dutch East India Company',
			'VOC',
			'Dutch East Indies',
			'Indonesia'
		],
		issuers: ['ID'],
		region: 'asia',
		years: [1602, 1816],
		economy: null,
		cite: wiki(
			'Netherlands Indies guilder',
			'was the unit of account of the Dutch East Indies from 1602 under the United East India Company'
		),
		units: {
			units: [u(20, 'stuiver', 'stuivers'), u(80, 'duit', 'duiten', 'from 1726')],
			quote: 'based on a notional guilder, divided into 20 notional stuivers'
		}
	},
	{
		id: 'X-IDV',
		name: 'Java rupee',
		aliases: [
			'Javanese rupee',
			'Javaanse roepie',
			'Javase ropij',
			'ropij',
			'rupee',
			'Batavia',
			'Dutch East India Company',
			'VOC',
			'Indonesia'
		],
		issuers: ['ID'],
		region: 'asia',
		years: [1747, 1816],
		economy: null,
		cite: doc(
			'nlwiki-javaanse-roepie',
			'De Javaanse roepie was de munteenheid van Java tot 1816, toen hij werd vervangen door de Nederlands-Indische gulden.'
		),
		units: {
			units: [u(30, 'stuiver', 'stuivers'), u(120, 'duit', 'duiten')],
			quote: 'De roepie was onderverdeeld in 30 stuivers die elk weer 4 duiten waard waren.'
		}
	},
	// Tibet's unit from 1909, beside the tangka and after it (R-166). Issuer Tibet, as the tangka's (R-119).
	{
		id: 'X-XTS',
		name: 'Tibetan srang',
		aliases: ['srang', 'sang', 'dngul srang', 'zangchao', '藏钞', '藏币', 'Lhasa', 'Tibet'],
		issuers: ['X-TIB'],
		region: 'asia',
		years: [1909, 1959],
		economy: null,
		cite: wiki('Tibetan srang', 'was a currency of Tibet between 1909 and 1959.'),
		units: {
			units: [u(10, 'sho'), u(100, 'skar')],
			quote: 'It was divided into 10 sho, each of 10 skar'
		}
	},
	{
		id: 'X-CHR',
		name: 'Genevan franc',
		aliases: [
			'Geneva franc',
			'franc de Genève',
			'franc genevois',
			'Genfer Franken',
			'Geneva',
			'Genève',
			'Switzerland'
		],
		issuers: ['CH'],
		region: 'europe',
		years: [1839, 1851],
		economy: null,
		cite: wiki(
			'Geneva franc',
			'The franc was the currency of the Swiss canton of Geneva between 1839 and 1850.'
		),
		units: {
			units: [u(100, 'centime')],
			quote: 'It was subdivided into 100 centimes.'
		}
	},
	// The three the articles named and the catalogue lacked (2026-12-25).
	{
		id: 'X-ARF',
		name: 'Argentine peso fuerte',
		aliases: [
			'peso fuerte',
			'pesos fuertes',
			'hard dollar',
			'hard dollars',
			'gold peso',
			'gold pesos',
			'patacón',
			'Buenos Aires',
			'Argentina'
		],
		issuers: ['AR'],
		region: 'americas',
		years: [1826, 1881],
		economy: 'AR',
		cite: wiki('Argentine peso', [
			'One, the peso fuerte ($F) was a convertible currency',
			'It was replaced by the peso moneda nacional at par in 1881.'
		]),
		units: {
			units: [u(8, 'real', 'reales')],
			quote: '1 peso moneda nacional = 8 reales = 1 peso fuerte = 25 peso moneda corriente'
		},
		successors: [
			{
				to: 'ARM',
				date: '1881',
				ratio: 1,
				tier: 'C',
				article: 'Argentine peso',
				note: '“It was replaced by the peso moneda nacional at par in 1881.”'
			}
		]
	},
	{
		id: 'X-GQP',
		name: 'Equatorial Guinean peseta',
		aliases: ['peseta guineana', 'pesetas guineanas', 'Guinean peseta', 'Equatorial Guinea'],
		issuers: ['GQ'],
		region: 'africa',
		years: [1969, 1975],
		economy: 'GQ',
		cite: wiki('Equatorial Guinean peseta', [
			'was the currency of Equatorial Guinea from 1969 to 1975',
			'It replaced the Spanish peseta at par'
		])
	},
	{
		id: 'X-XRU',
		name: 'Ruanda-Urundi franc',
		aliases: [
			'Rwanda and Burundi franc',
			'Rwanda-Burundi franc',
			'Ruanda-Urundi',
			'Rwanda',
			'Burundi'
		],
		issuers: ['RW', 'BI'],
		region: 'africa',
		years: [1960, 1964],
		// One currency for two countries, whose prices are kept apart and start later.
		economy: null,
		cite: wiki('Ruanda-Urundi franc', [
			'issued for the Belgian mandate territory of Ruanda-Urundi in 1960–62',
			'continued to circulate until 1964'
		])
	},
	{
		id: 'X-SRC',
		name: 'Suriname guilder (card money)',
		aliases: [
			'kaartengeld',
			'card money',
			'Surinaamsch courant',
			'Surinam guilder',
			'Dutch Guiana',
			'Surinam',
			'Suriname'
		],
		issuers: ['SR'],
		region: 'americas',
		years: [1761, 1826],
		economy: 'SR',
		cite: wolbers1861(
			265,
			'In de vergadering van het Hof van 19 Mei 1761 werd tot de eerste uitgifte van dit kaartengeld besloten'
		),
		units: {
			units: [u(20, 'stuiver', 'stuivers')],
			quote:
				'een piaster werd gesteld op 55 stuivers, de wigtige Johannes houdende 8 engels op f 22',
			cite: wolbers1861(
				490,
				'een piaster werd gesteld op 55 stuivers, de wigtige Johannes houdende 8 engels op f 22'
			)
		}
	},
	{
		id: 'X-TXD',
		name: 'Republic of Texas dollar',
		aliases: [
			'Texas dollar',
			'Texan dollar',
			'red backs',
			'redback',
			'star money',
			'exchequer bills',
			'Republic of Texas',
			'Texas'
		],
		issuers: ['US'],
		region: 'americas',
		years: [1837, 1846],
		economy: 'US',
		economyProxy: true,
		cite: gouge1852(229, 'The first issues of treasury notes were in November, 1837'),
		article: wiki('Texas dollar', 'The Texas dollar was the currency of the Republic of Texas.'),
		units: {
			units: [u(100, 'cent')],
			quote: 'they were worth thirty-seven and a-half cents in the dollar',
			cite: gouge1852(229, 'they were worth thirty-seven and a-half cents in the dollar')
		}
	}
];

export const OLDER_CURRENCIES: Currency[] = OLDER.map((o) => ({
	id: o.id,
	name: o.name,
	aliases: o.aliases,
	...(o.symbol ? { symbol: o.symbol } : {}),
	...(o.symbolSource ? { symbolSource: o.symbolSource } : {}),
	minorUnits: o.minorUnits ?? 2,
	issuers: o.issuers,
	region: o.region,
	validFrom: o.years[0],
	validTo: o.years[1],
	kind: o.kind ?? 'national',
	...(o.economy === null ? {} : { economy: o.economy }),
	...(o.inflationOf ? { inflationOf: o.inflationOf } : {}),
	...(o.economyProxy ? { economyProxy: true } : {})
}));

export const OLDER_ARTICLES: Record<string, Citation> = Object.fromEntries(
	OLDER.map((o) => [o.id, o.article ?? o.cite])
);

/** The sources, other than Wikipedia, of currencies that also have an article (checked too). */
export const OLDER_SOURCES: Record<string, Citation> = Object.fromEntries(
	OLDER.flatMap((o) => (o.article ? [[o.id, o.cite]] : []))
);

/** The passage, in the currency's article, or else in the source its entry cites. */
const passage = (o: OlderCurrency, quote: string | string[]): Citation => {
	const source = o.article ?? o.cite;
	return source.article ? wiki(source.article, quote) : { ...source, quote };
};

export const OLDER_SUBUNITS: Record<string, { units: CurrencySubunit[]; cite: Citation }> =
	Object.fromEntries(
		OLDER.flatMap((o) =>
			o.units
				? [[o.id, { units: o.units.units, cite: o.units.cite ?? passage(o, o.units.quote) }]]
				: []
		)
	);

export const OLDER_LSD: Record<string, Citation> = Object.fromEntries(
	OLDER.flatMap((o) => (o.lsd ? [[o.id, passage(o, o.lsd)]] : []))
);
