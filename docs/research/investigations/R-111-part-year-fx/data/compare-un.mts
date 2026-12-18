/* eslint-disable @typescript-eslint/no-explicit-any */
// R-111: the app's yearly exchange rates (World Bank, BIS, IMF) against the UN's "IMF based exchange
// rate" (National Accounts Main Aggregates), 1970 on. Differences over 3%, allowing powers of ten for
// changes of unit. Run from the repository root: npx tsx docs/research/investigations/R-111-part-year-fx/data/compare-un.mts
import { readFileSync, writeFileSync } from 'node:fs';
import { readSheets } from '../../../../../scripts/data/sources/xlsx.js';

const raw: any = readSheets(readFileSync('.cache/sources/un-ama-rates.xlsx') as any);
const first: any = raw instanceof Map ? [...raw.values()][0] : Array.isArray(raw) ? (raw[0].rows ?? raw[0]) : Object.values(raw)[0];
const col = (k: string) => [...k.replace(/\d+/, '')].reduce((i, c) => i * 26 + c.charCodeAt(0) - 64, 0) - 1;
const rows: any[][] = first.map((r: any) => {
	if (Array.isArray(r)) return r;
	const o: any[] = [];
	for (const [k, v] of Object.entries(r)) o[col(k)] = v;
	return o;
});
const hi = rows.findIndex((r) => r.some((c) => String(c) === '1990'));
const years = rows[hi]!.map((c) => +String(c));
const names = new Intl.DisplayNames(['en'], { type: 'region' });
const h = JSON.parse(readFileSync('static/data/core/history.json', 'utf8'));
const cat = JSON.parse(readFileSync('static/data/core/catalog.json', 'utf8')).currencies;
const iso = new Map<string, string>(); // World Bank iso2 by ISO numeric is not at hand: match by name
const norm = (s: string) => s.normalize('NFD').replace(/[^a-z]/gi, '').toLowerCase();
for (const a of new Set<string>(cat.map((c: any) => c.economy).filter((e: string) => /^[A-Z]{2}$/.test(e ?? '')))) iso.set(norm(names.of(a) ?? a), a);
for (const [n, a] of Object.entries({ 'D.R. of the Congo': 'CD', 'Republic of Moldova': 'MD', 'Russian Federation': 'RU', 'Viet Nam': 'VN', "Lao People's DR": 'LA', 'Iran (Islamic Republic of)': 'IR', 'Syrian Arab Republic': 'SY', 'Republic of Korea': 'KR', 'U.R. of Tanzania: Mainland': 'TZ', 'Bolivia (Plurinational State of)': 'BO', 'Venezuela (Bolivarian Republic of)': 'VE', Myanmar: 'MM', 'Sao Tome and Principe': 'ST', Türkiye: 'TR', 'Czechia': 'CZ', 'Cabo Verde': 'CV', "Côte d'Ivoire": 'CI', 'North Macedonia': 'MK', Eswatini: 'SZ', 'State of Palestine': 'PS', 'China, Hong Kong SAR': 'HK', 'China, Macao SAR': 'MO', 'China (mainland)': 'CN' })) iso.set(norm(n), a);

const SRC = new Set(['wb-fx', 'bis-fx', 'imf-fx']);
const out: string[] = ['economy,currency,year,source,tier,app,un,ratio'];
let checked = 0;
const missing = new Set<string>();
for (const r of rows.slice(hi + 1)) {
	if (r[3] !== 'IMF based exchange rate') continue;
	const a = iso.get(norm(String(r[1])));
	if (!a) { missing.add(String(r[1])); continue; }
	for (const c of cat.filter((c: any) => c.economy === a)) {
		const s = h.fx[c.id];
		if (!s) continue;
		for (const [f, t, si, tier] of s.segments) {
			if (!SRC.has(h.sources[si].id)) continue;
			for (let y = Math.max(f, 1970); y <= Math.min(t, 2024); y++) {
				const un = +r[years.indexOf(y)];
				if (!(un > 0)) continue;
				checked++;
				const v = s.values[y - s.start];
				let q = v / un;
				q /= 10 ** Math.round(Math.log10(q));
				if (Math.abs(Math.log(q)) > 0.03) out.push([a, c.id, y, h.sources[si].id, tier, +v.toPrecision(5), +un.toPrecision(5), +q.toPrecision(4)].join(','));
			}
		}
	}
}
writeFileSync(new URL('compare-un.csv', import.meta.url), out.join('\n') + '\n');
console.log(checked, 'checked;', out.length - 1, 'differ; unmatched names:', [...missing].join('; '));
console.log(out.slice(1).join('\n'));
