import type { APIRoute } from 'astro';

const pages = import.meta.glob('./*.astro');

const excluded = new Set(['404', 'inicio', 'sitemap.xml']);

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() || 'https://proyectocelene.org').replace(/\/$/, '');
  const urls = Object.keys(pages)
    .map((file) => file.replace(/^\.\//, '').replace(/\.astro$/, ''))
    .filter((slug) => !excluded.has(slug))
    .map((slug) => (slug === 'index' ? `${baseUrl}/` : `${baseUrl}/${slug}.html`));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
