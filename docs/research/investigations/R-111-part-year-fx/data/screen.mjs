// R-111: yearly exchange rates in the app that rest on fewer than twelve months of the BIS or IMF
// monthly averages. Run from the repository root: node docs/research/investigations/R-111-part-year-fx/data/screen.mjs
// Reads the build's cached downloads (.cache/sources) and static/data; writes screen.csv beside itself.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const csv = (text) => {
	const out = [];
	let head;
	for (const line of text.split('\n')) {
		if (!line) continue;
		const cells = [];
		let cur = '', q = false;
		for (const ch of line.replace(/\r$/, '')) {
			if (ch === '"') q = !q;
			else if (ch === ',' && !q) { cells.push(cur); cur = ''; }
			else cur += ch;
		}
		cells.push(cur);
		if (!head) head = cells;
		else out.push(Object.fromEntries(head.map((c, i) => [c, cells[i] ?? ''])));
	}
	return out;
};
const src = (f) => readFileSync(`.cache/sources/${f}`, 'utf8');

const iso3 = new Map();
for (const r of JSON.parse(src('wb-PA.NUS.FCRF.json'))[1]) if (r.countryiso3code) iso3.set(r.countryiso3code, r.country.id);

/** area → source → month number → rate */
const months = new Map();
const put = (area, source, t, v) => {
	const m = /^(\d{4})-M?(\d{2})$/.exec(t);
	if (!m || !(v > 0) || !area) return;
	const a = months.get(area) ?? months.set(area, {}).get(area);
	(a[source] ??= new Map()).set(+m[1] * 12 + +m[2] - 1, v);
};
for (const r of csv(src('bis-xru-monthly.csv'))) if (r.COLLECTION === 'A') put(r.REF_AREA, `BIS:${r.CURRENCY}`, r.TIME_PERIOD, +r.OBS_VALUE);
for (const r of csv(src('imf-er-monthly.csv'))) put(iso3.get(r.COUNTRY) ?? r.COUNTRY, 'IMF', r.TIME_PERIOD, +r.OBS_VALUE);

const h = JSON.parse(readFileSync('static/data/core/history.json', 'utf8'));
const cat = JSON.parse(readFileSync('static/data/core/catalog.json', 'utf8')).currencies;
const SCREENED = new Set(['wb-fx', 'wb-dec-fx', 'bis-fx', 'imf-fx', 'un-ama', 'pwt-xr']);
const TEN = Array.from({ length: 25 }, (_, i) => 10 ** (i - 12));
const r4 = (x) => +x.toPrecision(5);

const rows = [];
for (const c of cat) {
	const s = h.fx[c.id], a = months.get(c.economy);
	if (!s || !a) continue;
	for (const [from, to, si, tier] of s.segments) {
		const source = h.sources[si].id;
		if (!SCREENED.has(source)) continue;
		for (let y = from; y <= Math.min(to, 2025); y++) {
			const v = s.values[y - s.start];
			const sets = Object.entries(a).map(([k, m]) => ({ k, ms: Array.from({ length: 12 }, (_, i) => [i + 1, m.get(y * 12 + i)]).filter((x) => x[1]), m }));
			if (!sets.some((x) => x.ms.length)) continue;
			const full = sets.filter((x) => x.ms.length === 12);
			for (const x of sets) {
				const n = x.ms.length;
				if (n === 0 || n === 12) continue;
				const mean = x.ms.reduce((t, b) => t + b[1], 0) / n;
				const scale = TEN.reduce((b, k) => (Math.abs(Math.log(v / (mean * k))) < Math.abs(Math.log(v / (mean * b))) ? k : b), 1);
				const near = [x.m.get(y * 12 - 1), x.m.get(y * 12 + 12), ...x.ms.map((b) => b[1])].filter(Boolean);
				const complete = full.map((f) => f.ms.reduce((t, b) => t + b[1], 0) / 12);
				const best = complete.map((f) => [f, TEN.reduce((b, k) => (Math.abs(Math.log(v / (f * k))) < Math.abs(Math.log(v / (f * b))) ? k : b), 1)]);
				rows.push({
					currency: c.id, economy: c.economy, valid: `${c.validFrom ?? ''}-${c.validTo ?? ''}`, year: y, source, tier, app: r4(v),
					months_from: x.k, months: x.ms.map((b) => b[0]).join(' '), n,
					app_vs_part_mean: r4(v / (mean * scale)), spread: r4(Math.max(...near) / Math.min(...near)),
					full_year_from: full.map((f) => f.k).join(' '), app_vs_full_mean: best.length ? r4(v / (best[0][0] * best[0][1])) : ''
				});
			}
		}
	}
}
const cols = Object.keys(rows[0]);
writeFileSync(resolve(HERE, 'screen.csv'), [cols.join(','), ...rows.map((r) => cols.map((k) => r[k]).join(','))].join('\n') + '\n');
const rest = rows.filter((r) => Math.abs(r.app_vs_part_mean - 1) < 0.005 && !(r.full_year_from && Math.abs(r.app_vs_full_mean - 1) < 0.005));
console.log(rows.length, 'partial-month currency-years;', rest.length, 'where the app equals the part-year mean and no full year agrees');
for (const r of rest.filter((r) => r.spread > 1.02).sort((a, b) => b.spread - a.spread)) console.log(r.currency, r.year, r.source, r.tier, 'app', r.app, '|', r.months_from, r.months, '| spread', r.spread, '| full:', r.full_year_from || '-', r.app_vs_full_mean, '| valid', r.valid);
