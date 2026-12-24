/** The packs as built (scripts/build/packs.ts). Large: import it only from what loads late. */
declare module 'virtual:packs' {
	export const packs: import('./store.js').Pack[];
}
