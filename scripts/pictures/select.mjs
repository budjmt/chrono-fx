// Pick one Commons file per denomination for each currency's banknotes and coins.
// node select.mjs catalog.json → picks.json (+ summary on stdout)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const DATA = new URL('../../.cache/pictures/', import.meta.url);

const catalog = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const files = JSON.parse(readFileSync(new URL('files.json', DATA), 'utf8'));
const { names, currencyCats } = JSON.parse(
	readFileSync(new URL('currencycats.json', DATA), 'utf8')
);
const NOW = 2026;
const SUBUNITS = JSON.parse(readFileSync(new URL('subunits.json', DATA), 'utf8'));
/** Pictures the reviews found wrong (docs/currency-verdicts*.json), as "kind:currency:file". */
const rejected = new Set(
	['currency-verdicts.json', 'currency-verdicts-new.json']
		.map((f) => new URL(`../../docs/${f}`, import.meta.url))
		.filter((f) => existsSync(f))
		.flatMap((f) => JSON.parse(readFileSync(f, 'utf8')))
		.filter((v) => v.verdict === 'wrong')
		.map((v) => v.id)
);
const clean = (w) =>
	w
		.replace(/<!--.*$/, '')
		.replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1')
		.replace(/''|\{\{.*?\}\}|\(.*?\)/g, '')
		.trim();
/** The currency's subunits: words (singular and plural) and how many make one main unit. */
function subunitsOf(c) {
	const out = [];
	for (const s of SUBUNITS[c.wiki] ?? []) {
		const m = (s.ratio ?? '').match(/(?:frac(?:tion)?\|)(?:1\|)?(\d+)/i);
		const per = m ? Number(m[1]) : 100;
		const words = [s.name, s.plural ?? '']
			.flatMap((x) => clean(x).split(/[/,;]|\bor\b/))
			.map((x) => x.trim().toLowerCase())
			.filter((x) => x && x.length < 20 && !/[{}<|=]/.test(x));
		const all = new Set(words);
		for (const w of words) {
			all.add(w + 's');
			if (w === 'penny') all.add('pence');
			if (w === 'centavo' || w === 'centimo' || w === 'céntimo') all.add(w + 's');
		}
		if (all.size) out.push({ words: [...all], per });
	}
	return out;
}
const DENOMS = JSON.parse(readFileSync(new URL('denoms.json', DATA), 'utf8'));
const PLAUSIBLE = (v) => {
	if (!(v > 0)) return false;
	const m = v / 10 ** Math.floor(Math.log10(v) + 1e-9);
	return [1, 1.5, 2, 2.5, 3, 4, 5].some((x) => Math.abs(m - x) < 1e-6);
};
const isFree = (l) =>
	/^(public domain|pd\b|cc0|cc by(-sa)? \d|cc-by(-sa)?-\d)/i.test((l ?? '').trim());

