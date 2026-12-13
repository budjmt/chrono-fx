/* eslint-disable @typescript-eslint/no-explicit-any -- a research script reading untyped JSON */
import { readFileSync } from 'node:fs';
import { pastCrossRate } from '../../../../../src/lib/domain/fx.ts';
const history = JSON.parse(readFileSync('static/data/core/history.json', 'utf8'));
const rows = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const hdr = rows['3'];
const yc = new Map(Object.entries(hdr).filter(([, v]: any) => /^\d{4}(\.0)?$/.test(v)).map(([c, v]: any) => [c, Math.round(+v)]));
const d: number[] = [];
for (const [c, v] of Object.entries(rows['1358'] as Record<string, string>)) {
  const y = yc.get(c); if (!y || y >= 1800 || v === '') continue;
  const r: any = pastCrossRate(history, 'GBP', 'X-DEH', { year: y });
  if (r.ok && r.step.via === 'XAG') d.push((r.rate / +v - 1) * 100);
  if ([1700, 1750, 1770, 1790].includes(y)) console.log(y, v, r.ok ? r.rate : '-', r.ok ? r.step.via : '');
}
d.sort((a, b) => a - b);
console.log('n', d.length, 'median', d[Math.floor(d.length / 2)].toFixed(2), 'q1', d[Math.floor(d.length / 4)].toFixed(2), 'q3', d[Math.floor(3 * d.length / 4)].toFixed(2), 'min', d[0].toFixed(2), 'max', d.at(-1)!.toFixed(2));
