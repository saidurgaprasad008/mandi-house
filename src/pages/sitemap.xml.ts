import type { APIRoute } from 'astro';

const base = 'https://mandi-house.vrlss.in';

const routes = [
  '',
  'menu/',
  'gallery/',
  'about/',
  'contact/',
  'enquiry/',
  'privacy-policy/',
];

export const GET: APIRoute = () => {
  const urls = routes
    .flatMap((route) =>
      ['en', 'te'].map((lang) => {
        const loc = `${base}/${lang}/${route}`;
        const en = `${base}/en/${route}`;
        const te = `${base}/te/${route}`;

        return `
  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${en}" />
    <xhtml:link rel="alternate" hreflang="te" href="${te}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${en}" />
  </url>`;
      }),
    )
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