// Unit words: the currency's name, singular and plural, plus spellings seen on Commons.
const PLURAL = {
	penny: ['pence', 'pennies'],
	lira: ['lire'],
	koruna: ['korun', 'koruny'],
	lev: ['leva'],
	lek: ['lekë', 'leke'],
	rouble: ['roubles', 'ruble', 'rubles', 'rubel', 'rublei', 'rublej'],
	ruble: ['rubles', 'rouble', 'roubles', 'rubel'],
	złoty: ['zloty', 'złotych', 'zlotych', 'złote'],
	shilling: ['shillings', 'shilingi'],
	leu: ['lei'],
	litas: ['litai', 'litu'],
	lats: ['lati', 'latu'],
	kroon: ['krooni'],
	markka: ['markkaa'],
	drachma: ['drachmai', 'drachmas', 'drachmae'],
	peseta: ['pesetas'],
	escudo: ['escudos'],
	peso: ['pesos'],
	real: ['reais', 'reis'],
	dinar: ['dinara', 'dinars', 'dinari'],
	kuna: ['kuna'],
	tolar: ['tolarjev', 'tolarja', 'tolars'],
	dram: ['drams'],
	franc: ['francs', 'franken', 'franchi', 'francos'],
	krone: ['kroner', 'kronen'],
	krona: ['kronor', 'kronur'],
	forint: ['forints'],
	dong: ['đồng', 'dong'],
	rupee: ['rupees', 'rupiah'],
	rufiyaa: ['rufiyaa'],
	kwanza: ['kwanzas'],
	cedi: ['cedis'],
	leone: ['leones'],
	syli: ['sylis'],
	zaire: ['zaires'],
	inti: ['intis'],
	sol: ['soles'],
	austral: ['australes'],
	cruzeiro: ['cruzeiros'],
	cruzado: ['cruzados'],
	sucre: ['sucres'],
	córdoba: ['cordobas', 'córdobas', 'cordoba'],
	pound: ['pounds'],
	guilder: ['guilders', 'gulden'],
	dobra: ['dobras'],
	metical: ['meticais'],
	ouguiya: ['ouguiyas'],
	naira: ['naira'],
	kwacha: ['kwacha'],
	manat: ['manat', 'manats'],
	sum: ['som', "so'm", 'soum'],
	som: ['som', 'soms'],
	somoni: ['somoni'],
	tenge: ['tenge'],
	afghani: ['afghanis'],
	riyal: ['riyals', 'rial', 'rials'],
	rial: ['rials', 'riyal'],
	dirham: ['dirhams', 'dirhems'],
	kyat: ['kyats'],
	taka: ['taka'],
	won: ['won'],
	yen: ['yen'],
	yuan: ['yuan'],
	baht: ['baht'],
	ringgit: ['ringgit'],
	rupiah: ['rupiah'],
	schilling: ['schilling'],
	mark: ['mark', 'marks', 'marka', 'markaa'],
	hryvnia: ['hryvnias', 'hryven', 'hryvni'],
	karbovanets: ['karbovantsiv', 'karbovantsi'],
	coupon: ['coupons', 'kupon', 'kuponi', 'cupon'],
	birr: ['birr'],
	nakfa: ['nakfa'],
	ariary: ['ariary'],
	pula: ['pula'],
	loti: ['maloti'],
	lilangeni: ['emalangeni'],
	rand: ['rand'],
	dalasi: ['dalasis'],
	gourde: ['gourdes'],
	balboa: ['balboas'],
	colón: ['colones', 'colon'],
	lempira: ['lempiras'],
	quetzal: ['quetzales'],
	bolívar: ['bolivares', 'bolívares', 'bolivar'],
	guaraní: ['guaranies', 'guaraníes', 'guarani'],
	boliviano: ['bolivianos'],
	florin: ['florins'],
	tala: ['tala'],
	paʻanga: ['paanga', "pa'anga"],
	vatu: ['vatu'],
	kina: ['kina'],
	lari: ['lari'],
	denar: ['denari', 'denars'],
	tugrik: ['tögrög', 'tugriks'],
	pataca: ['patacas'],
	unit: [],
	ecu: ['ecus', 'écu'],
	ngultrum: ['ngultrum'],
	kip: ['kip'],
	riel: ['riels']
};

const wordsOf = (c) => {
	const base = (c.wiki ?? c.name)
		.replace(/\(.*?\)/g, '')
		.trim()
		.split(/\s+/)
		.at(-1)
		.toLowerCase();
	const n = c.name
		.replace(/\(.*?\)/g, '')
		.trim()
		.split(/\s+/)
		.at(-1)
		.toLowerCase();
	const ws = new Set([base, n]);
	for (const w of [...ws]) {
		for (const p of PLURAL[w] ?? []) ws.add(p.toLowerCase());
		ws.add(w + 's');
		ws.add(w + 'es');
	}
	return [...ws].filter(Boolean);
};
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function denomination(text, words, subs) {
	// "1000 kwanzas", "1,000 Kwanzas", "5-shilling", "½ penny"
	const t = text
		.replace(/_/g, ' ')
		// "1-2 penny" is a halfpenny, "2-1-2 piastres" two and a half: neither is 2.
		.replace(/\b(\d)-1-2(?=\s)/g, '$1.5')
		.replace(/\b1-2(?=\s)/g, '½')
		.replace(/\b1-4(?=\s)/g, '¼');
	const NUM = '(\\d[\\d.,\\s]*\\d|\\d|½|¼)(\\s*-?\\s*)';
	const tryUnits = (ws, per, minor) => {
		if (!ws.length) return undefined;
		const re = new RegExp(`${NUM}(${ws.map(esc).join('|')})\\b`, 'gi');
		for (const m of t.matchAll(re)) {
			const raw = num(m[1]);
			// A year next to the unit word ("1947 - Peso", "1930penny") is not a face value.
			if (raw >= 1600 && raw <= 2030 && (m[2] === '' || m[2].includes('-'))) continue;
			if (!PLAUSIBLE(raw)) continue;
			return {
				value: raw / per,
				label: `${m[1].trim()} ${m[3]}`,
				unit: m[3].toLowerCase(),
				minor,
				match: m[0]
			};
		}
		return undefined;
	};
	const major = tryUnits(words, 1, false);
	if (major) return major;
	for (const s of subs) {
		const d = tryUnits(s.words, s.per, true);
		if (d) return d;
	}
	return undefined;
}
function num(s) {
	if (s === '½') return 0.5;
	if (s === '¼') return 0.25;
	s = s.replace(/\s/g, '');
	// 1.000 or 1,000 as thousands; 2.50 / 2,50 as decimals.
	if (/^\d{1,3}([.,]\d{3})+$/.test(s)) return Number(s.replace(/[.,]/g, ''));
	return Number(s.replace(',', '.'));
}
const yearsIn = (s) =>
	[...s.matchAll(/(?<![\d])(1[6-9]\d\d|20[0-2]\d)(?![\d])/g)].map((m) => +m[1]);

