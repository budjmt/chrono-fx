import { expect, it } from 'vitest';
import { parse, stringify } from './devalue-json.js';
import { needsDevalue } from './leave-out.js';

it('the site needs nothing of what is left out', () => {
	expect(needsDevalue()).toBeUndefined();
});

it('says when it would', () => {
	const site = (files: Record<string, string>) => needsDevalue(Object.keys(files), (f) => files[f]!);
	const load = 'export const load = () => ({});';
	expect(site({ 'src/routes/x/+page.server.ts': load })).toMatch(/sends data/);
	expect(site({ 'src/routes/+layout.server.ts': load })).toMatch(/sends data/);
	expect(site({ 'src/hooks.ts': 'export const transport = {};' })).toMatch(/transport/);
	expect(site({ 'src/routes/x/+page.server.ts': `export const csr = false;\n${load}` })).toBe(
		undefined
	);
});

it('keeps a history entry’s state, and reads what `devalue` wrote of one', () => {
	const state = { conversion: 'from=GBP&to=USD', layers: ['map', 'details'] };
	expect(parse(stringify(state))).toEqual(state);
	expect(parse(stringify({}))).toEqual({});
	expect(
		parse('[{"conversion":1,"layers":2},"from=GBP&to=USD",[3,4],"map","details"]')
	).toEqual(state);
	expect(parse('[{}]')).toEqual({});
});
