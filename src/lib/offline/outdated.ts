/** How data of another build is refused (docs/spec.md U7): what the page itself needs of store.ts. */

/** The status the service worker answers with when only another build's data can be had. */
export const OUTDATED_STATUS = 409;

/** The file on the server is another build's: this page or worker is out of date (or ahead). */
export class OutdatedError extends Error {
	constructor(path: string) {
		super(`${path} is from another version of the site`);
		this.name = 'OutdatedError';
	}
}
