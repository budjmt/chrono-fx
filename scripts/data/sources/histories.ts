/**
 * Passages quoted from the sources, for currencies whose Wikipedia article is missing or about
 * something else (a neighbour's coin), shown first in their details (Details.histories). None of
 * the text is the app's: each excerpt is its source's own words, in its own language, checked
 * against the source by `pnpm data:citations`. Parts of one excerpt are shown joined by "[…]",
 * where a footnote mark or some words are left out.
 */
import type { CurrencyHistory, CurrencyId } from '../../../src/lib/domain/types.js';
import { book, doc, wiki, type Citation } from '../cite.js';

interface Excerpt {
	cite: Citation;
	/** BCP 47 language of the passage, when not English. */
	lang?: string;
}

interface History {
	id: CurrencyId;
	excerpts: Excerpt[];
}

const MERO = (page: number, quote: string | string[]) => book('blet-lemarquand-2010', page, quote);
const PAMUK = (page: number, quote: string | string[]) => book('pamuk-2000', page, quote);
const DOC5 = (page: number, quote: string | string[]) => book('grierson-doc5-1999', page, quote);
const DEVROEY = (page: number, quote: string | string[]) => book('devroey-2015', page, quote);
const PENG = (page: number, quote: string | string[]) => book('peng-1994', page, quote);
const HAIDER = (page: number, quote: string | string[]) => book('haider-2024', page, quote);
const en = (cite: Citation): Excerpt => ({ cite });
const fr = (cite: Citation): Excerpt => ({ cite, lang: 'fr' });
const de = (cite: Citation): Excerpt => ({ cite, lang: 'de' });
const ja = (cite: Citation): Excerpt => ({ cite, lang: 'ja' });
const tr = (cite: Citation): Excerpt => ({ cite, lang: 'tr' });

export const HISTORIES: History[] = [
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
					'Les deux frères frappent respectivement à Arles et Marseille, avec Eligius d’abord, pour un bref moment jusque vers 640, puis seuls, eux et leurs successeurs jusqu’à l’arrêt des frappes d’or vers 675.'
				)
			),
			fr(
				MERO(
					179,
					'La fabrication au nom des empereurs byzantins se maintient à un titre élevé, autour de 95 % (avec des titres un peu plus bas pour les ateliers de Viviers ou de Valence). On observe un léger décrochage pour Clotaire II (615-629) d’environ 4 % et à nouveau une légère baisse (encore 4 %) pour les émissions de Dagobert (629-639), puis une plongée rapide du titre, doublée d’une augmentation de la dispersion des valeurs.'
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
			fr(
				DEVROEY(
					203,
					'Les nouveaux deniers reprennent la masse (1,7 g), l’aloi (en principe d’argent monnayé pur)'
				)
			)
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
			de(
				doc(
					'dewiki-rheinischer-gulden',
					'Aber schon mit Gründung des Münzvereines wurde der Feingehalt auf 23 Karat reduziert (= 3,396 g Gold); bis 1417 blieb zumindest das Raugewicht konstant, der Goldanteil wurde jedoch über 22½ Karat 1399 (= 3,322 g), 22 Karat 1409 (= 3,248 g) bis auf 20 Karat (= 2,952 g) abgesenkt.'
				)
			),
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
				HAIDER(50, [
					'The laboratory results show that all rupee coins have very similar silver content',
					'(fineness) in the range of 97.9–99.2 percent with an average of 98.8 percent.'
				])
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
			)
		]
	},
	{
		// Japanese Wikipedia's "Koban"; the English "Ryō (Japanese coin)" is two sentences.
		id: 'X-JPR',
		excerpts: [
			ja(doc('jawiki-koban', '小判（こばん）とは、江戸時代に流通した金貨の一種である。')),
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
			ja(doc('jawiki-koban', '明治以降新貨条例が施行され、1両は1圓（円）と等価とされ'))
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
				doc('jawiki-chogin', '額面は記載されておらず、量目によって貨幣価値が決まる秤量貨幣である')
			),
			ja(
				doc(
					'jawiki-chogin',
					'慶応4年5月（1868年）に、明治維新政府は銀目廃止令の布令を出し、丁銀は豆板銀と共に流通停止となった'
				)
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

/** Where a quotation not in English has a page of its own, under static/. */
export const QUOTE_DIR = 'quotes';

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

/** A currency's passages as quotations: those next to each other from one work together. */
export function quotations(h: History): CurrencyHistory['quotes'] {
	const groups: Excerpt[][] = [];
	for (const e of h.excerpts) {
		const last = groups.at(-1)?.at(-1);
		if (last && workOf(last.cite) === workOf(e.cite) && last.lang === e.lang)
			groups.at(-1)!.push(e);
		else groups.push([e]);
	}
	return groups.map((g, i) => {
		const lang = g[0]!.lang;
		return {
			paragraphs: g.map((e) => excerptText(e.cite)),
			...(lang ? { lang, page: `${QUOTE_DIR}/${h.id}-${i + 1}.html` } : {}),
			source: { citation: withPages(g.map((e) => e.cite)), url: g[0]!.cite.url }
		};
	});
}

/** For the details file. */
export function historiesByCurrency(): Record<CurrencyId, CurrencyHistory> {
	return Object.fromEntries(HISTORIES.map((h) => [h.id, { quotes: quotations(h) }]));
}

const escape = (s: string) =>
	s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/**
 * A passage alone on a page in its own language, so that any browser offers to translate it
 * (Firefox and Safari offer only a whole page, by its language). Only the passage is in that
 * language; the line naming its source is marked as English.
 */
export function quotePage(
	paragraphs: string[],
	lang: string,
	source: { citation: string; url: string }
) {
	const text = paragraphs.join(' ');
	const title = text.length > 60 ? `${text.slice(0, 60).trimEnd()}…` : text;
	const google = `https://translate.google.com/?sl=${lang}&text=${encodeURIComponent(paragraphs.join('\n\n'))}&op=translate`;
	return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${escape(title)}</title>
<style>
body{max-width:40rem;margin:3rem auto;padding:0 1.2rem;font:1.15rem/1.6 Georgia,serif;color:#222;background:#fbfaf6}
blockquote{margin:0 0 1.5rem;padding-left:1rem;border-left:3px solid #cfcabb}
blockquote p{margin:0 0 1rem}
footer{font:0.85rem/1.5 system-ui,sans-serif;color:#666}
footer p{margin:0 0 0.5rem}
a{color:#3a55c8;overflow-wrap:anywhere}
@media (prefers-color-scheme:dark){body{color:#e8e4d8;background:#171613}blockquote{border-color:#4a463b}footer{color:#aaa}a{color:#8fa4ff}}
</style>
</head>
<body>
<blockquote>${paragraphs.map((p) => `<p>${escape(p)}</p>`).join('')}</blockquote>
<footer lang="en">
<p><a href="${escape(source.url)}">${escape(source.citation)}</a></p>
<p>Quoted in ChronoFX. Your browser can translate this page: look for its translate button in the address bar or menu. If it has none, <a href="${escape(google)}">open the passage in Google Translate</a>.</p>
<p><a href="../" onclick="if (history.length > 1) { history.back(); return false; }">Back to ChronoFX</a></p>
</footer>
</body>
</html>
`;
}

/** Every page of a quotation not in English, by its path under static/. */
export function quotePages(): Map<string, string> {
	return new Map(
		HISTORIES.flatMap((h) =>
			quotations(h).flatMap((q) =>
				q.lang && q.page ? [[q.page, quotePage(q.paragraphs, q.lang, q.source)] as const] : []
			)
		)
	);
}
