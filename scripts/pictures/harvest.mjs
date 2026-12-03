// Harvest Commons banknote/coin files per issuer country, with categories and licence metadata.
// Output: files.json { [issuerCategory]: [{ title, cats, license, artist, desc, date }] }
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { commons, enwiki, wikidata, calls, members } from './api.mjs';
const DATA = new URL('../../.cache/pictures/', import.meta.url);

const catalog = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const OUT = new URL('files.json', DATA);
const cc = JSON.parse(readFileSync(new URL('countrycats.json', DATA), 'utf8'));
const names = Object.fromEntries(
	[...new Set(catalog.currencies.flatMap((c) => c.issuers))].map((t) => [
		t,
		cc[t]?.[0] ?? catalog.territoryNames[t]
	])
);

// Commons spells some countries differently; try the plain name, then with "the".
const variants = (n) => [n, `the ${n}`];
const issuers = new Set(catalog.currencies.flatMap((c) => c.issuers));

async function exists(titles) {
	const out = new Set();
	for (let i = 0; i < titles.length; i += 50) {
		const j = await commons({ action: 'query', titles: titles.slice(i, i + 50).join('|') });
		for (const p of j.query.pages) if (!p.missing) out.add(p.title);
	}
	return out;
}

/** Files under a category tree, three levels of subcategories deep (plain category listing). */
async function deep(cat) {
	const files = new Set();
	const seen = new Set([cat]);
	let level = [cat];
	let listed = 0;
	for (let depth = 0; depth <= 3 && level.length; depth++) {
		const next = [];
		for (const c of level) {
			if (++listed > 40) return [...files];
			const m = await members(`Category:${c}`, depth < 3 ? 'file|subcat' : 'file');
			for (const x of m) {
				if (x.ns === 6) files.add(x.title);
				else if (x.ns === 14) {
					const sub = x.title.replace(/^Category:/, '');
					// Only subcategories about the money itself: notes, coins, denominations, series, years.
					const relevant =
						/bank ?notes?|banknotes|\bnotes?\b|coins?\b|\d|denomination|series|issue|paper money|obverses?|reverses?/i.test(
							sub
						) &&
						!/people|museum|exhibition|stamps|maps?\b|in art|counterfeit|mints?\b|designers?|commemorative medals|tokens?|jetons?|by country|hoards?/i.test(
							sub
						);
					if (relevant && !seen.has(sub)) {
						seen.add(sub);
						next.push(sub);
					}
				}
			}
			if (files.size >= 3000) return [...files];
		}
		level = next.slice(0, 200);
	}
	return [...files];
}

const known = new Map();
async function meta(all) {
	const out = new Map();
	for (const t of all) if (known.has(t)) out.set(t, known.get(t));
	const titles = all.filter((t) => !known.has(t));
	for (let i = 0; i < titles.length; i += 50) {
		const j = await commons({
			action: 'query',
			titles: titles.slice(i, i + 50).join('|'),
			prop: 'imageinfo|categories',
			clshow: '!hidden',
			cllimit: '500',
			iiprop: 'extmetadata|size',
			iiextmetadatafilter: 'LicenseShortName|Artist|ImageDescription|DateTimeOriginal|ObjectName'
		});
		for (const p of j.query.pages) {
			const ii = p.imageinfo?.[0];
			const md = ii?.extmetadata ?? {};
			const v = (k) => (md[k]?.value ?? '').replace(/<[^>]+>/g, '').trim();
			out.set(p.title, {
				title: p.title,
				cats: (p.categories ?? []).map((c) => c.title.replace(/^Category:/, '')),
				license: v('LicenseShortName'),
				artist: v('Artist').slice(0, 200),
				desc: v('ImageDescription').slice(0, 300),
				date: v('DateTimeOriginal').slice(0, 40),
				w: ii?.width,
				h: ii?.height
			});
			known.set(p.title, out.get(p.title));
		}
	}
	return out;
}

const result = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : {};
for (const list of Object.values(result)) for (const f of list) known.set(f.title, f);
// Each currency's own Commons category (Wikipedia article → Wikidata item → P373).
const arts = [...new Set(catalog.currencies.map((c) => c.wiki).filter(Boolean))];
const qid = new Map();
for (let i = 0; i < arts.length; i += 50) {
	const j = await enwiki({
		action: 'query',
		prop: 'pageprops',
		ppprop: 'wikibase_item',
		redirects: '1',
		titles: arts.slice(i, i + 50).join('|')
	});
	const back = new Map();
	for (const n of [...(j.query.normalized ?? []), ...(j.query.redirects ?? [])])
		back.set(n.to, n.from);
	for (const p of j.query.pages) {
		let t = p.title;
		while (back.has(t) && !arts.includes(t)) t = back.get(t);
		if (p.pageprops?.wikibase_item) qid.set(t, p.pageprops.wikibase_item);
	}
}
const ownCat = {};
const qs = [...new Set(qid.values())];
for (let i = 0; i < qs.length; i += 50) {
	const j = await wikidata({
		action: 'wbgetentities',
		ids: qs.slice(i, i + 50).join('|'),
		props: 'claims'
	});
	for (const [q, e] of Object.entries(j.entities)) {
		const v = e.claims?.P373?.[0]?.mainsnak?.datavalue?.value;
		if (v) ownCat[q] = `Category:${v}`;
	}
}
const currencyCats = Object.fromEntries(
	catalog.currencies.map((c) => [c.id, ownCat[qid.get(c.wiki)]]).filter(([, v]) => v)
);
writeFileSync(new URL('currencycats.json', DATA), JSON.stringify({ names, currencyCats }, null, 1));
const wanted = [...new Set(Object.values(currencyCats))];
for (const t of issuers) {
	const n = names[t];
	if (!n) continue;
	for (const kind of ['Banknotes', 'Coins'])
		for (const v of variants(n)) wanted.push(`Category:${kind} of ${v}`);
}
const found = await exists(wanted);
process.stderr.write(`${found.size} issuer categories exist of ${wanted.length} tried\n`);
let k = 0;
for (const cat of [...found].sort()) {
	k++;
	if (result[cat]) continue;
	let titles, m;
	try {
		titles = await deep(cat.replace(/^Category:/, ''));
		m = await meta(titles);
	} catch (e) {
		// One category that keeps failing is skipped (and retried on the next run), not fatal.
		process.stderr.write(`[${k}/${found.size}] ${cat}: skipped (${e.message.slice(0, 120)})\n`);
		continue;
	}
	result[cat] = [...m.values()];
	writeFileSync(OUT, JSON.stringify(result));
	process.stderr.write(`[${k}/${found.size}] ${cat}: ${titles.length} files (calls ${calls})\n`);
}
process.stderr.write('done\n');
