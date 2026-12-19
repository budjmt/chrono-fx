import { describe, expect, it } from 'vitest';
import { parseCsv } from './csv.js';

describe('parseCsv', () => {
	it('reads rows by column name, whatever ends the lines', () => {
		const rows = [
			{ a: '1', b: '2' },
			{ a: '3', b: '' }
		];
		expect(parseCsv('a,b\n1,2\n3,\n')).toEqual(rows);
		expect(parseCsv('a,b\r\n1,2\r\n3,')).toEqual(rows);
	});

	it('reads commas, line breaks and doubled quotes inside quotes', () => {
		expect(parseCsv('a,b\n"x, y","say ""hi""\nthere"\n"",z"1,2"')).toEqual([
			{ a: 'x, y', b: 'say "hi"\nthere' },
			{ a: '', b: 'z1,2' }
		]);
	});

	it('fills cells a short row lacks and skips blank lines', () => {
		expect(parseCsv('a,b,c\n1\n\n1,2\n')).toEqual([{ a: '1', b: '2', c: '' }]);
	});

	it('keeps only the columns asked for, and refuses one the file lacks', () => {
		expect(parseCsv('a,b,c\n1,"2,5",3\n', ['b', 'c'])).toEqual([{ b: '2,5', c: '3' }]);
		expect(() => parseCsv('a,b\n1,2\n', ['d'])).toThrow('no column d');
	});
});
