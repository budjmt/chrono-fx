import { describe, expect, it } from 'vitest';
import { book } from './cite.js';
import { excerptText, HISTORIES, marked, quotations } from './sources/histories.js';

describe('histories', () => {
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
	it('have one entry per currency', () => {
		const ids = HISTORIES.map((h) => h.id);
		expect(new Set(ids).size).toBe(ids.length);
	});
});

describe('quotations', () => {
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
