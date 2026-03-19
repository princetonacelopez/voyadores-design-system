import type { APIRoute } from 'astro';
import { SEARCH_INDEX, POPULAR_PAGES } from '../data/navigation';

/** Search index, fetched the first time someone opens search. */
export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      items: SEARCH_INDEX.map((item) => ({
        label: item.label,
        href: item.href,
        description: item.description || '',
        section: item.section,
        subgroup: item.subgroup || '',
        keywords: item.keywords || [],
      })),
      popular: POPULAR_PAGES.map((p) => p.href),
    }),
    { headers: { 'Content-Type': 'application/json' } }
  );
