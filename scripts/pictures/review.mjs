// Build a self-contained review page (works from file://) for the currency pictures:
// flag eras, banknotes and coins, each with the labels to check it against.
// node review.mjs catalog.json picks.json eras.json out.html
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const [catalogPath, picksPath, erasPath, out, samplesPath] = process.argv.slice(2);
const catalog = JSON.parse(readFileSync(catalogPath, 'utf8'));
const picks = JSON.parse(readFileSync(picksPath, 'utf8'));
const eras = JSON.parse(readFileSync(erasPath, 'utf8'));
const byId = new Map(catalog.currencies.map((c) => [c.id, c]));
const samples = samplesPath ? JSON.parse(readFileSync(samplesPath, 'utf8')) : [];

const esc = (s) =>
	String(s ?? '').replace(
		/[&<>"']/g,
		(c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
	);
const thumb = (file, w = 320) =>
	`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file.replaceAll(' ', '_'))}?width=${w}`;
const page = (file) =>
	`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`;
const years = (c) => `${c.validFrom ?? '?'}–${c.validTo ?? 'today'}`;
const typical = (list) => {
	const whole = list
		.filter((x) => x.value >= 1 && Number.isInteger(x.value))
		.sort((a, b) => a.value - b.value);
	return whole[0] ?? [...list].sort((a, b) => a.value - b.value)[0];
};

const card = ({ id, img, file, rows, icon }) => `
<article class="card${icon ? ' icon' : ''}" data-id="${esc(id)}">
	<a class="pic" href="${esc(page(file))}" target="_blank" rel="noopener"><img loading="lazy" src="${esc(thumb(img))}" alt=""></a>
	<dl>${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v}</dd>`).join('')}</dl>
	<div class="verdict" role="group" aria-label="Verdict">
		<button type="button" data-v="ok">✓ OK</button>
		<button type="button" data-v="wrong">✗ Wrong</button>
		<input type="text" placeholder="note (what's wrong)">
	</div>
