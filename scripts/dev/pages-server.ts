/**
 * Serves a build as GitHub Pages does (compressed text, ten minutes of caching, pages without
 * their `.html`), which `vite preview` doesn't: for measuring (scripts/perf) and for the tests of
 * offline use (e2e/offline.test.ts), which also change what is "deployed" while a page is open.
 *
 *   pnpm exec tsx scripts/dev/pages-server.ts [port] [folder]
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { gzipSync } from 'node:zlib';

const TYPES: Record<string, string> = {
	'.css': 'text/css; charset=utf-8',
	'.html': 'text/html; charset=utf-8',
	'.js': 'application/javascript; charset=utf-8',
	'.json': 'application/json; charset=utf-8',
	'.svg': 'image/svg+xml',
	'.txt': 'text/plain; charset=utf-8',
	'.webp': 'image/webp',
	'.woff2': 'font/woff2'
};

/** What to send for a file: its path in the build, and its body. */
export type Deploy = (path: string) => { path?: string; edit?: (body: Buffer) => Buffer };

export interface PagesServer {
	url: string;
	/** Every path asked for, for tests. */
	requests: string[];
	/** Change what is served from now on. */
	deploy: (d: Deploy) => void;
	close: () => Promise<void>;
}

export async function servePages(folder: string, port = 0): Promise<PagesServer> {
	const root = resolve(folder);
	const requests: string[] = [];
	let deployed: Deploy = () => ({});
	const packed = new Map<string, Buffer>();
	const server: Server = createServer((req, res) => {
		const asked = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
		requests.push(asked);
		const { path = asked, edit } = deployed(asked);
		const file = [path, `${path}.html`, `${path}/index.html`]
			.map((p) => resolve(root, `.${p}`))
			.find((f) => f.startsWith(root + sep) && existsSync(f) && statSync(f).isFile());
		if (!file) {
			res.writeHead(404).end('Not found');
			return;
		}
		const type = TYPES[extname(file)];
		let body: Buffer = readFileSync(file);
		if (edit) body = edit(body);
		const headers: Record<string, string> = {
			'cache-control': 'max-age=600',
			...(type && { 'content-type': type })
		};
		if (!/webp|woff2/.test(extname(file)) && /gzip/.test(String(req.headers['accept-encoding']))) {
			let gz = edit ? undefined : packed.get(file);
			if (!gz) {
				gz = gzipSync(body);
				if (!edit) packed.set(file, gz);
			}
			body = gz;
			headers['content-encoding'] = 'gzip';
		}
		res.writeHead(200, { ...headers, 'content-length': body.length }).end(body);
	});
	await new Promise<void>((done) => server.listen(port, '127.0.0.1', done));
	const address = server.address();
	const on = typeof address === 'object' && address ? address.port : port;
	return {
		// "localhost" is a secure context, which service workers need.
		url: `http://localhost:${on}`,
		requests,
		deploy: (d) => (deployed = d),
		close: () =>
			new Promise((done) => {
				server.closeAllConnections();
				server.close(() => done());
			})
	};
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split(sep).join('/'))) {
	const { url } = await servePages(process.argv[3] ?? 'build', Number(process.argv[2] ?? 4180));
	console.log(url);
}
