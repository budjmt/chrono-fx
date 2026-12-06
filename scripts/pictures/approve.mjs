// Write scripts/data/currency-pictures.json from the picks that a review found right.
// node approve.mjs [more-picks.json …] (picks from earlier runs whose files were also reviewed)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const at = (path) => new URL(path, import.meta.url);
const json = (file) => JSON.parse(readFileSync(file, 'utf8'));

/** Reviews, keyed "kind:currency:file". Only a picture judged "ok" gets into the app. */
const verdicts = new Map(
	['../../docs/currency-verdicts.json', '../../docs/currency-verdicts-new.json']
		.map(at)
		.filter((f) => existsSync(f))
		.flatMap(json)
		.map((v) => [v.id, v])
);
/** Years, values and labels the file name had wrong, read off the picture; null removes a year. */
const fixes = json(at('./fixes.json'));
/** Right, but not what people paid with: used only where a currency has nothing better. */
const UNUSUAL =
	/commemorative|collector|proof|non-circulating|drawing|occupied|revolutionary|short-lived|supplementary|chartered|private|people's delegation|printer's|trade dollar/i;

/** Units as English texts write them, for the spellings file names use: [one, several]. */
const UNITS = [
	['afghani', 'afghanis'],
	['bolívar', 'bolívares', 'bolivar'],
	['cedi', 'cedis'],
	['cent', 'cents'],
	['colón', 'colones', 'colon'],
	['córdoba', 'córdobas', 'cordoba'],
	['dinar', 'dinars'],
	['diram', 'dirams'],
	['dirham', 'dirhams'],
	['dollar', 'dollars'],
	['drachma', 'drachmas'],
	['escudo', 'escudos'],
	['franc', 'francs', 'franchi'],
	['guilder', 'guilders', 'gulden'],
	['halala', 'halalas'],
	['koruna', 'korun'],
	['lari', 'lari', 'laris'],
	['lats', 'lati'],
	['lek', 'lekë', 'leke'],
	['lev', 'leva'],
	['lira', 'liras', 'lire'],
	['litas', 'litai'],
	['peso', 'pesos'],
	['pound', 'pounds'],
	['ruble', 'rubles', 'rouble', 'roubles'],
	['rupee', 'rupees'],
	['schilling', 'schillings'],
	['shilling', 'shillings'],
	['kip', 'kip', 'kips'],
	['stotinka', 'stotinki'],
	['złoty', 'złotych', 'zlotych'],
	['paʻanga', 'paʻanga', 'paanga'],
	['soʻm', 'soʻm', 'sum']
];
const unitOf = new Map(UNITS.flatMap((u) => u.map((w) => [w, u])));

/** "10000 Lek" → "10,000 lekë", "1 leva" → "1 lev". */
function tidy(label) {
	const m = /^([\d\s]*[½¼]|[\d.,\s]*\d)\s*(.+)$/u.exec(label);
	if (!m) return label;
	const digits = m[1].replace(/\s/g, '').replace(/,(?=\d{3}\b)/g, '');
	const amount = digits.replace(/^0\.5$/, '½').replace(/^(\d+)[.,]5$/, '$1½');
	const number = /^\d{5,}$|^\d{4}$/.test(amount) ? Number(amount).toLocaleString('en') : amount;
	const word = m[2] === 'Reichsmark' ? m[2] : m[2].toLowerCase();
	const unit = unitOf.get(word);
	return `${number} ${unit ? unit[/^(1|½|¼)$/.test(amount) ? 0 : 1] : word}`;
}
/** Pence before 1971 were 240 to the pound, not 100: the picks count them as hundredths. */
const pence = (id, kind, p, year) =>
	id === 'GBP' && kind === 'coin' && year < 1971 && /penny|pence/i.test(p.label)
		? (p.value * 100) / 240
		: p.value;

const picks = [at('../../.cache/pictures/picks.json'), ...process.argv.slice(2)].map(json);
const out = {};
for (const id of [...new Set(picks.flatMap(Object.keys))].sort()) {
	const of = (key, kind) => {
		const seen = new Set();
		const good = picks
			.flatMap((p) => p[id]?.[key] ?? [])
			.flatMap((p) => {
				const ref = `${kind}:${id}:${p.file}`;
				const verdict = verdicts.get(ref);
				if (verdict?.verdict !== 'ok' || seen.has(p.file)) return [];
				seen.add(p.file);
				const { label, year } = { ...p, ...fixes[ref] };
				const value = fixes[ref]?.value ?? pence(id, kind, p, year);
				return [
					{
						picture: { file: p.file, value, label: tidy(label), ...(year ? { year } : {}) },
						unusual: UNUSUAL.test(verdict.note)
					}
				];
			});
		const usual = good.filter((g) => !g.unusual);
		const perValue = new Map();
		for (const { picture } of usual.length ? usual : good)
			if (!perValue.has(picture.value)) perValue.set(picture.value, picture);
		return [...perValue.values()].sort((a, b) => a.value - b.value);
	};
	const found = { notes: of('notes', 'note'), coins: of('coins', 'coin') };
	if (found.notes.length || found.coins.length) out[id] = found;
}
writeFileSync(at('../data/currency-pictures.json'), JSON.stringify(out, null, '\t') + '\n');
const count = (key) => Object.values(out).reduce((n, f) => n + f[key].length, 0);
console.log(
	`${Object.keys(out).length} currencies: ${count('notes')} banknotes, ${count('coins')} coins`
);
