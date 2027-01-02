/**
 * Cambodia's own silver between Angkor and the French protectorate (R-175): the small mas of 1595 on, and the
 * tical that Ang Duong struck in 1847. They join the other units in trade-units.ts.
 * The evidence is in "Cambodia's own coins" in docs/research/m0-data-sources.md.
 */
import type { Currency } from '../../../src/lib/domain/types.js';
import { read, type Citation } from '../cite.js';
import type { Point } from './trade-units.js';

export const KHMER_COINS: Currency[] = [
	{
		id: 'X-KHM',
		name: 'Cambodian silver mas',
		aliases: ['mas', 'maes', 'mace', 'gall', 'sleng', 'slong', 'Camboja', 'Camboya', 'Khmer'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// From the first dated account of the king’s coinage to the eve of Ang Duong’s
		validFrom: 1595,
		validTo: 1846,
		kind: 'national'
	},
	{
		id: 'X-KHT',
		name: 'Cambodian tical (prak bat)',
		aliases: ['prak bat', 'prac-bat', 'preasat', 'tical', 'bat', 'Ang Duong', 'Khmer'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// From the date on the coin to the last dated price list read
		validFrom: 1847,
		validTo: 1869,
		kind: 'national'
	}
];

const groslier = (page: number, quote: string | string[]): Citation =>
	read(
		`Groslier, G. (1921). Recherches sur les Cambodgiens, p. ${page}`,
		`https://archive.org/details/recherchessurles01gros_0/page/n${page + 27}`,
		quote
	);
export const NO_EARLIER_COINS = groslier(
	30,
	'Au Cambodge, l’usage des monnaies ne paraît pas remonter à une époque bien lointaine ou du moins, jusqu’au XVe siècle, les documents en notre possession n’en soufflent mot.'
);
export const NO_LONGER_CURRENT = groslier(
	35,
	'Depuis le règne de Norodom, cette monnaie n’a plus cours.'
);
export const COINS_FROM_1595 = groslier(
	31,
	'Depuis cette époque, l’usage de la monnaie d’argent et de bronze est permanent. Certaines pièces étrangères annamites, siamoises, peut-être espagnoles et portugaises, ont eu cours dans le pays et leur équivalence en monnaie indigène jusqu’à la frappe d’Ang Duong bien connue des numismates et qui fut la dernière exécutée par les Cambodgiens avant l’établissement du Protectorat français.'
);
export const SAN_ANTONIO = groslier(32, [
	'Ce royaume a sa monnaie d’or et d’argent et les empreintes en sont un coq, un serpent, un cœur avec une fleur au milieu. La première s’appelle mais et ressemble à un réal. Une autre a la valeur d’un demi-réal : on l’appelle mi-pey. La troisième qui porte le nom de fon est comme un quart de réal'
]);
const PRAK_BAT_TABLE = groslier(36, ['1 Tikal siamois.', '4 Ligatures.']);

const muller = (page: number, n: number, what: string, quote: string | string[]): Citation =>
	read(
		`Muller, H. P. N. (ed., 1917). De Oost-Indische Compagnie in Cambodja en Laos, p. ${page}, ${what}`,
		`https://archive.org/details/deoostindischeco00mull/page/n${n}`,
		quote
	);
export const KINGS_ORDER = muller(88, 163, '22 July 1636', [
	'dat nu voortaen niemant meer gelt soude wisselen, hoe ende in wat manieren het soude mogen wesen: maer dat het Japans schuytsilver voortaen in de munte soude gebracht werden, ende voor ijeder teijl silver ontfanghen 15. masen, voor den Rijcsdaelder 13½ maes, voor den Ra van 8en 14. maes ende voor den croon 10. maes Cambodias.'
]);
export const MINT_MASTER = muller(
	74,
	149,
	'25 June 1636',
	'Is des Conincs Muntmeester Pasimbadt bij ons gecomen ende gevraecht, ofte wij geen silver mede gebracht hadden om ’t selve in Cambodiase munte te laeten oversetten'
);
export const PLOT_OF_1642 = muller(
	266,
	341,
	'20 May 1642',
	'hebbende eenige een taijl, andere 8 maes, sommige 4., 2. ende 1. maes genooten omme den Coninck op de wedercompste ’t overvallen'
);
export const BASE_SILVER = muller(
	135,
	210,
	'a report of 7 November 1638',
	'Over het Cambodja’sche geld merkt hij op, dat dit „nergens als hier ganckbaer is, sijnde van seer quaet alloij ende weijnich min als halff cooper; want opt stuk van de munte gans geen ordre is.”'
);
const TAVERNIER_TABLE = read(
	'Tavernier, J.-B. (1684). Collections of Travels through Turky into Persia, and the East-Indies, table of moneys before the first part',
	'https://archive.org/details/collectionsoftra15tave/page/n15',
	['Camboya Silver', '4 Sous', '0 00 03 2⅖', '1 Real', '0 04 04']
);
export const HAMILTON_GALLS = read(
	'Hamilton, A. (1727). A New Account of the East Indies, II, A Table of Weights, &c., pp. 9–10',
	'https://archive.org/details/b30529190_0002/page/n355',
	[
		'In Siam a Tecul is in Value about 3 sh. Ster. and they are divided into Maiams and Foads, all superfine Silver.',
		'In Cambodia their only Coin is Galls, a small Piece of coarse Silver with Characters on one Side. Its Value 4 d. Sterl.'
	]
);
export const MOURA_COINS = read(
	'Moura, J. (1883). Le royaume du Cambodge, I, p. 323',
	'https://archive.org/details/leroyaumeducambo01louv/page/n344',
	[
		'La monnaie de zinc, appelée cas ou sapec, est la plus employée au Cambodge et celle qui ne varie jamais.',
		'La piastre cambodgienne, appelée prac-bat ou preasat, est une pièce d’argent dont la valeur est de quatre ligatures.'
	]
);
const LEMIRE_LIST = read(
	'Lemire, C. (1869). Cochinchine française et royaume de Cambodge, p. 469',
	'https://archive.org/details/cochinehinefran00lemigoog/page/n482',
	['1 duong siem (poids 15 gr. 50) = 3 fr. 50 (tical).', '1 bat = 4 slong = 1 tical = 3 fr. 50']
);

/** To the Spanish dollar. */
export const CAMBODIAN_MAS: Point[] = [
	{
		years: [1595, 1595],
		value: 8,
		tier: 'D',
		source: 'groslier-1921',
		hub: 'X-XSD',
		how: 'A Spanish friar says the mas “resembles a real”, and that the next coin was worth half a real: a real each, so eight to the dollar (derived). Groslier, who quotes him, dates this to about 1595.',
		cites: [SAN_ANTONIO]
	},
	{
		years: [1636, 1636],
		value: 14,
		tier: 'B',
		source: 'muller-1917',
		hub: 'X-XSD',
		how: 'The king’s order of July 1636, as the Dutch company’s merchants wrote it down: 14 for the real of eight and 13½ for the rixdollar.',
		cites: [KINGS_ORDER]
	},
	{
		years: [1648, 1648],
		value: 52 / 3.6,
		tier: 'C',
		source: 'tavernier-money',
		hub: 'X-XSD',
		how: 'Four French sous, or 3.6 pence, where the same table has the real of eight at 52 pence: 14.4 to the dollar (derived). The text of the English edition says 24 sous, a misprint: the coin held 32 grains of silver. It is given for 1648, when Tavernier sailed to Batavia.',
		cites: [TAVERNIER_TABLE]
	},
	{
		years: [1720, 1720],
		value: 54 / 4,
		tier: 'D',
		source: 'hamilton-1727',
		hub: 'X-XSD',
		how: 'Fourpence, by a captain who calls the coin a “gall”. At 54 pence to the dollar that is 13.5 (derived). He gives no year, and Groslier puts it in 1720.',
		cites: [HAMILTON_GALLS]
	}
];
/** To the Siamese tical. */
export const PRAK_BAT: Point[] = [
	{
		years: [1847, 1847],
		value: 1,
		tier: 'C',
		source: 'groslier-1921',
		hub: 'X-THS',
		how: 'One Siamese tical, by Groslier’s table of the coins, which weighs it at 15.2 g.',
		cites: [PRAK_BAT_TABLE]
	},
	{
		years: [1848, 1868],
		value: 1,
		tier: 'D',
		source: 'groslier-1921',
		hub: 'X-THS',
		how: 'One Siamese tical, carried between two sources that agree: Groslier’s table for the coins of 1847, and a list of Cambodia’s money printed in 1869.',
		cites: [PRAK_BAT_TABLE]
	},
	{
		years: [1869, 1869],
		value: 1,
		tier: 'C',
		source: 'lemire-1869',
		hub: 'X-THS',
		how: 'Three francs and a half, the same as a Siamese tical, in a list of Cambodia’s money printed in 1869.',
		cites: [LEMIRE_LIST]
	}
];
