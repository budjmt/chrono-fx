import { loadCatalog, loadRates } from '#lib/data/loader.js';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
	const [catalog, rates] = await Promise.all([loadCatalog(fetch), loadRates(fetch)]);
	return { catalog, rates };
};
