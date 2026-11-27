import { base } from '$app/paths';
import { DOC_PAGES } from '$lib/docsNav';
import { DEFAULT_ORIGIN } from '$lib/seo';

export const prerender = true;

export function GET({ url }) {
	const origin = url.origin.includes('sveltekit-prerender') ? DEFAULT_ORIGIN : url.origin;
	const lastmod = '2026-11-27';

	const routes = [
		{ loc: `${origin}${base}/`, priority: '1.0', changefreq: 'weekly' },
		...DOC_PAGES.map((p) => ({
			loc: `${origin}${p.href}`,
			priority: p.route === '/docs' || p.route === '/docs/getting-started' ? '0.9' : '0.8',
			changefreq: 'weekly'
		}))
	];

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
	.map(
		(r) => `  <url>
    <loc>${r.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
	)
	.join('\n')}
</urlset>
`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
}
