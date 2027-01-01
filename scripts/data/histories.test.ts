import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { Catalog, Details } from '../../src/lib/domain/types.js';
import { book, quotes } from './cite.js';
import { GOODS_HISTORIES } from './sources/goods-histories.js';
import {
	byPage,
	excerptText,
	HISTORIES,
	marked,
	quotations,
	repeats,
	sentencesOf,
	withoutRepeats
} from './sources/histories.js';

describe('histories', () => {
	// docs/research/sourcing-guide.md: a passage may say so only if it gives its reason.
	// Strings of shells that "make a man well known" (X-USY) claim nothing: they bring fame.
	it('quotes nothing that is called obvious without its reason', () => {
		const taken =
			/(?<![\p{L}])(obviously|obvious|evidently|clearly|undoubtedly|doubtless|no doubt|without doubt|of course|naturally(?! occurring)|needless to say|unquestionably|surely|manifestly|(?<!make a man )well[- ]known|évidemment|sans (?:aucun )?doute|bien (?:entendu|sûr)|naturellement|offenbar|offensichtlich|selbstverständlich|zweifellos|bekanntlich|obviamente|evidentemente|sin duda|desde luego|naturalmente|ovviamente|senza dubbio|sem dúvida|uiteraard|natuurlijk|ongetwijfeld|очевидно|несомненно|конечно|разумеется|oczywiście|niewątpliwie|desigur|òbviament|sens dubte)(?![\p{L}])/iu;
		// The passage's own next words give the reason.
		const explained = new Set(['X-CNB', 'X-SDM', 'X-XOX']);
		const found = HISTORIES.filter((h) => !explained.has(h.id)).flatMap((h) =>
			h.excerpts.flatMap(({ cite }) =>
				quotes(cite)
					.filter((q) => taken.test(q))
					.map((q) => `${h.id}: ${q}`)
			)
		);
		expect(found).toEqual([]);
	});

	it('show the source’s words alone, parts joined where some are left out', () => {
		expect(excerptText(book('blet-lemarquand-2010', 179, 'a'))).toBe('a');
		expect(excerptText(book('blet-lemarquand-2010', 179, ['a', 'b']))).toBe('a […] b');
	});
	it('quote a source for every excerpt', () => {
		for (const h of HISTORIES)
			for (const e of h.excerpts) expect(e.cite.quote, `${h.id}`).toBeTruthy();
	});
	it('cover the 52 currencies whose articles open with under 400 characters (R-118)', () => {
		const short =
			'ALK ARA AWG BOP BRC BRE BRL CLE ECS FJD IEP ISJ JMD MKN MZM NAD NIC PEI PES ROL SIT SLE SLL SRG TMM UAH UGS UYP UYU X-ATC X-ATK X-AUP X-BSP X-EAS X-GHN X-GRC X-GRR X-ICP X-INF X-JMP X-KRY X-NHF X-NIR X-NZP X-PLM X-ROE X-ROU X-TWL X-VIR X-XWP YDD ZMK';
		for (const id of short.split(' ')) {
			const h = HISTORIES.filter((x) => x.id === id);
			expect(h, id).toHaveLength(1);
			const text = quotations(h[0]!).flatMap((q) => q.paragraphs);
			expect(text.join('').length, id).toBeGreaterThan(400);
		}
	});
	it('cover the 57 currencies whose articles open with under 700 characters (R-128)', () => {
		const short =
			'KWD SVC ARM HRK ARL X-MWP X-HUP SRD TPE X-HTA X-HTB X-PTR X-NGP X-XWD DDM BSD X-SKS KRW X-KPA LVL SSP X-CLS JOD GNS X-NYC EGP TRL TRY X-EGQ BND MGA LSL MTL AFA AFN ETB ILS PTE STD X-ZAP XPF X-PGM X-LKR LBP BYB BYN BYR MOP X-CNR CSD RSD X-RSN X-RSO BBD TOP X-SCC MMK';
		for (const id of short.split(' ')) {
			const h = HISTORIES.filter((x) => x.id === id);
			expect(h, id).toHaveLength(1);
			const text = quotations(h[0]!).flatMap((q) => q.paragraphs);
			expect(text.join('').length, id).toBeGreaterThan(400);
		}
	});
	// docs/research/sourcing-guide.md: a goods page has no article, so its passages are the whole story.
	it('tell enough of each good that was money', () => {
		const thin = Object.keys(GOODS_HISTORIES).filter((id) => {
			const parts = quotations(HISTORIES.find((h) => h.id === id)!)
				.flatMap((q) => q.paragraphs)
				.flatMap((p) => p.split(/\s*\[…\]\s*/).filter(Boolean));
			const length = parts.join('').length;
			return length < 400 || length / parts.length < 90;
		});
		expect(thin).toEqual([]);
	});
	it('have one entry per currency', () => {
		const ids = HISTORIES.map((h) => h.id);
		expect(new Set(ids).size).toBe(ids.length);
	});
});

