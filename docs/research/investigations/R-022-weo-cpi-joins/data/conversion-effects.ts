/* eslint-disable @typescript-eslint/no-explicit-any */
import { readFileSync } from 'node:fs';
const root = process.argv[2]!;
const { convert } = await import(root + '/src/lib/domain/convert.ts');
const { Lineage } = await import(root + '/src/lib/domain/lineage.ts');
const rd = (p: string) => JSON.parse(readFileSync(root + '/static/data/core/' + p, 'utf8'));
const catalog = rd('catalog.json'), history = rd('history.json');
const byId = new Map(catalog.currencies.map((c: any) => [c.id, c]));
const ctx = { snapshot: { date: '2026-11-29', generatedAt: '', base: 'USD', rates: {}, sources: [] }, history, lineage: new Lineage(history.lineage, (id: string) => byId.get(id) as any) };
const cases: [number, string, number, string, number][] = [
 [100,'AMD',1993,'AMD',2025],[1000,'RUR',1992,'AMD',2025],[100,'KZT',1993,'KZT',2025],[1000,'LAK',1985,'LAK',2025],[100,'LAK',1981,'LAK',2025],
 [100,'MNT',1992,'MNT',2025],[100,'MNT',1993,'MNT',2025],[1000,'MNT',1994,'MNT',2025],[100,'MNT',1991,'MNT',2025],[100,'MNT',1990,'MNT',2025],
 [1000,'MZM',1986,'MZN',2025],[1000,'MZM',1985,'MZN',2025],[1000,'MZM',1980,'MZN',2025],[1000,'KHR',1994,'KHR',2025],[1000,'KHR',1990,'KHR',2025],
 [1000,'STD',1996,'STN',2025],[1000,'STD',1990,'STN',2025],[1000,'RUR',1992,'KZT',2025],[100,'SSP',2024,'SSP',2025],[1000,'YER',2014,'YER',2025],
 [100,'USD',1994,'MNT',2025],[1000,'MNT',1994,'USD',2025]];
for (const [a,f,y1,t,y2] of cases) for (const m of (f==='USD'||t==='USD'?['itc','cti']:['itc'])) {
 const r: any = convert({ amount: a, from: { currency: f, pin: { year: y1 } }, to: { currency: t, pin: { year: y2 } }, method: m }, ctx);
 console.log(`${a} ${f} ${y1} -> ${t} ${y2} ${m}: ${r.ok ? r.amount.toPrecision(7)+' '+r.tier : 'none '+(r.reason ?? r.error?.kind ?? JSON.stringify(r).slice(0,90))}`);
}
