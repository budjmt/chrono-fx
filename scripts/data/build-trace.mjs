/**
 * Loaded before a build step (`node --import`), in its workers too: notes every file the step loads
 * as code, reads, looks for, lists or writes, and leaves the list in BUILD_TRACE_DIR when it ends.
 * build.ts uses it to tell whether the step need run again. Reads made inside native code aren't
 * seen: a step that hands a library a path must read the file itself as well (icons.ts cellKey).
 */
import fs from 'node:fs';
import { registerHooks, syncBuiltinESMExports } from 'node:module';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { threadId } from 'node:worker_threads';

const dir = process.env.BUILD_TRACE_DIR;
if (!dir) throw new Error('BUILD_TRACE_DIR is not set');

/** @typedef {'content' | 'exists' | 'stat' | 'list' | 'written'} Use */
/** @type {Map<string, Set<Use>>} */
const uses = new Map();

/** @param {unknown} path @param {Use} use */
function note(path, use) {
	if (typeof path !== 'string' && !(path instanceof URL) && !Buffer.isBuffer(path)) return;
	const p = path instanceof URL ? fileURLToPath(path) : resolve(String(path));
	let of = uses.get(p);
	if (!of) uses.set(p, (of = new Set()));
	of.add(use);
}

/** For a step whose result rests on a file it found no need to read (fetch.ts cachedParsed). */
Object.assign(globalThis, { noteRead: (/** @type {string} */ path) => note(path, 'content') });

const real = { ...fs };
/**
 * Has a function of `target` note its path arguments first.
 * @param {any} target @param {string} name @param {(...args: any[]) => void} before
 */
function watch(target, name, before) {
	const original = target[name];
	target[name] = Object.assign(function (/** @type {any[]} */ ...args) {
		before(...args);
		return original.apply(target, args);
	}, original);
}
for (const target of [fs, fs.promises]) {
	for (const name of ['readFile', 'readFileSync', 'open', 'openSync', 'createReadStream'])
		if (name in target) watch(target, name, (p) => note(p, 'content'));
	for (const name of ['existsSync', 'access', 'accessSync'])
		if (name in target) watch(target, name, (p) => note(p, 'exists'));
	for (const name of ['stat', 'statSync', 'lstat', 'lstatSync'])
		if (name in target) watch(target, name, (p) => note(p, 'stat'));
	for (const name of ['readdir', 'readdirSync'])
		if (name in target) watch(target, name, (p) => note(p, 'list'));
	for (const name of ['writeFile', 'writeFileSync', 'appendFileSync', 'rm', 'rmSync', 'unlinkSync'])
		if (name in target) watch(target, name, (p) => note(p, 'written'));
	for (const name of ['copyFile', 'copyFileSync'])
		if (name in target)
			watch(target, name, (from, to) => {
				note(from, 'content');
				note(to, 'written');
			});
	for (const name of ['rename', 'renameSync'])
		if (name in target)
			watch(target, name, (from, to) => {
				uses.delete(resolve(String(from)));
				note(to, 'written');
			});
}
syncBuiltinESMExports();

registerHooks({
	load(url, context, next) {
		if (url.startsWith('file:')) note(new URL(url), 'content');
		return next(url, context);
	}
});

process.on('exit', () => {
	const list = [...uses].map(([path, of]) => [path, [...of]]);
	real.writeFileSync(join(dir, `${process.pid}-${threadId}.json`), JSON.stringify(list));
});