</article>`;

const currencyHead = (c) =>
	`<h3 id="${esc(c.id)}">${esc(c.name)} <span class="code">${esc(c.id)}</span> <span class="yrs">in use ${esc(years(c))}</span>${c.familyOf ? ` <span class="tag">older code of ${esc(c.familyOf)}</span>` : ''}</h3>`;

// Flags
let nFlags = 0;
const flagSections = Object.entries(eras)
	.sort(([a], [b]) => a.localeCompare(b))
	.map(([cid, list]) => {
		const c = byId.get(cid);
		if (!c) return '';
		const cards = list.map((e, i) => {
			nFlags++;
			const quote = Array.isArray(e.cite.quote) ? e.cite.quote.join(' … ') : e.cite.quote;
			return card({
				id: `flag:${cid}:${e.file}`,
				img: e.file,
				file: e.file,
				icon: i === list.length - 1,
				rows: [
					['Should show', `Flag of <b>${esc(e.of)}</b>`],
					['In force', `${esc(e.from)}–${esc(e.to ?? 'today')}`],
					['Currency', /\(\d{4}/.test(c.name) ? esc(c.name) : `${esc(c.name)} (${esc(years(c))})`],
					[
						'Dated by',
						`<a href="${esc(e.cite.url)}" target="_blank" rel="noopener">${esc(e.cite.citation)}</a>: “${esc(quote)}”`
					],
					[
						'File',
						`<a href="${esc(page(e.file))}" target="_blank" rel="noopener">${esc(e.file)}</a>`
					]
				]
			});
		});
		return `<section class="cur">${currencyHead(c)}<div class="grid">${cards.join('')}</div></section>`;
	})
	.join('');

// Banknotes and coins
const objects = (kind) => {
	let n = 0;
	const html = Object.entries(picks)
		.filter(([, v]) => v[kind].length)
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([cid, v]) => {
			const c = byId.get(cid);
			if (!c) return '';
			const icon = typical(v[kind]);
			const cards = v[kind].map((p) => {
				n++;
				return card({
					id: `${kind === 'notes' ? 'note' : 'coin'}:${cid}:${p.file}`,
					img: p.file,
					file: p.file,
					icon: p === icon,
					rows: [
						[
							'Should show',
							`<b>${esc(p.label)}</b> ${kind === 'notes' ? 'banknote' : 'coin'} of the ${esc(c.name)}`
						],
						['Face value', `${esc(p.value)} (in main units)`],
						['Issue year', p.year ? esc(p.year) : '<i>not stated</i>'],
						['Currency in use', esc(years(c))],
						['Licence', esc(p.license)],
						[
							'File',
							`<a href="${esc(page(p.file))}" target="_blank" rel="noopener">${esc(p.file)}</a>`
						]
					]
				});
			});
			return `<section class="cur">${currencyHead(c)}<div class="grid">${cards.join('')}</div></section>`;
		})
		.join('');
	return { html, n };
};
const sampleRows = samples
	.map(
		(x) =>
			`<tr class="${x.failed ? 'fail' : ''}"><td><a href="#${esc(x.id)}">${esc(x.id)}</a></td><td>${esc(x.name)}</td><td>${esc(x.year)}</td><td class="expr">${esc(x.expression)}${!x.failed && x.symbol === null ? ` <span class="nosym">no symbol${x.family ? ` (older code of ${esc(x.family)})` : ''}</span>` : ''}</td><td>${x.value === undefined ? '' : esc(+x.value.toPrecision(6))}</td><td>${esc(x.tier ?? '')}</td><td>${esc(x.via ?? '')}</td></tr>`
	)
	.join('');
const notes = objects('notes');
const coins = objects('coins');

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Currency pictures review</title>
<style>
:root { --bg:#fbfaf7; --fg:#1d1d1b; --muted:#6b6a65; --line:#dedbd2; --card:#fff; --ok:#1f7a3a; --bad:#b3261e; --icon:#2a5bd7; color-scheme: light dark; }
@media (prefers-color-scheme: dark) { :root { --bg:#161614; --fg:#ecebe6; --muted:#a3a29b; --line:#3a3934; --card:#1f1f1c; --ok:#6fcf8a; --bad:#ff8a80; --icon:#8fb0ff; } }
* { box-sizing: border-box; }
body { margin:0; background:var(--bg); color:var(--fg); font:14px/1.45 system-ui, sans-serif; padding: 0 16px 64px; }
header { position: sticky; top:0; background:var(--bg); border-bottom:1px solid var(--line); padding:12px 0; z-index:2; }
h1 { font-size:20px; margin:0 0 6px; } h2 { font-size:18px; margin:32px 0 4px; border-bottom:2px solid var(--fg); padding-bottom:4px; }
h3 { font-size:15px; margin:20px 0 8px; } .code { font-family: ui-monospace, monospace; color:var(--muted); } .yrs, .tag { color:var(--muted); font-weight:400; font-size:13px; }
nav a { margin-right:14px; } .checks { color:var(--muted); max-width:80ch; margin:4px 0 0; } .checks li { margin:2px 0; }
.grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap:12px; }
.card { background:var(--card); border:1px solid var(--line); border-radius:8px; padding:10px; display:flex; flex-direction:column; gap:8px; }
.card.icon { outline:2px solid var(--icon); } .card.icon::before { content:"Icon pick (lowest whole denomination / flag in force at the end)"; font-size:12px; color:var(--icon); }
.pic { display:flex; align-items:center; justify-content:center; height:180px; background:repeating-conic-gradient(#0000000d 0 25%, #0000 0 50%) 0 0/16px 16px; border-radius:4px; }
.pic img { max-width:100%; max-height:180px; object-fit:contain; }
dl { display:grid; grid-template-columns: auto 1fr; gap:2px 8px; margin:0; font-size:13px; } dt { color:var(--muted); } dd { margin:0; overflow-wrap:anywhere; }
.verdict { display:flex; gap:6px; flex-wrap:wrap; } .verdict button { font:inherit; padding:4px 10px; border:1px solid var(--line); background:var(--bg); color:var(--fg); border-radius:6px; cursor:pointer; }
.verdict input { flex:1 1 120px; min-width:0; font:inherit; padding:4px 6px; border:1px solid var(--line); border-radius:6px; background:var(--bg); color:var(--fg); }
.card[data-v="ok"] { border-color:var(--ok); } .card[data-v="ok"] [data-v="ok"] { background:var(--ok); color:#fff; }
.card[data-v="wrong"] { border-color:var(--bad); } .card[data-v="wrong"] [data-v="wrong"] { background:var(--bad); color:#fff; }
table { border-collapse: collapse; font-size:13px; } th, td { border-bottom:1px solid var(--line); padding:4px 8px; text-align:left; vertical-align:top; }
.tablewrap { overflow-x:auto; } td.expr { font-size:15px; white-space:nowrap; } .nosym { font-size:12px; color:var(--bad); border:1px solid var(--bad); border-radius:4px; padding:0 4px; } tr.fail td { color:var(--muted); }
.prompt { border:1px solid var(--line); border-radius:8px; padding:8px 12px; margin:12px 0; background:var(--card); max-width:100ch; }
.prompt pre { white-space:pre-wrap; font:13px/1.5 system-ui, sans-serif; margin:8px 0 0; }
textarea { width:100%; height:160px; font: 12px ui-monospace, monospace; }
.bar { display:flex; gap:10px; align-items:center; flex-wrap:wrap; margin-top:6px; } .bar button { font:inherit; padding:4px 10px; }
</style></head>
<body>
<header>
	<h1>Currency pictures review</h1>
	<nav><a href="#flags">Flags (${nFlags})</a><a href="#notes">Banknotes (${notes.n})</a><a href="#coins">Coins (${coins.n})</a><a href="#samples">Sample values (${samples.length})</a><a href="#export">Export verdicts</a></nav>
	<div class="bar"><span id="tally"></span><label><input type="checkbox" id="onlyIcons"> Show only icon picks</label><label><input type="checkbox" id="onlyOpen"> Hide reviewed</label></div>
</header>
<details class="prompt" open><summary><b>Instructions for the reviewer</b> (copy this to the reviewing agent)</summary>
<div class="bar"><button type="button" id="copyPrompt">Copy instructions</button></div>
<pre id="promptText">You are reviewing pictures and sample values for a historical currency converter (a web app that converts amounts between currencies and across years, back to the 1700s). Your job is visual and factual spot-checking: find pictures or values that are wrong, misleading, or poor, so they can be fixed before release. You are not editing anything; you are producing verdicts.

What the app does with these:
- Each currency shows a gallery: its issuer's flag in the years it was used, and one banknote and one coin per denomination.
- One picture becomes the currency's small icon. For a withdrawn currency that is usually the flag in force in its last year; otherwise the lowest whole-unit banknote ($1, ¥1,000), else the lowest whole-unit coin. Icon picks are outlined in blue: check those first.
- The sample values show what the app's converter gives for one US dollar in a year, in the app's own formatting.

Goals, in priority order:
1. Wrong currency or country. The picture must be this currency, not a predecessor or successor with the same name (e.g. the 1977 kwanza vs the 1990 new kwanza), not another country's issue (e.g. a Yugoslav note under the Croatian dinar, a Trinidad note issued by a Canadian bank), and not a token, coupon, bond, medal, or overprinted/propaganda note.
2. Wrong denomination or kind. The face value on the note or coin must match "Should show"; a coin must not be filed as a banknote or vice versa.
3. Wrong period. The issue year (if visible) should fall within the currency's years in use. For flags: the design must be the one used in the years given (not a later or earlier version of the country's flag).
4. Poor picture. Prefer a single note or coin, ideally the obverse (front). Flag photos of piles, wallets, display cases, sets of several denominations, heavy glare or very low resolution.
5. Sample values. The expression should be plausible: the right symbol or code for the currency and era, a magnitude that fits the year (rough anchors: about 4 Deutsche Mark, 360 yen, 0.36 pounds sterling, 4.9 French francs per US dollar around 1960), sensible digit grouping and decimals. Flag missing symbols, stray characters, impossible magnitudes (e.g. off by a factor of 1,000 from a redenomination), and failures that look unexpected for a well-documented currency and year.

Not errors (don't flag):
- New currency signs (Unicode U+20C0–U+20CF, e.g. ⃃ for the UAE dirham) shown as an empty box: the app draws them with its own font.
- Invisible direction marks around Arabic-script symbols.
- A reverse side, when no obverse exists for that denomination (note it, but it's minor).
- Rows "no conversion (no-history-rate)" for obscure currencies or years: the data genuinely has no rate there. Do flag them for major currencies in well-documented years.

How to record verdicts:
- Open each card's picture (it links to its Wikimedia Commons page when you need a closer look or the file's description).
- Click ✓ OK or ✗ Wrong on each card you check. For ✗, write a short note saying what is wrong and, if you can tell, what it actually is (e.g. "Yugoslav 10 dinara 1994, not Croatian", "photo of several notes", "this is the 1990 design").
- For the sample values (a table, no buttons), list problems in your final report instead.
- When done, open "Export verdicts" at the bottom, click Copy, and return that JSON together with a short report: counts checked, counts wrong, the problems grouped by type, and any pattern you noticed (e.g. "coins from Commons category X are often medals").

Coverage: check every icon pick (blue outline; use "Show only icon picks"), then as many other cards as you can, sampling across sections and regions rather than reading front to back. Say in your report which parts you did not check.</pre></details>
<ul class="checks">
	<li><b>Flags:</b> the image is the flag of the named country or territory, in the form used in the years given (not a later or earlier design).</li>
	<li><b>Banknotes and coins:</b> the image is this currency (not a predecessor or successor with the same name, another country's issue, or a different denomination); the face value matches; it's a single note or coin, ideally the obverse, not a photo of a pile, set or display case; the issue year falls within the years in use.</li>
	<li>Each card links to its Commons page. Mark ✓ or ✗ (add a short note for ✗); verdicts are kept in this browser and can be exported below.</li>
</ul>
<h2 id="flags">Flags</h2>${flagSections}
<h2 id="notes">Banknotes</h2>${notes.html}
<h2 id="coins">Coins</h2>${coins.html}
<h2 id="samples">Sample values: one US dollar in each currency</h2>
<ul class="checks">
	<li>What the app's converter gives for <b>$1 in a year</b>, converted to the currency in the same year (exchange rate only), formatted as the app shows it (English). Years are the pictures' issue years (up to three), else the currency's last full year.</li>
	<li><b>Check:</b> the symbol or code fits the currency and era; the magnitude is plausible for that year (e.g. about 4 Deutsche Mark in 1960, about 360 yen in 1960, about 0.36 pounds in 1950); grouping and decimals look right; a missing symbol, a stray character, or an implausible value is worth a ✗ note. “Via” lists redenominations the conversion passed through; Tier is the app's reliability grade (A best, D rough).</li>
	<li>The newest currency signs (Unicode U+20C0–U+20CF, e.g. ⃃ for the UAE dirham) are drawn by the app's own font; here they may show as an empty box. That alone isn't an error. Invisible direction marks (U+2068/2069) around Arabic-script symbols are deliberate.</li>
	<li>A red <b>no symbol</b> tag marks a currency the app formats as a bare number, with no symbol or code beside it. That is a known gap for the older codes of renamed currencies (AFA → AFN, TRL → TRY), being fixed; report any others.</li>
	<li>Rows without a conversion say why (e.g. <code>no-history-rate</code>: no annual exchange rate that year).</li>
</ul>
<div class="tablewrap"><table><thead><tr><th>Code</th><th>Currency</th><th>Year</th><th>Expression</th><th>Value</th><th>Tier</th><th>Via</th></tr></thead><tbody>${sampleRows}</tbody></table></div>
<h2 id="export">Export verdicts</h2>
<p class="checks">JSON of every card marked so far: <code>{ id, verdict, note }</code>, where id is <code>kind:CURRENCY:file</code>.</p>
<div class="bar"><button type="button" id="refresh">Refresh</button><button type="button" id="copy">Copy</button><button type="button" id="clear">Clear all verdicts</button></div>
<textarea id="out" readonly></textarea>
<script>
const KEY = 'currency-pictures-review';
let state = {};
try { state = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };
const cards = [...document.querySelectorAll('.card')];
const apply = (card) => {
	const s = state[card.dataset.id];
	if (s?.verdict) card.dataset.v = s.verdict; else delete card.dataset.v;
	card.querySelector('input').value = s?.note ?? '';
};
const tally = () => {
	const v = Object.values(state);
	document.getElementById('tally').textContent =
		v.filter((x) => x.verdict).length + ' of ' + cards.length + ' reviewed: ' +
		v.filter((x) => x.verdict === 'ok').length + ' OK, ' + v.filter((x) => x.verdict === 'wrong').length + ' wrong';
};
const exportJson = () => {
	document.getElementById('out').value = JSON.stringify(
		Object.entries(state).filter(([, s]) => s.verdict || s.note).map(([id, s]) => ({ id, verdict: s.verdict ?? null, note: s.note ?? '' })), null, 1);
};
const filter = () => {
	const onlyIcons = document.getElementById('onlyIcons').checked;
	const onlyOpen = document.getElementById('onlyOpen').checked;
	for (const c of cards) c.hidden = (onlyIcons && !c.classList.contains('icon')) || (onlyOpen && !!state[c.dataset.id]?.verdict);
	for (const s of document.querySelectorAll('section.cur')) s.hidden = ![...s.querySelectorAll('.card')].some((c) => !c.hidden);
};
for (const card of cards) {
	apply(card);
	card.addEventListener('click', (e) => {
		const b = e.target.closest('button[data-v]');
		if (!b) return;
		const s = (state[card.dataset.id] ??= {});
		s.verdict = s.verdict === b.dataset.v ? undefined : b.dataset.v;
		save(); apply(card); tally(); exportJson(); filter();
	});
	card.querySelector('input').addEventListener('input', (e) => {
		(state[card.dataset.id] ??= {}).note = e.target.value; save(); exportJson();
	});
}
document.getElementById('copyPrompt').addEventListener('click', () => {
	const t = document.getElementById('promptText').textContent;
	navigator.clipboard?.writeText(t).catch(() => {});
});
document.getElementById('onlyIcons').addEventListener('change', filter);
document.getElementById('onlyOpen').addEventListener('change', filter);
document.getElementById('refresh').addEventListener('click', exportJson);
document.getElementById('copy').addEventListener('click', () => { exportJson(); const t = document.getElementById('out'); t.select(); navigator.clipboard?.writeText(t.value).catch(() => document.execCommand('copy')); });
document.getElementById('clear').addEventListener('click', (e) => {
	if (e.target.dataset.armed) { state = {}; save(); cards.forEach(apply); tally(); exportJson(); filter(); e.target.textContent = 'Clear all verdicts'; delete e.target.dataset.armed; }
	else { e.target.dataset.armed = '1'; e.target.textContent = 'Click again to clear'; }
});
tally(); exportJson();
</script>
</body></html>`;
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, html);
console.log(`${out}: ${nFlags} flags, ${notes.n} banknotes, ${coins.n} coins`);