describe('quotations', () => {
	it('keeps a passage’s context out of its citation (R-180)', () => {
		const quotes = quotations(HISTORIES.find((h) => h.id === 'X-KGK')!);
		expect(quotes.map((q) => q.context?.slice(0, 27))).toEqual([
			undefined,
			'Under Kyrgyz customary law,'
		]);
		expect(quotes[1]!.source.citation).toMatch(/July 1857$/);
	});

	it('say who acted, and what a word means, where a passage doesn’t (R-188)', () => {
		const contexts = (id: string) =>
			quotations(HISTORIES.find((h) => h.id === id)!).map((q) => q.context);
		expect(contexts('X-XSB')[1]).toMatch(
			/“black people” \(чёрные люди\) were the khanate’s ordinary taxpayers/
		);
		expect(contexts('X-XZD')[0]).toMatch(/Dzungar khan’s camp on the Ili/);
		expect(contexts('X-XZD')[1]).toMatch(
			/in that conquest most of the Dzungars were killed by the Qing army or died of smallpox/
		);
		expect(contexts('X-XZD')[3]).toMatch(/was tribute to the Dzungar ruler/);
		expect(contexts('X-XYP')[3]).toMatch(
			/in that conquest most of the Dzungars were killed by the Qing army or died of smallpox/
		);
		// The two Luxembourg francs quote the same passage, so they carry the same line.
		expect(contexts('LUF')[0]).toMatch(
			/at first 8 francs, not 4; .* 29 January 1941, not on 20 January/
		);
		expect(contexts('X-LUR')).toEqual(contexts('LUF'));
	});

	it('put passages next to each other from one work together, with all their pages', () => {
		const [mero] = quotations(HISTORIES.find((h) => h.id === 'X-XMS')!);
		expect(quotations(HISTORIES.find((h) => h.id === 'X-XMS')!)).toHaveLength(1);
		expect(mero!.paragraphs).toHaveLength(3);
		expect(mero!.source.citation).toMatch(/Revue numismatique, 166, 175–198, p\. 179$/);
		const ota = quotations(HISTORIES.find((h) => h.id === 'X-OTA')!);
		expect(ota.map((q) => q.lang)).toEqual([undefined, 'tr']);
		expect(ota[0]!.source.citation).toMatch(/pp\. 34, 58, 135, 19$/);
	});
});

describe('marked', () => {
	const at = (quote: string | string[], follows?: true) => ({
		cite: book('blet-lemarquand-2010', 179, quote),
		...(follows ? { follows } : {})
	});
	it('marks a gap between passages, and where one starts or stops mid-sentence', () => {
		expect(marked([at('A b.'), at('C d.')])).toEqual(['A b.', '[…] C d.']);
		expect(marked([at('the end.')])).toEqual(['[…] the end.']);
		expect(marked([at('A b'), at('C d.')])).toEqual(['A b […]', 'C d.']);
		expect(marked([at(['A b.', 'C d.'])])).toEqual(['A b. […] C d.']);
	});
	it('joins a passage that follows straight on, with no mark', () => {
		expect(marked([at('A b.'), at('C d.', true)])).toEqual(['A b. C d.']);
	});
});

