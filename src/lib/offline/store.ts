/**
 * What is kept for use offline (docs/spec.md U7, U8), shared by the service worker and the page.
 *
 * Two kinds of cache:
 *  - The shell, one per build (`chronofx-shell-<build>`): the pages, scripts, styles, fonts and
 *    icons, all of one build, stored together or not at all.
 *  - The data (`chronofx-data-v1`): files of the packs, each under its address with its version.
 *    A file is checked against the digest the build recorded before it is stored or used, so code
 *    never gets data of another build, whatever the server or a cache in between sends.
 */
export interface PackFile {
	/** Under the site's base: `data/core/history.json`. */
	path: string;
	version: string;
	/** SHA-256 of the file, in hex. */
	digest: string;
	bytes: number;
	/** About what it takes to download, compressed as the host sends it. */
	transfer: number;
}

export interface Pack {
	id: string;
	label: string;
	optional: boolean;
	files: PackFile[];
}

export const SHELL_PREFIX = 'chronofx-shell-';
export const DATA_CACHE = 'chronofx-data-v1';

/** Asks the network for a file without the service worker keeping it too: the page will. */
export const DOWNLOAD_HEADER = 'x-chronofx-download';

/** The status the service worker answers with when only another build's data can be had. */
export const OUTDATED_STATUS = 409;

/** The file on the server is another build's: this page or worker is out of date (or ahead). */
export class OutdatedError extends Error {
	constructor(path: string) {
		super(`${path} is from another version of the site`);
		this.name = 'OutdatedError';
	}
}

/** A file's address, version included: also its key in the data cache. */
export const fileUrl = (file: PackFile, base: string): string =>
	`${new URL(file.path, base).href}?v=${file.version}`;

/** The pack file an address is for, whatever its version. */
export function fileFor(url: string, base: string, files: readonly PackFile[]) {
	const { origin, pathname } = new URL(url);
	const at = origin + pathname;
	return files.find((f) => new URL(f.path, base).href === at);
}

async function sha256(body: ArrayBuffer): Promise<string> {
	const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', body));
	return [...hash].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Fetch a file and check it is this build's. Asks past the browser's own cache if it isn't. */
export async function fetchFile(
	file: PackFile,
	base: string,
	init: RequestInit = {},
	fetcher: typeof fetch = fetch
): Promise<Response> {
	for (const cache of ['default', 'reload'] as const) {
		const res = await fetcher(fileUrl(file, base), { ...init, cache });
		if (!res.ok) throw new Error(`Failed to load ${file.path}: HTTP ${res.status}`);
		const body = await res.arrayBuffer();
		if ((await sha256(body)) !== file.digest) continue;
		// Rebuilt without the transfer's own headers: the body is no longer compressed.
		return new Response(body, {
			headers: {
				'content-type': res.headers.get('content-type') ?? 'application/octet-stream',
				'content-length': String(body.byteLength)
			}
		});
	}
	throw new OutdatedError(file.path);
}

/** Which of `files` are stored, in this build's version. */
export async function storedFiles(
	files: readonly PackFile[],
	base: string,
	storage: CacheStorage = caches
): Promise<Set<string>> {
	const keys = new Set((await (await storage.open(DATA_CACHE)).keys()).map((r) => r.url));
	return new Set(files.filter((f) => keys.has(fileUrl(f, base))).map((f) => f.path));
}

export interface DownloadResult {
	/** Files that didn't arrive, or couldn't be stored. */
	failed: PackFile[];
	/** Why the last of them failed. */
	reason?: 'network' | 'full' | 'outdated';
}

/**
 * Download files into the store, a few at a time. What arrives is kept, whatever happens to the
 * rest. Stops at once when the store is full, the site has been updated, or `signal` is aborted.
 */
export async function downloadFiles(
	files: readonly PackFile[],
	base: string,
	opts: {
		onfile?: (file: PackFile) => void;
		signal?: AbortSignal;
		storage?: CacheStorage;
		fetcher?: typeof fetch;
	} = {}
): Promise<DownloadResult> {
	const { onfile, signal, storage = caches, fetcher = fetch } = opts;
	const cache = await storage.open(DATA_CACHE);
	const queue = [...files];
	const failed: PackFile[] = [];
	let reason: DownloadResult['reason'];
	const worker = async () => {
		for (;;) {
			const file = signal?.aborted ? undefined : queue.shift();
			if (!file) return;
			let res: Response;
			try {
				res = await fetchFile(file, base, { headers: { [DOWNLOAD_HEADER]: '1' }, signal }, fetcher);
			} catch (e) {
				if (signal?.aborted) return;
				failed.push(file);
				reason = e instanceof OutdatedError ? 'outdated' : 'network';
				if (reason === 'outdated') failed.push(...queue.splice(0));
				continue;
			}
			try {
				await cache.put(fileUrl(file, base), res);
				onfile?.(file);
			} catch {
				reason = 'full';
				failed.push(file, ...queue.splice(0));
			}
		}
	};
	await Promise.all(Array.from({ length: 4 }, worker));
	return { failed, ...(reason && { reason }) };
}
