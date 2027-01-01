/** Checks on static/data/packs/asset-map.json (docs/spec.md §4.6, R-176). */
import {
	SEIZURE_KINDS,
	STATUSES,
	UNIT,
	type AssetMapData,
	type AssetRule
} from '../../src/lib/domain/asset-map.js';
import { ASSET_IDS } from '../../src/lib/domain/assets.js';

const DAY = /^\d{4}-\d{2}-\d{2}$/;

export function checkAssetMap(data: AssetMapData): string[] {
	const problems: string[] = [];
	const known = new Set<string>([...Object.keys(data.shapes), ...Object.keys(data.unions)]);
	const ids = new Set<string>(ASSET_IDS);
	const row = (
		what: string,
		r: { place: string; from?: string; to?: string; source: string; url: string; tier: string }
	) => {
		if (!known.has(r.place)) problems.push(`${what}: not on the map`);
		for (const d of [r.from, r.to])
			if (d !== undefined && (!DAY.test(d) || d > data.through)) problems.push(`${what}: day ${d}`);
		if (r.from && r.to && r.to < r.from) problems.push(`${what}: ends before it begins`);
		if (!r.source || !/^https?:\/\//.test(r.url)) problems.push(`${what}: no source`);
		if (!['A', 'B', 'C', 'D', 'E'].includes(r.tier)) problems.push(`${what}: tier ${r.tier}`);
	};
	const clash = (a: AssetRule, b: AssetRule) =>
		a.place === b.place &&
		!!a.own === !!b.own &&
		ASSET_IDS.some((id) => [a, b].every((r) => !r.assets || r.assets.includes(id))) &&
		a.from <= (b.to ?? '9999') &&
		b.from <= (a.to ?? '9999');
	data.rules.forEach((r, i) => {
		const what = `asset map rule ${r.place} ${r.from}`;
		row(what, r);
		if (!STATUSES.includes(r.status)) problems.push(`${what}: status ${r.status}`);
		// A colour alone would leave open what is banned.
		if (!/[.)]$/.test(r.what)) problems.push(`${what}: what it forbids or allows isn't a sentence`);
		for (const a of r.assets ?? []) if (!ids.has(a)) problems.push(`${what}: asset ${a}`);
		for (const other of data.rules.slice(i + 1))
			if (clash(r, other)) problems.push(`${what}: at the same time as that of ${other.from}`);
	});
	for (const s of data.seizures) {
		const what = `asset map ${s.kind} ${s.asset} ${s.place} ${s.from}`;
		row(what, s);
		if (!ids.has(s.asset)) problems.push(`${what}: asset`);
		if (!SEIZURE_KINDS.includes(s.kind)) problems.push(`${what}: kind`);
		if (!(s.amount > 0)) problems.push(`${what}: amount ${s.amount}`);
	}
	for (const n of data.named) row(`asset map named ${n.asset} ${n.place}`, n);
	for (const id of ASSET_IDS) if (!UNIT[id]) problems.push(`asset map: no unit for ${id}`);
	for (const [id, u] of Object.entries(data.unions))
		for (const m of u.members)
			if (!data.shapes[m]) problems.push(`asset map ${id}: ${m} not on the map`);
	for (const d of data.disputed) {
		if (!d.path || !d.note) problems.push(`asset map ${d.name}: no outline or note`);
		if (d.by && !data.shapes[d.by]) problems.push(`asset map ${d.name}: ${d.by} not on the map`);
	}
	return problems;
}
