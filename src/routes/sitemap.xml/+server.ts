import { PAGES, SITE_URL } from '#lib/data/site.ts';

export const prerender = true;

export const GET = () => {
  const urls = Object.values(PAGES)
    .map((p) => `  <url><loc>${new URL(p.path, SITE_URL).href}</loc></url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
