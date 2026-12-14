/**
 * Short histories of currencies whose Wikipedia article is missing or about something else (a
 * neighbour's coin), shown first in their details (Details.histories). Written for the app in
 * plain English; every statement is in the quoted passages of its paragraph's sources, which
 * `pnpm data:citations` checks. Figures are the sources' own, rounded only as they round them.
 */
import type { CurrencyHistory, CurrencyId } from '../../../src/lib/domain/types.js';
import { book, type Citation } from '../cite.js';

interface History {
	id: CurrencyId;
	paragraphs: { text: string; cites: Citation[] }[];
}

const MERO = (page: number, quote: string | string[]) => book('blet-lemarquand-2010', page, quote);

export const HISTORIES: History[] = [
	{
		// No article on Merovingian gold as such: "Tremissis" is a neighbour's (R-079, 2026-12-14).
		id: 'X-XMS',
		paragraphs: [
			{
				text: 'The Merovingian kings went on striking gold in Provence, at Marseille and Arles, in the names of the Byzantine emperors Justin II, Tiberius, Maurice, Phocas and Heraclius. After 613, when Chlothar II reunited the Merovingian kingdoms, the same types were struck in the kings’ own names; the moneyer Eligius (Saint Eloi) is named on them until about 640. Gold striking stopped about 675.',
				cites: [
					MERO(179, [
						'Les Mérovingiens continuèrent à frapper en Provence aux noms des empereurs byzantins Justin II, Tibère, Maurice, Phocas et Héraclius.',
						'Après 613, au moment où le roi Clotaire II réunifie l’ensemble des royaumes mérovingiens, les fabrications continuent avec les mêmes types, mais cette fois-ci aux noms des rois mérovingiens.',
						'Eligius d’abord, pour un bref moment jusque vers 640',
						'jusqu’à l’arrêt des frappes d’or vers 675'
					])
				]
			},
			{
				text: 'The coins in the emperors’ names held about 95% gold. Chlothar II’s held about 4 points less, and Dagobert’s (629–639) about 4 points less again; then the gold fell quickly and varied more from coin to coin. Around 640 a coin of Clovis II from Arles held 73.4% gold. In the hoards the coins average about 90% gold at Escharen (a little before 600), 85% at Sutton Hoo (625), 80% at Nietap (about 630–635), 62% at Crondall (about 650) and 38–39% at Séviac (a little before 670).',
				cites: [
					MERO(177, [
						'La moyenne et la médiane des titres se situent autour de 90 % à Escharen, trésor daté d’un peu avant 600',
						'Elles sont autour de 85 % à Sutton Hoo'
					]),
					MERO(179, [
						'daté de 625 par J. Lafaurie et J. Kent, de 80 % à Nietap, vers 630-635, de 62 % à Crondall, daté vers 650',
						'moyenne et médiane se situent autour de 38-39% pour un trésor daté de peu avant 670',
						'La fabrication au nom des empereurs byzantins se maintient à un titre élevé, autour de 95 %',
						'On observe un léger décrochage pour Clotaire II (615-629) d’environ 4 % et à nouveau une légère baisse (encore 4 %) pour les émissions de Dagobert (629-639), puis une plongée rapide du titre, doublée d’une augmentation de la dispersion des valeurs.'
					]),
					MERO(
						181,
						'L’analyse d’une pièce d’Arles au nom de Clovis II et d’Éloi (vers 639-641) donne un titre de 73,4 %'
					)
				]
			}
		]
	}
];

export const HISTORY_CITES = HISTORIES.flatMap((h) =>
	h.paragraphs.flatMap((p, i) =>
		p.cites.map((cite) => ({ label: `HISTORIES.${h.id} ¶${i + 1}`, cite }))
	)
);

/** One reference per work: a book's pages together ("pp. 177, 179"), in the order first cited. */
export function merged(cites: Citation[]): { citation: string; url: string }[] {
	const works = new Map<string, { citation: string; url: string; pages: number[] }>();
	for (const c of cites) {
		const key = c.book ?? c.url;
		const work = c.book ? c.citation.replace(/, p\. \d+$/, '') : c.citation;
		const w = works.get(key) ?? { citation: work, url: c.url, pages: [] };
		if (c.page !== undefined && !w.pages.includes(c.page)) w.pages.push(c.page);
		works.set(key, w);
	}
	return [...works.values()].map((w) => ({
		citation: w.pages.length
			? `${w.citation}, ${w.pages.length > 1 ? 'pp.' : 'p.'} ${w.pages.join(', ')}`
			: w.citation,
		url: w.url
	}));
}

/** For the details file. */
export function historiesByCurrency(): Record<CurrencyId, CurrencyHistory> {
	return Object.fromEntries(
		HISTORIES.map((h) => [
			h.id,
			{
				paragraphs: h.paragraphs.map((p) => ({
					text: p.text,
					sources: merged(p.cites)
				}))
			}
		])
	);
}
