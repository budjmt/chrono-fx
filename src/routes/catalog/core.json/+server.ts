import { json } from '@sveltejs/kit';
import { catalogCore } from '#lib/data/catalog-parts.server.js';

export const prerender = true;

export const GET = () => json(catalogCore());
