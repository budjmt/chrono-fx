/* eslint-disable @typescript-eslint/no-explicit-any -- a research script reading untyped JSON */
import { readFileSync, writeFileSync } from 'node:fs';
import { pastCrossRate } from '../../../../../src/lib/domain/fx.ts';
const R = (f: string) => JSON.parse(readFileSync('static/data/core/' + f, 'utf8'));
const history = R('history.json'), catalog = R('catalog.json');
const out = ['id,name,valid_from,valid_to,year,route_to_GBP,via,tier,sources'];
const years = [1500, 1600, 1650, 1700, 1750, 1775, 1790, 1795, 1799];
for (const c of catalog.currencies) {
  if (c.validFrom == null || c.validFrom >= 1800) continue;
  for (const y of years) {
    if (y < c.validFrom || (c.validTo != null && y > c.validTo)) continue;
    const r: any = pastCrossRate(history, c.id, 'GBP', { year: y });
    if (!r.ok) { out.push(`${c.id},"${c.name}",${c.validFrom},${c.validTo ?? ''},${y},none,,,`); continue; }
    const s = r.step; const srcs: string[] = s.sources ?? [];
    const market = srcs.some((x) => ['clio-gbp', 'clio-fx', 'bis-fx'].includes(x));
    const route = s.via === 'XAG' || s.via === 'XAU' ? (market ? 'mixed (market leg + metal leg)' : 'metal') : s.via === 'USD' ? 'market via USD' : market ? 'market direct' : 'fixed/legal ratio or identity';
    out.push(`${c.id},"${c.name}",${c.validFrom},${c.validTo ?? ''},${y},${route},${s.via ?? ''},${s.tier},${srcs.join('|')}`);
  }
}
writeFileSync(process.argv[2], out.join('\n') + '\n');
