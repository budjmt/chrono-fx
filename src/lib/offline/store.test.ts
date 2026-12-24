import { createHash } from 'node:crypto';
import { describe, expect, it, vi } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { dataVersions, resolvePacks } from '../../../scripts/build/packs.js';
import { PACKS } from '#lib/data/packs.js';
import { OutdatedError } from './outdated.js';
import { fetchFile, fileFor, fileUrl, type PackFile } from './store.js';

const BASE = 'https://example.org/chrono-fx/';
const body = '{"version":"history-1"}';
const file: PackFile = {
	path: 'data/core/history.json',
	version: 'history-1',
	digest: createHash('sha256').update(body).digest('hex'),
	bytes: body.length,
	transfer: 40
};

describe('fetching a pack’s file', () => {
	it('asks for its version, and gives what the build recorded', async () => {
		const fetcher = vi.fn(async () => new Response(body));
		const res = await fetchFile(file, BASE, {}, fetcher as typeof fetch);
		expect(await res.text()).toBe(body);
		expect(fetcher).toHaveBeenCalledTimes(1);
		expect((fetcher.mock.calls[0] as unknown[])[0]).toBe(
			`${BASE}data/core/history.json?v=history-1`
		);
	});

	it('looks past a stale copy in the browser’s cache', async () => {
		const fetcher = vi.fn(
			async (...[, init]: [unknown, RequestInit]) =>
				new Response(init.cache === 'reload' ? body : 'old')
		);
		const res = await fetchFile(file, BASE, {}, fetcher as unknown as typeof fetch);
		expect(await res.text()).toBe(body);
	});

	it('refuses another build’s file', async () => {
		const other = async () => new Response('{"version":"history-2"}');
		await expect(fetchFile(file, BASE, {}, other)).rejects.toThrow(OutdatedError);
	});

	it('says when the server fails', async () => {
		const failing = async () => new Response('', { status: 500 });
		await expect(fetchFile(file, BASE, {}, failing)).rejects.toThrow('HTTP 500');
	});

	it('finds a file by its address, whatever the version', () => {
		expect(fileFor(fileUrl(file, BASE), BASE, [file])).toBe(file);
		expect(fileFor(`${BASE}data/core/history.json?v=other`, BASE, [file])).toBe(file);
		expect(fileFor(`${BASE}data/core/monthly.json`, BASE, [file])).toBeUndefined();
	});
});

describe('the packs', () => {
	const packs = resolvePacks();

	it('have every file they name', () => {
		for (const p of PACKS) {
			for (const f of p.files ?? []) expect(existsSync(`static/${f}`), f).toBe(true);
			expect(packs.find((r) => r.id === p.id)!.files.length, p.id).toBeGreaterThan(0);
		}
		expect(new Set(PACKS.map((p) => p.id)).size).toBe(PACKS.length);
	});

	it('give each data file the version it has inside, which the loader checks', () => {
		for (const [path, version] of Object.entries(dataVersions(packs))) {
			const data = JSON.parse(readFileSync(`static/data/${path}`, 'utf8')) as { version: string };
			expect(version, path).toBe(data.version);
		}
	});
});
