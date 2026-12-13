/* eslint-disable @typescript-eslint/no-explicit-any -- a research script reading untyped JSON */
import { readFileSync, writeFileSync } from 'node:fs';
import { pastCrossRate } from '../../../../../src/lib/domain/fx.ts';
import type { History } from '../../../../../src/lib/domain/types.ts';
const history = JSON.parse(readFileSync('static/data/core/history.json', 'utf8')) as History;
const rows = JSON.parse(readFileSync(process.argv[2], 'utf8')) as Record<string, Record<string, string>>;
const hdr = rows['3']!;
const yc = new Map(Object.entries(hdr).filter(([, v]) => /^\d{4}(\.0)?$/.test(v)).map(([c, v]) => [c, Math.round(+v)]));
function clio(row: number) { const m = new Map<number, number>(); for (const [c, v] of Object.entries(rows[String(row)]!)) { const y = yc.get(c); if (y && y < 1800 && v !== '') m.set(y, +v); } return m; }
const pairs: [string, number, string][] = [['NLG', 1287, 'Netherlands'], ['X-XLT', 1284, 'France'], ['X-XSD', 1221, 'Spain'], ['X-XFL', 1262, 'Italy'], ['X-XVL', 1262, 'Italy'], ['X-IEO', 1196, 'Ireland'], ['X-DKC', 1275, 'Denmark']];
const out = ['id,clio_row,country,year,clio_units_per_gbp,app_units_per_gbp,app_tier,app_via,app_sources,app_over_clio_minus_1_pct'];
for (const [id, row, country] of pairs) {
  for (const [y, v] of [...clio(row)].sort((a, b) => a[0] - b[0])) {
    const r = pastCrossRate(history, 'GBP', id, { year: y });
    if (!r.ok) { out.push(`${id},${row},${country},${y},${v},,,,none,`); continue; }
    const s: any = r.step;
    out.push(`${id},${row},${country},${y},${v},${r.rate.toPrecision(8)},${s.tier},${s.via ?? ''},${(s.sources ?? []).join('|')},${((r.rate / v - 1) * 100).toFixed(3)}`);
  }
}
writeFileSync(process.argv[3], out.join('\n') + '\n');