const kindOf = (f) => {
	const t = f.title.toLowerCase();
	const c = f.cats.join(' | ').toLowerCase();
	const note =
		/bank ?notes?|banknote|billete|billet|geldschein|paper money|\bnotes? of\b|\bnote\b|cédula|cedula|bill\b/;
	const coin = /\bcoins?\b|moneda|münze|munze|pièce|piece of|\bmoeda/;
	if (note.test(t) && !coin.test(t)) return 'note';
	if (coin.test(t) && !note.test(t)) return 'coin';
	if (note.test(c) && !coin.test(c)) return 'note';
	if (coin.test(c) && !note.test(c)) return 'coin';
	return undefined;
};
const side = (f) => {
	const t = (f.title + ' ' + f.desc).toLowerCase();
	if (/obverse|\bfront\b|anverso|avers\b|vorderseite|\bobv\b|recto|_a\.|\ba\.jpg/.test(t)) return 1;
	if (/reverse|\bback\b|reverso|revers\b|rückseite|\brev\b|verso|_b\.|\bb\.jpg/.test(t)) return -1;
	return 0;
};

const currencies = catalog.currencies;
// Which countries' note/coin categories each file is in: one filed under several is ambiguous.
const countriesOf = new Map();
for (const [cat, list] of Object.entries(files)) {
	const m = cat.match(/^Category:(?:Banknotes|Coins) of (?:the )?(.+)$/);
	if (!m) continue;
	for (const f of list)
		countriesOf.set(f.title, new Set([...(countriesOf.get(f.title) ?? []), m[1]]));
}
const issuerCats = (t, kind) =>
	[`Category:${kind} of ${names[t]}`, `Category:${kind} of the ${names[t]}`].filter(
		(c) => files[c]
	);