describe('byPage', () => {
	it('puts the passages of a currency’s earlier codes on its one page, oldest first', () => {
		const at = (id: string, quote: string) => ({
			id,
			excerpts: [{ cite: book('blet-lemarquand-2010', 179, quote) }]
		});
		const eras = [
			{ id: 'X-GHD', from: 1965 },
			{ id: 'GHC', from: 1967 },
			{ id: 'GHS', from: 2008 }
		];
		const pages = byPage(
			[at('GHS', 'third'), at('GHC', 'second'), at('USD', 'apart')],
			[{ id: 'GHS', eras }, { id: 'USD' }]
		);
		expect(pages.map((h) => [h.id, h.excerpts.map((e) => e.cite.quote)])).toEqual([
			['GHS', ['second', 'third']],
			['USD', ['apart']]
		]);
	});
	it('leaves no passage under a code that has no page of its own', () => {
		const { currencies } = JSON.parse(
			readFileSync('static/data/core/catalog.json', 'utf8')
		) as Catalog;
		const { histories } = JSON.parse(
			readFileSync('static/data/core/details.json', 'utf8')
		) as Details;
		const hidden = currencies.filter((c) => c.familyOf && histories?.[c.id]).map((c) => c.id);
		expect(hidden).toEqual([]);
	});
});

describe('withoutRepeats', () => {
	const A = 'The peso replaced the real in 1857 at a rate of eight reales to one peso.';
	const B = 'Paper money was issued from 1881 and soon lost half of its value.';
	const C = 'A law of 1903 ended the peso and its last notes were burnt.';
	const history = (...quotes: (string | string[])[]) => ({
		id: 'X-XXX',
		excerpts: quotes.map((q) => ({ cite: book('blet-lemarquand-2010', 179, q) }))
	});
	const left = (h: ReturnType<typeof history>, shown: string[]) =>
		quotations(withoutRepeats(h, shown)).flatMap((q) => q.paragraphs);

	it('drops what the article shows, and marks the gap', () => {
		expect(left(history(`${A} ${B} ${C}`), [B])).toEqual([`${A} […] ${C}`]);
		expect(left(history(A, B), [A])).toEqual([B]);
		expect(left(history(A), [A])).toEqual([]);
	});
	it('drops a sentence that differs only a little, and keeps one that shares a few words', () => {
		expect(left(history(A), [A.replace('The peso', 'The new peso')])).toEqual([]);
		expect(left(history(A), ['The peso replaced the dollar in 1857.'])).toEqual([A]);
	});
	it('drops what an earlier passage says', () => {
		expect(left(history(A, [A, C]), [])).toEqual([A, `[…] ${C}`]);
	});
	it('leaves no sentence twice on a page of the built data', () => {
		const load = (f: string) =>
			JSON.parse(
				readFileSync(new URL(`../../static/data/core/${f}.json`, import.meta.url), 'utf8')
			);
		const details = load('details') as Details;
		const twice: string[] = [];
		for (const c of (load('catalog') as Catalog).currencies) {
			const quoted = details.histories?.[c.id]?.quotes.flatMap((q) => q.paragraphs) ?? [];
			const shown = [
				...((c.wiki && details.articles[c.wiki]?.lead) || []),
				...(details.extra?.[c.id]?.paragraphs ?? [])
			];
			for (const p of quoted) {
				for (const part of p.split(/\s*\[…\]\s*/))
					for (const s of sentencesOf(part))
						if (s && repeats(s, shown)) twice.push(`${c.id}: ${s.slice(0, 80)}`);
				shown.push(p);
			}
		}
		expect(twice).toEqual([]);
	});
});