const picks = {};
const summary = [];
for (const c of currencies) {
	const have = new Set((c.images ?? []).map((i) => i.kind));
	const words = wordsOf(c);
	const subs = subunitsOf(c);
	const need = { note: !have.has('note'), coin: !have.has('coin') };
	// Denominations the infobox lists, when its article covers this currency alone.
	const solo = currencies.filter((o) => o.wiki === c.wiki).length === 1;
	const listed = (kind) => {
		const l = solo ? (DENOMS[c.wiki]?.[kind] ?? []) : [];
		return new Set(l).size >= 3 ? new Set(l) : undefined;
	};
	const allowed = { note: listed('note'), coin: listed('coin') };
	const inList = (kind, d) => {
		const l = allowed[kind];
		if (!l) return true;
		const per = d.minor
			? Math.round(1 / d.value) * 0 + (subs.find((x) => x.words.includes(d.unit))?.per ?? 100)
			: 1;
		return l.has(+(d.value * per).toFixed(6)) || l.has(d.value);
	};
	const from = c.validFrom ?? 1600;
	const to = c.validTo ?? NOW;
	// Same-unit siblings sharing an issuer: a file must date to this currency's years and not theirs.
	// Currencies of the same country sharing a name word (peso, dinar, złoty), renamed codes included.
	const nameWords = (x) =>
		x.name
			.toLowerCase()
			.replace(/\(.*?\)/g, '')
			.split(/\s+/)
			.slice(1)
			.filter((w) => w.length > 2);
	const siblings = currencies.filter(
		(o) =>
			o !== c &&
			o.issuers.some((t) => c.issuers.includes(t)) &&
			(o.familyOf === c.id ||
				c.familyOf === o.id ||
				(o.familyOf === c.familyOf && c.familyOf) ||
				nameWords(o).some((w) => nameWords(c).includes(w) || words.includes(w)))
	);
	// Other countries' names: a file naming one is that country's issue ("Canadian Bank of Commerce, Trinidad").
	const GENERIC =
		/^(republic|democratic|united|central|south|north|saint|new|east|west|federal|people's|islamic|kingdom|the)$/i;
	const foreign = Object.entries(names)
		.filter(([t, n]) => n && !c.issuers.includes(t))
		.flatMap(([, n]) => {
			const first = n.split(/\s+/)[0];
			return [n, ...(n.includes(' ') && first.length >= 7 && !GENERIC.test(first) ? [first] : [])];
		})
		.filter(
			(n) => !c.issuers.some((t) => names[t] && (names[t].includes(n) || n.includes(names[t])))
		);
	const foreignRe = foreign.length
		? new RegExp(`\\b(${foreign.map(esc).join('|')})\\b`, 'i')
		: undefined;
	const ownShared = currencies.some((o) => o !== c && currencyCats[o.id] === currencyCats[c.id]);
	// Words that name a sibling but not this currency ("ley" for the peso ley).
	const mine = new Set(c.name.toLowerCase().split(/[\s()–-]+/));
	const theirs = new Set(
		siblings
			.flatMap((o) =>
				o.name
					.toLowerCase()
					.replace(/\(.*?\)/g, '')
					.split(/\s+/)
			)
			.filter((w) => w.length > 3 && !mine.has(w))
	);
	const pool = new Map();
	const own = currencyCats[c.id];
	for (const f of own ? (files[own] ?? []) : []) pool.set(f.title, { ...f, own: !ownShared });
	for (const t of c.issuers)
		for (const kind of ['Banknotes', 'Coins'])
			for (const cat of issuerCats(t, kind))
				for (const f of files[cat]) if (!pool.has(f.title)) pool.set(f.title, { ...f, own: false });

	const best = { note: new Map(), coin: new Map() };
	for (const f of pool.values()) {
		if (!isFree(f.license)) continue;
		let kind = kindOf(f);
		// A near-square picture filed under banknotes is a single coin only when something says so:
		// most are a note's two sides, one above the other.
		if (
			kind === 'note' &&
			f.w &&
			f.h &&
			f.w / f.h < 1.25 &&
			f.h / f.w < 1.25 &&
			/\bcoins?\b|moneda|münze|munze|pièce|\bmoeda/i.test(`${f.title} ${f.cats.join(' ')}`)
		)
			kind = 'coin';
		if (!kind || !need[kind] || rejected.has(`${kind}:${c.id}:${f.title.replace(/^File:/, '')}`))
			continue;
		// Filed under several countries (a Yugoslav note under Croatia, Serbia, …): only its own category counts.
		const where = countriesOf.get(f.title);
		if (!f.own && where && where.size > 1) continue;
		const text = `${f.title.replace(/^File:/, '').replace(/\.\w+$/, '')}`;
		const d = denomination(text, words, subs) ?? denomination(f.cats.join(' ; '), words, subs);
		if (!d || !(d.value > 0) || !inList(kind, d)) continue;
		const ys = yearsIn(d.match ? text.replace(d.match, ' ') : text);
		const yc = yearsIn(f.cats.filter((x) => /\b(1[6-9]\d\d|20[0-2]\d)\b/.test(x)).join(' '));
		// Categories that name an issue year ("1919 dinar", "1979 banknotes of Angola", "Coins of X, 1999").
		const issueYears = yearsIn(
			f.cats
				.filter(
					(x) =>
						/(bank ?notes?|coins?|\bnotes?\b|issue|series)/i.test(x) ||
						x.toLowerCase().includes(words[0])
				)
				.join(' ')
		);
		const year = ys[0] ?? issueYears[0] ?? yc[0];
		// A title year no issue-year category agrees with is likely a typo ("1999" for 1919).
		const issueCats = f.cats.filter(
			(x) =>
				/(bank ?notes?|coins?|\bnotes?\b|issue|series)/i.test(x) ||
				x.toLowerCase().includes(words[0])
		);
		const ranges = issueCats.flatMap((x) =>
			[...x.matchAll(/(1[6-9]\d\d|20[0-2]\d)\s*[–-]\s*(1[6-9]\d\d|20[0-2]\d)/g)].map((m) => [
				+m[1],
				+m[2]
			])
		);
		const agrees = (y) =>
			issueYears.some((z) => Math.abs(z - y) <= 2) || ranges.some(([a, b]) => y >= a && y <= b);
		if (ys.length && issueYears.length && !agrees(ys[0])) continue;
		if (year !== undefined && (year < from || year > to)) continue;
		const lower = text.toLowerCase();
		if (foreignRe?.test(text)) continue;
		if (
			/\b(talon|coupon|voucher|token|ration|cheque|bond|lottery|ticket|stamp|scrip|notgeld|medal|jeton|banknote album)\b/i.test(
				text
			)
		)
			continue;
		if ([...theirs].some((w) => new RegExp(`\\b${esc(w)}\\b`).test(lower))) continue;
		const sib = siblings.filter(
			(o) => year !== undefined && year >= (o.validFrom ?? 1600) && year <= (o.validTo ?? NOW)
		);
		// A year two of the country's currencies share, or no year at all, can't say which it is.
		if (sib.length) continue;
		if (year === undefined && !f.own && siblings.length) continue;
		// Group shots: several denominations named, or "set"/"collection".
		if (
			/\b(banknotes|notes|coins|bills|billetes|monedas|münzen|muenzen|scheine|banknoten|pièces|billets|IR\d*|UV)\b/i.test(
				text
			)
		)
			continue;
		if (
			/overprint|stamp(ed)?\b|waffen|propaganda|counterstamp|specimen.*cancel/i.test(
				`${text} ${f.cats.join(' ')} ${f.desc ?? ''}`
			)
		)
			continue;
		if (
			/\b(cash|wallet|hands?|hidden|sleeve|pile|stack|lot|set|collection|various|bundle|roll|infrarot|infrared|counterfeit|fake|forgery)\b/i.test(
				text
			)
		)
			continue;
		const multi =
			(text.match(/\d+\s*-?\s*[a-zé]+/gi) ?? []).length > 1 ||
			/\b(set|collection|coins|notes|various|lot)\b/i.test(text);
		const score =
			(kind === 'note' ? side(f) * 3 : side(f) * 1) +
			(multi ? -4 : 0) +
			(f.own ? 1 : 0) +
			(year !== undefined ? 1 : 0) +
			(/specimen|proof/i.test(text) ? -0.5 : 0) +
			Math.min(1, (f.w ?? 0) / 2000);
		const key = d.value;
		const prev = best[kind].get(key);
		if (!prev || score > prev.score)
			best[kind].set(key, {
				file: f.title.replace(/^File:/, ''),
				value: d.value,
				label: d.label,
				unit: d.unit,
				minor: d.minor,
				year,
				license: f.license,
				artist: f.artist,
				score
			});
	}
	const notes = [...best.note.values()].sort((a, b) => a.value - b.value);
	const coins = [...best.coin.values()].sort((a, b) => a.value - b.value);
	picks[c.id] = { notes, coins };
	summary.push({
		id: c.id,
		notes: notes.length,
		coins: coins.length,
		needNote: !have.has('note'),
		needCoin: !have.has('coin')
	});
}
writeFileSync(new URL('picks.json', DATA), JSON.stringify(picks, null, 1));
const gapNote = summary.filter((s) => s.needNote);
const gapCoin = summary.filter((s) => s.needCoin);
console.log(`note gaps ${gapNote.length}: filled ${gapNote.filter((s) => s.notes).length}`);
console.log(`coin gaps ${gapCoin.length}: filled ${gapCoin.filter((s) => s.coins).length}`);
console.log(`files: ${summary.reduce((n, s) => n + s.notes + s.coins, 0)}`);
